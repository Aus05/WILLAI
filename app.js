const API_URL = https://willsignal.serverindon160.workers.dev/latest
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

  };}
