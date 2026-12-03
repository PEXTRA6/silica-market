import {mkdir, writeFile, readFile, rename} from 'node:fs/promises';
import {join} from 'node:path';
export const dayET = value => new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
export function normalizeBars(rows, now=new Date()) {
  const today=dayET(now), hour=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'2-digit',hourCycle:'h23'}).format(now));
  const byDate=new Map();
  for(const r of rows) {
    const date=r.date||dayET(r.time*1000);
    if(date>today||(date===today&&hour<17)||!Number.isFinite(r.close)||r.close<=0)continue;
    byDate.set(date,{date,open:r.open??null,high:r.high??null,low:r.low??null,close:r.close,volume:r.volume??null});
  }
  return [...byDate.values()].sort((a,b)=>a.date.localeCompare(b.date)).slice(-90);
}
export function returns(bars) {
  const last=bars.at(-1);
  return Object.fromEntries([['1D',1],['1W',5],['1M',21]].map(([key,n])=>[key,last&&bars.length>n?100*(last.close/bars.at(-1-n).close-1):null]));
}
export function validateSnapshot(s) {
  if(s?.schemaVersion!==1||s.kind!=='silica-private-snapshot'||!/^\d{4}-\d{2}-\d{2}T/.test(s.collectedAt)||!s.quotes||Array.isArray(s.quotes))throw Error('Invalid snapshot');
  if(!Object.values(s.quotes).some(q=>q.status==='ok'&&q.bars?.length))throw Error('No usable daily bars; previous archive retained');
  return s;
}
export async function saveSnapshot(s,dir) {
  validateSnapshot(s);await mkdir(dir,{recursive:true});
  // Collection time identifies immutable runs; quote dates remain separate for holidays/stale feeds.
  const name=s.collectedAt.replaceAll(':','-')+'.json';
  await writeFile(join(dir,name),JSON.stringify(s,null,2)+'\n',{flag:'wx'});
  let manifest={schemaVersion:1,snapshots:[]};
  try{manifest=JSON.parse(await readFile(join(dir,'manifest.json'),'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
  manifest.snapshots.push({file:name,collectedAt:s.collectedAt,marketDate:s.marketDate,coverage:s.coverage});
  manifest.snapshots.sort((a,b)=>b.collectedAt.localeCompare(a.collectedAt));
  await writeFile(join(dir,'manifest.tmp'),JSON.stringify(manifest,null,2)+'\n');await rename(join(dir,'manifest.tmp'),join(dir,'manifest.json'));
  return name;
}
