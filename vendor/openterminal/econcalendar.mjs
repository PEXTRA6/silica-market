// Adapted from OpenTerminal (MIT); see adjacent LICENSE. Types removed; empty values corrected.
// Economic calendar — schedule, consensus forecast and previous reading come from
// Forex Factory's free public JSON feed (no key, no signup). That feed never carries
// the released "actual" value, so for a curated set of the highest-visibility US/EU
// releases (Fed, ECB, CPI, NFP) we backfill "actual" from FRED once the real number
// is out — FRED IS where those official releases end up, usually within a day or two.
import * as fred from "./fred.mjs";

                         
                
                  
                      
                                                
                          
                          
                        
  

                                                                                                                  

async function fetchWeek(which                         )                   {
  const res = await fetch(`https://nfs.faireconomy.media/ff_calendar_${which}.json`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok) throw new Error(`forexfactory ${res.status} for ${which}`);
  return res.json();
}

                
                                                    
                   
                                                   
                                                                                  
                                                                                     
                                                                                      
                                                                                  
                              
  

// Fed / ECB / CPI / NFP only — the handful of releases people actually watch a
// terminal for. Anything else just shows forecast/previous like a normal calendar.
const FRED_MATCHERS            = [
  { test: (t, c) => c === "USD" && /federal funds rate/i.test(t), seriesId: "DFEDTARU", kind: "level", cadence: "rate" },
  { test: (t, c) => c === "EUR" && /main refinancing rate/i.test(t), seriesId: "ECBMRRFR", kind: "level", cadence: "rate" },
  { test: (t, c) => c === "EUR" && /deposit facility rate/i.test(t), seriesId: "ECBDFR", kind: "level", cadence: "rate" },
  { test: (t, c) => c === "USD" && /non-?farm employment change/i.test(t), seriesId: "PAYEMS", kind: "change", cadence: "monthly" },
  { test: (t, c) => c === "USD" && /^unemployment rate$/i.test(t), seriesId: "UNRATE", kind: "level", cadence: "monthly" },
  { test: (t, c) => c === "USD" && /^core cpi y\/y$/i.test(t), seriesId: "CPILFESL", kind: "yoy_pct", cadence: "monthly" },
  { test: (t, c) => c === "USD" && /^core cpi m\/m$/i.test(t), seriesId: "CPILFESL", kind: "mom_pct", cadence: "monthly" },
  { test: (t, c) => c === "USD" && /^cpi y\/y$/i.test(t), seriesId: "CPIAUCSL", kind: "yoy_pct", cadence: "monthly" },
  { test: (t, c) => c === "USD" && /^cpi m\/m$/i.test(t), seriesId: "CPIAUCSL", kind: "mom_pct", cadence: "monthly" },
];

function sameMonth(a      , b      )          {
  return a.getUTCFullYear() === b.getUTCFullYear() && a.getUTCMonth() === b.getUTCMonth();
}

async function actualFor(title        , country        , eventDate      )                         {
  if (eventDate.getTime() > Date.now()) return null;
  const matcher = FRED_MATCHERS.find((m) => m.test(title, country));
  if (!matcher) return null;
  try {
    const points = await fred.series(matcher.seriesId, 24);
    if (points.length === 0) return null;
    const last = points[points.length - 1];
    const lastDate = new Date(last.date);

    if (matcher.cadence === "rate") {
      // Daily series carried forward every business day — fresh once it's caught
      // up to (or past) the decision date itself.
      if (lastDate.getTime() < eventDate.getTime() - 3 * 86_400_000) return null;
    } else {
      // Monthly releases report on the month *before* the release: a report dated
      // this month covers last month's data. Only trust it once FRED's own period
      // matches that reference month — otherwise it's still an older reading.
      const referencePeriod = new Date(Date.UTC(eventDate.getUTCFullYear(), eventDate.getUTCMonth() - 1, 1));
      if (!sameMonth(lastDate, referencePeriod)) return null;
    }

    if (matcher.kind === "level") return `${last.value.toFixed(2)}%`;
    if (matcher.kind === "change") {
      const prev = points[points.length - 2];
      return prev ? `${Math.round(last.value - prev.value)}K` : null;
    }
    const prev = points[points.length - 2];
    if (matcher.kind === "mom_pct") return prev ? `${(((last.value - prev.value) / prev.value) * 100).toFixed(1)}%` : null;
    // yoy_pct: walk back to the point ~12 months before the latest one
    const yearAgo = [...points].reverse().find((p) => lastDate.getTime() - new Date(p.date).getTime() >= 360 * 86_400_000);
    return yearAgo ? `${(((last.value - yearAgo.value) / yearAgo.value) * 100).toFixed(1)}%` : null;
  } catch {
    return null;
  }
}

export async function weeklyEvents()                       {
  // Forex Factory's export only exists as a "this week" snapshot (Mon–Sun) — there's
  // no "next week" file to extend the window with.
  const raw = await fetchWeek("thisweek");

  const events = await Promise.all(
    raw.map(async (e)                     => {
      const date = new Date(e.date);
      return {
        title: e.title,
        country: e.country,
        date: date.toISOString(),
        impact: (e.impact                       ) ?? "Low",
        forecast: e.forecast || null,
        previous: e.previous || null,
        actual: await actualFor(e.title, e.country, date),
      };
    })
  );

  events.sort((a, b) => a.date.localeCompare(b.date));
  return events;
}
