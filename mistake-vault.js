/* ================= PHYSICS ALIVE: SMART MISTAKE VAULT & SPACED-REVISION ENGINE ================= */
(function () {
  var VAULT_KEY = "pa_mistake_vault_v1";
  var DAY_MS = 24 * 60 * 60 * 1000;

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function loadVault() {
    try { return JSON.parse(localStorage.getItem(VAULT_KEY) || "[]"); } catch (e) { return []; }
  }

  function saveVault(arr) {
    localStorage.setItem(VAULT_KEY, JSON.stringify(arr));
    if (typeof window.syncProfileToCloud === "function") window.syncProfileToCloud();
  }

  // Global hook so PYQ Arena & Mock Tests can log any wrong question automatically
  window.paLogMistake = function (item) {
    if (!item || !item.question) return;
    var vault = loadVault();
    var exists = vault.find(function (v) { return v.question === item.question; });
    if (exists) {
      exists.wrongCount = (exists.wrongCount || 1) + 1;
      exists.lastWrongAt = Date.now();
      exists.nextReviewAt = Date.now() + 3 * DAY_MS;
      exists.mastered = false;
    } else {
      vault.unshift({
        id: "mk_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        chapter: item.chapter || "General Physics",
        question: item.question,
        options: item.options || [],
        correctAnswer: item.correctAnswer || "",
        userAnswer: item.userAnswer || "",
        explanation: item.explanation || "Review core formula & sign convention.",
        wrongCount: 1,
        stage: 1, // Stage 1 = 3-day review, Stage 2 = 7-day review
        lastWrongAt: Date.now(),
        nextReviewAt: Date.now() + 3 * DAY_MS,
        mastered: false
      });
    }
    saveVault(vault);
    updateVaultBadge();
  };

  // Auto-scan existing solved PYQs storage for any wrong answers
  function syncFromSolvedPyqs() {
    try {
      var solved = JSON.parse(localStorage.getItem("pa_solved_pyqs_v1") || "{}");
      var vault = loadVault();
      var changed = false;
      Object.keys(solved).forEach(function (qid) {
        var entry = solved[qid];
        if (entry && entry.correct === false && entry.question) {
          var already = vault.some(function (v) { return v.id === "pyq_" + qid || v.question === entry.question; });
          if (!already) {
            vault.unshift({
              id: "pyq_" + qid,
              chapter: entry.chapter || entry.topic || "PYQ Practice",
              question: entry.question,
              options: entry.options || [],
              correctAnswer: entry.answer || entry.correctAnswer || "",
              userAnswer: entry.selected || "Incorrect",
              explanation: entry.solution || entry.explanation || "Check NCERT concept & units.",
              wrongCount: 1,
              stage: 1,
              lastWrongAt: entry.timestamp || Date.now(),
              nextReviewAt: (entry.timestamp || Date.now()) + 3 * DAY_MS,
              mastered: false
            });
            changed = true;
          }
        }
      });
      if (changed) saveVault(vault);
    } catch (e) {}
  }

  function getDueItems() {
    var now = Date.now();
    return loadVault().filter(function (v) { return !v.mastered && v.nextReviewAt <= now; });
  }

  function updateVaultBadge() {
    var btn = document.getElementById("paMistakeVaultBtn");
    if (!btn) return;
    var due = getDueItems().length;
    var total = loadVault().filter(function (v) { return !v.mastered; }).length;
    btn.textContent = due > 0
      ? ("📓 Mistake Vault (" + due + " Due!)")
      : ("📓 Mistake Vault (" + total + ")");
    if (due > 0) {
      btn.style.borderColor = "#f43f5e";
      btn.style.boxShadow = "0 0 22px rgba(244,63,94,0.6)";
    }
  }

  function initMistakeVaultUI() {
    if (document.getElementById("paMistakeVaultBtn")) return;
    syncFromSolvedPyqs();

    // Floating Mistake Vault Button (Bottom Right above AI Tutor)
    var btn = el("button",
      "position:fixed;bottom:76px;right:22px;z-index:2147483647;padding:11px 16px;border-radius:999px;" +
      "border:1px solid #a855f7;background:linear-gradient(135deg,#1e1b4b,#311042);" +
      "color:#f8fafc;font:800 12.5px Manrope,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,0.55);cursor:pointer;",
      "📓 Mistake Vault (0)"
    );
    btn.id = "paMistakeVaultBtn";
    btn.type = "button";
    document.body.appendChild(btn);
    updateVaultBadge();

    // Spaced-Revision Smart Toast Banner if 3-day or 7-day questions are due
    var dueList = getDueItems();
    if (dueList.length > 0) {
      var chapters = Array.from(new Set(dueList.map(function (d) { return d.chapter; }))).slice(0, 2).join(", ");
      var toast = el("div",
        "position:fixed;top:68px;right:18px;z-index:999996;max-width:340px;padding:13px 16px;border-radius:16px;" +
        "background:linear-gradient(135deg,#1e1b4b,#4c0519);border:1.5px solid #fb7185;color:#fff;" +
        "box-shadow:0 16px 40px rgba(0,0,0,0.75);font-family:DM Sans,sans-serif;"
      );
      toast.appendChild(el("div", "font:800 12px DM Mono,monospace;color:#fda4af;", "⏰ SPACED-REVISION REMINDER"));
      toast.appendChild(el("div", "font-size:13px;margin:5px 0 10px 0;line-height:1.4;",
        "Aapne " + chapters + " ke " + dueList.length + " questions galat kiye the — aaj 5 min mein dubara solve karein!"
      ));
      var rowB = el("div", "display:flex;gap:8px;");
      var solveNow = el("button", "padding:6px 12px;border-radius:8px;border:none;background:#fb7185;color:#fff;font:800 11.5px Manrope,sans-serif;cursor:pointer;", "Revise Now ⚡");
      var laterBtn = el("button", "padding:6px 10px;border-radius:8px;border:1px solid #475569;background:transparent;color:#cbd5e1;font:700 11px Manrope,sans-serif;cursor:pointer;", "Later");
      solveNow.onclick = function () { toast.remove(); openVaultModal("due"); };
      laterBtn.onclick = function () { toast.remove(); };
      rowB.appendChild(solveNow); rowB.appendChild(laterBtn);
      toast.appendChild(rowB);
      document.body.appendChild(toast);
    }

    // Modal
    var modal = el("div", "display:none;position:fixed;inset:0;background:rgba(3,6,14,0.88);backdrop-filter:blur(10px);z-index:1000001;align-items:center;justify-content:center;padding:14px;");
    var panel = el("div", "width:100%;max-width:780px;max-height:88vh;overflow-y:auto;background:#0b1120;border:1.5px solid #a855f7;border-radius:22px;padding:22px;color:#fff;font-family:DM Sans,sans-serif;");

    var head = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:1px solid #1e293b;padding-bottom:14px;margin-bottom:16px;");
    var titleWrap = el("div");
    titleWrap.appendChild(el("div", "font:700 10.5px DM Mono,monospace;color:#c084fc;letter-spacing:1.3px;", "TOPPER SPACED-REVISION SYSTEM (3-DAY & 7-DAY CYCLE)"));
    titleWrap.appendChild(el("h3", "margin:3px 0 0 0;font:800 20px Manrope,sans-serif;", "📓 Smart Mistake Notebook"));
    var xBtn = el("button", "padding:6px 11px;border-radius:8px;background:#ef4444;border:none;color:#fff;font:800 13px Manrope,sans-serif;cursor:pointer;", "✕");
    xBtn.onclick = function () { modal.style.display = "none"; };
    head.appendChild(titleWrap); head.appendChild(xBtn);

    var filterBar = el("div", "display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap;");
    var fDue = el("button", "padding:7px 14px;border-radius:999px;border:none;background:#8b5cf6;color:#fff;font:800 12px Manrope,sans-serif;cursor:pointer;", "⏰ Due Today");
    var fAll = el("button", "padding:7px 14px;border-radius:999px;border:1px solid #334155;background:#0f172a;color:#94a3b8;font:700 12px Manrope,sans-serif;cursor:pointer;", "📚 All Mistakes");
    var fAdd = el("button", "padding:7px 14px;border-radius:999px;border:1px solid #38bdf8;background:rgba(56,189,248,0.15);color:#7dd3fc;font:800 12px Manrope,sans-serif;cursor:pointer;", "+ Add Custom Mistake");
    filterBar.appendChild(fDue); filterBar.appendChild(fAll); filterBar.appendChild(fAdd);

    var addBox = el("div", "display:none;padding:14px;border-radius:14px;background:#0f172a;border:1px solid #38bdf8;margin-bottom:16px;flex-direction:column;gap:8px;");
    var chIn = el("input", "padding:9px 12px;border-radius:8px;background:#060a13;border:1px solid #334155;color:#fff;font-size:13px;");
    chIn.placeholder = "Chapter Name (e.g. Rotational Motion)";
    var qIn = el("input", "padding:9px 12px;border-radius:8px;background:#060a13;border:1px solid #334155;color:#fff;font-size:13px;");
    qIn.placeholder = "Question or Concept you got wrong...";
    var ansIn = el("input", "padding:9px 12px;border-radius:8px;background:#060a13;border:1px solid #334155;color:#fff;font-size:13px;");
    ansIn.placeholder = "Correct Formula / Answer & Key Takeaway";
    var saveCustomBtn = el("button", "padding:9px 14px;border-radius:9px;border:none;background:#22c55e;color:#052e16;font:800 12.5px Manrope,sans-serif;cursor:pointer;", "Save to 3-Day Revision Vault");
    saveCustomBtn.onclick = function () {
      if (!qIn.value.trim()) return;
      window.paLogMistake({ chapter: chIn.value.trim() || "Physics", question: qIn.value.trim(), correctAnswer: ansIn.value.trim(), explanation: ansIn.value.trim() });
      chIn.value = ""; qIn.value = ""; ansIn.value = "";
      addBox.style.display = "none";
      renderList("all");
    };
    addBox.appendChild(chIn); addBox.appendChild(qIn); addBox.appendChild(ansIn); addBox.appendChild(saveCustomBtn);
    fAdd.onclick = function () { addBox.style.display = (addBox.style.display === "none") ? "flex" : "none"; };

    var listWrap = el("div", "display:flex;flex-direction:column;gap:12px;");
    panel.appendChild(head); panel.appendChild(filterBar); panel.appendChild(addBox); panel.appendChild(listWrap);
    modal.appendChild(panel); document.body.appendChild(modal);

    function renderList(mode) {
      fDue.style.background = mode === "due" ? "#8b5cf6" : "#0f172a";
      fDue.style.color = mode === "due" ? "#fff" : "#94a3b8";
      fAll.style.background = mode === "all" ? "#8b5cf6" : "#0f172a";
      fAll.style.color = mode === "all" ? "#fff" : "#94a3b8";

      var vault = loadVault();
      var items = mode === "due" ? getDueItems() : vault.filter(function (v) { return !v.mastered; });
      listWrap.innerHTML = "";

      if (!items.length) {
        listWrap.appendChild(el("div", "text-align:center;padding:40px 16px;color:#94a3b8;font-size:14px;",
          mode === "due" ? "🎉 Zero revisions due right now! Keep solving PYQs." : "📓 Your Mistake Vault is empty. Wrong PYQs automatically appear here!"
        ));
        return;
      }

      items.forEach(function (item) {
        var card = el("div", "padding:15px;border-radius:14px;background:#0f172a;border:1px solid #334155;");
        var topTag = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:6px;");
        topTag.appendChild(el("span", "padding:3px 9px;border-radius:999px;background:rgba(139,92,246,0.2);color:#c4b5fd;font:700 11px DM Mono,monospace;", "📘 " + item.chapter + " • Cycle " + item.stage + " (" + (item.stage === 1 ? "3-Day" : "7-Day") + ")"));
        topTag.appendChild(el("span", "font:700 11px DM Mono,monospace;color:#fda4af;", "Wrong " + item.wrongCount + "x"));
        card.appendChild(topTag);

        card.appendChild(el("div", "font-size:14.5px;font-weight:700;color:#f8fafc;line-height:1.45;margin-bottom:10px;", item.question));

        var ansReveal = el("div", "display:none;padding:10px 12px;border-radius:10px;background:rgba(34,197,94,0.12);border:1px solid #22c55e;color:#bbf7d0;font-size:13px;margin-bottom:10px;");
        ansReveal.innerHTML = "<b>✅ Correct Answer:</b> " + (item.correctAnswer || "Check solution") + "<br><span style='color:#94a3b8;'>" + (item.explanation || "") + "</span>";
        card.appendChild(ansReveal);

        var actRow = el("div", "display:flex;gap:8px;flex-wrap:wrap;");
        var showAnsBtn = el("button", "padding:6px 12px;border-radius:8px;border:1px solid #38bdf8;background:rgba(56,189,248,0.15);color:#7dd3fc;font:700 11.5px Manrope,sans-serif;cursor:pointer;", "👁️ Show Solution");
        showAnsBtn.onclick = function () { ansReveal.style.display = "block"; };

        var gotItBtn = el("button", "padding:6px 12px;border-radius:8px;border:none;background:#22c55e;color:#052e16;font:800 11.5px Manrope,sans-serif;cursor:pointer;", "✅ Solved Right (+25 XP)");
        gotItBtn.onclick = function () {
          var vAll = loadVault();
          var target = vAll.find(function (x) { return x.id === item.id; });
          if (target) {
            if (target.stage === 1) {
              target.stage = 2;
              target.nextReviewAt = Date.now() + 7 * DAY_MS;
            } else {
              target.mastered = true;
            }
            saveVault(vAll);
          }
          var prof = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
          prof.xp = (prof.xp || 100) + 25;
          localStorage.setItem("pa_super_pro_v6", JSON.stringify(prof));
          if (typeof window.syncProfileToCloud === "function") window.syncProfileToCloud();
          updateVaultBadge();
          renderList(mode);
        };

        actRow.appendChild(showAnsBtn); actRow.appendChild(gotItBtn);
        card.appendChild(actRow);
        listWrap.appendChild(card);
      });
    }

    function openVaultModal(initialMode) {
      modal.style.display = "flex";
      renderList(initialMode || "due");
    }

    fDue.onclick = function () { renderList("due"); };
    fAll.onclick = function () { renderList("all"); };
    btn.onclick = function () { openVaultModal(getDueItems().length > 0 ? "due" : "all"); };
  }

    initMistakeVaultUI();
  window.addEventListener("load", initMistakeVaultUI);
  setTimeout(initMistakeVaultUI, 1000);
})();