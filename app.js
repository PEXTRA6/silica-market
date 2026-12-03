/* Silica is an original interface. All financial values in this prototype are synthetic. */
(() => {
  'use strict';
  const universe = window.SILICA_UNIVERSE;
  const privateData=window.SilicaSnapshots;
  const snapshotContext=()=>({...state,pool:stocks.filter(s=>state.segment==='all'||s.primarySegment===state.segment),etfs:universe.etfs});
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icons = {
    overview:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chain:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    news:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h3v4H8zM14 11h2M14 15h2M8 18h8"/>',
    options:'<path d="M4 5v14h16M8 14l4-5 4 3 4-7"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="12" r="1"/>',
    macro:'<path d="M3 20h18M5 20V10h3v10M11 20V4h3v16M17 20v-7h3v7"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M7 14h2M12 14h2M7 17h2"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    layout:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M10 3v18M10 12h11"/>',
    etf:'<path d="M4 19V9M10 19V5M16 19v-7M22 19V3M2 21h21"/>',
    insight:'<path d="M9 18h6M10 21h4M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 2H9s0-1-1-2Z"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  };
  const icon = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.overview}</svg>`;
  const translations = {
    yourWorkspace:['你的研究空间','YOUR WORKSPACE'], supplyChain:['AI 产业链','AI SUPPLY CHAIN'], dailyPerspective:['以日为单位，看得更远','A little distance. More clarity.'], dailyDescription:['为复盘而设计的市场观察台','A workspace for daily reflection'], personalWorkspace:['个人工作台','Personal workspace'], searchPlaceholder:['搜索公司、ETF 或产业环节','Search companies, ETFs or segments'], headline:['看见 AI 的每一环。','See every layer of AI.'], subtitle:['从芯片到应用，把市场放回产业的脉络。','From silicon to software. A clearer perspective on the market.'], addPanel:['添加面板','Add panel'], demoBadge:['设计预览','DEMO'], demoNotice:['行情、期权及事件为演示数据，非真实市场信息；股票池来自已整理的 195 家公司。','Prices, options and events are synthetic. The curated universe contains 195 real companies.'], dailySnapshot:['每日快照 · 非实时','DAILY SNAPSHOT · NOT LIVE'], workspaceOverview:['市场总览','Overview'], chainFocus:['产业链视角','Supply chain'], universeCount:['195 家公司 · 8 个环节','195 companies · 8 segments'], resetLayout:['重置布局','Reset layout'], layoutHint:['拖动面板标题调整顺序；使用右下角手柄调整宽度。也可使用标题上的移动和宽度按钮。','Drag panel headers to reorder. Drag the bottom-right handle to resize, or use the move and width buttons.'], footerTagline:['保持好奇，形成自己的判断。','Stay curious. Find your own perspective.'], footerStatus:['交互原型 · 演示数据 · 布局保存在此浏览器','Interactive prototype · Synthetic data · Layout saved locally'], searchHelp:['搜索代码、公司名称或 SEG1–SEG8','Search tickers, company names or SEG1–SEG8'], close:['关闭','Close'], yourPanels:['你的面板','Your panels'], panelDescription:['选择你希望留在工作台上的内容。','Choose what belongs in your workspace.'], overview:['市场总览','Overview'], chain:['产业地图','Supply chain'], news:['AI 新闻','AI news'], options:['期权观察','Options'], macro:['宏观环境','Macro'], calendar:['事件日历','Calendar'], heatmap:['AI 产业地图','AI landscape'], insight:['今日脉络','The daily lens'], etf:['ETF 观察','ETF watch'], newsTitle:['AI 新闻与研究','AI news & research'], optionsTitle:['AI 期权链','AI options chain'], macroTitle:['宏观温度','Macro pulse'], calendarTitle:['关注日历','On the calendar'], snapshot:['收盘快照','Closing snapshot'], sample:['演示数据','Sample data'], allAI:['AI 产业链','AI universe'], allMarket:['全市场示意','Market sample'], capSize:['市值面积','Cap weighted'], equalSize:['等面积','Equal size'], gain:['上涨','Advancers'], breadth:['上涨家数占比','Advancing companies'], leader:['领先环节','Leading segment'], sampleCap:['面积为演示市值，非实际市值','Area uses synthetic caps, not actual market caps'], sampleEqual:['等面积展示，不代表市值','Equal areas, not market capitalization'], symbol:['标的','Symbol'], price:['价格','Price'], change:['涨跌幅','Change'], trend:['走势','Trend'], all:['全部','All'], seeAll:['查看全部','View all'], noResults:['没有匹配的结果','No matching results'], sampleNote:['当前为界面原型。价格、涨跌和图表均为模拟值，不可用于复盘真实市场。','This is an interface prototype. Prices, returns and charts are synthetic, not a record of actual markets.'], layoutSaved:['布局已保存','Layout saved'], layoutReset:['已恢复默认布局','Default layout restored'], editLayout:['调整布局','Edit layout'], defaultLayout:['默认布局','Default layout'], focusOptions:['查看期权示例','View sample options'], focusSegment:['查看所属环节','View segment'], noPanels:['工作台暂时没有面板','No panels in your workspace'], underlying:['标的','Underlying'], calls:['看涨','Calls'], puts:['看跌','Puts'], strike:['行权价','Strike'], volume:['成交量','Volume'], oi:['未平仓','Open interest'], iv:['隐含波动率','Implied volatility'], putCall:['看跌／看涨成交量','Put/call volume'], optionsCaveat:['模拟合约与数值；不代表该标的实际挂牌期权。','Synthetic contracts and values; not a verified listed chain.'], calendarCaveat:['日期随所选快照演示变化；下列事件并非真实发布日程。','Dates follow the sample snapshot; events are not actual scheduled releases.'], newsCaveat:['研究主题示例，非当天新闻','Illustrative research topics, not current news'], articles:['主题','topics'], primary:['主分类','Primary segment'], labels:['关联标签','Related tags'], library:['观察池','Universe'], sizeUnknown:['市值待接入','Market cap pending'], universeNote:['名单已核对上市代码；实际市值、期权与日快照尚未接入。','Listing symbols were checked; market caps, options and daily snapshots are not connected yet.'], remove:['移除面板','Remove panel'], earlier:['前移','Move earlier'], later:['后移','Move later'], width:['切换宽度','Change width'], date:['复盘日期','Snapshot date'], institution:['机构与权重','Institutional weights'], reading:['阅读研究示例','Read research example'], settings:['关于工作台','About this workspace'], restore:['恢复全部面板','Restore panels'], newsSource:['研究笔记 · 示例','Research note · sample'], outline:['研究提纲','Research outline'], sampleOnly:['以下内容仅用于预览信息结构，不构成市场事实或投资判断。','The following content illustrates the information structure; it is not market reporting or an investment conclusion.'], sources:['数据接入状态','Data connection status'], latest:['最新快照','Latest snapshot'], totalPool:['完整观察池','Full universe'], optionUnknown:['期权可用性待核验','Options availability unverified'], factSheet:['公司档案','Company profile'], periodNote:['所选周期的模拟涨跌','Synthetic return for selected period'], capUnknown:['演示市值权重','Synthetic size weights'], resetPrompt:['恢复默认面板和排列？当前自定义布局将被替换。','Restore default panels and order? Your current custom layout will be replaced.']
  };
  const defaults = [{id:'heatmap',width:8},{id:'insight',width:4},{id:'etf',width:8},{id:'macro',width:4},{id:'news',width:4},{id:'options',width:4},{id:'calendar',width:4}];
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem('silica-workspace-v1') || '{}') || {}; } catch {}
  const panelIds = defaults.map(p=>p.id);
  const savedPanels = Array.isArray(stored.panels) ? stored.panels.filter((p,i,a)=>p && panelIds.includes(p.id) && [4,8,12].includes(p.width) && a.findIndex(q=>q?.id===p.id)===i) : null;
  const state = {lang:stored.lang==='en'?'en':'zh',date:'2026-12-01',panels:savedPanels??structuredClone(defaults),segment:'all',period:'1D',scope:'ai',equal:false,editing:false,activeNav:'overview',optionSymbol:'NVDA',expiry:'near',etfExpanded:false};
  const tr = key => (translations[key] || [key,key])[state.lang === 'en' ? 1 : 0];
  const bi = (zh,en) => state.lang === 'en' ? en : zh;
  const save = () => { try {localStorage.setItem('silica-workspace-v1',JSON.stringify({lang:state.lang,panels:state.panels}));} catch {toast(bi('浏览器未允许保存布局','Browser storage is unavailable'));} };
  const colors = ['#8bacc5','#b9a4d0','#9cb9b2','#a1afd0','#c0b297','#95bba5','#88a8ca','#b3a5c3'];
  const shortSegments = [['芯片与设计','Chips & design'],['半导体设备','Chip equipment'],['代工与存储','Foundry & memory'],['网络与光通信','Network & optical'],['服务器与硬件','Servers & hardware'],['电力与数据中心','Power & data centers'],['云平台','Cloud platforms'],['软件与应用','Software & apps']];
  const segmentName = id => id==='all'?tr('allAI'):shortSegments[Number(id.replace('SEG',''))-1]?.[state.lang==='en'?1:0] || id;
  const names = {NVDA:'NVIDIA',AMD:'AMD',AVGO:'Broadcom',MSFT:'Microsoft',AMZN:'Amazon',GOOGL:'Alphabet',META:'Meta',TSM:'TSMC',ASML:'ASML',ORCL:'Oracle',MU:'Micron',VRT:'Vertiv',PLTR:'Palantir',ANET:'Arista',ARM:'Arm',MRVL:'Marvell',CRWV:'CoreWeave',NBIS:'Nebius',SMCI:'Supermicro',SNOW:'Snowflake',NET:'Cloudflare',IBM:'IBM',ETN:'Eaton',DELL:'Dell',P:'Everpure',SPY:'S&P 500',QQQ:'Nasdaq 100',SMH:'Semiconductors',IWM:'Russell 2000'};
  const shortName = stock => names[stock.symbol] || stock.listing.officialName.split(/ - | Common| Ordinary| Class| American| Sponsored/)[0].replace(/,? Inc\.?$| Corporation$| Incorporated$| Holdings?$/g,'');
  const stocks = universe.stocks;
  const bySymbol = new Map(stocks.map(s=>[s.symbol,s]));
  const etfBySymbol = new Map(universe.etfs.map(s=>[s.symbol,s]));
  const hash = str => [...str].reduce((n,c)=>(Math.imul(n,31)+c.charCodeAt(0))>>>0,13);
  const unit = key => (hash(key)%10000)/10000;
  const pct = (symbol, period=state.period) => {
    const overrides = {NVDA:2.84,MSFT:.76,AMZN:1.23,GOOGL:1.62,AVGO:2.15,META:-.48,TSM:1.36,AMD:3.12,ASML:-.82,ORCL:.94,PLTR:2.41,SPY:.62,QQQ:1.18,SMH:2.06,IWM:-.34};
    const base = overrides[symbol] ?? (unit(symbol+'daily')*6-2.3);
    const dateShift = state.date==='2026-12-01'?0: (unit(symbol+state.date)*3.8-1.9);
    return (base+dateShift)*(period==='1W'?2.1:period==='1M'?3.4:1);
  };
  const price = symbol => {
    const baseline = {NVDA:182.64,MSFT:486.32,AMZN:231.68,GOOGL:208.43,SPY:612.45,QQQ:538.26,SMH:286.14,IWM:224.82,SOXX:241.18,AIQ:42.76,SKYY:121.34,IGV:104.52,DTCR:19.84,GRID:126.37};
    return (baseline[symbol]??(35+unit(symbol+'price')*380))*(1+(state.date==='2026-12-01'?0:unit(state.date+symbol)*.06-.03));
  };
  const percent = n => `${n>=0?'+':''}${n.toFixed(2)}%`;
  const tone = n => n>=0?'positive':'negative';
  const caps = {NVDA:3400,MSFT:3100,AMZN:2100,GOOGL:2300,META:1600,AVGO:1150,TSM:900,ORCL:650,ASML:380,AMD:340,MU:190,PLTR:240,ARM:170,ANET:160,IBM:250};
  const mockCap = symbol => caps[symbol]??(5+unit(symbol+'cap')**2*95);
  const samplePoints = (key,count=24) => Array.from({length:count},(_,i)=>42+(unit(key+i)-.5)*17+Math.sin(i*.8)*5+i*(pct(key)>0?-.7:.6));
  const spark = (key,width=100,height=35, fill=false) => {
    const pts = samplePoints(key+state.date), min=Math.min(...pts)-4,max=Math.max(...pts)+4;
    const points=pts.map((v,i)=>`${(i/(pts.length-1)*width).toFixed(2)},${((v-min)/(max-min)*(height-7)+3).toFixed(2)}`).join(' ');
    const color=pct(key)>=0?'#8bb7aa':'#cda0a8';
    return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" preserveAspectRatio="none">${fill?`<polygon points="0,${height} ${points} ${width},${height}" fill="${color}" opacity=".09"/>`:''}<polyline points="${points}" stroke="${color}" fill="none" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
  };
  let toastTimer;
  function toast(message) { $('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),2300); }
  function renderStatic() {
    document.documentElement.lang=state.lang==='en'?'en':'zh-CN'; document.title=bi('Silica — AI 市场观察','Silica — AI Market Observatory');
    $$('[data-i18n]').forEach(e=>e.textContent=tr(e.dataset.i18n));
    $('#lang-zh').classList.toggle('selected',state.lang==='zh'); $('#lang-en').classList.toggle('selected',state.lang==='en');
    $('#lang-zh').setAttribute('aria-pressed',state.lang==='zh');$('#lang-en').setAttribute('aria-pressed',state.lang==='en');
    $('#layout-button').innerHTML=icon('layout',18);$('#layout-button').setAttribute('aria-label',tr('editLayout'));$('#layout-button').title=tr('editLayout');
    $('#layout-button').setAttribute('aria-pressed',state.editing);
    $('#search-icon').innerHTML=icon('search',14);$('#dialog-search-icon').innerHTML=icon('search',19);$('#calendar-icon').innerHTML=icon('calendar',14);$('#daily-icon').innerHTML=icon('clock',17);
    $('#global-search').placeholder=tr('searchPlaceholder');$('#global-search').setAttribute('aria-label',tr('searchPlaceholder'));$('#snapshot-date').setAttribute('aria-label',tr('date'));
    $$('[data-close]').forEach(e=>e.setAttribute('aria-label',tr('close')));
    $('#navigation').innerHTML=['overview','chain','news','options','macro','calendar'].map(n=>`<button class="nav-button ${state.activeNav===n?'active':''}" data-nav="${n}" title="${tr(n)}">${icon(n)}<span>${tr(n)}</span>${n==='overview'?'<span class="nav-count">⌘ 1</span>':''}</button>`).join('');
    $('#segment-nav').innerHTML=universe.segments.map((s,i)=>`<button class="segment-nav-item ${state.segment===s.id?'active':''}" data-segment="${s.id}" title="${s.label[state.lang]}"><span class="segment-dot" style="--segment-color:${colors[i]}"></span><span>${segmentName(s.id)}</span><small>${s.primaryCount}</small></button>`).join('');
    $('#breadcrumb-title').textContent=tr(state.activeNav==='chain'?'chain':'overview');
    $('#overview-tab').classList.toggle('active',state.segment==='all');$('#chain-tab').classList.toggle('active',state.segment!=='all');
    document.body.classList.toggle('edit-layout',state.editing);$('#layout-instruction').hidden=!state.editing;
  }
  function renderIndices() {
    if(privateData.active){$('#index-strip').innerHTML=privateData.indices(snapshotContext());return;}
    $('#index-strip').innerHTML=['SPY','QQQ','SMH','IWM'].map((s,i)=>`<button class="index-card" data-stock="${s}"><div class="index-card-top"><span class="index-symbol">${s}</span><span>${[bi('标普 500','S&P 500'),bi('纳斯达克 100','Nasdaq 100'),bi('半导体','Semiconductors'),bi('罗素 2000','Russell 2000')][i]}</span></div><div class="index-card-bottom"><div><div class="index-price">${price(s).toFixed(2)}</div><div class="index-change ${tone(pct(s,'1D'))}">${percent(pct(s,'1D'))} <span style="font-size:9px;opacity:.55;margin-left:4px">1D</span></div></div><div class="index-spark">${spark(s)}</div></div></button>`).join('');
  }
  const panelMeta = {heatmap:['heatmap','chain','AI SUPPLY CHAIN'],insight:['insight','insight','MARKET CONTEXT'],etf:['etf','etf','THEMATIC & BENCHMARK'],macro:['macroTitle','macro','RATES & RISK'],news:['newsTitle','news','SIGNAL OVER NOISE'],options:['optionsTitle','options','DERIVATIVES'],calendar:['calendarTitle','calendar','WHAT TO WATCH']};
  function panelHTML(p) {
    const [title,ic,kicker]=panelMeta[p.id];
    return `<section class="panel ${p.id==='insight'?'insight-panel':''}" id="panel-${p.id}" data-panel="${p.id}" data-width="${p.width}" aria-label="${tr(title)}"><header class="panel-header" draggable="${state.editing}" data-drag="${p.id}"><div class="panel-title"><span class="panel-title-icon">${icon(ic)}</span><div><h2>${tr(title)}</h2><div class="panel-kicker">${kicker}</div></div></div><div class="panel-header-right"><div class="panel-controls"><button data-move="${p.id}" data-direction="-1" aria-label="${tr('earlier')}" title="${tr('earlier')}">←</button><button data-move="${p.id}" data-direction="1" aria-label="${tr('later')}" title="${tr('later')}">→</button><button data-width="${p.id}" aria-label="${tr('width')}" title="${tr('width')}">↔</button><button data-remove="${p.id}" aria-label="${tr('remove')}" title="${tr('remove')}">×</button></div><span class="tag">${p.id==='heatmap'?`${privateData.active?privateData.coverage(snapshotContext()):treeStocks().length} ${bi('家公司','stocks')}`:privateData.active?privateData.tag(state):tr('sample')}</span></div></header><div class="panel-body">${panelBody(p.id)}</div><button class="resize-handle" data-resize="${p.id}" aria-label="${tr('width')}" title="${tr('width')}">⌟</button></section>`;
  }
  function panelBody(id) {
    if(privateData.active)return privateData.panel(id,snapshotContext());
    if(id==='heatmap')return heatmapHTML();
    if(id==='insight')return insightHTML();
    if(id==='etf')return etfHTML();
    if(id==='macro')return macroHTML();
    if(id==='news')return newsHTML();
    if(id==='options')return optionsHTML();
    return calendarHTML();
  }
  function renderPanels() {
    $('#workspace-grid').innerHTML=state.panels.map(panelHTML).join('')||`<div class="panel-empty">${tr('noPanels')}<button class="primary-button" id="restore-panels">${tr('restore')}</button></div>`;
    drawHeatmap();bindPanelDragging();
  }
  function render() {renderStatic();privateData.sync(state);renderIndices();renderPanels();}
  const treeStocks = () => {
    if(state.scope==='market') return ['NVDA','MSFT','AAPL','AMZN','GOOGL','META','AVGO','TSM','JPM','BRK.B','LLY','WMT','XOM','V','JNJ','UNH','COST','HD','PG','MA'].map(symbol=>bySymbol.get(symbol)||{symbol,primarySegment:null});
    return stocks.filter(s=>state.segment==='all'||s.primarySegment===state.segment);
  };
  function heatmapHTML() {
    return `<div class="heatmap-controls"><div class="segmented"><button data-scope="ai" class="${state.scope==='ai'?'active':''}">${tr('allAI')}</button><button data-scope="market" class="${state.scope==='market'?'active':''}">${tr('allMarket')}</button></div><div class="period-group">${['1D','1W','1M'].map(p=>`<button data-period="${p}" class="${state.period===p?'active':''}">${p}</button>`).join('')}</div></div><div class="heatmap-main" id="heatmap-canvas" aria-label="${tr('heatmap')} · ${tr('sample')}"></div><div class="heatmap-bottom"><button class="text-button" id="toggle-size">${state.equal?tr('equalSize'):tr('capSize')} ⌄</button><div class="legend"><span>−3%</span><div class="legend-scale">${['#d9b9bd','#e8d4d7','#f0e9eb','#e9efed','#cee0da','#a1c8ba','#7aaf9d'].map(c=>`<i style="background:${c}"></i>`).join('')}</div><span>+3%</span></div><span>${state.period} · ${tr('sample')}</span></div><div class="heatmap-segments"><button class="segment-pill ${state.segment==='all'?'active':''}" data-segment="all">${tr('all')}</button>${universe.segments.map(s=>`<button class="segment-pill ${state.segment===s.id?'active':''}" data-segment="${s.id}" title="${segmentName(s.id)}">${s.id}</button>`).join('')}</div><div class="panel-caption"><span>${state.equal?tr('sampleEqual'):tr('sampleCap')}</span><button class="text-button" id="universe-button">${tr('totalPool')}</button></div>`;
  }
  function treemap(items,x,y,w,h) {
    if(!items.length)return [];
    if(items.length===1)return [{...items[0],x,y,w,h}];
    const total=items.reduce((s,i)=>s+i.weight,0);let sum=0,index=0;
    for(let i=0;i<items.length-1;i++){sum+=items[i].weight;index=i+1;if(sum>=total/2)break;}
    const ratio=sum/total;
    return w>=h?[...treemap(items.slice(0,index),x,y,w*ratio,h),...treemap(items.slice(index),x+w*ratio,y,w*(1-ratio),h)]:[...treemap(items.slice(0,index),x,y,w,h*ratio),...treemap(items.slice(index),x,y+h*ratio,w,h*(1-ratio))];
  }
  let resizeObserver, observedHeatmap;
  function drawHeatmap() {
    const el=$('#heatmap-canvas');if(!el)return;
    if(privateData.active){privateData.draw(snapshotContext(),treemap);if(observedHeatmap!==el){resizeObserver?.disconnect();resizeObserver=new ResizeObserver(()=>requestAnimationFrame(drawHeatmap));resizeObserver.observe(el);observedHeatmap=el;}return;}
    const width=el.clientWidth,height=el.clientHeight;
    if(!width)return;
    const items=treeStocks().map(s=>({...s,weight:state.equal?1:mockCap(s.symbol)})).sort((a,b)=>b.weight-a.weight);
    const tiles=treemap(items,0,0,width,height);
    el.innerHTML=tiles.map(t=>{
      const v=pct(t.symbol),strength=Math.min(Math.abs(v)/4,1), bg=v>=0?`hsl(155 23% ${91-strength*23}%)`:`hsl(350 23% ${94-strength*15}%)`;
      const area=t.w*t.h,cls=t.w<29||t.h<17?'unlabeled':area>17000?'big':area<1200?'tiny':area<3200?'small':'';
      return `<button class="heat-tile ${cls}" data-stock="${t.symbol}" style="left:${t.x}px;top:${t.y}px;width:${t.w}px;height:${t.h}px;background:${bg};color:${v>=0?'#325f53':'#875d65'}" title="${t.symbol} · ${percent(v)} · ${tr('sample')}" aria-label="${t.symbol} ${percent(v)} ${tr('sample')}"><strong>${t.symbol}</strong><span class="tile-change">${percent(v)}</span>${area>8000?`<span class="tile-name">${names[t.symbol]||''}</span>`:''}</button>`;
    }).join('');
    if(observedHeatmap!==el){resizeObserver?.disconnect();resizeObserver=new ResizeObserver(()=>requestAnimationFrame(drawHeatmap));resizeObserver.observe(el);observedHeatmap=el;}
  }
  function insightHTML() {
    const pool=stocks.filter(s=>state.segment==='all'||s.primarySegment===state.segment),up=pool.filter(s=>pct(s.symbol)>0).length;
    return `<div class="insight-lead"><div class="insight-label">${bi('演示研究框架','SAMPLE RESEARCH FRAMEWORK')}</div><h3>${bi('不只看涨跌，<br>也看力量的传导。','Beyond the move.<br>Follow the connections.')}</h3><p>${bi('算力、连接与能源，如何一起影响 AI 的下一段增长？从八个环节寻找线索。','How do compute, connectivity and energy shape the next phase of AI? Follow the eight layers.')}</p></div><div class="insight-stat"><div>${tr('breadth')}</div><strong class="positive">${Math.round(up/pool.length*100)}<span style="font-size:10px">%</span></strong></div><div class="insight-stat"><div>${bi('观察公司','Companies in view')}</div><strong>${pool.length}<span style="font-size:10px;color:#a4aebb;margin-left:5px">/ 195</span></strong></div><div class="insight-stat"><div>${bi('示例强度分布','Sample strength')}</div><div class="mini-bars">${Array.from({length:12},(_,i)=>`<i style="height:${8+unit(state.date+i)*18}px"></i>`).join('')}</div></div><div class="insight-foot">${bi('所有涨跌统计基于模拟值。正式版将保留每日快照，用来对照你当时的判断。','All return statistics use synthetic values. Daily snapshots will let you revisit your thinking over time.')}</div>`;
  }
  const etfDescriptions={SMH:['半导体产业','Semiconductors'],SOXX:['半导体产业','Semiconductors'],AIQ:['人工智能与科技','AI & technology'],SKYY:['云计算','Cloud computing'],IGV:['软件行业','Software'],DTCR:['数据中心与基础设施','Digital infrastructure'],SPY:['标普500','S&P 500'],QQQ:['纳斯达克100','Nasdaq 100'],IWM:['小型股对照','Small-cap benchmark'],RSP:['标普500等权','Equal weight'],XSD:['半导体广度','Semiconductor breadth'],BOTZ:['机器人与AI','Robotics & AI'],WCLD:['云软件','Cloud software'],GRID:['智能电网','Smart grid'],XLU:['公用事业','Utilities']};
  function etfHTML() {
    const list=state.etfExpanded?universe.etfs.map(f=>f.symbol):['SMH','SOXX','AIQ','SKYY','IGV','DTCR'];
    return `<table class="etf-table"><thead><tr><th>${tr('symbol')}</th><th>${tr('price')} · USD</th><th>1D</th><th>${tr('trend')}</th></tr></thead><tbody>${list.map(s=>`<tr><td><button class="table-row-button" data-stock="${s}"><div class="etf-symbol"><span class="etf-monogram">${s.slice(0,2)}</span><span>${s}<div class="etf-name">${etfDescriptions[s][state.lang==='en'?1:0]}</div></span></div></button></td><td>${price(s).toFixed(2)}</td><td class="${tone(pct(s,'1D'))}">${percent(pct(s,'1D'))}</td><td><span class="table-spark">${spark(s)}</span></td></tr>`).join('')}</tbody></table><div class="panel-caption"><span>${tr('sample')} · ${tr('snapshot')}</span><button class="text-button" id="expand-etfs">${state.etfExpanded?bi('收起','Show less'):tr('seeAll')+' 15'}</button></div>`;
  }
  function macroHTML() {
    const shift=state.date==='2026-12-01'?0:state.date==='2026-11-30'?.04:-.03;
    return `<div class="macro-label"><span>${bi('美国国债收益率曲线','US Treasury yield curve')}</span><span>10Y</span></div><div class="macro-number"><strong>${(4.18+shift).toFixed(2)}<span style="font-size:18px">%</span></strong><span class="positive">−3 bp</span><span style="margin-left:auto;font-size:9px;color:#a8b3c0">${tr('sample')}</span></div><div class="yield-chart"><svg viewBox="0 0 300 110" preserveAspectRatio="none" role="img" aria-label="${tr('sample')} US Treasury yield curve"><defs><linearGradient id="yield-fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8caed2" stop-opacity=".17"/><stop offset="1" stop-color="#8caed2" stop-opacity="0"/></linearGradient></defs><path d="M0 25h300M0 58h300M0 90h300" stroke="#f0f3f7" stroke-dasharray="3 4"/><path d="M0 20C38 24 57 70 95 72S141 62 175 54S246 25 300 14" stroke="#dce3ec" fill="none" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M0 30C36 34 53 79 95 80S147 71 175 61S249 35 300 23V110H0Z" fill="url(#yield-fill)"/><path d="M0 30C36 34 53 79 95 80S147 71 175 61S249 35 300 23" stroke="#8baaca" fill="none" stroke-width="2"/></svg></div><div class="yield-labels"><span>3M</span><span>1Y</span><span>2Y</span><span>5Y</span><span>10Y</span><span>30Y</span></div><div class="macro-divider"></div>${[['VIX',bi('波动率','Volatility'),(16.42+shift*10).toFixed(2),'−0.68'],['DXY',bi('美元指数','US dollar'),(103.78+shift*5).toFixed(2),'−0.12%'],['10Y',bi('实际利率','Real yield'),(1.84+shift).toFixed(2)+'%','−2 bp']].map(([s,n,v,c])=>`<div class="macro-row"><span><span style="font-size:10px;color:#5c728e;margin-right:8px">${s}</span>${n}</span><span><strong>${v}</strong><small class="positive">${c}</small></span></div>`).join('')}<div class="panel-caption"><span>${bi('曲线仅为形态示例','Curve shape is illustrative only')}</span></div>`;
  }
  const articles=[
    {seg:'SEG1',symbols:'NVDA · AMD · AVGO',zh:'算力扩张之后，观察芯片需求如何传导至整条产业链',en:'After compute expansion: tracing chip demand through the supply chain',bodyZh:'关注芯片出货、先进封装产能与客户资本开支之间的关系。复盘时可对比芯片设计、代工与设备环节的相对表现，并区分已经披露的数据与市场预期。',bodyEn:'Compare chip shipments, advanced packaging capacity and customer capital expenditure. Review relative performance across design, foundry and equipment, separating disclosed facts from expectations.'},
    {seg:'SEG6',symbols:'VRT · ETN · CEG',zh:'从电力到散热：数据中心建设的下一组观察指标',en:'From power to cooling: a framework for the data center buildout',bodyZh:'将供电、冷却设备、工程建设与运营商分开观察。记录订单、积压订单、资本开支与项目投产时间，避免只用“AI概念”解释所有价格变化。',bodyEn:'Separate power supply, cooling, construction and operators. Track orders, backlog, capital spending and commissioning dates instead of attributing every price move to AI.'},
    {seg:'SEG7',symbols:'MSFT · AMZN · GOOGL',zh:'云端投入与软件变现，如何放在同一张复盘表上',en:'Connecting cloud investment with software monetization',bodyZh:'对照云平台投入与软件应用收入的变化。为每条观察记录对应数据来源和报告期间，保留当时的判断，下一次财报后再回看。',bodyEn:'Compare cloud investment with application revenue. Attach a source and reporting period to every observation, then revisit the original thesis after the next report.'},
  ];
  function newsHTML() {
    const filtered=state.segment==='all'?articles:articles.filter(a=>a.seg===state.segment);
    const items=filtered.length?filtered:articles.slice(0,2);
    return `${items.map((a)=>`<button class="news-item" data-article="${articles.indexOf(a)}"><div class="news-meta"><span class="news-tag">${segmentName(a.seg)}</span><span>${bi('研究示例','SAMPLE')}</span></div><h3>${state.lang==='en'?a.en:a.zh}</h3><div class="news-bottom"><span>${a.symbols}</span><span>${bi('阅读','Read')} ↗</span></div></button>`).join('')}<div class="panel-caption"><span>${tr('newsCaveat')}</span></div>`;
  }
  function optionsHTML() {
    const expiryDate = new Date(state.date+'T12:00:00Z');expiryDate.setUTCDate(expiryDate.getUTCDate()+(state.expiry==='near'?17:45));
    const strike=Math.round(price(state.optionSymbol)/5)*5;
    const rows=Array.from({length:5},(_,i)=>({strike:strike+(i-2)*5,call:Math.max(.25,12-i*2.1+unit(state.optionSymbol+state.date+i)*2),put:Math.max(.25,2+i*2.2+unit(state.optionSymbol+state.expiry+i)*2)}));
    return `<div class="options-top"><select class="small-select" id="option-symbol" aria-label="${tr('underlying')}">${[...new Set(['NVDA','AMD','AVGO','MSFT','AMZN','GOOGL','META','PLTR',state.optionSymbol])].map(s=>`<option ${s===state.optionSymbol?'selected':''}>${s}</option>`).join('')}</select><select class="small-select" id="option-expiry" aria-label="${bi('到期日示例','Sample expiry')}"><option value="near" ${state.expiry==='near'?'selected':''}>${bi('近月示例','Near month')}</option><option value="next" ${state.expiry==='next'?'selected':''}>${bi('次月示例','Next month')}</option></select></div><div class="options-summary"><div><small>${tr('iv')}</small><strong>${(40+unit(state.optionSymbol+state.date+state.expiry)*25).toFixed(1)}%</strong></div><div><small>${tr('putCall')}</small><strong>${(.5+unit(state.optionSymbol+state.date)*.7).toFixed(2)}</strong></div></div><table class="option-table"><thead><tr><th>${tr('calls')}</th><th>${tr('oi')}</th><th>${tr('strike')}</th><th>${tr('oi')}</th><th>${tr('puts')}</th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${r.call.toFixed(2)}</td><td>${(1+unit(state.optionSymbol+state.expiry+i)*12).toFixed(1)}k</td><td>${r.strike}</td><td>${(1+unit(state.optionSymbol+'put'+state.expiry+i)*10).toFixed(1)}k</td><td>${r.put.toFixed(2)}</td></tr>`).join('')}</tbody></table><div class="panel-caption"><span>${bi('示例到期','Sample expiry')} ${expiryDate.toISOString().slice(0,10)}</span></div><div class="insight-foot">${tr('optionsCaveat')}</div>`;
  }
  function calendarHTML() {
    const next=new Date(state.date+'T12:00:00Z');next.setUTCDate(next.getUTCDate()+1);
    return `<div class="calendar-date">${next.toLocaleDateString(state.lang==='en'?'en-US':'zh-CN',{month:'long',day:'numeric',weekday:'short',timeZone:'UTC'})} <span style="font-weight:400;color:#a8b4c1">· ET · ${tr('sample')}</span></div>${[[bi('美国就业数据观察','US employment watch'),'08:30',bi('宏观','Macro'),bi('前值／预期／实际：待接入','Previous / forecast / actual: pending'),''],[bi('AI 产业链财报观察','AI earnings watch'),'16:05',bi('财报','Earnings'),bi('关注公司业绩与资本开支指引','Review earnings and capex guidance'),'earnings'],[bi('云平台与软件研究','Cloud & software review'),'16:30',bi('复盘','Review'),bi('对照产业环节相对表现','Compare relative segment performance'),'earnings']].map(([name,time,type,desc,cls])=>`<div class="calendar-event"><div class="event-time">${time}</div><div class="event-line ${cls}"></div><div class="event-info"><strong>${name}</strong><p>${desc}</p></div><span class="event-type">${type}</span></div>`).join('')}<div class="calendar-note">${tr('calendarCaveat')}</div>`;
  }
  function selectSegment(id) {
    state.segment=id;state.scope='ai';state.activeNav=id==='all'?'overview':'chain';ensurePanel('heatmap');render();focusPanel('heatmap');
  }
  function ensurePanel(id) {if(!state.panels.some(p=>p.id===id)){state.panels.push({...defaults.find(p=>p.id===id)});save();}}
  function focusPanel(id) {const e=$(`#panel-${id}`);if(e){e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});e.classList.remove('focus-ring');void e.offsetWidth;e.classList.add('focus-ring');}}
  function openDialog(id) {const d=$('#'+id);if(!d.open)d.showModal();}
  function showStock(symbol) {
    const stock=bySymbol.get(symbol),etf=etfBySymbol.get(symbol),name=stock?shortName(stock):etf?etf.label[state.lang]:symbol;
    if(privateData.active){$('#detail-content').innerHTML=privateData.detail(symbol,{...state,name,segment:stock?.primarySegment,tags:stock?.tags});openDialog('detail-dialog');return;}
    $('#detail-content').innerHTML=`<div class="detail-symbol">${esc(symbol)} <span style="color:#a1afbf">/ ${etf?'ETF':tr('factSheet')}</span></div><h2>${esc(name)}</h2><p>${stock?`${stock.primarySegment} · ${segmentName(stock.primarySegment)}`:etf?etf.listing.exchange:tr('allMarket')}</p><div class="detail-tags">${stock?stock.tags.slice(0,7).map(t=>`<span>${esc(t.replaceAll('-',' '))}</span>`).join(''):`<span>${tr('sample')}</span>`}</div><div class="detail-price">$${price(symbol).toFixed(2)} <span class="${tone(pct(symbol))}" style="font-size:15px;letter-spacing:0">${percent(pct(symbol))}</span></div><div class="detail-chart">${spark(symbol,500,100,true)}</div><div class="detail-note">${tr('sampleNote')}<br>${tr('sizeUnknown')} · ${tr('optionUnknown')}</div><div class="detail-actions">${stock?`<button data-detail-segment="${stock.primarySegment}">${tr('focusSegment')}</button><button data-detail-options="${symbol}">${tr('focusOptions')}</button>`:''}</div>`;
    openDialog('detail-dialog');
  }
  function showArticle(index) {
    const a=articles[index];if(!a)return;
    $('#detail-content').innerHTML=`<div class="detail-symbol">${tr('outline')} / ${a.seg}</div><h2 style="font-size:24px;line-height:1.6">${state.lang==='en'?a.en:a.zh}</h2><div class="detail-tags">${a.symbols.split(' · ').map(s=>`<span>${s}</span>`).join('')}</div><p>${state.lang==='en'?a.bodyEn:a.bodyZh}</p><div class="detail-note">${tr('sampleOnly')}</div>`;openDialog('detail-dialog');
  }
  const aliases={英伟达:'NVDA',英特尔:'INTC',微软:'MSFT',亚马逊:'AMZN',谷歌:'GOOGL',博通:'AVGO',台积电:'TSM',美光:'MU',苹果:'AAPL',阿里:'BABA',百度:'BIDU',甲骨文:'ORCL',海力士:'SKHY',PSTG:'P',Modine:'MOD'};
  function searchResults(query='',showAll=false) {
    const q=query.trim().toLowerCase();const alias=Object.entries(aliases).find(([k])=>k.toLowerCase()===q)?.[1];
    const items=[...stocks,...universe.etfs];
    let matches=q?items.filter(s=>s.symbol===alias||s.symbol.toLowerCase().includes(q)||s.listing.officialName.toLowerCase().includes(q)||s.primarySegment?.toLowerCase()===q||s.primarySegment&&universe.segments.find(g=>g.id===s.primarySegment).label[state.lang].toLowerCase().includes(q)) : showAll?items:['NVDA','MSFT','AMD','AVGO','TSM','VRT','SMH','QQQ'].map(s=>bySymbol.get(s)||etfBySymbol.get(s));
    matches=matches.sort((a,b)=>Number(b.symbol.toLowerCase()===q)-Number(a.symbol.toLowerCase()===q));
    const matchingSegments=q?universe.segments.filter(s=>s.id.toLowerCase().includes(q)||s.label.zh.includes(q)||s.label.en.toLowerCase().includes(q)):[];
    $('#search-results').innerHTML=matchingSegments.map(s=>`<button class="search-result" data-search-segment="${s.id}"><strong>${s.id}</strong><span>${s.label[state.lang]}</span><small>${s.primaryCount} ${bi('家公司','companies')}</small></button>`).join('')+matches.slice(0,showAll?items.length:60).map(s=>`<button class="search-result" data-search-stock="${s.symbol}"><strong>${s.symbol}</strong><span>${esc(s.primarySegment?shortName(s):s.label[state.lang])}</span><small>${s.primarySegment||'ETF'}</small></button>`).join('')||`<div class="panel-empty">${tr('noResults')}</div>`;
  }
  function showSearch(query='',showAll=false) {$('#global-search').value=query;searchResults(query,showAll);openDialog('search-dialog');$('#global-search').focus();}
  function showPanelPicker() {$('#panel-choices').innerHTML=defaults.map(p=>`<label class="panel-choice">${icon(panelMeta[p.id][1])}<span>${tr(panelMeta[p.id][0])}</span><input type="checkbox" data-toggle-panel="${p.id}" ${state.panels.some(x=>x.id===p.id)?'checked':''}></label>`).join('');openDialog('panel-dialog');}
  function toggleWidth(id,direction=1){const p=state.panels.find(p=>p.id===id);if(!p)return;const sizes=[4,8,12];p.width=sizes[(sizes.indexOf(p.width)+direction+3)%3];save();renderPanels();}
  function movePanel(id,delta){const i=state.panels.findIndex(p=>p.id===id),j=i+delta;if(j<0||j>=state.panels.length)return;[state.panels[i],state.panels[j]]=[state.panels[j],state.panels[i]];save();renderPanels();}
  let dragged;
  function bindPanelDragging(){
    $$('[data-drag]').forEach(header=>{header.addEventListener('dragstart',e=>{if(!state.editing||e.target.closest('button')){e.preventDefault();return;}dragged=header.dataset.drag;e.dataTransfer.setData('text/plain',dragged);e.dataTransfer.effectAllowed='move';header.closest('.panel').classList.add('dragging');});header.addEventListener('dragend',()=>{dragged=null;$$('.panel').forEach(p=>p.classList.remove('dragging','drag-over'));});});
    $$('.panel').forEach(p=>{p.addEventListener('dragover',e=>{if(state.editing&&dragged&&dragged!==p.dataset.panel){e.preventDefault();p.classList.add('drag-over');}});p.addEventListener('dragleave',e=>{if(!p.contains(e.relatedTarget))p.classList.remove('drag-over');});p.addEventListener('drop',e=>{e.preventDefault();if(!state.editing||!dragged)return;const from=state.panels.findIndex(x=>x.id===dragged),to=state.panels.findIndex(x=>x.id===p.dataset.panel);if(from<0||to<0)return;const [item]=state.panels.splice(from,1);state.panels.splice(to,0,item);dragged=null;save();renderPanels();toast(tr('layoutSaved'));});});
    $$('[data-resize]').forEach(h=>h.addEventListener('pointerdown',e=>{if(!state.editing)return;e.preventDefault();h.setPointerCapture(e.pointerId);const start=e.clientX,id=h.dataset.resize;const up=evt=>{h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',cancel);if(Math.abs(evt.clientX-start)>35){toggleWidth(id,evt.clientX>start?1:-1);toast(tr('layoutSaved'));}};const cancel=()=>{h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',cancel);};h.addEventListener('pointerup',up);h.addEventListener('pointercancel',cancel);}));
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button,a');if(!button)return;
    if(button.dataset.close){$('#'+button.dataset.close).close();return;}
    if(button.id==='lang-zh'||button.id==='lang-en'){state.lang=button.id==='lang-en'?'en':'zh';save();render();return;}
    if(button.dataset.nav){const n=button.dataset.nav;state.activeNav=n;if(n==='overview'){state.segment='all';render();window.scrollTo({top:0,behavior:'smooth'});}else if(n==='chain'){selectSegment('SEG1');}else{ensurePanel(n);render();focusPanel(n);}return;}
    if(button.hasAttribute('data-segment')){selectSegment(button.dataset.segment);return;}
    if(button.dataset.stock){showStock(button.dataset.stock);return;}
    if(button.dataset.searchStock){$('#search-dialog').close();showStock(button.dataset.searchStock);return;}
    if(button.dataset.searchSegment){$('#search-dialog').close();selectSegment(button.dataset.searchSegment);return;}
    if(button.dataset.detailSegment){$('#detail-dialog').close();selectSegment(button.dataset.detailSegment);return;}
    if(button.dataset.detailOptions){state.optionSymbol=button.dataset.detailOptions;$('#detail-dialog').close();ensurePanel('options');render();focusPanel('options');return;}
    if(button.hasAttribute('data-article')){showArticle(Number(button.dataset.article));return;}
    if(button.dataset.scope){state.scope=button.dataset.scope;state.segment='all';render();return;}
    if(button.dataset.period){state.period=button.dataset.period;renderPanels();return;}
    if(button.dataset.move){movePanel(button.dataset.move,Number(button.dataset.direction));return;}
    if(button.hasAttribute('data-width')&&button.tagName==='BUTTON'){toggleWidth(button.dataset.width);return;}
    if(button.dataset.remove){state.panels=state.panels.filter(p=>p.id!==button.dataset.remove);save();renderPanels();return;}
    if(button.id==='search-trigger'){showSearch();return;}
    if(button.id==='add-panel'){showPanelPicker();return;}
    if(button.id==='layout-button'){state.editing=!state.editing;render();return;}
    if(button.id==='reset-layout'){if(window.confirm(tr('resetPrompt'))){state.panels=structuredClone(defaults);save();renderPanels();toast(tr('layoutReset'));}return;}
    if(button.id==='restore-panels'){state.panels=structuredClone(defaults);save();renderPanels();return;}
    if(button.id==='overview-tab'){selectSegment('all');return;}
    if(button.id==='chain-tab'){selectSegment(state.segment==='all'?'SEG1':state.segment);return;}
    if(button.id==='toggle-size'){state.equal=!state.equal;renderPanels();return;}
    if(button.id==='expand-etfs'){state.etfExpanded=!state.etfExpanded;renderPanels();return;}
    if(button.id==='universe-button'){showSearch(state.segment==='all'?'':state.segment,true);return;}
    if(button.id==='about-button'){$('#detail-content').innerHTML=`<div class="detail-symbol">SILICA / MARKET OBSERVATORY</div><h2>${bi('为你的判断，留出空间。','Room for your own perspective.')}</h2><p>${tr('universeNote')}</p><div class="detail-note">${tr('demoNotice')}</div><p>${bi('语言、布局和已导入快照保存在当前浏览器。独立采集脚本及私有仓库工作流负责获取行情，页面不直接轮询行情接口。','Language, layout and imported snapshots stay in this browser. Separate collectors and private workflows fetch data; this page does not poll market providers.')}</p>`;openDialog('detail-dialog');}
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='snapshot-date'){if(privateData.active)privateData.select(e.target.value);else state.date=e.target.value;render();}
    if(e.target.id==='option-symbol'){state.optionSymbol=e.target.value;renderPanels();}
    if(e.target.id==='option-expiry'){state.expiry=e.target.value;renderPanels();}
    if(e.target.dataset.togglePanel){const id=e.target.dataset.togglePanel;if(e.target.checked)ensurePanel(id);else state.panels=state.panels.filter(p=>p.id!==id);save();renderPanels();}
  });
  $('#global-search').addEventListener('input',e=>searchResults(e.target.value));
  $('#global-search').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();$('#search-results button')?.focus();}if(e.key==='Enter')$('#search-results button')?.click();});
  $('#search-results').addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const buttons=$$('button',$('#search-results')),index=buttons.indexOf(document.activeElement);buttons[(index+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();});
  document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$$('dialog[open]').length)showSearch();}if((e.metaKey||e.ctrlKey)&&e.key==='1'){e.preventDefault();state.activeNav='overview';renderStatic();window.scrollTo({top:0,behavior:'smooth'});}});
  $$('dialog').forEach(d=>d.addEventListener('click',e=>{const r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close();}));
  window.addEventListener('silica-snapshots-change',()=>{state.scope='ai';render();});
  render();
})();
