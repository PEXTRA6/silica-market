// Personal collection adapter. Never publish .private/ through GitHub Pages.
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {normalizeBars,returns,saveSnapshot} from './snapshot-core.mjs';
const originalFetch=globalThis.fetch;
const failures=new Map();
globalThis.fetch=async(url,options={})=>{
 const host=new URL(url).host;
 if((failures.get(host)||0)>=3)throw Error(`Provider suspended after repeated failures: ${host}`);
 try{const response=await originalFetch(url,{...options,signal:options.signal?AbortSignal.any([options.signal,AbortSignal.timeout(15000)]):AbortSignal.timeout(15000)});
 if([403,429].includes(response.status)||response.status>=500)failures.set(host,(failures.get(host)||0)+1);else failures.set(host,0);
 return response;
 }catch(error){failures.set(host,(failures.get(host)||0)+1);throw error;}
};
const nasdaq=await import('../vendor/openterminal/nasdaq.mjs');
const fred=await import('../vendor/openterminal/fred.mjs');
const calendar=await import('../vendor/openterminal/econcalendar.mjs');
const root=new URL('../',import.meta.url);
const universe=JSON.parse(await readFile(new URL('data/universe.json',root),'utf8'));
const requested=process.env.SILICA_SYMBOLS?.split(',').map(s=>s.trim().toUpperCase()).filter(Boolean);
const all=[...universe.stocks,...universe.etfs].map(s=>s.symbol);
const symbols=requested||all;
if(symbols.some(s=>!all.includes(s)))throw Error('SILICA_SYMBOLS contains an unknown universe symbol');
const now=new Date();
const snapshot={schemaVersion:1,kind:'silica-private-snapshot',collectedAt:now.toISOString(),marketDate:null,priceBasis:'unadjusted-close',quotes:{},options:{},macro:{},news:[],calendar:[],errors:[]};
async function json(url){const r=await fetch(url,{headers:{'User-Agent':'SilicaPersonalResearch/0.2',Accept:'application/json'}});if(!r.ok)throw Error(`HTTP ${r.status}`);return r.json();}
async function chart(symbol){
 const j=await json(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol.replace('.','-'))}?range=6mo&interval=1d&includePrePost=false`);
 const r=j.chart?.result?.[0];if(!r)throw Error('No chart');const q=r.indicators?.quote?.[0];
 return (r.timestamp||[]).map((time,i)=>({time,open:q?.open?.[i],high:q?.high?.[i],low:q?.low?.[i],close:q?.close?.[i],volume:q?.volume?.[i]}));
}
async function history(symbol){
 for(const [source,fn] of [['yahoo',()=>chart(symbol)],['nasdaq',async()=>(await nasdaq.history(symbol,'6M')).map(r=>({...r,date:new Date(r.time*1000).toISOString().slice(0,10)}))]]){
  try{const bars=normalizeBars(await fn(),now);if(bars.length>=2)return{source,bars};}catch{}
 }
 throw Error('Daily history unavailable from Yahoo and Nasdaq');
}
async function collectSymbol(symbol){
 try{
  const {source,bars}=await history(symbol);let metadata=null;
  try{metadata=await nasdaq.quote(symbol);}catch{}
  snapshot.quotes[symbol]={status:'ok',source,asOf:bars.at(-1).date,close:bars.at(-1).close,returns:returns(bars),bars,marketCap:metadata?.marketCap>0?metadata.marketCap:null,marketCapAsOf:metadata?.marketCap>0?snapshot.collectedAt:null,marketCapSource:metadata?.marketCap>0?'nasdaq':null,currency:'USD'};
 }catch(e){snapshot.quotes[symbol]={status:'missing',reason:e.message};}
 console.log(`${symbol}: ${snapshot.quotes[symbol].status}`);
 await new Promise(r=>setTimeout(r,400));
}
const queue=[...symbols];
await Promise.all(Array.from({length:3},async()=>{while(queue.length){const symbol=queue.shift();if(symbol)await collectSymbol(symbol);}}));
if(process.env.SILICA_SKIP_EXTRAS!=='1'){
 const optionSymbols=(process.env.SILICA_OPTION_SYMBOLS||'NVDA,AMD,AVGO,MSFT,AMZN,GOOGL,META,PLTR').split(',').filter(s=>symbols.includes(s));
 for(const symbol of optionSymbols){
  try{const chain=await nasdaq.optionChain(symbol);if(!chain.calls.length&&!chain.puts.length)throw Error('No listed chain returned');snapshot.options[symbol]={status:'ok',source:'nasdaq',capturedAt:snapshot.collectedAt,chains:[chain]};
   if(chain.expirationDates[1]){try{snapshot.options[symbol].chains.push(await nasdaq.optionChain(symbol,chain.expirationDates[1]));}catch{}}
  }catch(e){snapshot.options[symbol]={status:'missing',reason:e.message};}
 }
 for(const id of ['DGS3MO','DGS1','DGS2','DGS5','DGS10','DGS30','DFII10','VIXCLS','DTWEXBGS']){
  try{const points=await fred.series(id,30);if(!points.length)throw Error('Empty series');snapshot.macro[id]={source:'FRED',points};}catch{snapshot.errors.push(`FRED ${id}: unavailable`);}
 }
 try{snapshot.calendar=await calendar.weeklyEvents();}catch{snapshot.errors.push('Economic calendar unavailable');}
 // RSS headlines and links only; no article body storage.
 const decode=s=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
 try{const r=await fetch('https://news.google.com/rss/search?q=AI+semiconductor+data+center+stocks&hl=en-US&gl=US&ceid=US:en');if(!r.ok)throw Error();const xml=await r.text();
 for(const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)){const get=tag=>decode(match[1].match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`))?.[1]||'');const link=get('link');if(!/^https:\/\//.test(link))continue;snapshot.news.push({title:get('title'),url:link,publishedAt:get('pubDate'),source:get('source')||'Google News RSS'});if(snapshot.news.length>=30)break;}
 }catch{snapshot.errors.push('AI news RSS unavailable');}
}
const ok=Object.values(snapshot.quotes).filter(q=>q.status==='ok');
snapshot.marketDate=ok.map(q=>q.asOf).sort().at(-1)||null;
snapshot.coverage={requested:symbols.length,available:ok.length,current:ok.filter(q=>q.asOf===snapshot.marketDate).length};
const filename=await saveSnapshot(snapshot,process.env.SILICA_OUTPUT_DIR||fileURLToPath(new URL('.private/snapshots/',root)));
console.log(`Saved ${filename}; coverage ${ok.length}/${symbols.length}; market date ${snapshot.marketDate}`);
