// Leitet auf die neue Adresse weiter und nimmt die gespeicherten Daten mit (Format siehe index.html).
(function () {
  var ZIEL = "https://lodestar.ottaris.com/", ALT = "/sidequest/", KEYS = ["af-settings", "af-favs", "af-plan", "af-last"], MAX = 150000;
  var p = location.pathname, i = p.toLowerCase().indexOf(ALT), rest = i >= 0 ? p.slice(i + ALT.length) : "";
  if (rest === "index.html" || rest === "404.html") rest = "";
  var d = {};
  try { KEYS.forEach(function (k) { var v = localStorage.getItem(k); if (v) d[k] = JSON.parse(v); }); } catch (e) { d = {}; }
  var b64 = "";
  try {
    var enc = function (o) { var u = new TextEncoder().encode(JSON.stringify({ v: 1, d: o })), s = ""; u.forEach(function (c) { s += String.fromCharCode(c); });
      return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
    b64 = Object.keys(d).length ? enc(d) : "";
    if (b64.length > MAX) { delete d["af-last"]; b64 = enc(d); }          // zu groß: die letzte Route fällt zuerst weg
    if (b64.length > MAX) b64 = "";                                         // immer noch zu groß: lieber ohne Daten als gar nicht
  } catch (e) { b64 = ""; }
  var alt = location.hash.slice(1), hash = (b64 ? "#umzug=" + b64 + (alt ? "&" + alt : "") : (alt ? "#" + alt : ""));
  document.addEventListener("DOMContentLoaded", function () { var a = document.getElementById("neu"); if (a) a.href = ZIEL + rest + location.search + hash; });
  location.replace(ZIEL + rest + location.search + hash);
})();
