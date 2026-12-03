// Adapted from OpenTerminal (MIT); see adjacent LICENSE. Types removed; empty values corrected.
                                                

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36";
const HEADERS = { "User-Agent": UA, Accept: "application/json", Origin: "https://www.nasdaq.com", Referer: "https://www.nasdaq.com/" };

// Polite concurrency limiter — Nasdaq's public API has no documented limit,
// but we stay gentle to avoid tripping bot-detection under bursty load.
const MAX_CONCURRENT = 6;
let active = 0;
const waiters                    = [];

async function acquire()                {
  if (active >= MAX_CONCURRENT) await new Promise      ((resolve) => waiters.push(resolve));
  active++;
}
function release()       {
  active--;
  waiters.shift()?.();
}

async function nfetch(url        )               {
  await acquire();
  try {
    const res = await fetch(url, { headers: HEADERS });
    if (!res.ok) throw new Error(`nasdaq ${res.status} for ${url}`);
    const json = await res.json();
    if (!json?.data) throw new Error(`nasdaq: no data in response for ${url}`);
    return json.data;
  } finally {
    release();
  }
}

const money = (s         )                => {
  if (typeof s !== "string" || !s.trim() || s === "--") return null;
  const n = Number(s.replace(/[$,]/g, ""));
  return isFinite(n) ? n : null;
};

// Nasdaq's quote/chart endpoints require the correct assetclass and return no
// data for the wrong one (e.g. an ETF queried as "stocks"). Rather than guess,
// we ask Nasdaq's symbol lookup, which reports the real asset type.
const KNOWN_ETFS = new Set([
  "SMH", "SOXX", "AIQ", "SKYY", "IGV", "DTCR", "GRID", "RSP", "XSD", "BOTZ", "WCLD", "XLU", "SPY", "DIA", "QQQ", "GLD", "USO", "UUP", "IWM", "VTI", "TLT",
  // EU macro widget index proxies (see routes/market.ts EU_INDEX_PROXIES)
  "FEZ", "IEUR", "EWG", "EWU", "EWQ", "EWI",
]);

// Asset class is effectively static per symbol, so resolutions are memoized for
// the process lifetime to avoid a lookup on every quote/history request.
const assetClassCache = new Map                          ();

async function resolveAssetClass(symbol        )                            {
  const sym = symbol.toUpperCase();
  const cached = assetClassCache.get(sym);
  if (cached) return cached;
  try {
    const rows        = await nfetch(
      `https://api.nasdaq.com/api/autocomplete/slookup/10?search=${encodeURIComponent(symbol)}&limit=10`
    );
    const match = rows.find((r) => String(r.symbol).toUpperCase() === sym);
    if (match) {
      const assetclass = String(match.asset).toUpperCase() === "ETF" ? "etf" : "stocks";
      assetClassCache.set(sym, assetclass);
      return assetclass;
    }
  } catch {
    // Lookup unavailable — fall through to the static hint below.
  }
  return KNOWN_ETFS.has(sym) ? "etf" : "stocks";
}

export async function quote(symbol        )                 {
  const assetclass = await resolveAssetClass(symbol);
  const [info, summary] = await Promise.all([
    nfetch(`https://api.nasdaq.com/api/quote/${encodeURIComponent(symbol)}/info?assetclass=${assetclass}`),
    nfetch(`https://api.nasdaq.com/api/quote/${encodeURIComponent(symbol)}/summary?assetclass=${assetclass}`).catch(() => null),
  ]);

  const price = money(info.primaryData?.lastSalePrice);
  const prevClose = money(info.primaryData?.previousClose) ?? money(summary?.summaryData?.PreviousClose?.value);
  const change = money(info.primaryData?.netChange);
  const pctChange = typeof info.primaryData?.percentageChange === "string"
    ? Number(info.primaryData.percentageChange.replace(/[%+]/g, ""))
    : null;

  const [dayLow, dayHigh] = (info.keyStats?.dayrange?.value ?? "").split(" - ").map((s        ) => money(s));
  const [wLow, wHigh] = (info.keyStats?.fiftyTwoWeekHighLow?.value ?? "").split(" - ").map((s        ) => money(s));

  const marketCap = money(summary?.summaryData?.MarketCap?.value?.replace(/,/g, ""));
  const avgVolume = money(summary?.summaryData?.AverageVolume?.value?.replace(/,/g, ""));
  const yieldPct = summary?.summaryData?.Yield?.value ? Number(String(summary.summaryData.Yield.value).replace("%", "")) : null;

  return {
    symbol,
    name: info.companyName ?? null,
    price,
    change,
    changePercent: isFinite(pctChange          ) ? pctChange : null,
    open: null,
    high: dayHigh ?? null,
    low: dayLow ?? null,
    previousClose: prevClose,
    bid: money(info.primaryData?.bidPrice),
    ask: money(info.primaryData?.askPrice),
    volume: money(String(info.primaryData?.volume ?? "").split(".")[0]),
    avgVolume,
    marketCap,
    pe: null,
    eps: null,
    dividendYield: yieldPct !== null ? yieldPct / 100 : null,
    week52High: wHigh ?? null,
    week52Low: wLow ?? null,
    beta: null,
    sharesOutstanding: null,
    currency: "USD",
    exchange: info.exchange ?? null,
    marketState: info.marketStatus ?? null,
    time: null,
    source: "nasdaq",
  };
}

