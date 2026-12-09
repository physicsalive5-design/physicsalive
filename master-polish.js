/* ================= PHYSICS ALIVE: REAL AVATAR 5-STAR ARC + LOCKED PROFILE + CROSS-DEVICE SYNC ================= */
(function () {
  var INSTA_HANDLE = "monumehra108";
  var INSTA_URL = "https://" + "www.instagram.com/" + INSTA_HANDLE + "/";

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function instaSvg() {
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>';
  }

  function makeInstaBadge(extraCss) {
    var a = document.createElement("a");
    a.href = INSTA_URL;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.style.cssText = "display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:linear-gradient(135deg,rgba(236,72,153,0.2),rgba(139,92,246,0.25));border:1px solid rgba(244,114,182,0.6);color:#fbcfe8;font:700 12px Manrope,sans-serif;text-decoration:none;cursor:pointer;" + (extraCss || "");
    a.innerHTML = instaSvg() + '<span>@' + INSTA_HANDLE + '</span>';
    return a;
  }

  function getVerifiedUser() {
    try {
      var s = JSON.parse(localStorage.getItem("pa_cloud_session_v1") || "null");
      if (s && s.user && s.user.email && s.access_token) return s.user;
    } catch (e) {}
    return null;
  }

      // 8-Tier Physics Mastery Star Tiers (XP + Accuracy % required)
  var PA_STAR_TIERS = [
    { lvl: 1, name: "Quantum Initiate", minXp: 0, minAcc: 0, stars: 1, fill: "#cd7f32", stroke: "#fed7aa", glow: "#ea580c", badge: "🥉 L1 • Quantum Initiate" },
    { lvl: 2, name: "Newtonian Explorer", minXp: 300, minAcc: 50, stars: 2, fill: "#fbbf24", stroke: "#fef08a", glow: "#f59e0b", badge: "⭐ L2 • Newtonian Explorer" },
    { lvl: 3, name: "Thermodynamics Tactician", minXp: 700, minAcc: 60, stars: 2, fill: "#34d399", stroke: "#a7f3d0", glow: "#10b981", badge: "🌿 L3 • Thermo Tactician" },
    { lvl: 4, name: "Electrodynamics Ace", minXp: 1300, minAcc: 70, stars: 3, fill: "#38bdf8", stroke: "#bae6fd", glow: "#0284c7", badge: "⚡ L4 • Electrodynamics Ace" },
    { lvl: 5, name: "Optics & Wave Master", minXp: 2200, minAcc: 76, stars: 3, fill: "#3b82f6", stroke: "#bfdbfe", glow: "#2563eb", badge: "🌊 L5 • Wave Master" },
    { lvl: 6, name: "Relativity Challenger", minXp: 3500, minAcc: 82, stars: 4, fill: "#fb7185", stroke: "#fecdd3", glow: "#e11d48", badge: "🔥 L6 • Relativity Challenger" },
    { lvl: 7, name: "Theoretical Physicist", minXp: 5500, minAcc: 88, stars: 4, fill: "#a855f7", stroke: "#e9d5ff", glow: "#7e22ce", badge: "🔮 L7 • Theoretical Physicist" },
    { lvl: 8, name: "Supreme Physics Grandmaster", minXp: 8500, minAcc: 92, stars: 5, fill: "#f472b6", stroke: "#fdf4ff", glow: "#d946ef", badge: "👑 L8 • SUPREME GRANDMASTER" }
  ];

  function getStudentStarTier(prof) {
    var xp = Number(prof.xp || 100);
    var solved = JSON.parse(localStorage.getItem("pa_solved_pyqs_v1") || "{}");
    var keys = Object.keys(solved);
    var correct = keys.filter(function (k) { return solved[k] && solved[k].correct; }).length;
    var acc = keys.length > 0 ? Math.round((correct / keys.length) * 100) : 100;

    var chosen = PA_STAR_TIERS[0];
    for (var i = PA_STAR_TIERS.length - 1; i >= 0; i--) {
      if (xp >= PA_STAR_TIERS[i].minXp && acc >= PA_STAR_TIERS[i].minAcc) {
        chosen = PA_STAR_TIERS[i];
        break;
      }
    }
    return { tier: chosen, xp: xp, acc: acc };
  }

  function attachStarsToRealAvatar(imgEl, tierObj) {
    if (!imgEl || !imgEl.parentElement) return;
    if (imgEl.parentElement.classList.contains("pa-real-star-wrap")) return;

    var w = imgEl.offsetWidth || 30;
    var h = imgEl.offsetHeight || 30;
    var wrapW = w + 18;
    var wrapH = h + 14;
    var isSupreme = (tierObj.lvl === 8);

    var wrap = el("span", "position:relative;display:inline-flex;align-items:center;justify-content:center;width:" + wrapW + "px;height:" + wrapH + "px;overflow:visible;flex-shrink:0;vertical-align:middle;");
    wrap.className = "pa-real-star-wrap";

    var angles = [-150, -120, -90, -60, -30];
    var rArc = (w / 2) + 6;
    var cx = wrapW / 2;
    var cy = (wrapH / 2) + 4;

    var svg = '<svg class="pa-real-star-arc" width="' + wrapW + '" height="' + wrapH + '" style="position:absolute;top:0;left:0;pointer-events:none;overflow:visible;z-index:10;">';
    if (isSupreme) {
      svg += '<defs><linearGradient id="paSupremeGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#c084fc"/><stop offset="50%" stop-color="#f472b6"/><stop offset="100%" stop-color="#e879f9"/></linearGradient></defs>';
    }
    angles.forEach(function (deg, idx) {
      var rad = deg * Math.PI / 180;
      var sx = cx + rArc * Math.cos(rad);
      var sy = cy + rArc * Math.sin(rad);
      var isLit = idx < tierObj.stars;
      var fill = isLit ? (isSupreme ? "url(#paSupremeGrad)" : tierObj.fill) : "rgba(148,163,184,0.25)";
      var stroke = isLit ? tierObj.stroke : "rgba(148,163,184,0.38)";
      var glow = isLit
        ? (isSupreme ? "filter:drop-shadow(0 0 7px #ec4899) drop-shadow(0 0 12px #a855f7);" : "filter:drop-shadow(0 0 5px " + tierObj.glow + ");")
        : "opacity:0.55;";
      svg += '<text x="' + sx.toFixed(1) + '" y="' + (sy + 3).toFixed(1) + '" text-anchor="middle" font-size="' + (isLit ? (isSupreme ? "12.5" : "11") : "9") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="0.4" style="' + glow + '">★</text>';
    });
    svg += "</svg>";

    var starLayer = el("span", "position:absolute;inset:0;pointer-events:none;overflow:visible;");
    starLayer.innerHTML = svg;

    imgEl.parentElement.insertBefore(wrap, imgEl);
    imgEl.style.borderRadius = "50%";
    imgEl.style.border = "2px solid " + tierObj.fill;
    imgEl.style.boxShadow = isSupreme ? "0 0 18px rgba(236,72,153,0.75)" : ("0 0 14px " + tierObj.glow + "66");
    imgEl.style.marginTop = "6px";
    wrap.appendChild(starLayer);
    wrap.appendChild(imgEl);
  }

  // 1. GUEST = 10 XP | VERIFIED = 100 XP + GOLD SCHOLAR BADGE + STARS ON REAL PHOTO + LOCKED CORE FIELDS
  function fixHeaderAndProfile() {
    var vUser = getVerifiedUser();
    var prof = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    var changed = false;

    if (!vUser) {
      if (prof.xp === undefined || prof.xp === null || prof.xp === 200) { prof.xp = 10; changed = true; }
    } else {
      if (!prof.verifiedBonusGranted) {
        prof.xp = Math.max(100, (prof.xp && prof.xp !== 200 ? prof.xp : 0) + 100);
        prof.verifiedBonusGranted = true;
        changed = true;
      }
      if (!prof.email) { prof.email = vUser.email; changed = true; }
    }

    if (!prof.exam || String(prof.exam).indexOf("undefined") !== -1) { prof.exam = "JEE Main & Advanced"; changed = true; }
    if (!prof.category || String(prof.category).indexOf("undefined") !== -1) { prof.category = "General"; changed = true; }
    if (!prof.dream || String(prof.dream).indexOf("undefined") !== -1) { prof.dream = "IIT Bombay / AIIMS Delhi"; changed = true; }
    if (!prof.name || String(prof.name).indexOf("undefined") !== -1) {
      prof.name = (vUser && vUser.user_metadata && vUser.user_metadata.full_name) ? vUser.user_metadata.full_name : "Ashish Kumar";
      changed = true;
    }
    if (prof.mobile === "undefined") { prof.mobile = ""; changed = true; }
    if (prof.motto === "undefined") { prof.motto = ""; changed = true; }
    if (changed) localStorage.setItem("pa_super_pro_v6", JSON.stringify(prof));

    // Attach 5 Semicircular Stars directly onto REAL profile images (no duplicate AS circle!)
        if (vUser) {
         var stInfo = getStudentStarTier(prof);
      document.querySelectorAll("header a, header button, nav a, nav button").forEach(function (btn) {
        if ((btn.textContent || "").toLowerCase().indexOf((prof.name || "").toLowerCase()) !== -1 && btn.offsetWidth < 260) {
          var av = btn.querySelector("img, span, div");
          if (av && !av.classList.contains("pa-real-star-wrap") && !av.closest(".pa-real-star-wrap")) {
                     attachStarsToRealAvatar(av, stInfo.tier);
          }
        }
      });
    }
    // Compact Header XP + Verified Scholar Gold Badge
    document.querySelectorAll("header a, header button, nav a, nav button").forEach(function (node) {
      var txt = (node.textContent || "").trim();
      if (txt.indexOf("XP") !== -1 && (txt.indexOf("Edit Profile") !== -1 || txt.indexOf("↗") !== -1 || node.dataset.paXpChip === "1")) {
        node.dataset.paXpChip = "1";
        node.textContent = vUser ? ("★ " + prof.xp + " XP • " + getStudentStarTier(prof).tier.name) : ("⚡ " + prof.xp + " XP");
        node.style.padding = "6px 12px";
        node.style.fontSize = "11.5px";
        node.style.width = "auto";
        node.style.whiteSpace = "nowrap";
        if (vUser) {
          node.style.background = "linear-gradient(135deg,rgba(245,158,11,0.22),rgba(139,92,246,0.28))";
          node.style.borderColor = "#fbbf24";
          node.style.color = "#fde047";
        }
      }
    });

        // Lock Permanent Core Fields ONLY inside Student Profile Modal (Never affect Chat Room inputs!)
    var profModal = document.getElementById("paFullProfileModal") || document.getElementById("paSuperProfileModal");
    if (profModal) {
      profModal.querySelectorAll("input, select").forEach(function (inp) {
        if (inp.value === "undefined") inp.value = "";
        var pid = (inp.id || "").toLowerCase();
        if (vUser && (pid === "pfullname" || pid === "pemail" || pid === "pexam")) {
          inp.readOnly = true;
          inp.style.opacity = "0.72";
          inp.style.cursor = "not-allowed";
          inp.title = "🔒 Permanently Locked with Verified Cloud ID";
        }
      });
    }

    // Sync to Cloud whenever user clicks "Save Full Student Profile"
    document.querySelectorAll("button").forEach(function (b) {
      if ((b.textContent || "").indexOf("Save Full Student Profile") !== -1 && !b.dataset.paCloudHooked) {
        b.dataset.paCloudHooked = "1";
        b.addEventListener("click", function () {
          setTimeout(function () {
            if (typeof window.syncProfileToCloud === "function") window.syncProfileToCloud();
          }, 300);
        });
      }
    });

    // Clean any "undefined" text nodes
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var tNode;
    while ((tNode = walker.nextNode())) {
      if (tNode.nodeValue && tNode.nodeValue.indexOf("undefined") !== -1) {
        tNode.nodeValue = tNode.nodeValue
          .replace(/JEE\s*\/\s*NEET\s+undefined/gi, prof.exam || "JEE Main & Advanced")
          .replace(/undefined\s+undefined/gi, prof.exam || "JEE Main & Advanced")
          .replace(/Dream:\s*undefined/gi, "Dream: IIT Bombay / AIIMS Delhi")
          .replace(/•\s*undefined/gi, "• Jaipur, India")
          .replace(/undefined/gi, "Target 2027");
      }
    }
  }

  // 2. INSTAGRAM @monumehra108 IN FOOTER & FOUNDER CARD
  function injectInstagramLinks() {
    document.querySelectorAll("footer p, footer div, footer span").forEach(function (elNode) {
      if (elNode.children.length === 0 && elNode.textContent && elNode.textContent.toLowerCase().indexOf("not affiliated") !== -1) {
        elNode.textContent = "";
        elNode.appendChild(makeInstaBadge());
      }
    });

    var founderSec = document.getElementById("paFounderSection");
    if (founderSec && !founderSec.querySelector(".pa-founder-insta")) {
      var target = founderSec.querySelector("div > div > div:last-child") || founderSec.querySelector("div > div");
      if (target) {
        var b = makeInstaBadge("margin-top:10px;");
        b.className = "pa-founder-insta";
        target.appendChild(b);
      }
    }
  }

  // 3. FIX "OPEN YOUR WORKSPACE" + INTERACTIVE DAILY TASKS + POMODORO TIMER
  function fixPlanAndFocus() {
    document.querySelectorAll("a, button").forEach(function (btn) {
      var t = (btn.textContent || "").toLowerCase();
      if (t.indexOf("open your workspace") !== -1 && !btn.dataset.paWsFixed) {
        btn.dataset.paWsFixed = "1";
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          var target = document.getElementById("paMasterNotesHub") || document.getElementById("learn") || document.getElementById("practice");
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, true);
      }
    });

    var TASK_KEY = "pa_daily_tasks_v3";
    var defaultTasks = [
      { text: "Revise — Laws of Motion (Concept review • 25 min)", done: false },
      { text: "Solve — NLM practice set (15 questions • 30 min)", done: false },
      { text: "Learn — Work, Energy & Power (Theory + examples • 40 min)", done: false },
      { text: "Practice — Rotational Motion (Selected problems • 45 min)", done: false },
      { text: "Review — Error notebook (Fix recurring mistakes • 15 min)", done: false }
    ];
    var tasks = JSON.parse(localStorage.getItem(TASK_KEY) || "null") || defaultTasks;

    document.querySelectorAll("h2, h3").forEach(function (h) {
      if ((h.textContent || "").indexOf("Small steps") !== -1 && !h.dataset.paTasksDone) {
        h.dataset.paTasksDone = "1";
        var panel = h.parentElement;
        while (panel && panel.parentElement && (panel.textContent || "").indexOf("Error notebook") === -1) {
          panel = panel.parentElement;
        }
        if (!panel) return;

        Array.prototype.forEach.call(panel.children, function (child) {
          if (!child.contains(h)) child.style.display = "none";
        });

        var box = el("div", "margin-top:14px;");
        panel.appendChild(box);

        function renderTasks() {
          localStorage.setItem(TASK_KEY, JSON.stringify(tasks));
          box.innerHTML = "";
          var doneCount = tasks.filter(function (x) { return x.done; }).length;
          var pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

          var topMeta = el("div", "display:flex;justify-content:space-between;font:700 12px DM Mono,monospace;color:#38bdf8;margin-bottom:6px;");
          topMeta.appendChild(el("span", "", doneCount + " of " + tasks.length + " tasks complete"));
          topMeta.appendChild(el("span", "", pct + "% of daily target"));
          box.appendChild(topMeta);

          var barBg = el("div", "height:7px;border-radius:99px;background:#090d16;overflow:hidden;margin-bottom:14px;");
          barBg.appendChild(el("div", "height:100%;width:" + pct + "%;background:linear-gradient(90deg,#38bdf8,#8b5cf6);transition:0.25s;"));
          box.appendChild(barBg);

          tasks.forEach(function (tk, idx) {
            var row = el("div", "display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 14px;border-radius:12px;background:" + (tk.done ? "rgba(34,197,94,0.12)" : "#0b1120") + ";border:1px solid " + (tk.done ? "rgba(34,197,94,0.45)" : "#1e293b") + ";margin-bottom:8px;cursor:pointer;");
            var left = el("div", "display:flex;align-items:center;gap:10px;");
            var chk = el("span", "width:20px;height:20px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;background:" + (tk.done ? "#22c55e" : "#1e293b") + ";color:" + (tk.done ? "#052e16" : "#64748b") + ";", tk.done ? "✓" : "");
            var lbl = el("span", "font:600 13px DM Sans,sans-serif;color:" + (tk.done ? "#86efac" : "#f1f5f9") + ";" + (tk.done ? "text-decoration:line-through;" : ""), tk.text);
            left.appendChild(chk);
            left.appendChild(lbl);

            var right = el("div", "display:flex;align-items:center;gap:8px;");
            right.appendChild(el("span", "font:700 10px DM Mono,monospace;color:" + (tk.done ? "#4ade80" : "#64748b") + ";", tk.done ? "DONE +15 XP" : "UP NEXT"));
            var del = el("button", "background:none;border:none;color:#64748b;font-size:13px;cursor:pointer;", "✕");
            del.type = "button";
            del.onclick = function (e) { e.stopPropagation(); tasks.splice(idx, 1); renderTasks(); };
            right.appendChild(del);

            row.onclick = function () {
              tk.done = !tk.done;
              if (tk.done) {
                var u = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
                u.xp = (u.xp || 10) + 15;
                localStorage.setItem("pa_super_pro_v6", JSON.stringify(u));
                fixHeaderAndProfile();
              }
              renderTasks();
            };
            row.appendChild(left);
            row.appendChild(right);
            box.appendChild(row);
          });

          var addRow = el("div", "display:flex;gap:8px;margin-top:10px;");
          var addInp = el("input", "flex:1;padding:9px 12px;border-radius:9px;background:#090d16;border:1px solid #334155;color:#fff;font-size:12.5px;");
          addInp.placeholder = "+ Add your custom physics task...";
          var addBtn = el("button", "padding:9px 15px;border-radius:9px;background:#8b5cf6;border:none;color:#fff;font:800 12px Manrope,sans-serif;cursor:pointer;", "+ Add");
          addBtn.type = "button";
          addBtn.onclick = function () {
            if (!addInp.value.trim()) return;
            tasks.push({ text: addInp.value.trim(), done: false });
            renderTasks();
          };
          addRow.appendChild(addInp);
          addRow.appendChild(addBtn);
          box.appendChild(addRow);
        }
        renderTasks();
      }
    });

    document.querySelectorAll("button").forEach(function (startBtn) {
      if ((startBtn.textContent || "").trim() === "Start" && !startBtn.dataset.paPomoWired) {
        var box = startBtn.parentElement;
        while (box && box.parentElement && (box.textContent || "").indexOf("25:00") === -1) {
          box = box.parentElement;
        }
        if (!box || (box.textContent || "").indexOf("FOCUS MODE") === -1) return;
        startBtn.dataset.paPomoWired = "1";

        var timeDisplay = null;
        box.querySelectorAll("div, span, h2, h3").forEach(function (n) {
          if ((n.textContent || "").trim() === "25:00") timeDisplay = n;
        });

        var resetBtn = null;
        box.querySelectorAll("button").forEach(function (b) {
          if ((b.textContent || "").trim() === "Reset") resetBtn = b;
        });

        var STATS_KEY = "pa_focus_stats_v3";
        var st = JSON.parse(localStorage.getItem(STATS_KEY) || '{"sessions":2,"mins":50}');
        var total = 25 * 60, left = total, tmr = null;

        function fmt(s) {
          var m = Math.floor(s / 60), r = s % 60;
          return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
        }

        startBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (tmr) { clearInterval(tmr); tmr = null; startBtn.textContent = "Resume"; return; }
          startBtn.textContent = "Pause";
          tmr = setInterval(function () {
            left--;
            if (timeDisplay) timeDisplay.textContent = fmt(left);
            if (left <= 0) {
              clearInterval(tmr); tmr = null; startBtn.textContent = "Start";
              st.sessions += 1; st.mins += 25;
              localStorage.setItem(STATS_KEY, JSON.stringify(st));
              left = total;
              if (timeDisplay) timeDisplay.textContent = fmt(left);
              alert("🎉 25-Min Focus Session Complete! +25 XP Awarded!");
            }
          }, 1000);
        }, true);

        if (resetBtn) {
          resetBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopImmediatePropagation();
            if (tmr) { clearInterval(tmr); tmr = null; }
            left = total; startBtn.textContent = "Start";
            if (timeDisplay) timeDisplay.textContent = fmt(left);
          }, true);
        }
      }
    });
  }

  // 4. CLASS 11 & 12 COMPLETE VISUAL GRAPH DETECTIVE LAB
  var ALL_PHYSICS_GRAPHS = [
    { cls: "Class 11", title: "Uniformly Accelerated Motion (x vs t)", eq: "x = ut + ½at² (Parabola)", meaning: "Upward opening parabola shows positive constant acceleration; slope at any point gives instantaneous velocity.", path: "M 25 115 Q 95 110 185 20" },
    { cls: "Class 11", title: "Retardation & Reversal (v vs t)", eq: "v = u − at (Straight Line)", meaning: "Line crosses time axis at t₀: body slows down, stops momentarily at t₀, and reverses direction.", path: "M 25 25 L 185 115" },
    { cls: "Class 11", title: "Projectile Trajectory (y vs x)", eq: "y = x tanθ − gx²/(2u²cos²θ)", meaning: "Symmetric inverted parabola; maximum height at R/2, vertical velocity = 0 at peak.", path: "M 25 115 Q 105 10 185 115" },
    { cls: "Class 11", title: "Gravitational Field of Solid Sphere (g vs r)", eq: "g ∝ r (r < R), g ∝ 1/r² (r > R)", meaning: "Linearly increases from center to surface (max at r = R), then drops inversely with square of distance.", path: "M 25 115 L 85 25 Q 115 85 185 110" },
    { cls: "Class 11", title: "SHM Restoring Force (F vs x)", eq: "F = −kx (Negative Slope)", meaning: "Passes through origin with negative slope; restoring force always opposes displacement.", path: "M 30 25 L 180 115" },
    { cls: "Class 11", title: "Isothermal Process (P vs V)", eq: "PV = constant (Hyperbola)", meaning: "Rectangular hyperbola at constant temperature; steeper curve represents adiabatic process.", path: "M 30 22 Q 55 95 185 112" },
    { cls: "Class 12", title: "Charged Spherical Shell Field (E vs r)", eq: "E = 0 (r < R), E = kQ/r² (r ≥ R)", meaning: "Zero electric field inside hollow conductor, sudden jump at surface r = R, then 1/r² decay.", path: "M 25 115 L 80 115 L 80 25 Q 110 85 185 110" },
    { cls: "Class 12", title: "Ohmic Conductor (V vs I)", eq: "V = IR (Linear through Origin)", meaning: "Constant slope equals electrical resistance R; steeper slope means higher resistance.", path: "M 25 115 L 180 25" },
    { cls: "Class 12", title: "Magnetic Field of Long Wire (B vs r)", eq: "B = μ₀I / (2πr)", meaning: "Hyperbolic decay outside a current-carrying straight wire as distance r increases.", path: "M 32 22 Q 60 95 185 112" },
    { cls: "Class 12", title: "AC Series LCR Resonance (I vs ω)", eq: "I_max at ω₀ = 1/√(LC)", meaning: "Current peaks sharply at resonant frequency ω₀ where X_L = X_C and impedance Z = R.", path: "M 25 112 Q 85 110 105 22 Q 125 110 185 112" },
    { cls: "Class 12", title: "Photoelectric Stopping Potential (V₀ vs ν)", eq: "eV₀ = hν − Φ₀", meaning: "Universal slope = h/e for all metals; x-intercept gives threshold frequency ν₀.", path: "M 65 115 L 180 22" },
    { cls: "Class 12", title: "Radioactive Decay Law (N vs t)", eq: "N = N₀ e^(−λt)", meaning: "Exponential decay curve; nuclei reduce to half after every half-life T_½ = 0.693/λ.", path: "M 25 22 Q 65 88 185 113" },
    { cls: "Class 12", title: "p-n Junction Diode Characteristics (I vs V)", eq: "Forward Knee ~0.7V (Si)", meaning: "Exponential rise after knee voltage in forward bias; tiny saturation current until Zener breakdown.", path: "M 25 115 L 115 115 Q 145 112 175 22" }
  ];

  function renderGraphSvg(svgPath) {
    return '<svg viewBox="0 0 210 135" style="width:100%;height:130px;background:#060a14;border-radius:10px;border:1px solid #1e293b;display:block;">' +
      '<line x1="25" y1="12" x2="25" y2="122" stroke="#64748b" stroke-width="1.5"/>' +
      '<line x1="18" y1="115" x2="195" y2="115" stroke="#64748b" stroke-width="1.5"/>' +
      '<path d="' + svgPath + '" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
  }

  function wireIntuitionAndResources() {
    var modal = document.getElementById("paIntuitionModal");
    if (!modal) {
      modal = el("div", "display:none;position:fixed;inset:0;background:rgba(4,7,15,0.92);backdrop-filter:blur(10px);z-index:1000001;align-items:center;justify-content:center;padding:16px;");
      modal.id = "paIntuitionModal";
      var card = el("div", "width:100%;max-width:780px;max-height:88vh;overflow-y:auto;background:#0b1120;border:1px solid #8b5cf6;border-radius:20px;padding:24px;color:#fff;font-family:DM Sans,sans-serif;");
      card.id = "paIntuitionCard";
      modal.appendChild(card);
      document.body.appendChild(modal);
    }

    function openIntuition(mode) {
      var card = document.getElementById("paIntuitionCard");
      card.innerHTML = "";
      modal.style.display = "flex";
      var top = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #1e293b;");
      top.appendChild(el("h3", "margin:0;font:800 20px Manrope,sans-serif;",
        mode === "sprint" ? "⚡ 60s Quick Physics Sprint" : (mode === "graph" ? "📈 Complete Class 11 & 12 Physics Graph Atlas" : "🏆 Problem of the Week")));
      var x = el("button", "background:#ef4444;border:none;color:#fff;border-radius:8px;padding:6px 11px;font-weight:800;cursor:pointer;", "✕");
      x.onclick = function () { modal.style.display = "none"; };
      top.appendChild(x);
      card.appendChild(top);

      if (mode === "graph") {
        var filterRow = el("div", "display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;");
        var gGrid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;");
        var curFilter = "All";

        function drawGraphs() {
          gGrid.innerHTML = "";
          ALL_PHYSICS_GRAPHS.forEach(function (g) {
            if (curFilter !== "All" && g.cls !== curFilter) return;
            var box = el("div", "padding:14px;border-radius:14px;background:#111827;border:1px solid #293548;");
            box.appendChild(el("div", "font:700 10px DM Mono,monospace;color:#c084fc;margin-bottom:4px;", g.cls.toUpperCase() + " • " + g.eq));
            box.appendChild(el("div", "font:800 14px Manrope,sans-serif;color:#f8fafc;margin-bottom:8px;", g.title));
            var svgWrap = el("div");
            svgWrap.innerHTML = renderGraphSvg(g.path);
            box.appendChild(svgWrap);
            box.appendChild(el("div", "font:500 12px DM Sans,sans-serif;color:#cbd5e1;margin-top:8px;line-height:1.5;", "💡 " + g.meaning));
            gGrid.appendChild(box);
          });
        }

        ["All", "Class 11", "Class 12"].forEach(function (fl) {
          var fb = el("button", "padding:7px 14px;border-radius:9px;border:1px solid #8b5cf6;background:" + (fl === "All" ? "#8b5cf6" : "#0f172a") + ";color:#fff;font:700 12px Manrope,sans-serif;cursor:pointer;", fl + " Graphs");
          fb.onclick = function () {
            curFilter = fl;
            Array.prototype.forEach.call(filterRow.children, function (b) { b.style.background = "#0f172a"; });
            fb.style.background = "#8b5cf6";
            drawGraphs();
          };
          filterRow.appendChild(fb);
        });

        card.appendChild(filterRow);
        card.appendChild(gGrid);
        drawGraphs();
      } else if (mode === "sprint") {
        var qs = [
          { q: "1. Dimension of Planck's constant (h) equals:", opts: ["Linear Momentum", "Angular Momentum", "Torque", "Power"], ans: 1 },
          { q: "2. If KE increases by 300%, momentum increases by:", opts: ["100%", "150%", "200%", "300%"], ans: 0 },
          { q: "3. Escape velocity from Earth is independent of:", opts: ["Mass of Earth", "Radius of Earth", "Mass of projected body", "G"], ans: 2 },
          { q: "4. Power factor at resonance in series LCR circuit:", opts: ["0", "0.5", "1", "∞"], ans: 2 }
        ];
        var idx = 0, sc = 0;
        var qBox = el("div");
        card.appendChild(qBox);
        function show() {
          if (idx >= qs.length) {
            qBox.innerHTML = "<div style='padding:18px;border-radius:12px;background:rgba(34,197,94,0.14);border:1px solid #22c55e;text-align:center;font:800 20px Manrope,sans-serif;color:#4ade80;'>Score: " + sc + " / " + qs.length + " (+40 XP)</div>";
            return;
          }
          qBox.innerHTML = "";
          qBox.appendChild(el("div", "font:700 15px Manrope,sans-serif;margin-bottom:12px;", qs[idx].q));
          qs[idx].opts.forEach(function (o, oi) {
            var b = el("button", "display:block;width:100%;text-align:left;padding:11px 14px;margin-bottom:8px;border-radius:10px;background:#111827;border:1px solid #334155;color:#fff;font:600 13px DM Sans,sans-serif;cursor:pointer;", o);
            b.onclick = function () { if (oi === qs[idx].ans) sc++; idx++; show(); };
            qBox.appendChild(b);
          });
        }
        show();
      } else {
        card.appendChild(el("div", "padding:15px;border-radius:12px;background:#111827;border:1px solid #f59e0b;margin-bottom:12px;font-size:14px;line-height:1.6;",
          "A small block slides from rest from the top of a smooth fixed hemisphere of radius R. Find the angle θ with the vertical where it loses contact."));
        var ans = el("div", "display:none;padding:14px;border-radius:12px;background:rgba(34,197,94,0.12);border:1px solid #22c55e;font-size:13px;color:#bbf7d0;",
          "✅ Answer: cos θ = 2/3 ⇒ θ = cos⁻¹(2/3) ≈ 48.2°. (From mg cosθ = mv²/R and ½ mv² = mgR(1 − cosθ)).");
        var rb = el("button", "padding:10px 16px;border-radius:10px;background:#8b5cf6;border:none;color:#fff;font:800 13px Manrope,sans-serif;cursor:pointer;", "💡 Reveal Solution");
        rb.onclick = function () { ans.style.display = "block"; rb.style.display = "none"; };
        card.appendChild(rb);
        card.appendChild(ans);
      }
    }

    document.querySelectorAll("a, button").forEach(function (btn) {
      var txt = (btn.textContent || "").toLowerCase();
      if (btn.dataset.paWiredAll) return;
      if (txt.indexOf("try a sample") !== -1) { btn.dataset.paWiredAll = "1"; btn.onclick = function (e) { e.preventDefault(); openIntuition("sprint"); }; }
      else if (txt.indexOf("explore visual lab") !== -1) { btn.dataset.paWiredAll = "1"; btn.onclick = function (e) { e.preventDefault(); openIntuition("graph"); }; }
      else if (txt.indexOf("view this week") !== -1) { btn.dataset.paWiredAll = "1"; btn.onclick = function (e) { e.preventDefault(); openIntuition("potw"); }; }
      else if (txt.indexOf("open visual lab") !== -1) {
        btn.dataset.paWiredAll = "1";
        btn.onclick = function (e) { e.preventDefault(); var l = document.getElementById("pa3dVisualLab"); if (l) l.scrollIntoView({ behavior: "smooth" }); };
      } else if (txt.indexOf("open practical guide") !== -1) {
        btn.dataset.paWiredAll = "1";
        btn.onclick = function (e) { e.preventDefault(); var r = document.getElementById("resources"); if (r) r.scrollIntoView({ behavior: "smooth" }); };
      } else if (txt.indexOf("download pdf") !== -1 || txt.indexOf("read online") !== -1) {
        btn.dataset.paWiredAll = "1";
        btn.onclick = function (e) {
          e.preventDefault();
          var pdf = document.getElementById("paDownloadFormulaPdfBtn");
          if (pdf) pdf.click();
          else { var n = document.getElementById("paMasterNotesHub") || document.getElementById("learn"); if (n) n.scrollIntoView({ behavior: "smooth" }); }
        };
      }
    });
  }

  // 5. ADVANCED 6-IN-1 3D PHYSICS SIMULATION ENGINE
  function upgrade3DLabAdvanced() {
    var lab = document.getElementById("pa3dVisualLab");
    if (!lab || document.getElementById("pa3dExtraDeck")) return;

    var deck = el("div", "margin-top:18px;padding:18px;border-radius:18px;background:rgba(10,16,30,0.92);border:1px solid rgba(168,85,247,0.45);");
    deck.id = "pa3dExtraDeck";

    var top = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;");
    top.appendChild(el("div", "font:800 15px Manrope,sans-serif;color:#e9d5ff;", "🌌 Advanced 3D Physics Modules (Class 11 & 12)"));

    var simMode = "circ";
    var mBtns = {};
    var tabWrap = el("div", "display:flex;gap:8px;flex-wrap:wrap;");
    [
      { id: "circ", label: "🌀 3D Circular & Centripetal" },
      { id: "pend", label: "⏱️ Pendulum & SHM" },
      { id: "mag", label: "🧲 Magnetic Helix (q v×B)" }
    ].forEach(function (m) {
      var b = el("button", "padding:7px 13px;border-radius:9px;border:1px solid #8b5cf6;font:700 11.5px Manrope,sans-serif;cursor:pointer;", m.label);
      b.type = "button";
      mBtns[m.id] = b;
      tabWrap.appendChild(b);
    });
    top.appendChild(tabWrap);
    deck.appendChild(top);

    var grid = el("div", "display:grid;grid-template-columns:" + (window.innerWidth < 820 ? "1fr" : "1.4fr 1fr") + ";gap:16px;align-items:center;");
    var cv = document.createElement("canvas");
    cv.style.cssText = "width:100%;height:250px;background:#050811;border-radius:14px;border:1px solid #1e293b;display:block;";
    var ctrl = el("div", "padding:14px;border-radius:14px;background:#0f172a;border:1px solid #334155;");
    grid.appendChild(cv);
    grid.appendChild(ctrl);
    deck.appendChild(grid);
    lab.appendChild(deck);

    var pState = { omega: 2.5, rad: 75, len: 1.5, grav: 9.8, bField: 2.0, t: 0 };

    function renderSubCtrl() {
      Object.keys(mBtns).forEach(function (k) {
        mBtns[k].style.background = (k === simMode) ? "#8b5cf6" : "#0f172a";
        mBtns[k].style.color = "#fff";
      });
      ctrl.innerHTML = "";
      function sl(lbl, min, max, st, val, unit, fn) {
        var d = el("div", "margin-bottom:10px;");
        var r = el("div", "display:flex;justify-content:space-between;font:700 11.5px DM Mono,monospace;color:#cbd5e1;margin-bottom:4px;");
        var vs = el("span", "color:#38bdf8;", val + " " + unit);
        r.appendChild(el("span", "", lbl)); r.appendChild(vs);
        var i = document.createElement("input");
        i.type = "range"; i.min = min; i.max = max; i.step = st; i.value = val;
        i.style.cssText = "width:100%;accent-color:#38bdf8;";
        i.oninput = function () { vs.textContent = i.value + " " + unit; fn(parseFloat(i.value)); };
        d.appendChild(r); d.appendChild(i); ctrl.appendChild(d);
      }

      if (simMode === "circ") {
        sl("Angular Velocity (ω)", 1, 6, 0.5, pState.omega, "rad/s", function (v) { pState.omega = v; });
        sl("Orbit Radius (r)", 40, 95, 5, pState.rad, "cm", function (v) { pState.rad = v; });
        ctrl.appendChild(el("div", "font:600 12px DM Mono,monospace;color:#4ade80;margin-top:6px;", "Centripetal Accel a_c = ω²r • Velocity tangent to 3D orbit"));
      } else if (simMode === "pend") {
        sl("String Length (L)", 0.5, 3.0, 0.1, pState.len, "m", function (v) { pState.len = v; });
        sl("Planet Gravity (g)", 1.6, 24.8, 0.2, pState.grav, "m/s²", function (v) { pState.grav = v; });
        ctrl.appendChild(el("div", "font:600 12px DM Mono,monospace;color:#fbbf24;margin-top:6px;", "Time Period T = 2π√(L/g) • Try Moon g = 1.6 m/s²!"));
      } else {
        sl("Magnetic Field (B)", 0.5, 5.0, 0.5, pState.bField, "Tesla", function (v) { pState.bField = v; });
        ctrl.appendChild(el("div", "font:600 12px DM Mono,monospace;color:#f472b6;margin-top:6px;", "3D Helical Path: Radius r = mv/(qB), Pitch = v_∥ × T"));
      }
    }

    Object.keys(mBtns).forEach(function (k) {
      mBtns[k].onclick = function () { simMode = k; renderSubCtrl(); };
    });
    renderSubCtrl();

    var ctx = cv.getContext("2d");
    function anim() {
      if (cv.offsetWidth > 0 && cv.width !== cv.offsetWidth) { cv.width = cv.offsetWidth; cv.height = 250; }
      var w = cv.width, h = cv.height;
      ctx.clearRect(0, 0, w, h);
      pState.t += 0.03;

      if (simMode === "circ") {
        var cx = w * 0.5, cy = h * 0.5;
        ctx.strokeStyle = "rgba(56,189,248,0.35)"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, cy, pState.rad * 1.4, pState.rad * 0.65, 0, 0, Math.PI * 2); ctx.stroke();
        var ang = pState.t * pState.omega;
        var bx = cx + Math.cos(ang) * pState.rad * 1.4;
        var by = cy + Math.sin(ang) * pState.rad * 0.65;
        ctx.strokeStyle = "#f43f5e"; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(cx, cy); ctx.stroke();
        ctx.fillStyle = "#38bdf8"; ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2); ctx.fill();
      } else if (simMode === "pend") {
        var px = w * 0.5, py = 28;
        var omegaP = Math.sqrt(pState.grav / pState.len);
        var theta = 0.45 * Math.cos(omegaP * pState.t);
        var Lpx = 70 + pState.len * 35;
        var bx2 = px + Lpx * Math.sin(theta), by2 = py + Lpx * Math.cos(theta);
        ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx2, by2); ctx.stroke();
        ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(bx2, by2, 12, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.strokeStyle = "#c084fc"; ctx.lineWidth = 2.5;
        ctx.beginPath();
        var rMag = 48 / pState.bField;
        for (var x = 25; x < w - 25; x += 2) {
          var y = h * 0.5 + Math.sin(x * 0.04 * pState.bField - pState.t * 3) * rMag;
          if (x === 25) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      requestAnimationFrame(anim);
    }
    anim();
  }
  // 6. LIVE ZERO-ERROR CALCULATORS INSIDE FREE RESOURCES (VERNIER, SCREW GAUGE & SPHEROMETER)
  function injectPracticalCalculators() {
    document.querySelectorAll("div, section, article").forEach(function (block) {
      var txt = block.textContent || "";
      if (txt.indexOf("Worked example: 1 mm MSD, 10 Vernier divisions") !== -1 && !block.querySelector(".pa-vernier-calc") && block.offsetHeight < 700) {
        var calc = el("div", "margin-top:14px;padding:16px;border-radius:14px;background:#080d18;border:1px solid #38bdf8;");
        calc.className = "pa-vernier-calc";
        calc.appendChild(el("div", "font:800 13px Manrope,sans-serif;color:#38bdf8;margin-bottom:10px;", "🧮 Live Vernier Caliper Zero-Error Calculator"));

        var grid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-bottom:10px;");
        function numBox(label, defVal) {
          var w = el("div");
          w.appendChild(el("div", "font:600 11px DM Mono,monospace;color:#94a3b8;margin-bottom:4px;", label));
          var i = el("input", "width:100%;box-sizing:border-box;padding:8px;border-radius:8px;background:#0f172a;border:1px solid #334155;color:#fff;font:700 13px DM Mono,monospace;");
          i.type = "number"; i.step = "any"; i.value = defVal;
          w.appendChild(i); grid.appendChild(w);
          return i;
        }
        var inMsr = numBox("Main Scale (mm)", "12");
        var inVsr = numBox("Vernier Coinciding", "4");
        var inLc = numBox("Least Count (mm)", "0.1");
        var inZe = numBox("Zero Error (mm)", "+0.20");
        calc.appendChild(grid);

        var out = el("div", "padding:10px 12px;border-radius:9px;background:rgba(34,197,94,0.12);border:1px solid #22c55e;font:700 13px DM Mono,monospace;color:#4ade80;");
        function compute() {
          var obs = (parseFloat(inMsr.value) || 0) + (parseFloat(inVsr.value) || 0) * (parseFloat(inLc.value) || 0);
          var corr = obs - (parseFloat(inZe.value) || 0);
          out.textContent = "Observed = " + obs.toFixed(2) + " mm   |   Corrected Reading = " + corr.toFixed(2) + " mm";
        }
        [inMsr, inVsr, inLc, inZe].forEach(function (inp) { inp.oninput = compute; });
        compute();
        calc.appendChild(out);
        block.appendChild(calc);
      }
    });
  }
     // 7. COMPACT FOOTER 8-TIER STAR COLOR GUIDE (HOME PAGE ONLY)
  function renderStarMasteryGuide() {
    var homeSec = document.getElementById("home") || document.querySelector("main > section:first-of-type");
    var isHomeVisible = homeSec ? (homeSec.offsetParent !== null && getComputedStyle(homeSec).display !== "none") : true;

    var existing = document.getElementById("paStarMasteryGuide");
    if (!isHomeVisible) {
      if (existing) existing.style.display = "none";
      return;
    }
    if (existing) {
      existing.style.display = "block";
      return;
    }

    var prof = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    var stInfo = getStudentStarTier(prof);

    var box = el("section",
      "max-width:1040px;margin:22px auto 18px auto;padding:14px 16px;border-radius:16px;" +
      "background:linear-gradient(135deg,#080d18,#130d24);border:1px solid rgba(192,132,252,0.35);" +
      "box-shadow:0 14px 36px rgba(0,0,0,0.55);color:#fff;font-family:DM Sans,sans-serif;"
    );
    box.id = "paStarMasteryGuide";

    var head = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;");
    var left = el("div");
    left.appendChild(el("div", "font:700 9.5px DM Mono,monospace;color:#f472b6;letter-spacing:1px;", "PHYSICS MASTERY • 8 STAR TIERS"));
    left.appendChild(el("h3", "margin:2px 0 0 0;font:800 15px Manrope,sans-serif;", "✨ Star Colors & Physics Level Hierarchy"));
    var myPill = el("div", "padding:4px 11px;border-radius:999px;background:rgba(168,85,247,0.16);border:1px solid " + stInfo.tier.fill + ";font:700 10.5px DM Mono,monospace;color:" + stInfo.tier.fill + ";",
      "Rank: " + stInfo.tier.badge + " (" + stInfo.xp + " XP • " + stInfo.acc + "%)"
    );
    head.appendChild(left);
    head.appendChild(myPill);
    box.appendChild(head);

    var grid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:7px;");
    PA_STAR_TIERS.forEach(function (t) {
      var isSup = (t.lvl === 8);
      var isCurrent = (t.lvl === stInfo.tier.lvl);
      var card = el("div",
        "padding:8px 10px;border-radius:10px;background:" + (isSup ? "linear-gradient(135deg,rgba(168,85,247,0.2),rgba(236,72,153,0.2))" : "#0b1120") + ";" +
        "border:" + (isCurrent ? "1.5px solid " + t.fill : "1px solid #1e293b") + ";"
      );
      var starsStr = "";
      for (var s = 0; s < 5; s++) starsStr += (s < t.stars ? "★" : "☆");
      card.appendChild(el("div", "font:800 11.5px Manrope,sans-serif;color:" + t.fill + ";text-shadow:0 0 6px " + t.glow + ";", starsStr + " L" + t.lvl + " • " + t.name));
      card.appendChild(el("div", "font:500 9.5px DM Mono,monospace;color:#94a3b8;margin-top:2px;",
        t.lvl === 1 ? "Start: 100+ XP" : ("Unlock: " + t.minXp + "+ XP & " + t.minAcc + "%+ Acc")
      ));
      grid.appendChild(card);
    });
    box.appendChild(grid);

    var footer = document.querySelector("footer");
    if (footer && footer.parentElement) footer.parentElement.insertBefore(box, footer);
    else document.body.appendChild(box);
  }
  function runAll() {
    fixHeaderAndProfile();
    injectInstagramLinks();
    fixPlanAndFocus();
    wireIntuitionAndResources();
    upgrade3DLabAdvanced();
    injectPracticalCalculators();
        renderStarMasteryGuide();
  }

  setTimeout(runAll, 500);
  setInterval(runAll, 4500);
})();
/* ================= PRO HOME & PLANNER MODULES ================= */
function injectProModules() {
  if (document.getElementById("paProHomeRibbon")) return;

    var starGuide = document.getElementById("paStarMasteryGuide");
  if (starGuide && starGuide.parentNode) {
    var formulas = [
      {
        ch: "Electrostatics",
        f: '<span style="font-style:italic;">E</span><sub>axis</sub> = <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 5px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;"><i>kQx</i></span><span style="padding:0 5px;">(<i>R</i><sup>2</sup> + <i>x</i><sup>2</sup>)<sup>3/2</sup></span></span>',
        tip: "Maximum electric field occurs at <i>x</i> = ±<i>R</i> / √2."
      },
      {
        ch: "Rotational Motion",
        f: '<span style="font-style:italic;">a</span><sub>rolling</sub> = <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 5px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;"><i>g</i> sin<i>θ</i></span><span style="padding:0 5px;">1 + <i>I</i> / <i>mR</i><sup>2</sup></span></span>',
        tip: "Solid sphere (<i>I</i> = 2/5 <i>mR</i><sup>2</sup>) always reaches the bottom fastest!"
      },
      {
        ch: "Current Electricity",
        f: '<span style="font-style:italic;">P</span><sub>max</sub> = <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 6px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 6px;"><i>E</i><sup>2</sup></span><span style="padding:0 6px;">4<i>r</i></span></span> &nbsp; <span style="font-size:13px;color:#94a3b8;">(at <i>R</i> = <i>r</i>)</span>',
        tip: "Maximum power transfer occurs when external resistance <i>R</i> equals internal resistance <i>r</i>."
      },
      {
        ch: "Ray Optics",
        f: '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;">1</span><span style="padding:0 5px;"><i>f</i></span></span> = (<i>μ</i><sub>rel</sub> − 1)<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;">1</span><span style="padding:0 5px;"><i>R</i><sub>1</sub></span></span> − <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;">1</span><span style="padding:0 5px;"><i>R</i><sub>2</sub></span></span>',
        tip: "If dipped in a liquid with <i>μ</i><sub>liq</sub> &gt; <i>μ</i><sub>lens</sub>, a converging lens behaves as diverging."
      },
      {
        ch: "Modern Physics",
        f: '<i>λ</i><sub>dB</sub> = <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;"><i>h</i></span><span style="padding:0 5px;">√(2<i>mqV</i>)</span></span> = <span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;"><span style="border-bottom:1.5px solid #e2e8f0;padding:0 5px;">12.27</span><span style="padding:0 5px;">√<i>V</i></span></span> Å',
        tip: "For an α-particle vs proton accelerated by same <i>V</i>, <i>λ</i><sub>α</sub> = <i>λ</i><sub>p</sub> / √8."
      }
    ];
    var todayF = formulas[new Date().getDate() % formulas.length];

    var homeRibbon = document.createElement("section");
    homeRibbon.id = "paProHomeRibbon";
    homeRibbon.style.cssText = "width:min(1180px, calc(100% - 48px)); margin:22px auto 28px; display:grid; grid-template-columns: 1.15fr 0.85fr; gap:18px; font-family:'DM Sans',sans-serif;";
    homeRibbon.innerHTML =
      '<div style="background:linear-gradient(135deg, rgba(16,22,42,0.92), rgba(11,15,29,0.96)); border:1px solid rgba(139,92,246,0.32); border-radius:18px; padding:22px 24px; box-shadow:0 16px 38px rgba(0,0,0,0.4);">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
          '<span style="font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; color:#a78bfa;">⚡ Daily High-Yield Formula</span>' +
          '<span style="font-size:11px; padding:3px 10px; border-radius:999px; background:rgba(139,92,246,0.16); color:#ddd6fe; border:1px solid rgba(139,92,246,0.3);">' + todayF.ch + '</span>' +
        '</div>' +
        '<div style="font-family:\'Cambria Math\',\'Times New Roman\',Georgia,serif; font-size:20px; font-weight:600; color:#f8fafc; background:rgba(255,255,255,0.04); padding:14px 18px; border-radius:12px; border:1px solid rgba(255,255,255,0.08); margin-bottom:10px; letter-spacing:0.3px;">' + todayF.f + '</div>' +
        '<div style="font-size:13px; color:#94a3b8; line-height:1.5;"><strong style="color:#38bdf8;">Exam Trap / Tip:</strong> ' + todayF.tip + '</div>' +
      '</div>' +
      '<div style="background:linear-gradient(135deg, rgba(15,23,42,0.92), rgba(19,14,38,0.96)); border:1px solid rgba(56,189,248,0.28); border-radius:18px; padding:22px 24px; display:flex; flex-direction:column; justify-content:space-between; box-shadow:0 16px 38px rgba(0,0,0,0.4);">' +
        '<div style="display:flex; justify-content:space-between; align-items:center;">' +
          '<span style="font-size:11px; font-weight:700; letter-spacing:1.2px; text-transform:uppercase; color:#38bdf8;">🎯 Target Exam Countdown</span>' +
          '<span style="font-size:11px; color:#34d399; font-weight:600;">● Live Sync</span>' +
        '</div>' +
        '<div id="paExamCountdownRow" style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px; margin:14px 0; text-align:center;">' +
          '<div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px;"><div id="paCdDays" style="font-size:22px; font-weight:800; color:#fff;">--</div><div style="font-size:11px; color:#94a3b8;">DAYS</div></div>' +
          '<div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px;"><div id="paCdHrs" style="font-size:22px; font-weight:800; color:#a78bfa;">--</div><div style="font-size:11px; color:#94a3b8;">HOURS</div></div>' +
          '<div style="background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:10px;"><div id="paCdMins" style="font-size:22px; font-weight:800; color:#38bdf8;">--</div><div style="font-size:11px; color:#94a3b8;">MINS</div></div>' +
        '</div>' +
        '<div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; color:#cbd5e1;">' +
          '<span>JEE Main Session 1 Target</span>' +
          '<a href="#practice" style="color:#a78bfa; font-weight:700; text-decoration:none;">Start Daily 5 PYQs →</a>' +
        '</div>' +
      '</div>';

    starGuide.parentNode.insertBefore(homeRibbon, starGuide.nextSibling);

    function updateCd() {
      var target = new Date("2027-01-22T09:00:00+05:30").getTime();
      var diff = Math.max(0, target - Date.now());
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var elD = document.getElementById("paCdDays");
      if (elD) {
        elD.textContent = d;
        document.getElementById("paCdHrs").textContent = h;
        document.getElementById("paCdMins").textContent = m;
      }
    }
    updateCd();
    setInterval(updateCd, 60000);
  }

  var planSec = document.getElementById("plan");
  if (planSec && !document.getElementById("paErrorNotebook")) {
    var nb = document.createElement("div");
    nb.id = "paErrorNotebook";
    nb.style.cssText = "margin-top:26px; display:grid; grid-template-columns:1.1fr 0.9fr; gap:20px; font-family:'DM Sans',sans-serif;";
    nb.innerHTML =
      '<div style="background:rgba(15,21,38,0.92); border:1px solid rgba(139,92,246,0.28); border-radius:18px; padding:22px;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">' +
          '<h3 style="margin:0; font-size:17px; color:#fff;">📕 Smart Error & Mistake Notebook</h3>' +
          '<span style="font-size:11px; color:#a78bfa; background:rgba(139,92,246,0.15); padding:3px 10px; border-radius:999px;">Auto-Saved</span>' +
        '</div>' +
        '<p style="margin:0 0 14px; font-size:13px; color:#94a3b8;">Log silly mistakes, forgotten formulas, or tricky PYQ traps to revise before exam day.</p>' +
        '<div style="display:grid; grid-template-columns:1fr 140px auto; gap:8px; margin-bottom:14px;">' +
          '<input id="paErrInput" type="text" placeholder="e.g. Forgot minus sign in Lens Maker formula..." style="background:rgba(255,255,255,0.05); border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:9px 12px; color:#fff; font-size:13px; outline:none;">' +
          '<select id="paErrTag" style="background:#131b31; border:1px solid rgba(255,255,255,0.12); border-radius:10px; padding:9px 10px; color:#cbd5e1; font-size:12px;">' +
            '<option value="Formula">Formula Trap</option>' +
            '<option value="Calculation">Calculation</option>' +
            '<option value="Concept">Concept Gap</option>' +
          '</select>' +
          '<button id="paErrAddBtn" type="button" style="background:linear-gradient(135deg,#7c3aed,#4f46e5); border:none; border-radius:10px; padding:9px 16px; color:#fff; font-weight:700; font-size:13px; cursor:pointer;">+ Log</button>' +
        '</div>' +
        '<div id="paErrList" style="display:flex; flex-direction:column; gap:8px; max-height:190px; overflow-y:auto;"></div>' +
      '</div>' +
      '<div style="background:rgba(15,21,38,0.92); border:1px solid rgba(56,189,248,0.25); border-radius:18px; padding:22px;">' +
        '<h3 style="margin:0 0 6px; font-size:17px; color:#fff;">🔥 High-Weightage JEE/NEET Sprint</h3>' +
        '<p style="margin:0 0 14px; font-size:13px; color:#94a3b8;">These 6 units cover ~55% of Physics marks. Tick as you master them:</p>' +
        '<div id="paHighYieldList" style="display:grid; grid-template-columns:1fr 1fr; gap:10px;"></div>' +
      '</div>';

    planSec.appendChild(nb);

    var KEY_ERR = "pa_error_notebook_v1";
    function renderErrors() {
      var listEl = document.getElementById("paErrList");
      if (!listEl) return;
      var items = JSON.parse(localStorage.getItem(KEY_ERR) || "[]");
      if (!items.length) {
        listEl.innerHTML = '<div style="font-size:12.5px; color:#64748b; padding:12px; text-align:center; border:1px dashed rgba(255,255,255,0.1); border-radius:10px;">No mistakes logged yet. Add your first PYQ trap above!</div>';
        return;
      }
      listEl.innerHTML = items.map(function (it, idx) {
        return '<div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.07); border-radius:10px; padding:8px 12px; font-size:12.5px; color:#e2e8f0;">' +
          '<span><strong style="color:#a78bfa;">[' + it.tag + ']</strong> ' + it.text + '</span>' +
          '<button data-del="' + idx + '" style="background:none; border:none; color:#f87171; cursor:pointer; font-weight:700;">✕</button>' +
        '</div>';
      }).join("");
      listEl.querySelectorAll("button[data-del]").forEach(function (btn) {
        btn.onclick = function () {
          var arr = JSON.parse(localStorage.getItem(KEY_ERR) || "[]");
          arr.splice(Number(btn.getAttribute("data-del")), 1);
          localStorage.setItem(KEY_ERR, JSON.stringify(arr));
          renderErrors();
        };
      });
    }
    document.getElementById("paErrAddBtn").onclick = function () {
      var inp = document.getElementById("paErrInput");
      var tag = document.getElementById("paErrTag").value;
      var val = (inp.value || "").trim();
      if (!val) return;
      var arr = JSON.parse(localStorage.getItem(KEY_ERR) || "[]");
      arr.unshift({ text: val, tag: tag });
      localStorage.setItem(KEY_ERR, JSON.stringify(arr));
      inp.value = "";
      renderErrors();
    };
    renderErrors();

    var units = ["Modern Physics (12%)", "Electrostatics & Cap (10%)", "Current & Magnetism (12%)", "Ray & Wave Optics (10%)", "Rotational Motion (7%)", "Thermodynamics & KTG (8%)"];
    var KEY_HY = "pa_high_yield_v1";
    var savedHy = JSON.parse(localStorage.getItem(KEY_HY) || "{}");
    var hyBox = document.getElementById("paHighYieldList");
    hyBox.innerHTML = units.map(function (u, i) {
      var chk = savedHy[i] ? "checked" : "";
      return '<label style="display:flex; align-items:center; gap:8px; background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08); border-radius:10px; padding:10px 12px; font-size:12.5px; color:#e2e8f0; cursor:pointer;">' +
        '<input type="checkbox" data-hy="' + i + '" ' + chk + ' style="accent-color:#8b5cf6; width:15px; height:15px;">' +
        '<span>' + u + '</span>' +
      '</label>';
    }).join("");
    hyBox.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
      cb.onchange = function () {
        savedHy[cb.getAttribute("data-hy")] = cb.checked;
        localStorage.setItem(KEY_HY, JSON.stringify(savedHy));
      };
    });
        // 3. 7-Day Smart Revision Timetable + Target Score Estimator (Fills remaining Plan tab space)
    if (!document.getElementById("paPlanBottomRow")) {
      var pBottom = document.createElement("div");
      pBottom.id = "paPlanBottomRow";
      pBottom.style.cssText = "margin-top:20px; display:grid; grid-template-columns:1.25fr 0.75fr; gap:20px; font-family:'DM Sans',sans-serif;";
      pBottom.innerHTML =
        '<div style="background:rgba(15,21,38,0.92); border:1px solid rgba(139,92,246,0.25); border-radius:18px; padding:22px;">' +
          '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
            '<h3 style="margin:0; font-size:17px; color:#fff;">📅 7-Day Physics Mastery Sprint</h3>' +
            '<span style="font-size:11px; color:#34d399; background:rgba(52,211,153,0.12); padding:3px 10px; border-radius:999px;">Click day to mark done</span>' +
          '</div>' +
          '<p style="margin:0 0 14px; font-size:13px; color:#94a3b8;">Balanced weekly rotation of Concept Revision, 30 PYQs, and Error Analysis.</p>' +
          '<div id="paWeekGrid" style="display:grid; grid-template-columns:repeat(7,1fr); gap:8px;"></div>' +
        '</div>' +
        '<div style="background:rgba(15,21,38,0.92); border:1px solid rgba(56,189,248,0.28); border-radius:18px; padding:22px; display:flex; flex-direction:column; justify-content:space-between;">' +
          '<div>' +
            '<h3 style="margin:0 0 6px; font-size:17px; color:#fff;">🎯 Physics Marks → Percentile</h3>' +
            '<p style="margin:0 0 12px; font-size:12.5px; color:#94a3b8;">Drag slider to check your target JEE Main Physics percentile:</p>' +
            '<input id="paMarksSlider" type="range" min="20" max="100" value="76" style="width:100%; accent-color:#38bdf8; cursor:pointer;">' +
          '</div>' +
          '<div style="display:flex; justify-content:space-between; align-items:center; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:12px 14px; margin-top:10px;">' +
            '<div><div style="font-size:11px; color:#94a3b8;">TARGET SCORE</div><div id="paMarksVal" style="font-size:20px; font-weight:800; color:#fff;">76 / 100</div></div>' +
            '<div style="text-align:right;"><div style="font-size:11px; color:#94a3b8;">EST. PERCENTILE</div><div id="paPctVal" style="font-size:20px; font-weight:800; color:#38bdf8;">99.15 %ile</div></div>' +
          '</div>' +
        '</div>';

      planSec.appendChild(pBottom);

      var days = [
        { d: "MON", t: "Mechanics + 25 PYQs" },
        { d: "TUE", t: "Electro + Cap" },
        { d: "WED", t: "Current + Mag" },
        { d: "THU", t: "Optics + Waves" },
        { d: "FRI", t: "Modern + Thermo" },
        { d: "SAT", t: "Full 25Q Mock" },
        { d: "SUN", t: "Error Notebook" }
      ];
      var KEY_WK = "pa_week_sprint_v1";
      var wkDone = JSON.parse(localStorage.getItem(KEY_WK) || "{}");
      var wkGrid = document.getElementById("paWeekGrid");
      function renderWeek() {
        wkGrid.innerHTML = days.map(function (item, idx) {
          var on = !!wkDone[idx];
          return '<button type="button" data-wk="' + idx + '" style="background:' + (on ? 'linear-gradient(135deg,rgba(124,58,237,0.35),rgba(56,189,248,0.22))' : 'rgba(255,255,255,0.03)') + '; border:1px solid ' + (on ? '#8b5cf6' : 'rgba(255,255,255,0.09)') + '; border-radius:12px; padding:12px 6px; text-align:center; cursor:pointer; color:#fff;">' +
            '<div style="font-size:11px; font-weight:800; color:' + (on ? '#34d399' : '#a78bfa') + '; margin-bottom:6px;">' + item.d + (on ? ' ✓' : '') + '</div>' +
            '<div style="font-size:11px; color:#cbd5e1; line-height:1.35;">' + item.t + '</div>' +
          '</button>';
        }).join("");
        wkGrid.querySelectorAll("button[data-wk]").forEach(function (b) {
          b.onclick = function () {
            var k = b.getAttribute("data-wk");
            wkDone[k] = !wkDone[k];
            localStorage.setItem(KEY_WK, JSON.stringify(wkDone));
            renderWeek();
          };
        });
      }
      renderWeek();

      var slider = document.getElementById("paMarksSlider");
      slider.oninput = function () {
        var m = Number(slider.value);
        document.getElementById("paMarksVal").textContent = m + " / 100";
        var pct = m >= 92 ? "99.92" : m >= 84 ? "99.65" : m >= 76 ? "99.15" : m >= 65 ? "98.20" : m >= 52 ? "96.40" : m >= 40 ? "93.10" : "87.50";
        document.getElementById("paPctVal").textContent = pct + " %ile";
      };
    }
  }
}
setTimeout(injectProModules, 900);
/* ================= AUTO-BEAUTIFY ALL WEBSITE FORMULAS (TEXTBOOK STYLE) ================= */
function beautifyAllPhysicsFormulas() {
  var selectors = ".formula-box, .formula, .lesson-card p, .lesson-card li, #learn code, #practice p, #paModalBody p, #paModalBody li";
  document.querySelectorAll(selectors).forEach(function (el) {
    if (el.dataset.paMathDone || el.querySelector("input, button, select")) return;
    var html = el.innerHTML;
    var updated = html
      .replace(/([A-Za-z0-9\)\]])\^([0-9\-+n]+)/g, "$1<sup>$2</sup>")
      .replace(/([A-Za-zα-ωΑ-Ω])_([A-Za-z0-9]{1,4})\b/g, "$1<sub>$2</sub>");
    if (updated !== html) {
      el.innerHTML = updated;
      el.style.fontFamily = "'Cambria Math', 'DM Sans', Georgia, serif";
    }
    el.dataset.paMathDone = "1";
  });
}
setTimeout(beautifyAllPhysicsFormulas, 1200);
document.addEventListener("click", function () {
  setTimeout(beautifyAllPhysicsFormulas, 350);
});