if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
const button = document.getElementById("notify");
const statusText = document.getElementById("notify-status");
button.addEventListener("click", async () => {
  if (!("Notification" in window)) {
    statusText.textContent = "Notifications are not supported in this browser.";
    return;
  }
  try {
    const permission = await Notification.requestPermission();
    statusText.textContent = permission === "granted"
      ? "Permission granted. Automatic alerts still require the push backend."
      : "Permission not granted. You can enable it in iPhone settings.";
  } catch (e) {
    statusText.textContent = "Open this app from its Home Screen icon in Safari and try again.";
  }
});// AI GOLD SIGNAL PRO - SIGNAL ENGINE V1

function analyzeGold(data) {

  if (!data || data.length < 50) {

    return {

      signal: "NO TRADE",

      grade: "WAIT",

      reason: "Insufficient market data"

    };

  }

  const closes = data.map(c => Number(c.close));

  if (closes.some(x => !Number.isFinite(x))) {

    return {

      signal: "NO TRADE",

      grade: "WAIT",

      reason: "Invalid market data"

    };

  }

  const ema = (values, period) => {

    const k = 2 / (period + 1);

    let result = values[0];

    for (let i = 1; i < values.length; i++) {

      result = values[i] * k + result * (1 - k);

    }

    return result;

  };

  const fastEMA = ema(closes.slice(-50), 9);

  const slowEMA = ema(closes.slice(-50), 21);

  const latest = closes[closes.length - 1];

  if (fastEMA > slowEMA && latest > fastEMA) {

    return {

      signal: "BUY BIAS",

      grade: "WAIT",

      price: latest,

      reason: "Bullish EMA trend detected"

    };

  }

  if (fastEMA < slowEMA && latest < fastEMA) {

    return {

      signal: "SELL BIAS",

      grade: "WAIT",

      price: latest,

      reason: "Bearish EMA trend detected"

    };

  }

  return {

    signal: "NO TRADE",

    grade: "WAIT",

    price: latest,

    reason: "No clear trend"

  };}// XAUUSD LIVE PRICE CONNECTION

async function getGoldLivePrice() {

  try {

    const response = await fetch(

      "https://biquote.io/api/XAUUSD?allowStale=false"

    );

    if (!response.ok) {

      throw new Error("Price feed unavailable");

    }

    const data = await response.json();

    if (!data.mid || data.stale) {

      throw new Error("Market data is stale");

    }

    let box = document.getElementById("gold-live-price");

    if (!box) {

      box = document.createElement("div");

      box.id = "gold-live-price";

      box.style.cssText =

        "padding:18px;margin:15px 0;background:#151515;color:#fff;border:1px solid #c9a227;border-radius:12px;font-size:16px;";

      document.body.appendChild(box);

    }

    box.innerHTML = `

      <h3>XAUUSD LIVE PRICE</h3>

      <h1>${Number(data.mid).toFixed(2)}</h1>

      <p>BID: ${data.bid}</p>

      <p>ASK: ${data.ask}</p>

      <p>Source: ${data.source}</p>

      <p>Updated: ${data.timestamp}</p>

      <p style="color:#00d68f">LIVE DATA RECEIVED</p>

    `;

  } catch (error) {

    console.log("Gold feed error:", error);

  }

}

getGoldLivePrice();

setInterval(getGoldLivePrice, 5000);