function fmtDate(d      )         {
  return d.toISOString().slice(0, 10);
}

const RANGE_DAYS                         = {
  "1D": 5, "5D": 10, "1M": 35, "6M": 190, YTD: 400, "1Y": 400, "5Y": 1900, MAX: 7300,
};

export async function history(symbol        , rangeKey        )                    {
  const days = RANGE_DAYS[rangeKey] ?? 190;
  const to = new Date();
  const from = new Date(to.getTime() - days * 86_400_000);
  const assetclass = await resolveAssetClass(symbol);
  const data = await nfetch(
    `https://api.nasdaq.com/api/quote/${encodeURIComponent(symbol)}/chart?assetclass=${assetclass}&fromdate=${fmtDate(from)}&todate=${fmtDate(to)}`
  );
  const points        = data.chart ?? [];
  const candles           = [];
  for (const p of points) {
    const z = p.z ?? {};
    const o = money(z.open);
    const h = money(z.high);
    const l = money(z.low);
    const c = money(z.close);
    if (o === null || h === null || l === null || c === null) continue;
    candles.push({ time: Math.round(p.x / 1000), open: o, high: h, low: l, close: c, volume: money(z.volume) ?? 0 });
  }
  return candles;
}

                               
                        
                           
                     
                     
                        
                              
                      
  

                           
                 
                                 
                            
                              
                           
                          
  

const num = (s         )                => {
  if (typeof s !== "string" || s === "--") return null;
  const n = Number(s.replace(/,/g, ""));
  return isFinite(n) ? n : null;
};

export async function optionChain(symbol        , expiry         )                       {
  const to = new Date(Date.now() + 60 * 86_400_000);
  const data = await nfetch(
    `https://api.nasdaq.com/api/quote/${encodeURIComponent(symbol)}/option-chain?assetclass=stocks&limit=2000&fromdate=${fmtDate(new Date())}&todate=${fmtDate(to)}`
  );
  const rows        = (data.table?.rows ?? []).filter((r     ) => r.strike);
  const dates = [...new Set        (rows.map((r) => r.expiryDate))];
  const selected = expiry && dates.includes(expiry) ? expiry : dates[0] ?? null;
  const selectedRows = rows.filter((r) => r.expiryDate === selected);

  const calls                    = [];
  const puts                    = [];
  for (const r of selectedRows) {
    const strike = num(r.strike);
    calls.push({
      strike, lastPrice: num(r.c_Last), bid: num(r.c_Bid), ask: num(r.c_Ask),
      volume: num(r.c_Volume), openInterest: num(r.c_Openinterest), inTheMoney: !!r.c_colour,
    });
    puts.push({
      strike, lastPrice: num(r.p_Last), bid: num(r.p_Bid), ask: num(r.p_Ask),
      volume: num(r.p_Volume), openInterest: num(r.p_Openinterest), inTheMoney: !!r.p_colour,
    });
  }

  const priceMatch = String(data.lastTrade ?? "").match(/\$([\d.,]+)/);
  return {
    symbol,
    underlyingPrice: priceMatch ? Number(priceMatch[1].replace(/,/g, "")) : null,
    expirationDates: dates,
    selectedDate: selected,
    calls,
    puts,
  };
}

                                   
                       
                                                     
                     
                                   
                                 
  

/** Last several quarters of reported EPS vs consensus, newest first. */
export async function earningsSurprise(symbol        )                                 {
  const data = await nfetch(`https://api.nasdaq.com/api/company/${encodeURIComponent(symbol)}/earnings-surprise`);
  const rows        = data.earningsSurpriseTable?.rows ?? [];
  return rows
    .map((r) => {
      const [m, d, y] = String(r.dateReported ?? "").split("/").map(Number);
      if (!m || !d || !y) return null;
      return {
        fiscalQtrEnd: r.fiscalQtrEnd ?? "",
        dateReported: Math.round(Date.UTC(y, m - 1, d) / 1000),
        eps: num(String(r.eps ?? "")),
        consensusForecast: num(r.consensusForecast),
        surprisePercent: num(r.percentageSurprise),
      };
    })
    .filter((r)                           => r !== null);
}


