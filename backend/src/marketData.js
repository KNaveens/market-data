const BASE_URL = "https://www.alphavantage.co/query";

// Alpha Vantage returns numbered string keys and string values; map them to a clean shape.
function normalizeQuote(raw) {
  const q = raw && raw["Global Quote"];
  if (!q || !q["01. symbol"]) {
    throw new Error("No quote returned (bad symbol, rate limit, or demo key limit)");
  }
  return {
    symbol: q["01. symbol"],
    open: Number(q["02. open"]),
    high: Number(q["03. high"]),
    low: Number(q["04. low"]),
    price: Number(q["05. price"]),
    volume: Number(q["06. volume"]),
    date: q["07. latest trading day"],
    previousClose: Number(q["08. previous close"]),
    change: Number(q["09. change"]),
    changePercent: parseFloat(q["10. change percent"]),
  };
}

async function getQuote(symbol) {
  const apiKey = process.env.ALPHA_VANTAGE_KEY || "demo";
  const url = `${BASE_URL}?function=GLOBAL_QUOTE&symbol=${encodeURIComponent(symbol)}&apikey=${apiKey}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Upstream HTTP " + res.status);
  return normalizeQuote(await res.json());
}

module.exports = { getQuote, normalizeQuote };
