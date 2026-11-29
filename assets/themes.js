/* themes.js — the theme showcase on the site.
   Tints the hero orb (the same visualiser the app runs) and swaps the plate
   art when a theme with artwork is chosen. The features gallery is static. */
(function () {
  "use strict";
  var THEMES = {
    default: { name: "Vigrel", tint: null, art: null, accent: null },
    sakura:  { name: "Sakura Night", tint: "hue-rotate(140deg) saturate(1.1)", art: "assets/themes/sakura.jpg", accent: "#c2477e" },
    ink:     { name: "Ink Scroll", tint: "hue-rotate(210deg) saturate(0.7) brightness(1.05)", art: "assets/themes/ink.jpg", accent: "#8a6a3f" },
    mural:   { name: "Mural", tint: "hue-rotate(100deg) saturate(1.35)", art: "assets/themes/mural.jpg", accent: "#8e2f8e" },
    amber:   { name: "Amber", tint: "hue-rotate(210deg) saturate(1.05)", accent: "#a8781f" },
    rose:    { name: "Rose", tint: "hue-rotate(140deg) saturate(1.05)", accent: "#b83a6a" },
    violet:  { name: "Violet", tint: "hue-rotate(75deg) saturate(1.12)", accent: "#6a4fc7" },
    emerald: { name: "Emerald", tint: "hue-rotate(-50deg) saturate(1.05)", accent: "#1f8a5f" },
  };
  var ORDER = ["default", "sakura", "ink", "mural", "amber", "rose", "violet", "emerald"];

  var canvas = document.getElementById("neural-canvas");
  var plate = document.querySelector(".hero-plate");
  var host = document.getElementById("theme-chips");
  if (!canvas || !plate || !host) return;

  function apply(id) {
    var t = THEMES[id] || THEMES.default;
    canvas.style.transition = "filter .6s ease";
    canvas.style.filter = t.tint || "";
    if (t.art) {
      plate.style.backgroundImage = 'linear-gradient(180deg, rgba(4,7,10,.42), rgba(4,7,10,.62)), url("' + t.art + '")';
      plate.style.backgroundSize = "cover";
      plate.style.backgroundPosition = "center";
    } else {
      plate.style.backgroundImage = "";
    }
    Array.prototype.forEach.call(host.querySelectorAll(".theme-chip"), function (c) {
      c.classList.toggle("active", c.dataset.theme === id);
    });
  }

  ORDER.forEach(function (id) {
    var t = THEMES[id];
    var b = document.createElement("button");
    b.className = "theme-chip";
    b.dataset.theme = id;
    b.innerHTML = (t.accent ? '<i class="sw" style="background:' + t.accent + '"></i>' : "") + t.name;
    b.addEventListener("click", function () { apply(id); });
    host.appendChild(b);
  });
  // deep link: index.html#theme=sakura opens with that theme applied
  var m = /theme=([a-z]+)/i.exec(window.location.hash || "");
  apply(m && THEMES[m[1].toLowerCase()] ? m[1].toLowerCase() : "default");
})();
