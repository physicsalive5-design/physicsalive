/* ================= PHYSICS ALIVE: DRAGGABLE PRIVATE STUDIO + INSTA LOVE THEMES + 8 FONTS ================= */
(function () {
  var gf = document.createElement("link");
  gf.rel = "stylesheet";
  gf.href = "https://googleapis.com" + "/css2?family=Caveat:wght@600;700&family=Comic+Neue:ital,wght@0,700;1,700&family=EB+Garamond:ital,wght@0,500;1,500&family=Lora:ital,wght@0,500;1,500&family=Merriweather:ital,wght@1,700&family=Playfair+Display:ital,wght@1,600&display=swap";
  document.head.appendChild(gf);

  var STUDIO_KEY = "pa_room_studio_prefs_v4";

  var THEMES = {
    quantum: {
      name: "⚛️ Quantum Wave Rings",
      bg: "radial-gradient(circle at 25% 25%, rgba(56,189,248,0.24), rgba(15,23,42,0.88) 65%)",
      border: "rgba(56,189,248,0.45)",
      particle: "#38bdf8",
      ring: "rgba(56,189,248,0.22)",
      mode: "quantum"
    },
    insta_love: {
      name: "💕 Insta Floating Hearts",
      bg: "linear-gradient(135deg, rgba(244,63,94,0.34), rgba(168,85,247,0.28) 50%, rgba(15,10,28,0.92))",
      border: "rgba(251,113,133,0.75)",
      particle: "#ff4d8d",
      ring: "rgba(251,113,133,0.28)",
      mode: "insta_hearts"
    },
    velvet_love: {
      name: "🌹 Velvet Rose & Love",
      bg: "radial-gradient(circle at 75% 20%, rgba(225,29,72,0.36), rgba(136,19,55,0.28) 45%, rgba(11,10,20,0.94) 85%)",
      border: "rgba(244,63,94,0.68)",
      particle: "#fda4af",
      ring: "rgba(253,164,175,0.25)",
      mode: "insta_hearts"
    },
    starlight_love: {
      name: "💫 Starlight Love Glow",
      bg: "radial-gradient(circle at 30% 25%, rgba(236,72,153,0.28), rgba(99,102,241,0.26) 50%, rgba(9,12,24,0.92) 85%)",
      border: "rgba(232,121,249,0.58)",
      particle: "#f472b6",
      ring: "rgba(232,121,249,0.24)",
      mode: "starlight"
    },
    aurora: {
      name: "🌌 Aurora Nebula",
      bg: "radial-gradient(circle at 30% 80%, rgba(16,185,129,0.25), rgba(99,102,241,0.24) 55%, rgba(9,13,22,0.9) 85%)",
      border: "rgba(52,211,153,0.5)",
      particle: "#34d399",
      ring: "rgba(52,211,153,0.2)",
      mode: "quantum"
    },
    royal: {
      name: "✨ Golden Relativity",
      bg: "radial-gradient(circle at 50% 15%, rgba(245,158,11,0.24), rgba(17,24,39,0.92) 75%)",
      border: "rgba(251,191,36,0.5)",
      particle: "#fbbf24",
      ring: "rgba(251,191,36,0.2)",
      mode: "quantum"
    }
  };

  var FONTS = {
    modern: { label: "Modern Clean", fam: "'DM Sans', sans-serif", style: "normal", weight: "500" },
    signature: { label: "Crustaceans Signature", fam: "'Caveat', cursive", style: "normal", weight: "700" },
    symbol_italic: { label: "Symbol Italic", fam: "'Playfair Display', Georgia, serif", style: "italic", weight: "600" },
    si_bold: { label: "SI Prefixes Bold", fam: "'Merriweather', Georgia, serif", style: "italic", weight: "700" },
    chinatown: { label: "Interior Chinatown", fam: "'Lora', Georgia, serif", style: "normal", weight: "500" },
    garamond: { label: "Garamond Classic", fam: "'EB Garamond', Garamond, serif", style: "normal", weight: "500" },
    comicsans: { label: "Comic Sans Playful", fam: "'Comic Sans MS', 'Comic Neue', cursive", style: "normal", weight: "700" },
    aesthetic: { label: "Aesthetic Smooth", fam: "'Manrope', sans-serif", style: "normal", weight: "600" }
  };

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function getPrefs() {
    try { return JSON.parse(localStorage.getItem(STUDIO_KEY) || "{}"); }
    catch (e) { return {}; }
  }

  function savePref(roomId, data) {
    var all = getPrefs();
    all[roomId] = Object.assign({}, all[roomId] || {}, data);
    try { localStorage.setItem(STUDIO_KEY, JSON.stringify(all)); } catch (e) {}
  }

  function makeDraggable(panel, handle) {
    var dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;
    handle.style.cursor = "move";
    handle.title = "Drag to move Room Studio";

    function onStart(clientX, clientY) {
      dragging = true;
      var rect = panel.getBoundingClientRect();
      var parentRect = panel.offsetParent ? panel.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
      panel.style.right = "auto";
      panel.style.left = (rect.left - parentRect.left) + "px";
      panel.style.top = (rect.top - parentRect.top) + "px";
      origLeft = parseFloat(panel.style.left) || 0;
      origTop = parseFloat(panel.style.top) || 0;
      startX = clientX;
      startY = clientY;
    }

    function onMove(clientX, clientY) {
      if (!dragging) return;
      panel.style.left = Math.max(6, origLeft + (clientX - startX)) + "px";
      panel.style.top = Math.max(6, origTop + (clientY - startY)) + "px";
    }

    handle.addEventListener("mousedown", function (e) {
      if (e.target.tagName === "BUTTON") return;
      onStart(e.clientX, e.clientY);
    });
    window.addEventListener("mousemove", function (e) { onMove(e.clientX, e.clientY); });
    window.addEventListener("mouseup", function () { dragging = false; });

    handle.addEventListener("touchstart", function (e) {
      if (e.target.tagName === "BUTTON" || !e.touches.length) return;
      onStart(e.touches.item(0).clientX, e.touches.item(0).clientY);
    }, { passive: true });
    window.addEventListener("touchmove", function (e) {
      if (dragging && e.touches.length) onMove(e.touches.item(0).clientX, e.touches.item(0).clientY);
    }, { passive: true });
    window.addEventListener("touchend", function () { dragging = false; });
  }
  function enhanceDiscussionArena() {
    var commSec = document.getElementById("community");
    if (!commSec) return;

    var feedBox = commSec.querySelector('[data-is-pa-feed="1"]');
    if (!feedBox || feedBox.dataset.studioReady === "4") return;
    feedBox.dataset.studioReady = "4";

    var rightPane = feedBox.parentElement;
    var headerBar = rightPane ? rightPane.firstElementChild : null;

    rightPane.style.position = "relative";
    rightPane.style.overflow = "hidden";
    rightPane.style.transition = "all 0.35s ease";

    feedBox.style.position = "relative";
    feedBox.style.zIndex = "2";
    feedBox.style.background = "rgba(6, 10, 20, 0.22)";
    feedBox.style.backdropFilter = "blur(5px)";
    feedBox.style.webkitBackdropFilter = "blur(5px)";
    feedBox.style.borderRadius = "14px";
    feedBox.style.padding = "12px";

    var wallLayer = el("div", "position:absolute;inset:0;z-index:0;background-size:cover;background-position:center;opacity:0;filter:blur(2px);pointer-events:none;transition:0.3s;");
    var canvas = document.createElement("canvas");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;opacity:0.95;";
    rightPane.insertBefore(wallLayer, rightPane.firstChild);
    rightPane.insertBefore(canvas, rightPane.firstChild);

    if (headerBar) { headerBar.style.position = "relative"; headerBar.style.zIndex = "3"; }
    var inputBar = feedBox.nextElementSibling;
    if (inputBar) { inputBar.style.position = "relative"; inputBar.style.zIndex = "3"; }

    function getRoomInfo() {
      var leftSidebar = rightPane ? rightPane.previousElementSibling : null;
      var activeRoomName = "", isPrivate = false;

      if (leftSidebar) {
        var roomBtns = leftSidebar.querySelectorAll("button");
        for (var i = 0; i < roomBtns.length; i++) {
          var bg = roomBtns[i].style.background || "";
          var bdr = roomBtns[i].style.borderColor || "";
          if (bg.indexOf("rgba") !== -1 || bdr.indexOf("139") !== -1 || bdr.indexOf("56") !== -1 || bdr.indexOf("244") !== -1 || roomBtns[i].classList.contains("active")) {
            var rawBtnTxt = (roomBtns[i].innerText || roomBtns[i].textContent || "").trim();
            var firstLine = rawBtnTxt.split("\n").shift().trim();
            if (firstLine) {
              activeRoomName = firstLine;
              isPrivate = (rawBtnTxt.indexOf("Secret") !== -1 || firstLine.indexOf("🔒") !== -1);
              break;
            }
          }
        }
      }

      if (!activeRoomName && rightPane) {
        var topText = (rightPane.innerText || "").slice(0, 180);
        isPrivate = (topText.indexOf("Secret Cross-Device") !== -1 || topText.indexOf("Secret Private") !== -1 || topText.indexOf("🔒") !== -1);
        activeRoomName = topText.split("\n").shift().replace("● LIVE SYNC", "").replace("🎨 Room Studio", "").trim();
      }

      var raw = (activeRoomName || "Global Physics Lounge").replace(/[^\w\s-]/g, "").trim() || "Global Physics Lounge";
      return { id: raw.toLowerCase().replace(/\s+/g, "_"), title: raw, isPrivate: isPrivate };
    }

    var studioBtn = el("button", "display:none;padding:6px 13px;border-radius:999px;background:linear-gradient(135deg,#ec4899,#8b5cf6);border:1px solid rgba(255,255,255,0.35);color:#fff;font:800 11px Manrope,sans-serif;cursor:pointer;margin-right:8px;box-shadow:0 4px 16px rgba(236,72,153,0.45);", "🎨 Room Studio");
    studioBtn.type = "button";
    if (headerBar) {
      var btnGroup = headerBar.lastElementChild;
      if (btnGroup && btnGroup !== headerBar.firstElementChild) btnGroup.insertBefore(studioBtn, btnGroup.firstChild);
      else headerBar.appendChild(studioBtn);
    }

    var drawer = el("div", "display:none;position:absolute;top:54px;right:14px;z-index:35;width:285px;max-height:78%;overflow-y:auto;padding:14px;border-radius:16px;background:rgba(10,14,26,0.95);backdrop-filter:blur(16px);border:1px solid rgba(244,63,94,0.6);box-shadow:0 20px 50px rgba(0,0,0,0.75);color:#fff;font-family:DM Sans,sans-serif;");
    rightPane.appendChild(drawer);

    var wallPicker = document.createElement("input");
    wallPicker.type = "file";
    wallPicker.accept = "image/*";
    wallPicker.style.display = "none";
    document.body.appendChild(wallPicker);

    var activeTheme = THEMES.quantum;

    function applyRoomVisuals() {
      var info = getRoomInfo();
      var p = getPrefs()[info.id] || {};

      studioBtn.style.display = info.isPrivate ? "inline-flex" : "none";
      if (!info.isPrivate) drawer.style.display = "none";

      var tKey = (info.isPrivate && p.theme && THEMES[p.theme]) ? p.theme : "quantum";
      activeTheme = THEMES[tKey];

      rightPane.style.background = activeTheme.bg;
      rightPane.style.borderColor = activeTheme.border;

      if (info.isPrivate && p.wallpaper) {
        wallLayer.style.backgroundImage = "url('" + p.wallpaper + "')";
        wallLayer.style.opacity = "0.45";
      } else {
        wallLayer.style.backgroundImage = "none";
        wallLayer.style.opacity = "0";
      }

      var fObj = (info.isPrivate && p.font && FONTS[p.font]) ? FONTS[p.font] : FONTS.modern;
      var styleTag = document.getElementById("paDynamicChatFont");
      if (!styleTag) {
        styleTag = document.createElement("style");
        styleTag.id = "paDynamicChatFont";
        document.head.appendChild(styleTag);
      }
      styleTag.textContent =
        '#community [data-is-pa-feed="1"] div { ' +
        'font-family: ' + fObj.fam + ' !important; ' +
        'font-style: ' + fObj.style + ' !important; ' +
        'font-weight: ' + fObj.weight + ' !important; ' +
        '}';
    }

    function openStudioDrawer() {
      var info = getRoomInfo();
      var p = getPrefs()[info.id] || {};
      drawer.innerHTML = "";

      var dTop = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,0.1);user-select:none;");
      dTop.appendChild(el("div", "font:800 12.5px Manrope,sans-serif;color:#fda4af;", "⠿ ✨ Room Studio (Drag Me)"));
      var xBtn = el("button", "background:none;border:none;color:#94a3b8;font-size:15px;cursor:pointer;", "✕");
      xBtn.onclick = function () { drawer.style.display = "none"; };
      dTop.appendChild(xBtn);
      drawer.appendChild(dTop);
      makeDraggable(drawer, dTop);

      drawer.appendChild(el("div", "font:700 9.5px DM Mono,monospace;color:#94a3b8;margin:6px 0 5px 0;", "INSTA LOVE & PHYSICS MOTION THEMES"));
      var tGrid = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:5px;");
      Object.keys(THEMES).forEach(function (k) {
        var b = el("button", "padding:6px 7px;border-radius:8px;background:" + ((p.theme || "quantum") === k ? "rgba(244,63,94,0.3)" : "#131b2e") + ";border:1px solid " + ((p.theme || "quantum") === k ? "#fb7185" : "#263248") + ";color:#f8fafc;font:600 10px DM Sans,sans-serif;cursor:pointer;text-align:left;", THEMES[k].name);
        b.type = "button";
        b.onclick = function () { savePref(info.id, { theme: k }); applyRoomVisuals(); openStudioDrawer(); };
        tGrid.appendChild(b);
      });
      drawer.appendChild(tGrid);

      drawer.appendChild(el("div", "font:700 9.5px DM Mono,monospace;color:#94a3b8;margin:9px 0 5px 0;", "TEXT WRITING FONT"));
      var fGrid = el("div", "display:grid;grid-template-columns:1fr 1fr;gap:5px;");
      Object.keys(FONTS).forEach(function (fk) {
        var fb = el("button", "padding:6px 7px;border-radius:8px;background:" + ((p.font || "modern") === fk ? "rgba(139,92,246,0.32)" : "#131b2e") + ";border:1px solid " + ((p.font || "modern") === fk ? "#a855f7" : "#263248") + ";color:#f8fafc;font:600 11px " + FONTS[fk].fam + ";cursor:pointer;", FONTS[fk].label);
        fb.type = "button";
        fb.onclick = function () { savePref(info.id, { font: fk }); applyRoomVisuals(); openStudioDrawer(); };
        fGrid.appendChild(fb);
      });
      drawer.appendChild(fGrid);

      drawer.appendChild(el("div", "font:700 9.5px DM Mono,monospace;color:#94a3b8;margin:9px 0 5px 0;", "PERSONAL PHOTO WALLPAPER"));
      var wRow = el("div", "display:flex;gap:6px;");
      var upBtn = el("button", "flex:1;padding:7px;border-radius:8px;background:linear-gradient(90deg,#ec4899,#8b5cf6);border:none;color:#fff;font:700 11px Manrope,sans-serif;cursor:pointer;", "🖼️ Set Photo");
      upBtn.type = "button";
      upBtn.onclick = function () { wallPicker.value = ""; wallPicker.click(); };

      var clrBtn = el("button", "padding:7px 10px;border-radius:8px;background:#1e293b;border:none;color:#cbd5e1;font:700 11px DM Sans,sans-serif;cursor:pointer;", "Reset");
      clrBtn.type = "button";
      clrBtn.onclick = function () { savePref(info.id, { wallpaper: "" }); applyRoomVisuals(); };

      wRow.appendChild(upBtn); wRow.appendChild(clrBtn); drawer.appendChild(wRow);
    }

    wallPicker.onchange = function () {
      var f = wallPicker.files && wallPicker.files.item(0);
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        savePref(getRoomInfo().id, { wallpaper: ev.target.result });
        applyRoomVisuals();
      };
      reader.readAsDataURL(f);
    };

    studioBtn.onclick = function (e) {
      e.stopPropagation();
      if (drawer.style.display === "none") { openStudioDrawer(); drawer.style.display = "block"; }
      else drawer.style.display = "none";
    };

    var ctx = canvas.getContext("2d");
    var angle = 0;
    var pts = [];
    for (var i = 0; i < 36; i++) {
      pts.push({
        x: Math.random() * 900,
        y: Math.random() * 500,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.35 - Math.random() * 0.65,
        size: 10 + Math.random() * 10,
        sway: Math.random() * Math.PI * 2
      });
    }

    function animateMotion() {
      if (canvas.offsetWidth > 0 && canvas.offsetHeight > 0) {
        if (canvas.width !== canvas.offsetWidth) canvas.width = canvas.offsetWidth;
        if (canvas.height !== canvas.offsetHeight) canvas.height = canvas.offsetHeight;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        var cx = canvas.width * 0.5, cy = canvas.height * 0.5;
        angle += 0.008;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.strokeStyle = activeTheme.ring;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.min(220, cx * 0.75), Math.min(85, cy * 0.45), 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, Math.min(220, cx * 0.75), Math.min(85, cy * 0.45), -0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          p.sway += 0.03;
          p.x += p.vx + Math.sin(p.sway) * 0.35;
          p.y += p.vy;
          if (p.y < -16) { p.y = canvas.height + 16; p.x = Math.random() * canvas.width; }
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;

          ctx.fillStyle = activeTheme.particle;
          ctx.globalAlpha = 0.72;
          if (activeTheme.mode === "insta_hearts") {
            ctx.font = Math.round(p.size) + "px sans-serif";
            ctx.fillText(i % 3 === 0 ? "💕" : "♥", p.x, p.y);
          } else if (activeTheme.mode === "starlight") {
            ctx.font = Math.round(p.size) + "px sans-serif";
            ctx.fillText(i % 2 === 0 ? "♥" : "✨", p.x, p.y);
          } else {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      requestAnimationFrame(animateMotion);
    }
    animateMotion();

    commSec.addEventListener("click", function () {
      setTimeout(applyRoomVisuals, 90);
    });
    applyRoomVisuals();
  }

  setInterval(enhanceDiscussionArena, 800);
})();