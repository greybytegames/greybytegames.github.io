const current = document.documentElement.lang;
const url = new URL(location.href);
const choice = url.searchParams.get("lang");
if (choice === current) {
  try { localStorage.setItem("greybyte.lang", current); } catch {}
  url.searchParams.delete("lang");
  history.replaceState(null, "", url);
} else if (url.pathname === "/" || url.pathname === "/index.html") {
  let pref;
  try { pref = localStorage.getItem("greybyte.lang"); } catch {}
  const language = pref || (/^ru(-|$)/i.test(navigator.language) ? "ru" : "en");
  if (language === "en") location.replace("/en/" + url.search + url.hash);
}
document.addEventListener("DOMContentLoaded", () => {
  const alternate = document.querySelector(".languages a");
  const sync = () => { alternate.hash = location.hash; };
  sync();
  window.addEventListener("hashchange", sync);
});