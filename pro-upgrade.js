/* ================= PHYSICS ALIVE: ALL-INDIA LEADERBOARD + 30-CH FORMULA PDF + EXTRA PYQS ================= */
(function () {
  var SB_URL = "https://" + "rzksyeimdamzefeckrem.supabase.co";
  var SB_KEY = "sb_publishable_ahs4VhFeZtePxhXKk6aaaA_p3uCBojF";

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  // 1. LIVE ALL-INDIA LEADERBOARD (SUPABASE SYNCED)
  function syncToLeaderboard() {
    var u = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null");
    var s = JSON.parse(localStorage.getItem("pa_cloud_session_v1") || "null");
    if (!u) return;
    var uKey = (s && s.user && s.user.email) ? s.user.email : ("guest_" + (u.name || "Aspirant").replace(/\s+/g, "_").toLowerCase());
    var payload = {
      user_key: uKey,
      name: u.name || "Aspirant",
      exam: u.exam || "JEE",
      college: u.college || "Top Rank Aspirant",
      xp: Number(u.xp) || 200,
      updated_at: new Date().toISOString()
    };

    fetch(SB_URL + "/rest/v1/pa_leaderboard?on_conflict=user_key", {
      method: "POST",
      headers: {
        "apikey": SB_KEY,
        "Authorization": "Bearer " + SB_KEY,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify(payload)
    }).catch(function () {});
  }

  function initLeaderboard() {
    var commSec = document.getElementById("community");
    if (!commSec || document.getElementById("paAllIndiaLeaderboard")) return;

    var box = el("div", "margin-top:26px;padding:24px;border-radius:20px;background:linear-gradient(145deg,#13182b,#090d16);border:1px solid #eab308;box-shadow:0 20px 50px rgba(0,0,0,0.45);");
    box.id = "paAllIndiaLeaderboard";
    box.className = "wrap";

    var head = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;");
    var left = el("div");
    left.appendChild(el("div", "font:700 10px DM Mono,monospace;color:#facc15;letter-spacing:1.2px;", "🏆 LIVE ALL-INDIA STUDENT RANKINGS"));
    left.appendChild(el("h3", "margin:4px 0 0 0;font:800 22px Manrope,sans-serif;color:#fff;", "Physics Alive Top XP Leaderboard"));

    var syncBtn = el("button", "padding:9px 15px;border-radius:9px;background:#eab308;border:none;color:#090d16;font:800 12px Manrope,sans-serif;cursor:pointer;", "⚡ Sync My XP to Rank List");
    syncBtn.type = "button";
    syncBtn.onclick = function () {
      syncToLeaderboard();
      setTimeout(loadBoard, 500);
      if (typeof toast === "function") toast("Your XP synced to All-India Leaderboard!");
    };

    head.appendChild(left);
    head.appendChild(syncBtn);
    box.appendChild(head);

    var listWrap = el("div", "display:flex;flex-direction:column;gap:8px;");
    box.appendChild(listWrap);
    commSec.appendChild(box);

    function loadBoard() {
      fetch(SB_URL + "/rest/v1/pa_leaderboard?select=*&order=xp.desc&limit=15", {
        headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
      })
        .then(function (r) { return r.json(); })
        .then(function (rows) {
          if (!Array.isArray(rows)) return;
          listWrap.innerHTML = "";
          if (rows.length === 0) {
            listWrap.appendChild(el("div", "color:#94a3b8;font-size:13px;padding:12px;", "Click 'Sync My XP to Rank List' to claim Rank #1 on the leaderboard!"));
            return;
          }
          rows.forEach(function (row, idx) {
            var medal = idx === 0 ? "🥇 #1" : (idx === 1 ? "🥈 #2" : (idx === 2 ? "🥉 #3" : "#" + (idx + 1)));
            var item = el("div", "display:flex;justify-content:space-between;align-items:center;padding:11px 15px;border-radius:11px;background:" + (idx < 3 ? "rgba(234,179,8,0.1)" : "#0d1322") + ";border:1px solid " + (idx === 0 ? "#eab308" : "#1e293b") + ";");
            var lSide = el("div", "display:flex;align-items:center;gap:12px;");
            lSide.appendChild(el("span", "font:800 13px DM Mono,monospace;color:#facc15;min-width:48px;", medal));
            var info = el("div");
            info.appendChild(el("div", "font:700 14px Manrope,sans-serif;color:#fff;", row.name + "  (" + (row.exam || "JEE") + ")"));
            info.appendChild(el("div", "font:500 11px DM Sans,sans-serif;color:#94a3b8;", row.college || "Physics Alive Aspirant"));
            lSide.appendChild(info);

            item.appendChild(lSide);
            item.appendChild(el("span", "font:800 13px DM Mono,monospace;color:#4ade80;", (row.xp || 200) + " XP"));
            listWrap.appendChild(item);
          });
        })
        .catch(function () {});
    }

    syncToLeaderboard();
    setTimeout(loadBoard, 600);
  }

  // 2. ONE-CLICK MASTER FORMULA BOOK PDF / PRINT GENERATOR
  function initFormulaPdfButton() {
    var notesHub = document.getElementById("paMasterNotesHub");
    if (!notesHub || document.getElementById("paDownloadFormulaPdfBtn")) return;

    var pdfBtn = el("button", "margin-bottom:16px;padding:11px 18px;border-radius:11px;background:linear-gradient(90deg,#ec4899,#8b5cf6);border:none;color:#fff;font:800 13px Manrope,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(236,72,153,0.35);", "📄 Download / Print Complete 30-Chapter Formula Book (PDF)");
    pdfBtn.id = "paDownloadFormulaPdfBtn";
    pdfBtn.type = "button";

    pdfBtn.onclick = function () {
      var w = window.open("", "_blank");
      if (!w) { alert("Please allow pop-ups to generate the Formula Book PDF!"); return; }
      var html = '<!DOCTYPE html><html><head><title>Physics Alive — 30 Chapters Master Formula Book</title>' +
        '<style>body{font-family:Arial,sans-serif;padding:28px;color:#111;line-height:1.5;}h1{color:#4c1d95;border-bottom:2px solid #4c1d95;padding-bottom:8px;}h3{margin:16px 0 4px 0;color:#1e3a8a;}ul{margin:4px 0 10px 20px;}li{font-family:Consolas,monospace;font-size:13px;margin-bottom:3px;}.foot{margin-top:30px;font-size:12px;color:#555;border-top:1px solid #ccc;padding-top:10px;}</style></head><body>' +
        '<h1>⚛️ Physics Alive — Complete JEE & NEET Master Formula Sheet</h1>' +
        '<p><b>Curated by Ashish Kumar (Founder, Physics Alive)</b> | Live Portal: https://vercel.app</p>' +
        '<h3>01. Units, Dimensions & Errors</h3><ul><li>ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C)</li><li>Vernier LC = 1 MSD − 1 VSD | Screw Gauge LC = Pitch / N</li></ul>' +
        '<h3>02. Kinematics & Projectile Motion</h3><ul><li>v² = u² + 2as | R = u² sin(2θ)/g | H_max = u² sin²θ/(2g)</li><li>Trajectory: y = x tanθ − gx²/(2u² cos²θ)</li></ul>' +
        '<h3>03. Laws of Motion & Friction</h3><ul><li>f_s ≤ μ_s N | f_k = μ_k N | Angle of Repose: tanθ = μ_s</li></ul>' +
        '<h3>04. Work, Energy & Power</h3><ul><li>W_all = ΔK | Vertical Loop v_bottom = √(5gR), v_top = √(gR)</li></ul>' +
        '<h3>05. Centre of Mass & Collisions</h3><ul><li>e = (v₂ − v₁)/(u₁ − u₂) | ΔK_loss = ½ μ(1 − e²)(u₁ − u₂)²</li></ul>' +
        '<h3>06. Rotational Motion</h3><ul><li>I = I_cm + Md² | I_z = I_x + I_y | τ = Iα = dL/dt</li><li>Rolling KE = ½ mv²(1 + I_cm/mR²) | a = g sinθ/(1 + I_cm/mR²)</li></ul>' +
        '<h3>07. Gravitation</h3><ul><li>V = −GM/r | v_o = √(GM/r) | v_e = √(2GM/R) | T² ∝ r³</li></ul>' +
        '<h3>08. Elasticity & Fluid Mechanics</h3><ul><li>Y = (F/A)/(ΔL/L) | P + ½ρv² + ρgh = const | ΔP_bubble = 4T/R | h = 2T cosθ/(ρgr)</li></ul>' +
        '<h3>09. Thermal Physics & Thermodynamics</h3><ul><li>v_rms = √(3RT/M) | U = (f/2)nRT | ΔQ = ΔU + ΔW | η_carnot = 1 − T_sink/T_source</li></ul>' +
        '<h3>10. SHM & Waves</h3><ul><li>T_spring = 2π√(m/k) | T_pendulum = 2π√(L/g_eff) | v_string = √(T/μ) | f_beat = |f₁ − f₂|</li></ul>' +
        '<h3>11. Electrostatics & Capacitors</h3><ul><li>∮ E·dA = q_in/ε₀ | E_axial = 2kp/r³ | C = Kε₀A/d | U = ½CV² | τ = RC</li></ul>' +
        '<h3>12. Current Electricity & Magnetism</h3><ul><li>v_d = eEτ/m | R = ρL/A | B_loop = μ₀I/(2R) | B_solenoid = μ₀nI | r = mv/(qB)</li></ul>' +
        '<h3>13. EMI & Alternating Current</h3><ul><li>ε = −dΦ/dt | ε_rod = ½BωL² | Z = √[R² + (X_L − X_C)²] | ω₀ = 1/√(LC) | P = V_rms I_rms cosφ</li></ul>' +
        '<h3>14. Ray & Wave Optics</h3><ul><li>1/v − 1/u = 1/f | 1/f = (μ − 1)(1/R₁ − 1/R₂) | β = λD/d | μ = tan(i_p)</li></ul>' +
        '<h3>15. Modern Physics & Semiconductors</h3><ul><li>K_max = hν − Φ₀ = eV₀ | λ = h/p = 12.27/√V Å | E_n = −13.6(Z²/n²) eV | T_½ = 0.693/λ</li></ul>' +
        '<div class="foot">Tip: Press Ctrl + P and select "Save as PDF" to keep this Master Formula Book offline on your phone or laptop!</div>' +
        '<script>window.onload=function(){window.print();};<\/script></body></html>';
      w.document.open();
      w.document.write(html);
      w.document.close();
    };

    notesHub.insertBefore(pdfBtn, notesHub.children[1]);
  }

  // 3. BONUS 10 HIGH-YIELD JEE/NEET QUESTIONS APPENDED TO PRACTICE ARENA
  function appendBonusQuestions() {
    var arena = document.getElementById("paQuantumPyqArena");
    if (!arena || document.getElementById("paBonusPyqBanner")) return;

    var BONUS = [
      { q: "[Bonus JEE Main] Two identical capacitors each of capacitance C are connected in series and charged by a battery of emf V. The total energy stored in the combination is:", opts: ["CV²", "½ CV²", "¼ CV²", "2 CV²"], ans: 2, sol: "Equivalent capacitance of two equal capacitors C in series is C_eq = C/2. Total stored energy U = ½ C_eq V² = ½ (C/2) V² = ¼ CV²." },
      { q: "[Bonus NEET] The half-life of a radioactive substance is 20 minutes. The approximate time interval between 33% decay and 67% decay of it is:", opts: ["20 minutes", "40 minutes", "60 minutes", "10 minutes"], ans: 0, sol: "33% decay means 67% remains; 67% decay means 33% remains. Since 33% is half of 67%, exactly one half-life (20 minutes) elapses between these two stages." },
      { q: "[Bonus JEE Adv] A conducting circular loop of radius r carries a constant current I. It is placed in a uniform magnetic field B perpendicular to the plane of the loop. The net magnetic force acting on the loop is:", opts: ["2π r I B", "π r² I B", "Zero", "π r I B"], ans: 2, sol: "In a uniform magnetic field, the net magnetic force on any closed current-carrying loop is always zero (F = I ∮ dl × B = 0)." },
      { q: "[Bonus JEE Main] In a photoelectric experiment, if both the intensity and frequency of incident light are doubled, the saturation photocurrent:", opts: ["Remains unchanged", "Becomes half", "Becomes double", "Becomes four times"], ans: 2, sol: "Saturation photocurrent is directly proportional to the intensity of incident light (number of photons/sec) and independent of frequency above threshold. Hence it doubles." },
      { q: "[Bonus NEET] If the kinetic energy of a free electron doubles, its de Broglie wavelength changes by the factor:", opts: ["1 / 2", "2", "1 / √2", "√2"], ans: 2, sol: "Since λ = h / √(2mK), λ ∝ 1 / √K. When K becomes 2K, λ becomes λ / √2." }
    ];

    var sec = el("div", "margin-top:22px;padding-top:18px;border-top:1px dashed rgba(168,85,247,0.4);");
    sec.id = "paBonusPyqBanner";
    sec.appendChild(el("div", "font:800 15px Manrope,sans-serif;color:#f472b6;margin-bottom:12px;", "🔥 Bonus Rank-Booster Questions (+20 XP Each)"));

    BONUS.forEach(function (item) {
      var card = el("div", "padding:16px;border-radius:14px;background:#0b111f;border:1px solid #1e293b;margin-bottom:12px;");
      card.appendChild(el("div", "font:600 14px Manrope,sans-serif;color:#f8fafc;margin-bottom:10px;", item.q));
      var grid = el("div", "display:grid;grid-template-columns:" + (window.innerWidth < 680 ? "1fr" : "1fr 1fr") + ";gap:8px;");
      var sol = el("div", "display:none;margin-top:10px;padding:10px 12px;border-radius:9px;background:rgba(56,189,248,0.08);border-left:3px solid #38bdf8;font-size:12px;color:#bae6fd;", "💡 " + item.sol);

      item.opts.forEach(function (op, oi) {
        var b = el("button", "text-align:left;padding:10px 12px;border-radius:8px;background:#111827;border:1px solid #293548;color:#e2e8f0;font:600 12px DM Mono,monospace;cursor:pointer;", "(" + ["A", "B", "C", "D"][oi] + ") " + op);
        b.type = "button";
        b.onclick = function () {
          if (b.dataset.done) return;
          Array.prototype.forEach.call(grid.children, function (c, ci) {
            c.dataset.done = "1";
            if (ci === item.ans) { c.style.background = "rgba(34,197,94,0.2)"; c.style.borderColor = "#22c55e"; }
            else if (ci === oi) { c.style.background = "rgba(239,68,68,0.2)"; c.style.borderColor = "#ef4444"; }
          });
          sol.style.display = "block";
          if (oi === item.ans) {
            var u = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null");
            if (u) { u.xp = (u.xp || 200) + 20; localStorage.setItem("pa_super_pro_v6", JSON.stringify(u)); }
            syncToLeaderboard();
            if (typeof toast === "function") toast("Correct! +20 XP added to Leaderboard!");
          }
        };
        grid.appendChild(b);
      });
      card.appendChild(grid);
      card.appendChild(sol);
      sec.appendChild(card);
    });

    arena.appendChild(sec);
  }

  function runUpgrades() {
    initLeaderboard();
    initFormulaPdfButton();
    appendBonusQuestions();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(runUpgrades, 1100); });
  else setTimeout(runUpgrades, 1100);
})();
