(function () {
  if (window.__paSuperSuiteLoaded) return;
  window.__paSuperSuiteLoaded = true;

  // === 1. Load KaTeX Globally for Real NCERT Textbook Fractions Everywhere ===
  var katexBase = "https://cdnjs" + ".cloudflare" + ".com/ajax/libs/KaTeX/0.16.9/";
  if (!document.querySelector('link[href*="katex"]')) {
    var lk = document.createElement("link");
    lk.rel = "stylesheet";
    lk.href = katexBase + "katex.min.css";
    document.head.appendChild(lk);
  }

  function loadScript(src, cb) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = cb;
    document.head.appendChild(s);
  }

    // Convert plain text & partial LaTeX physics notation into clean NCERT textbook math
  function upgradePlainFormulasToLatex(container) {
    if (!container) return;
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      var p = n.parentElement;
      if (!p) continue;
      if (p.closest("script, style, textarea, input, code, pre, .katex, .katex-display")) continue;
      if (/[\/^_√Δθωμπλνφ∮∝½]|\\frac|\\sqrt|\\omega|\\text/.test(n.nodeValue)) {
        nodes.push(n);
      }
    }

    nodes.forEach(function (txtNode) {
      var val = txtNode.nodeValue;
      if (!val || /https?:\/\/|\.vercel\.app|\d{1,2}\/\d{1,2}\/\d{2,4}|@/.test(val)) return;

      // Tokenize math pieces so we NEVER double-wrap $$...$$
      var tokens = [];
      function hold(tex) {
        tokens.push("$$" + tex + "$$");
        return "@@TEX" + (tokens.length - 1) + "@@";
      }

      var out = val
        // 1. Existing LaTeX blocks like \frac{...}{...} or \sqrt{...}
        .replace(/\\frac\{[^{}]+\}\{[^{}]+\}/g, function (m) { return hold(m); })
        .replace(/\\sqrt\{[^{}]+\}/g, function (m) { return hold(m); })
        // 2. Nested fractions like (5/7)/(1/2) or (a/b) / (c/d)
        .replace(/\(\s*([A-Za-z0-9]+)\s*\/\s*([A-Za-z0-9]+)\s*\)\s*\/\s*\(\s*([A-Za-z0-9]+)\s*\/\s*([A-Za-z0-9]+)\s*\)/g, function (_, a, b, c, d) {
          return hold("\\frac{" + a + "/" + b + "}{" + c + "/" + d + "}");
        })
        // 3. Explicit ½ symbol
        .replace(/½/g, function () { return hold("\\frac{1}{2}"); })
        // 4. Parenthesized fractions like (1 + k) or (u^2)/(2g)
        .replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, function (_, a, b) { return hold("\\frac{" + a + "}{" + b + "}"); })
        .replace(/([A-Za-z0-9_Δ]+)\s*\/\s*\(([^()]+)\)/g, function (_, a, b) { return hold("\\frac{" + a + "}{" + b + "}"); })
        .replace(/\(([^()]+)\)\s*\/\s*([A-Za-z0-9_²³]+)/g, function (_, a, b) { return hold("\\frac{" + a + "}{" + b + "}"); })
        // 5. Simple fractions like 5/7, 1/2, GM/R^2, p_1/p_2, m_1/m_2
        .replace(/\b([1-9][0-9]*|[A-Za-zΔ]+(?:_[A-Za-z0-9{}]+)?)\s*\/\s*([A-Za-z0-9_²³^]+(?:_[A-Za-z0-9{}]+)?)\b/g, function (m, num, den) {
          if (/^(and|or|to|in|on|at|by|for|with|from|per|day|min|hrs|sec|http|https)$/i.test(num) || /^(and|or|to|in|on|at|by|for|with|from|per|day|min|hrs|sec)$/i.test(den)) return m;
          return hold("\\frac{" + num + "}{" + den + "}");
        })
        // 6. Subscripts & Powers like K_{\text{trans}}, I_{\text{cm}}, p_1, m_1, R^2, \omega
        .replace(/([A-Za-z]+_\{[^{}]+\}|[A-Za-z]+_[A-Za-z0-9]+|[A-Za-z0-9]+\^[0-9]+|\\omega|\\theta|\\tau|\\alpha|\\mu|\\lambda|\\Delta)/g, function (m) {
          return hold(m);
        });

      if (tokens.length > 0) {
        var finalHtml = out.replace(/@@TEX(\d+)@@/g, function (_, idx) {
          return tokens[Number(idx)]
            .replace(/²/g, "^2")
            .replace(/³/g, "^3")
            .replace(/ω/g, "\\omega")
            .replace(/θ/g, "\\theta")
            .replace(/τ/g, "\\tau")
            .replace(/α/g, "\\alpha")
            .replace(/μ/g, "\\mu")
            .replace(/Δ/g, "\\Delta");
        });
        var span = document.createElement("span");
        span.innerHTML = finalHtml;
        txtNode.parentNode.replaceChild(span, txtNode);
      }
    });

    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  window.paRenderTextbookMath = upgradePlainFormulasToLatex;

      loadScript(katexBase + "katex.min.js", function () {
    loadScript(katexBase + "contrib/auto-render.min.js", function () {
      // Only render math inside actual study/question boxes (NEVER scan entire document.body!)
      function renderStudyZones() {
        var zones = document.querySelectorAll(".chapter-content, .lesson-body, .question-card, .practice-card, .formula-card, .modal-body");
        zones.forEach(function (z) {
          if (!z.dataset.paMathDone) {
            z.dataset.paMathDone = "1";
            upgradePlainFormulasToLatex(z);
          }
        });
      }

      setTimeout(renderStudyZones, 800);
      document.addEventListener("click", function (e) {
        if (e.target.closest("#paSuperSuiteBar, #pa3dOverlay, #paNovaModal")) return;
        setTimeout(renderStudyZones, 300);
      });
    });
  });

  // === 2. Chapter Formula Bank (Pure NCERT LaTeX Format) ===
  var CHAPTER_FORMULAS = [
    {
      name: "01. Kinematics & Projectile Motion",
      formulas: [
        "Equations of Motion: $$v = u + at$$, &nbsp; $$s = ut + \\frac{1}{2}at^2$$, &nbsp; $$v^2 = u^2 + 2as$$",
        "Time of Flight: $$T = \\frac{2u\\sin\\theta}{g}$$",
        "Maximum Height: $$H = \\frac{u^2\\sin^2\\theta}{2g}$$",
        "Horizontal Range: $$R = \\frac{u^2\\sin 2\\theta}{g}$$ (Maximum at $$\\theta = 45^\\circ$$)",
        "Equation of Trajectory: $$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$$"
      ],
      audioScript: "Kinematics and Projectile Motion revision. Equations of motion: v equals u plus a t, s equals u t plus half a t square. Time of flight T is 2 u sine theta by g. Maximum height H is u square sine square theta by 2 g. Horizontal range R is u square sine 2 theta by g."
    },
    {
      name: "02. Rotational Motion & Rolling",
      formulas: [
        "Torque & Angular Momentum: $$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = I\\vec{\\alpha}$$, &nbsp; $$L = I\\omega$$",
        "Parallel Axis Theorem: $$I = I_{\\text{cm}} + Md^2$$",
        "Rolling Acceleration on Incline: $$a = \\frac{g\\sin\\theta}{1 + \\frac{I}{mR^2}}$$",
        "Translational Kinetic Energy Share: $$\\frac{K_{\\text{trans}}}{K_{\\text{total}}} = \\frac{1}{1 + k}$$, where $$k = \\frac{I}{mR^2}$$"
      ],
      audioScript: "Rotational Motion quick revision. Torque tau equals I alpha, angular momentum L equals I omega. Parallel axis theorem: I equals I center of mass plus M d square. Acceleration of a rolling body down an incline is g sine theta divided by 1 plus I by m R square."
    },
    {
      name: "03. Gravitation & Orbital Mechanics",
      formulas: [
        "Gravitational Field & Depth Variation: $$g = \\frac{GM}{R^2}$$, &nbsp; $$g_d = g\\left(1 - \\frac{d}{R}\\right)$$",
        "Escape Velocity: $$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$$",
        "Orbital Velocity: $$v_o = \\sqrt{\\frac{GM}{r}} = \\frac{v_e}{\\sqrt{2}}$$",
        "Total Satellite Energy: $$E = -\\frac{GMm}{2r}$$"
      ],
      audioScript: "Gravitation revision. Acceleration due to gravity g is G M by R square. Escape velocity is root 2 g R, which is 11.2 kilometers per second on Earth. Orbital velocity near surface is v escape divided by root 2."
    },
    {
      name: "04. Electrostatics & Capacitors",
      formulas: [
        "Coulomb's Law & Gauss's Law: $$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$$, &nbsp; $$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{in}}}{\\varepsilon_0}$$",
        "Electric Dipole Field: $$E_{\\text{axial}} = \\frac{2kp}{r^3}$$, &nbsp; $$E_{\\text{equatorial}} = \\frac{kp}{r^3}$$",
        "Energy Stored in Capacitor: $$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$$ (With Dielectric: $$C' = KC$$)"
      ],
      audioScript: "Electrostatics and Capacitors revision. Gauss Law states electric flux equals Q enclosed by epsilon naught. Dipole axial field is 2 k p by r cube. Energy stored in a capacitor is half C V square."
    },
    {
      name: "05. Ray & Wave Optics + Modern Physics",
      formulas: [
        "Lens Maker's Formula: $$\\frac{1}{f} = (\\mu_{\\text{rel}} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$",
        "YDSE Fringe Width & Max Intensity: $$\\beta = \\frac{\\lambda D}{d}$$, &nbsp; $$I_{\\max} = (\\sqrt{I_1} + \\sqrt{I_2})^2$$",
        "de Broglie Wavelength: $$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}}$$",
        "Einstein's Photoelectric Equation: $$K_{\\max} = h\\nu - \\phi_0$$"
      ],
      audioScript: "Optics and Modern Physics revision. Lens maker formula: 1 by f equals mu relative minus 1 into 1 by R1 minus 1 by R2. Fringe width beta in YDSE is lambda D by d. De Broglie wavelength lambda is h by p."
    }
  ];

  // === 3. NTA CBT Live Mock Test Questions (NCERT LaTeX Format) ===
  var NTA_QUESTIONS = [
    {
      q: "A solid sphere ($$I = \\frac{2}{5}mR^2$$) and a thin ring ($$I = mR^2$$) are released from rest at the top of a rough inclined plane of height $$h$$. What is the ratio of their translational kinetic energies at the bottom?",
      opts: ["5 : 7", "10 : 7", "7 : 5", "1 : 1"],
      ans: 1,
      exp: "$$K_{\\text{trans}} = \\frac{mgh}{1 + k}$$. For sphere $$k = \\frac{2}{5} \\Rightarrow K_1 = \\frac{5}{7}mgh$$. For ring $$k = 1 \\Rightarrow K_2 = \\frac{1}{2}mgh$$. Ratio $$\\frac{K_1}{K_2} = \\frac{5/7}{1/2} = 10 : 7$$."
    },
    {
      q: "If the radius of Earth shrinks by $$1\\%$$ while its mass remains constant, then the acceleration due to gravity $$g = \\frac{GM}{R^2}$$ on the Earth's surface will:",
      opts: ["Decrease by 1%", "Increase by 1%", "Increase by 2%", "Decrease by 2%"],
      ans: 2,
      exp: "$$g = \\frac{GM}{R^2} \\Rightarrow \\frac{\\Delta g}{g} = -2\\frac{\\Delta R}{R} = -2(-1\\%) = +2\\%$$ (Increases by 2%)."
    },
    {
      q: "In Young's Double Slit Experiment (YDSE), if the distance between slits $$d$$ is halved and distance to the screen $$D$$ is doubled, the fringe width $$\\beta = \\frac{\\lambda D}{d}$$ becomes:",
      opts: ["Half", "Double", "Four times", "Unchanged"],
      ans: 2,
      exp: "New fringe width $$\\beta' = \\frac{\\lambda(2D)}{d/2} = 4\\left(\\frac{\\lambda D}{d}\\right) = 4\\beta$$."
    },
    {
      q: "An electron and a proton have the same kinetic energy $$K$$. The ratio of their de Broglie wavelengths $$\\frac{\\lambda_e}{\\lambda_p}$$ is:",
      opts: ["$$\\frac{m_p}{m_e}$$", "$$\\sqrt{\\frac{m_p}{m_e}}$$", "$$\\sqrt{\\frac{m_e}{m_p}}$$", "$$1 : 1$$"],
      ans: 1,
      exp: "$$\\lambda = \\frac{h}{\\sqrt{2mK}}$$. Since $$K$$ is same, $$\\lambda \\propto \\frac{1}{\\sqrt{m}} \\Rightarrow \\frac{\\lambda_e}{\\lambda_p} = \\sqrt{\\frac{m_p}{m_e}}$$."
    },
    {
      q: "A parallel plate capacitor of capacitance $$C$$ is charged to potential $$V$$ and disconnected from the battery. A dielectric slab of constant $$K = 4$$ is now inserted. The stored electrostatic energy becomes:",
      opts: ["4 times", "$$\\frac{1}{4}$$ times", "16 times", "Unchanged"],
      ans: 1,
      exp: "Battery disconnected $$\\Rightarrow$$ Charge $$Q$$ is constant. $$U' = \\frac{Q^2}{2C'} = \\frac{Q^2}{2KC} = \\frac{U}{4}$$."
    }
  ];

  // === 4. Place NTA Mock Test & Formula Audio/PDF Inside "Plan & Focus" Section (No Bottom-Left Overlap!) ===
  function mountInPlanSection() {
    if (document.getElementById("paPlanExamSuiteCard")) return;
    var planSec =
      document.getElementById("plan") ||
      document.querySelector('[data-section="plan"]') ||
      Array.from(document.querySelectorAll("section")).find(function (s) {
        return /plan\s*&\s*focus/i.test(s.innerText || "");
      });

    var card = document.createElement("div");
    card.id = "paPlanExamSuiteCard";
    card.style.cssText =
      "max-width:1120px;margin:22px auto 0;padding:20px 22px;border-radius:18px;" +
      "background:linear-gradient(135deg,rgba(15,23,42,0.92),rgba(30,27,75,0.85));" +
      "border:1.5px solid rgba(139,92,246,0.45);display:flex;justify-content:space-between;" +
      "align-items:center;gap:16px;flex-wrap:wrap;box-shadow:0 14px 34px rgba(0,0,0,0.45);";

    card.innerHTML =
      "<div>" +
      "<div style='font:700 11px DM Mono,monospace;letter-spacing:0.14em;color:#38bdf8;text-transform:uppercase;'>EXAM & REVISION POWER SUITE</div>" +
      "<h3 style='margin:5px 0 4px;font:800 18px Manrope,sans-serif;color:#fff;'>All-India NTA CBT Mock Test & NCERT Formula Studio</h3>" +
      "<p style='margin:0;font:500 13.5px Manrope,sans-serif;color:#94a3b8;'>Attempt timed +4/−1 NTA tests with percentile prediction, or revise with 2-min audio & printable NCERT PDF sheets.</p>" +
      "</div>" +
      "<div style='display:flex;gap:10px;flex-wrap:wrap;'>" +
      "<button type='button' id='paOpenNtaBtn' style='padding:11px 18px;border-radius:12px;border:1px solid rgba(56,189,248,0.7);background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;font:800 13.5px Manrope,sans-serif;cursor:pointer;box-shadow:0 8px 20px rgba(2,132,199,0.4);'>📝 NTA Live Mock Test</button>" +
      "<button type='button' id='paOpenAudioPdfBtn' style='padding:11px 18px;border-radius:12px;border:1px solid rgba(52,211,153,0.7);background:linear-gradient(135deg,#059669,#10b981);color:#042f2e;font:800 13.5px Manrope,sans-serif;cursor:pointer;box-shadow:0 8px 20px rgba(16,185,129,0.35);'>🎧 Formula Audio & PDF</button>" +
      "</div>";

    if (planSec) {
      planSec.appendChild(card);
    } else {
      var mainEl = document.querySelector("main") || document.body;
      mainEl.appendChild(card);
    }

    document.getElementById("paOpenNtaBtn").onclick = openNtaModal;
    document.getElementById("paOpenAudioPdfBtn").onclick = openAudioPdfModal;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountInPlanSection);
  } else {
    mountInPlanSection();
  }

  // === 5. Modal Helper ===
  function createOverlay(title) {
    var ov = document.createElement("div");
    ov.style.cssText =
      "position:fixed;inset:0;z-index:99998;background:rgba(4,7,17,0.95);backdrop-filter:blur(10px);" +
      "display:flex;flex-direction:column;overflow-y:auto;padding:18px;";
    var head = document.createElement("div");
    head.style.cssText =
      "max-width:960px;width:100%;margin:0 auto 14px;display:flex;justify-content:space-between;align-items:center;" +
      "padding:12px 16px;background:#0f172a;border:1px solid #1e293b;border-radius:14px;";
    head.innerHTML = "<strong style='color:#fff;font:800 15px Manrope,sans-serif;'>" + title + "</strong>";
    var cls = document.createElement("button");
    cls.type = "button";
    cls.textContent = "✕ Close";
    cls.style.cssText = "padding:6px 12px;border-radius:8px;background:#ef4444;border:none;color:#fff;font-weight:700;cursor:pointer;";
    cls.onclick = function () {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      ov.remove();
    };
    head.appendChild(cls);
    ov.appendChild(head);
    document.body.appendChild(ov);
    return ov;
  }

  function renderMathNow(el) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: false },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  // === 6. NTA CBT Live Mock Test + Percentile Predictor ===
  function openNtaModal() {
    var ov = createOverlay("📝 All-India NTA CBT Live Mock Test (+4 / −1) & Percentile Predictor");
    var idx = 0;
    var answers = new Array(NTA_QUESTIONS.length).fill(null);
    var marked = new Array(NTA_QUESTIONS.length).fill(false);
    var secs = 600;

    var box = document.createElement("div");
    box.style.cssText = "max-width:960px;width:100%;margin:0 auto;display:grid;grid-template-columns:1fr 250px;gap:14px;";
    ov.appendChild(box);

    var left = document.createElement("div");
    left.style.cssText = "background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:20px;color:#f8fafc;";
    var right = document.createElement("div");
    right.style.cssText = "background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:16px;color:#f8fafc;";
    box.appendChild(left);
    box.appendChild(right);

    var timerEl = document.createElement("div");
    timerEl.style.cssText = "font:800 16px DM Mono,monospace;color:#38bdf8;margin-bottom:12px;text-align:center;";
    right.appendChild(timerEl);

    var iv = setInterval(function () {
      if (!document.body.contains(ov)) return clearInterval(iv);
      secs--;
      var m = Math.floor(secs / 60);
      var s = secs % 60;
      timerEl.textContent = "⏱ Time Left: " + m + ":" + (s < 10 ? "0" : "") + s;
      if (secs <= 0) { clearInterval(iv); submitTest(); }
    }, 1000);

    function renderPalette() {
      var pal = right.querySelector(".nta-pal") || document.createElement("div");
      pal.className = "nta-pal";
      pal.style.cssText = "display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:14px;";
      pal.innerHTML = "";
      NTA_QUESTIONS.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = i + 1;
        var bg = "#ef4444";
        if (marked[i]) bg = "#8b5cf6";
        else if (answers[i] !== null) bg = "#10b981";
        b.style.cssText = "padding:8px;border-radius:8px;border:none;color:#fff;font-weight:800;cursor:pointer;background:" + bg + ";";
        b.onclick = function () { idx = i; renderQ(); };
        pal.appendChild(b);
      });
      if (!pal.parentNode) right.appendChild(pal);
    }

    function submitTest() {
      clearInterval(iv);
      var score = 0;
      NTA_QUESTIONS.forEach(function (q, i) {
        if (answers[i] === q.ans) score += 4;
        else if (answers[i] !== null) score -= 1;
      });
      var maxScore = NTA_QUESTIONS.length * 4;
      var pct = Math.max(45, Math.min(99.92, (55 + (score / maxScore) * 44.8))).toFixed(2);
      var air = Math.max(120, Math.round((100 - Number(pct)) * 12500));

      left.innerHTML =
        "<h2 style='color:#38bdf8;margin-bottom:8px;'>🏆 NTA Test Scorecard & Rank Prediction</h2>" +
        "<div style='display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0;'>" +
        "<div style='padding:12px;background:#1e293b;border-radius:10px;'><strong>Score</strong><div style='font-size:22px;color:#4ade80;'>" + score + " / " + maxScore + "</div></div>" +
        "<div style='padding:12px;background:#1e293b;border-radius:10px;'><strong>Predicted Percentile</strong><div style='font-size:22px;color:#c084fc;'>" + pct + " %ile</div></div>" +
        "<div style='padding:12px;background:#1e293b;border-radius:10px;'><strong>Est. All-India Rank</strong><div style='font-size:22px;color:#38bdf8;'>~" + air.toLocaleString() + "</div></div>" +
        "</div>";

      NTA_QUESTIONS.forEach(function (q, i) {
        var isRight = answers[i] === q.ans;
        var row = document.createElement("div");
        row.style.cssText = "padding:12px;margin-top:10px;border-radius:10px;background:#090e1c;border:1px solid " + (isRight ? "#10b981" : "#ef4444") + ";";
        row.innerHTML =
          "<strong>Q" + (i + 1) + ":</strong> " + q.q +
          "<div style='margin-top:6px;font-size:13px;color:#94a3b8;'>Your Ans: <b>" + (answers[i] !== null ? q.opts[answers[i]] : "Skipped") +
          "</b> | Correct: <b style='color:#4ade80;'>" + q.opts[q.ans] + "</b></div>" +
          "<div style='margin-top:6px;font-size:13.5px;color:#e2e8f0;'>💡 " + q.exp + "</div>";
        if (!isRight && typeof window.openNovaWithDoubt === "function") {
          var ask = document.createElement("button");
          ask.type = "button";
          ask.textContent = "🤖 Ask NOVA AI Why";
          ask.style.cssText = "margin-top:8px;padding:6px 12px;border-radius:7px;background:#6d28d9;border:none;color:#fff;font-size:12px;font-weight:700;cursor:pointer;";
          ask.onclick = function () { window.openNovaWithDoubt("Explain this JEE question step-by-step:\n" + q.q); };
          row.appendChild(ask);
        }
        left.appendChild(row);
      });
      renderMathNow(left);
    }

    function renderQ() {
      renderPalette();
      var item = NTA_QUESTIONS[idx];
      left.innerHTML =
        "<div style='font-size:12px;color:#38bdf8;font-weight:700;'>QUESTION " + (idx + 1) + " OF " + NTA_QUESTIONS.length + " · SINGLE CORRECT (+4 / −1)</div>" +
        "<h3 style='margin:10px 0 16px;font-size:17px;line-height:1.65;'>" + item.q + "</h3>";

      item.opts.forEach(function (opt, oIdx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = String.fromCharCode(65 + oIdx) + ". &nbsp; " + opt;
        var active = answers[idx] === oIdx;
        btn.style.cssText =
          "display:block;width:100%;text-align:left;padding:12px 14px;margin-bottom:9px;border-radius:10px;" +
          "border:1.5px solid " + (active ? "#38bdf8" : "#334155") + ";" +
          "background:" + (active ? "rgba(56,189,248,0.18)" : "#1e293b") + ";color:#fff;font-size:15px;cursor:pointer;";
        btn.onclick = function () { answers[idx] = oIdx; renderQ(); };
        left.appendChild(btn);
      });

      var nav = document.createElement("div");
      nav.style.cssText = "display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;";
      var prev = document.createElement("button");
      prev.textContent = "← Prev";
      prev.style.cssText = "padding:8px 14px;border-radius:8px;background:#334155;border:none;color:#fff;cursor:pointer;";
      prev.onclick = function () { if (idx > 0) { idx--; renderQ(); } };

      var mark = document.createElement("button");
      mark.textContent = marked[idx] ? "★ Unmark Review" : "☆ Mark for Review";
      mark.style.cssText = "padding:8px 14px;border-radius:8px;background:#7c3aed;border:none;color:#fff;cursor:pointer;";
      mark.onclick = function () { marked[idx] = !marked[idx]; renderPalette(); renderQ(); };

      var next = document.createElement("button");
      next.textContent = idx < NTA_QUESTIONS.length - 1 ? "Save & Next →" : "🚀 Submit NTA Test";
      next.style.cssText = "padding:8px 16px;border-radius:8px;background:#10b981;border:none;color:#052e16;font-weight:800;cursor:pointer;";
      next.onclick = function () {
        if (idx < NTA_QUESTIONS.length - 1) { idx++; renderQ(); }
        else submitTest();
      };

      nav.appendChild(prev);
      nav.appendChild(mark);
      nav.appendChild(next);
      left.appendChild(nav);
      renderMathNow(left);
    }

    renderQ();
  }

  // === 7. Chapter-Wise 2-Minute Audio Flashcards & Real NCERT Textbook PDF Export ===
  function openAudioPdfModal() {
    var ov = createOverlay("🎧 Chapter-Wise 2-Minute Audio Revision & NCERT Textbook Formula PDF");
    var wrap = document.createElement("div");
    wrap.style.cssText = "max-width:960px;width:100%;margin:0 auto;display:flex;flex-direction:column;gap:14px;";
    ov.appendChild(wrap);

    CHAPTER_FORMULAS.forEach(function (ch) {
      var card = document.createElement("div");
      card.style.cssText = "background:#0f172a;border:1px solid #1e293b;border-radius:16px;padding:18px;color:#f8fafc;";
      card.innerHTML =
        "<div style='display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;'>" +
        "<strong style='font-size:16.5px;color:#38bdf8;'>" + ch.name + "</strong>" +
        "<div style='display:flex;gap:8px;'>" +
        "<button type='button' class='pa-audio-btn' style='padding:7px 13px;border-radius:9px;background:#8b5cf6;border:none;color:#fff;font-weight:700;cursor:pointer;'>🎧 Listen 2-Min Audio</button>" +
        "<button type='button' class='pa-pdf-btn' style='padding:7px 13px;border-radius:9px;background:#10b981;border:none;color:#052e16;font-weight:800;cursor:pointer;'>📄 Export NCERT PDF</button>" +
        "</div></div>" +
        "<ul style='margin-top:12px;padding-left:20px;color:#f1f5f9;line-height:2.1;font-size:15.5px;'>" +
        ch.formulas.map(function (f) { return "<li>" + f + "</li>"; }).join("") +
        "</ul>";

      card.querySelector(".pa-audio-btn").onclick = function () {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(ch.audioScript);
          u.lang = "en-IN";
          u.rate = 0.96;
          window.speechSynthesis.speak(u);
        }
      };

      card.querySelector(".pa-pdf-btn").onclick = function () {
        var win = window.open("", "_blank");
        if (!win) return;
        win.document.write(
          "<html><head><title>" + ch.name + " - Physics Alive NCERT Formula Sheet</title>" +
          "<link rel='stylesheet' href='" + katexBase + "katex.min.css'>" +
          "<script src='" + katexBase + "katex.min.js'><\/script>" +
          "<script src='" + katexBase + "contrib/auto-render.min.js'><\/script>" +
          "</head><body style='font-family:Georgia,serif;padding:36px;color:#111;max-width:800px;margin:auto;'>" +
          "<h2 style='border-bottom:2px solid #111;padding-bottom:8px;'>⚛ Physics Alive — " + ch.name + "</h2>" +
          "<ul style='font-size:17px;line-height:2.4;margin-top:16px;'>" +
          ch.formulas.map(function (f) { return "<li>" + f + "</li>"; }).join("") +
          "</ul><p style='margin-top:32px;font-size:12px;color:#555;border-top:1px solid #ccc;padding-top:10px;'>NCERT Textbook Formula Sheet · Generated by Physics Alive (physicsalive.vercel.app)</p>" +
          "<script>window.onload=function(){renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:false}]});setTimeout(function(){window.print();},400);};<\/script></body></html>"
        );
        win.document.close();
      };

      wrap.appendChild(card);
    });

    renderMathNow(wrap);
  }
})();