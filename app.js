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
});
