/* ================= PHYSICS ALIVE: FULL-SCREEN COMMUNITY + PUBLIC STUDENT ID CARD + E2E + VIDEO ================= */
(function () {
  var SB_URL = "https://" + "rzksyeimdamzefeckrem.supabase.co";
  var SB_KEY = "sb_publishable_ahs4VhFeZtePxhXKk6aaaA_p3uCBojF";
  var FOUNDER_EMAIL = "physicsalive5@gmail.com";

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function getSession() {
    try {
      var s = JSON.parse(localStorage.getItem("pa_cloud_session_v1") || "null");
      if (s && s.user && s.user.email && s.access_token) return s;
    } catch (e) {}
    return null;
  }

  function sbChat(path, method, body) {
    return fetch(SB_URL + path, {
      method: method || "GET",
      headers: {
        "apikey": SB_KEY,
        "Authorization": "Bearer " + SB_KEY,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json(); });
  }

  function e2eEncrypt(plain, key) {
    if (!key) return plain;
    var out = [];
    for (var i = 0; i < plain.length; i++) {
      out.push(plain.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return "__E2E__:" + btoa(unescape(encodeURIComponent(JSON.stringify(out))));
  }

  function e2eDecrypt(cipher, key) {
    if (!cipher || cipher.indexOf("__E2E__:") !== 0) return cipher;
    if (!key) return "🔒 [Encrypted Message — Enter Secret Passcode]";
    try {
      var arr = JSON.parse(decodeURIComponent(escape(atob(cipher.slice(8)))));
      var chars = [];
      for (var i = 0; i < arr.length; i++) {
        chars.push(String.fromCharCode(arr[i] ^ key.charCodeAt(i % key.length)));
      }
      return chars.join("");
    } catch (e) {
      return "🔒 [Wrong Secret Passcode]";
    }
  }

  function injectChatMotionStyles() {
    if (document.getElementById("paWaMotionCss")) return;
    var st = document.createElement("style");
    st.id = "paWaMotionCss";
    st.textContent =
      "@keyframes paFloatSym { 0% { transform: translateY(0px) rotate(0deg); opacity: 0.14; } 50% { transform: translateY(-18px) rotate(8deg); opacity: 0.28; } 100% { transform: translateY(0px) rotate(0deg); opacity: 0.14; } }" +
      "@keyframes paMsgPop { from { opacity: 0; transform: translateY(6px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }" +
      "#paWaFeed::-webkit-scrollbar { width: 6px; }" +
      "#paWaFeed::-webkit-scrollbar-thumb { background: rgba(139,92,246,0.55); border-radius: 99px; }" +
      "#paWaChatShell * { box-sizing: border-box; }" +
      "#paWaChatShell.pa-fullscreen { position: fixed !important; inset: 0 !important; width: 100vw !important; max-width: 100vw !important; height: 100dvh !important; margin: 0 !important; border-radius: 0 !important; z-index: 999995 !important; display: flex !important; flex-direction: column !important; }" +
      "#paWaChatShell.pa-fullscreen #paWaStage { flex: 1 1 auto !important; height: auto !important; min-height: 0 !important; }" +
      "@media (max-width: 768px) { #paWaChatShell:not(.pa-minimized) { width: 100% !important; border-radius: 16px !important; } #paWaStage { height: 68dvh !important; } }";
    document.head.appendChild(st);
  }

  function initWhatsAppCommunity() {
    var sec = document.getElementById("community");
    if (!sec || document.getElementById("paWaChatShell")) return;
    injectChatMotionStyles();

    var oldContainer = sec.querySelector(".container") || sec;
    Array.prototype.forEach.call(sec.children, function (ch) {
      if (ch !== oldContainer && ch.tagName !== "HEADER" && !ch.querySelector("h1, h2")) {
        ch.style.display = "none";
      }
    });
    Array.prototype.forEach.call(oldContainer.children, function (ch) {
      if (ch.tagName !== "HEADER" && !ch.querySelector("h1, h2")) {
        ch.style.display = "none";
      }
    });

    // Auto-Responsive Full-Screen Capable Chat Shell
    var shell = el("div",
      "width:100%;max-width:1280px;margin:10px auto;border-radius:20px;overflow:hidden;" +
      "background:#070b14;border:1.5px solid rgba(168,85,247,0.55);" +
      "box-shadow:0 24px 60px rgba(0,0,0,0.75), inset 0 0 0 1px rgba(255,255,255,0.04);" +
      "font-family:DM Sans,sans-serif;color:#fff;position:relative;display:flex;flex-direction:column;"
    );
    shell.id = "paWaChatShell";

    var topBar = el("div",
      "padding:14px 18px;background:linear-gradient(90deg,#0f172a,#1e1b4b);" +
      "border-bottom:1px solid rgba(139,92,246,0.35);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;position:relative;z-index:2;flex-shrink:0;"
    );

    var leftInfo = el("div", "display:flex;align-items:center;gap:12px;");
    var groupIcon = el("div", "width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899);display:flex;align-items:center;justify-content:center;font-size:20px;box-shadow:0 0 16px rgba(236,72,153,0.45);flex-shrink:0;", "⚛️");
    var titleCol = el("div");
    titleCol.appendChild(el("div", "font:800 16.5px Manrope,sans-serif;color:#fff;", "Physics Alive Scholars Hub"));
    var liveBadge = el("div", "font:700 11.5px DM Mono,monospace;color:#4ade80;", "● Live Verified • Tap any Student to View ID Card");
    titleCol.appendChild(liveBadge);
    leftInfo.appendChild(groupIcon);
    leftInfo.appendChild(titleCol);

    var rooms = [
      { id: "general", label: "💬 General" },
      { id: "jee", label: "🚀 JEE" },
      { id: "dm", label: "👤 Private DM" },
      { id: "secret", label: "🔐 Secret E2E" }
    ];
    var activeRoom = "general";
    var dmTargetEmail = FOUNDER_EMAIL;
    var dmTargetName = "Founder";
    var secretRoomName = "";
    var secretPasscode = "";

    var roomBtns = {};
    var roomBar = el("div", "display:flex;gap:7px;flex-wrap:wrap;align-items:center;");
    rooms.forEach(function (rm) {
      var b = el("button", "padding:7px 13px;border-radius:999px;border:1px solid #334155;font:700 12px Manrope,sans-serif;cursor:pointer;transition:0.2s;", rm.label);
      b.type = "button";
      roomBtns[rm.id] = b;
      roomBar.appendChild(b);
    });

    var videoCallBtn = el("button", "padding:7px 12px;border-radius:999px;border:1px solid #22c55e;background:rgba(34,197,94,0.18);color:#4ade80;font:800 12px Manrope,sans-serif;cursor:pointer;", "📹 Video");
    videoCallBtn.type = "button";
    roomBar.appendChild(videoCallBtn);

    var screenShareBtn = el("button", "padding:7px 12px;border-radius:999px;border:1px solid #38bdf8;background:rgba(56,189,248,0.18);color:#7dd3fc;font:800 12px Manrope,sans-serif;cursor:pointer;", "🖥️ Screen");
    screenShareBtn.type = "button";
    roomBar.appendChild(screenShareBtn);

    var isFullScreen = false;
    var fsBtn = el("button", "padding:7px 13px;border-radius:999px;border:1px solid #c084fc;background:rgba(168,85,247,0.22);color:#e9d5ff;font:800 12px Manrope,sans-serif;cursor:pointer;", "⛶ Full Screen");
    fsBtn.type = "button";
    function toggleFullScreen(forceState) {
      isFullScreen = (typeof forceState === "boolean") ? forceState : !isFullScreen;
      if (isFullScreen) {
        shell.classList.add("pa-fullscreen");
        fsBtn.textContent = "✕ Exit Full Screen";
        document.body.style.overflow = "hidden";
      } else {
        shell.classList.remove("pa-fullscreen");
        fsBtn.textContent = "⛶ Full Screen";
        document.body.style.overflow = "";
      }
    }
        fsBtn.onclick = function () { toggleFullScreen(); };
    roomBar.appendChild(fsBtn);

    // === Full-Screen Community Left/Right Swipe to Switch Tabs ===
    var touchStartX = 0;
    var touchStartY = 0;
    var navOrder = ["#home", "#learn", "#practice", "#workspace", "#community", "#compete", "#resources"];

    function navigateAdjacentTab(direction) {
      var curHash = window.location.hash || "#community";
      var idx = navOrder.indexOf(curHash);
      if (idx === -1) idx = navOrder.indexOf("#community");
      var nextIdx = idx + direction;
      if (nextIdx < 0 || nextIdx >= navOrder.length) return;

      if (isFullScreen) toggleFullScreen(false);
      var targetHash = navOrder[nextIdx];
      var navLink = document.querySelector('a[href="' + targetHash + '"]');
      if (navLink) navLink.click();
      else window.location.hash = targetHash;
    }

    shell.addEventListener("touchstart", function (e) {
      if (!e.touches || e.touches.length !== 1) return;
      if (e.target && e.target.closest && e.target.closest("button, input")) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    shell.addEventListener("touchend", function (e) {
      if (!isFullScreen || !touchStartX || !e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      var dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = 0;
      touchStartY = 0;

      if (Math.abs(dx) > 85 && Math.abs(dx) > Math.abs(dy) * 1.8) {
        if (dx < 0) navigateAdjacentTab(1);
        else navigateAdjacentTab(-1);
      }
    }, { passive: true });

    // Auto Full-Screen on Mobile when user opens #community
    if (window.innerWidth <= 768 && window.location.hash === "#community") {
      setTimeout(function () { toggleFullScreen(true); }, 250);
    }
    window.addEventListener("hashchange", function () {
      if (window.location.hash === "#community" && window.innerWidth <= 768) {
        toggleFullScreen(true);
      }
    });

    topBar.appendChild(leftInfo);
    topBar.appendChild(roomBar);

    var dmBar = el("div", "display:none;padding:10px 16px;background:#0d1424;border-bottom:1px solid #1e293b;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;position:relative;z-index:2;flex-shrink:0;");
    var dmLabel = el("div", "font:700 13.5px Manrope,sans-serif;color:#f472b6;", "👤 Private 1-on-1 Chat with: Founder");
    dmBar.appendChild(dmLabel);

    var secretBar = el("div", "display:none;padding:12px 16px;background:linear-gradient(135deg,rgba(16,185,129,0.12),rgba(139,92,246,0.16));border-bottom:1px solid rgba(52,211,153,0.45);flex-direction:column;gap:10px;position:relative;z-index:2;flex-shrink:0;");
    var secTopRow = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;");
    var secStatus = el("div", "font:800 12.5px DM Mono,monospace;color:#34d399;", "🔐 E2E Secret Vault: Create a Private Encrypted Room or Join with Friend's Code");
    var secActionBtns = el("div", "display:flex;gap:6px;align-items:center;");

    var secGenBtn = el("button", "padding:6px 11px;border-radius:8px;background:#1e293b;border:1px solid #34d399;color:#6ee7b7;font:700 11.5px Manrope,sans-serif;cursor:pointer;", "🎲 Auto Room & Code");
    secGenBtn.type = "button";
    var secCopyBtn = el("button", "display:none;padding:6px 11px;border-radius:8px;background:rgba(56,189,248,0.18);border:1px solid #38bdf8;color:#7dd3fc;font:700 11.5px Manrope,sans-serif;cursor:pointer;", "📋 Copy Invite");
    secCopyBtn.type = "button";
    var secLockBtn = el("button", "display:none;padding:6px 11px;border-radius:8px;background:rgba(239,68,68,0.18);border:1px solid #f87171;color:#fca5a5;font:700 11.5px Manrope,sans-serif;cursor:pointer;", "🔒 Exit Room");
    secLockBtn.type = "button";

    secActionBtns.appendChild(secGenBtn); secActionBtns.appendChild(secCopyBtn); secActionBtns.appendChild(secLockBtn);
    secTopRow.appendChild(secStatus); secTopRow.appendChild(secActionBtns);

    var secControls = el("div", "display:flex;gap:8px;flex-wrap:wrap;align-items:center;");
    var secRoomInp = el("input", "flex:1;min-width:140px;padding:9px 12px;border-radius:9px;background:#060a13;border:1px solid #34d399;color:#fff;font:600 13px DM Mono,monospace;");
    secRoomInp.placeholder = "1. Room Name (e.g. KOTA-99)";
    var secCodeInp = el("input", "flex:1;min-width:130px;padding:9px 12px;border-radius:9px;background:#060a13;border:1px solid #34d399;color:#fff;font:600 13px DM Mono,monospace;");
    secCodeInp.placeholder = "2. Secret Passcode (e.g. 7842)";
    var secJoinBtn = el("button", "padding:9px 16px;border-radius:9px;background:linear-gradient(90deg,#10b981,#059669);border:none;color:#052e16;font:800 12.5px Manrope,sans-serif;cursor:pointer;", "🚀 Create / Enter");
    secJoinBtn.type = "button";

    secGenBtn.onclick = function () {
      secRoomInp.value = "PHY-" + Math.floor(1000 + Math.random() * 9000);
      secCodeInp.value = String(Math.floor(100000 + Math.random() * 900000));
    };

    secJoinBtn.onclick = function () {
      if (!secRoomInp.value.trim() || !secCodeInp.value.trim()) {
        alert("⚠️ Enter both Secret Room Name and Secret Passcode!");
        return;
      }
      secretRoomName = secRoomInp.value.trim().toLowerCase();
      secretPasscode = secCodeInp.value.trim();
      secStatus.textContent = "🛡️ E2E ENCRYPTED: [" + secretRoomName.toUpperCase() + "]";
      secControls.style.display = "none";
      secGenBtn.style.display = "none";
      secCopyBtn.style.display = "inline-block";
      secLockBtn.style.display = "inline-block";
      updateRoomTabs();
      lastRenderedSig = "";
      loadMessages();
    };

    secCopyBtn.onclick = function () {
      var inviteTxt = "🔐 Join my End-to-End Encrypted Physics Alive Room!\nRoom Name: " + secretRoomName + "\nSecret Passcode: " + secretPasscode;
      if (navigator.clipboard) navigator.clipboard.writeText(inviteTxt);
      alert("✅ Secret Room Name & Passcode copied!");
    };

    function lockAndHideSecretRoom(autoReason) {
      if (!secretRoomName && !secretPasscode) return;
      secretRoomName = ""; secretPasscode = "";
      secRoomInp.value = ""; secCodeInp.value = "";
      secControls.style.display = "flex";
      secGenBtn.style.display = "inline-block";
      secCopyBtn.style.display = "none";
      secLockBtn.style.display = "none";
      secStatus.textContent = autoReason ? "🔒 Auto-Locked! Re-enter Room & Passcode" : "🔐 E2E Secret Vault";
      updateRoomTabs();
      lastRenderedSig = "";
      loadMessages();
    }
    secLockBtn.onclick = function () { lockAndHideSecretRoom(false); };
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && (secretRoomName || secretPasscode)) lockAndHideSecretRoom(true);
    });

    secControls.appendChild(secRoomInp); secControls.appendChild(secCodeInp); secControls.appendChild(secJoinBtn);
    secretBar.appendChild(secTopRow); secretBar.appendChild(secControls);

    var videoDock = el("div", "display:none;background:#03060c;border-bottom:1px solid #22c55e;position:relative;z-index:3;flex-shrink:0;");
    var videoTop = el("div", "padding:8px 14px;background:#052e16;display:flex;justify-content:space-between;align-items:center;font:700 13px Manrope,sans-serif;color:#86efac;");
    var videoTitle = el("span", "", "📹 Live Session");
    var endCallBtn = el("button", "padding:5px 12px;border-radius:7px;background:#ef4444;border:none;color:#fff;font:800 12px Manrope,sans-serif;cursor:pointer;", "✕ End");
    endCallBtn.type = "button";
    var videoFrame = document.createElement("iframe");
    videoFrame.style.cssText = "width:100%;height:340px;border:none;display:block;";
    videoFrame.allow = "camera; microphone; fullscreen; display-capture; autoplay";
    endCallBtn.onclick = function () { videoFrame.src = "about:blank"; videoDock.style.display = "none"; };
    videoTop.appendChild(videoTitle); videoTop.appendChild(endCallBtn);
    videoDock.appendChild(videoTop); videoDock.appendChild(videoFrame);

    // Large Auto-Fitting Chat Stage
    var stage = el("div", "position:relative;height:72vh;min-height:480px;background:radial-gradient(circle at 18% 20%, rgba(139,92,246,0.16), transparent 45%), radial-gradient(circle at 82% 80%, rgba(236,72,153,0.13), transparent 45%), #050811;overflow:hidden;");
    stage.id = "paWaStage";

    var motionBg = el("div", "position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;");
    [
      { txt: "∫ f(x)dx", top: "12%", left: "8%", dur: "7s" },
      { txt: "⚛", top: "24%", left: "78%", dur: "9s" },
      { txt: "E = mc²", top: "65%", left: "14%", dur: "8s" },
      { txt: "∇ × B = μ₀J", top: "74%", left: "68%", dur: "10s" },
      { txt: "ψ(x,t)", top: "42%", left: "46%", dur: "8.5s" }
    ].forEach(function (it) {
      motionBg.appendChild(el("span",
        "position:absolute;top:" + it.top + ";left:" + it.left + ";font:700 17px DM Mono,monospace;color:#c084fc;user-select:none;will-change:transform,opacity;animation:paFloatSym " + it.dur + " ease-in-out infinite;",
        it.txt
      ));
    });

    var feed = el("div", "position:relative;z-index:1;height:100%;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:14px;scroll-behavior:smooth;");
    feed.id = "paWaFeed";
    stage.appendChild(motionBg); stage.appendChild(feed);

    // === PRIVACY-SAFE PUBLIC STUDENT ID CARD MODAL ===
    var idModal = el("div", "display:none;position:fixed;inset:0;background:rgba(3,6,14,0.86);backdrop-filter:blur(10px);z-index:1000002;align-items:center;justify-content:center;padding:16px;");
    var idCard = el("div", "width:100%;max-width:380px;background:linear-gradient(160deg,#0f172a,#1e1b4b);border:1.5px solid #a855f7;border-radius:24px;padding:24px;color:#fff;font-family:DM Sans,sans-serif;box-shadow:0 25px 70px rgba(0,0,0,0.85);position:relative;text-align:center;");
    var idClose = el("button", "position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.08);border:none;color:#cbd5e1;font-size:16px;cursor:pointer;", "✕");
    idClose.onclick = function () { idModal.style.display = "none"; };
    var idBody = el("div");
    idCard.appendChild(idClose);
    idCard.appendChild(idBody);
    idModal.appendChild(idCard);
    idModal.onclick = function (e) { if (e.target === idModal) idModal.style.display = "none"; };
    document.body.appendChild(idModal);

    function openStudentIdCard(peerEmail, fallbackName) {
      var isFounder = (peerEmail === FOUNDER_EMAIL);
      idBody.innerHTML = "<div style='padding:30px;color:#38bdf8;font-weight:700;'>Loading Verified Student ID...</div>";
      idModal.style.display = "flex";

      sbChat("/rest/v1/pa_analytics?email=eq." + encodeURIComponent(peerEmail) + "&select=name,xp,solved_pyqs,revised_chapters,last_seen&limit=1")
        .then(function (rows) {
          var info = (Array.isArray(rows) && rows[0]) ? rows[0] : {};
          var displayName = isFounder ? "Ashish Kumar" : (info.name || fallbackName || "Physics Scholar");
          var xpVal = info.xp || (isFounder ? 9999 : 100);
          var pyqVal = info.solved_pyqs || 0;
          var chVal = info.revised_chapters || 0;
          var isOnline = info.last_seen && ((Date.now() - new Date(info.last_seen).getTime()) < 120 * 1000);
          var rankTitle = isFounder ? "👑 FOUNDER & CREATOR" : (xpVal >= 1000 ? "🏆 GRANDMASTER SCHOLAR" : (xpVal >= 400 ? "⚡ SENIOR ASPIRANT" : "🎯 VERIFIED SCHOLAR"));

          idBody.innerHTML = "";
          idBody.appendChild(el("div", "font:700 10.5px DM Mono,monospace;letter-spacing:1.5px;color:#c084fc;margin-bottom:14px;", "PHYSICS ALIVE • VERIFIED STUDENT ID"));

          var avWrap = el("div", "width:88px;height:88px;margin:0 auto 12px auto;border-radius:50%;padding:3px;background:linear-gradient(135deg,#8b5cf6,#ec4899,#38bdf8);box-shadow:0 0 24px rgba(139,92,246,0.5);");
          if (isFounder) {
            var fImg = el("img", "width:100%;height:100%;border-radius:50%;object-fit:cover;");
            fImg.src = "founder.png";
            avWrap.appendChild(fImg);
          } else {
            var letterAv = el("div", "width:100%;height:100%;border-radius:50%;background:#090d16;display:flex;align-items:center;justify-content:center;font:800 34px Manrope,sans-serif;color:#fff;", displayName.slice(0, 1).toUpperCase());
            avWrap.appendChild(letterAv);
          }
          idBody.appendChild(avWrap);

          idBody.appendChild(el("div", "font:800 21px Manrope,sans-serif;color:#fff;", displayName));
          idBody.appendChild(el("div", "display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:" + (isFounder ? "rgba(245,158,11,0.22)" : "rgba(56,189,248,0.16)") + ";border:1px solid " + (isFounder ? "#fbbf24" : "#38bdf8") + ";color:" + (isFounder ? "#fde047" : "#7dd3fc") + ";font:800 11px DM Mono,monospace;", rankTitle));
          idBody.appendChild(el("div", "margin-top:8px;font:700 12px DM Mono,monospace;color:" + (isOnline ? "#4ade80" : "#94a3b8") + ";", isOnline ? "● Online Right Now" : "○ Scholar Member"));

          var statsRow = el("div", "display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:18px 0;padding:12px;border-radius:14px;background:rgba(6,10,19,0.75);border:1px solid rgba(139,92,246,0.3);");
          [
            { k: "XP SCORE", v: "⚡ " + xpVal },
            { k: "PYQs SOLVED", v: "🎯 " + pyqVal },
            { k: "CHAPTERS", v: "📘 " + chVal }
          ].forEach(function (st) {
            var cell = el("div");
            cell.appendChild(el("div", "font:800 15px Manrope,sans-serif;color:#fff;", st.v));
            cell.appendChild(el("div", "font:700 9.5px DM Mono,monospace;color:#94a3b8;margin-top:2px;", st.k));
            statsRow.appendChild(cell);
          });
          idBody.appendChild(statsRow);

          idBody.appendChild(el("div", "font:600 11px DM Mono,monospace;color:#64748b;margin-bottom:14px;", "🛡️ Email & Phone Hidden for Student Privacy"));

          var dmAction = el("button", "width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(90deg,#8b5cf6,#ec4899);color:#fff;font:800 14px Manrope,sans-serif;cursor:pointer;", "💬 Message Privately");
          dmAction.onclick = function () {
            idModal.style.display = "none";
            openPrivateWith(peerEmail, displayName);
          };
          idBody.appendChild(dmAction);
        });
    }

    var replyObj = null;
    var replyBar = el("div", "display:none;padding:8px 14px;background:#111827;border-top:1px solid #1e293b;border-left:4px solid #38bdf8;justify-content:space-between;align-items:center;flex-shrink:0;");
    var replyText = el("div", "font-size:13px;color:#cbd5e1;");
    var cancelReply = el("button", "background:none;border:none;color:#94a3b8;font-size:16px;cursor:pointer;", "✕");
    cancelReply.type = "button";
    cancelReply.onclick = function () { replyObj = null; replyBar.style.display = "none"; };
    replyBar.appendChild(replyText); replyBar.appendChild(cancelReply);

    var pendingImage = "";
    var imgPreviewBar = el("div", "display:none;padding:8px 14px;background:#0f172a;border-top:1px solid #1e293b;align-items:center;gap:10px;flex-shrink:0;");
    var imgThumb = el("img", "height:48px;border-radius:8px;border:1px solid #38bdf8;");
    var imgCancel = el("button", "background:#ef4444;border:none;color:#fff;border-radius:6px;padding:4px 10px;font-size:12px;cursor:pointer;", "Remove");
    imgCancel.type = "button";
    imgCancel.onclick = function () { pendingImage = ""; imgPreviewBar.style.display = "none"; };
    imgPreviewBar.appendChild(imgThumb); imgPreviewBar.appendChild(imgCancel);

    var symBar = el("div", "padding:7px 14px;background:#0b1120;border-top:1px solid #1e293b;display:flex;gap:7px;align-items:center;overflow-x:auto;flex-shrink:0;");
    symBar.appendChild(el("span", "font:700 11px DM Mono,monospace;color:#64748b;margin-right:4px;", "SYMBOLS:"));
    ["∫", "√", "θ", "Δ", "π", "ω", "λ", "μ₀", "ε₀", "Ω", "∞", "∝", "≈", "°", "→", "±", "²", "³", "⁻¹"].forEach(function (sym) {
      var sb = el("button", "padding:4px 10px;border-radius:7px;background:#1e293b;border:1px solid #334155;color:#e2e8f0;font:700 14px DM Mono,monospace;cursor:pointer;flex-shrink:0;", sym);
      sb.type = "button";
      sb.onclick = function () { msgInp.value += sym; msgInp.focus(); };
      symBar.appendChild(sb);
    });

    var dock = el("div", "padding:12px 14px;background:#0f172a;border-top:1px solid #1e293b;display:flex;gap:10px;align-items:center;flex-shrink:0;");
    var fileInp = document.createElement("input");
    fileInp.type = "file"; fileInp.accept = "image/*"; fileInp.style.display = "none";

    var photoBtn = el("button", "width:42px;height:42px;border-radius:50%;background:#1e293b;border:1px solid #334155;color:#38bdf8;font-size:18px;cursor:pointer;flex-shrink:0;", "📷");
    photoBtn.type = "button"; photoBtn.title = "Attach Doubt Photo";
    photoBtn.onclick = function () { fileInp.click(); };

    fileInp.onchange = function () {
      var f = fileInp.files && fileInp.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var c = document.createElement("canvas");
          var scale = Math.min(1, 520 / img.width);
          c.width = img.width * scale; c.height = img.height * scale;
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          pendingImage = c.toDataURL("image/jpeg", 0.68);
          imgThumb.src = pendingImage;
          imgPreviewBar.style.display = "flex";
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(f);
    };

    var msgInp = el("input", "flex:1;min-width:0;padding:12px 16px;border-radius:999px;background:#060a13;border:1px solid #334155;color:#fff;font-size:15.5px;outline:none;");
    msgInp.placeholder = "Message Physics Alive Scholars...";

    var sendBtn = el("button", "padding:12px 20px;border-radius:999px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border:none;color:#fff;font:800 14.5px Manrope,sans-serif;cursor:pointer;flex-shrink:0;", "Send ➤");
    sendBtn.type = "button";

    dock.appendChild(fileInp); dock.appendChild(photoBtn); dock.appendChild(msgInp); dock.appendChild(sendBtn);

    shell.appendChild(topBar); shell.appendChild(dmBar); shell.appendChild(secretBar);
    shell.appendChild(videoDock); shell.appendChild(stage); shell.appendChild(replyBar);
    shell.appendChild(imgPreviewBar); shell.appendChild(symBar); shell.appendChild(dock);
    oldContainer.appendChild(shell);

    var localReactions = JSON.parse(localStorage.getItem("pa_chat_reacts_v1") || "{}");
    var lastRenderedSig = "";

    function getActiveRoomId(myEm) {
      if (activeRoom === "dm") {
        if (!myEm) return "";
        var pair = [myEm.toLowerCase().trim(), dmTargetEmail.toLowerCase().trim()].sort();
        return "dm_" + pair[0] + "__" + pair[1];
      }
      if (activeRoom === "secret") {
        if (!secretRoomName) return "";
        return "sec_" + secretRoomName.replace(/[^a-z0-9_-]/g, "");
      }
      return activeRoom;
    }

    function startLiveSession(mode, customSlug) {
      var sess = getSession();
      if (!sess || !sess.user || !sess.user.email) {
        alert("🔐 Please Login with your Verified Gmail first!");
        return;
      }
      var isScreen = (mode === "screen");
      var myEmail = sess.user.email.toLowerCase().trim();
      var slug = customSlug || ("PhysicsAlive-" + (isScreen ? "Screen-" : "Video-") + (getActiveRoomId(myEmail) || "General") + "-" + Math.floor(1000 + Math.random() * 9000));

      videoTitle.textContent = isScreen ? ("🖥️ Live Screen Share: " + slug) : ("📹 Pure HD Video Call: " + slug);
      var roomHash = slug.replace(/[^a-zA-Z0-9]/g, "").slice(0, 28);
      var vdoUrl = isScreen
        ? ("https://" + "vdo.ninja/?room=" + roomHash + "&screenshare&cleanoutput&autostart")
        : ("https://" + "vdo.ninja/?room=" + roomHash + "&webcam&cleanoutput&autostart");

      videoFrame.src = vdoUrl;
      videoDock.style.display = "block";

      if (!customSlug) {
        var rId = getActiveRoomId(myEmail);
        if (rId) {
          var prof = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
          var senderName = (prof.name && prof.name !== "undefined") ? prof.name : myEmail.split("@")[0];
          var msgLabel = isScreen ? "🖥️ Started Live Screen Sharing!" : "📹 Started a Live Video Call!";
          var payload = "__PA_JSON__:" + JSON.stringify({ text: msgLabel, callSlug: slug, callMode: mode });
          if (activeRoom === "secret" && secretPasscode) payload = e2eEncrypt(payload, secretPasscode);
          sbChat("/rest/v1/pa_live_chat", "POST", { room: rId, sender: senderName, email: myEmail, message: payload }).then(function () {
            lastRenderedSig = "";
            loadMessages();
          });
        }
      }
    }

    videoCallBtn.onclick = function () { startLiveSession("video", ""); };
    screenShareBtn.onclick = function () { startLiveSession("screen", ""); };

    function openPrivateWith(peerEmail, peerName) {
      if (!peerEmail) return;
      activeRoom = "dm";
      dmTargetEmail = peerEmail.toLowerCase().trim();
      dmTargetName = peerName || "Scholar";
      dmLabel.textContent = "👤 Private 1-on-1 Chat with: " + dmTargetName;
      lastRenderedSig = "";
      updateRoomTabs();
      loadMessages();
    }

    function updateRoomTabs() {
      Object.keys(roomBtns).forEach(function (k) {
        var active = (k === activeRoom);
        roomBtns[k].style.background = active ? "linear-gradient(90deg,#8b5cf6,#ec4899)" : "#0f172a";
        roomBtns[k].style.borderColor = active ? "#f472b6" : "#334155";
        roomBtns[k].style.color = active ? "#fff" : "#94a3b8";
      });
      dmBar.style.display = (activeRoom === "dm") ? "flex" : "none";
      secretBar.style.display = (activeRoom === "secret") ? "flex" : "none";
      msgInp.placeholder = activeRoom === "secret"
        ? (secretRoomName ? "Send E2E Encrypted message..." : "Enter Room Name & Passcode above...")
        : (activeRoom === "dm" ? ("Private message to " + dmTargetName + "...") : ("Message #" + activeRoom + " scholars..."));
    }

    Object.keys(roomBtns).forEach(function (k) {
      roomBtns[k].onclick = function () {
        activeRoom = k;
        lastRenderedSig = "";
        updateRoomTabs();
        loadMessages();
      };
    });
    updateRoomTabs();

    function renderMessages(rows) {
      var sig = activeRoom + "|" + secretRoomName + "|" + secretPasscode + "|" + JSON.stringify(localReactions) + "|" + rows.map(function (r) { return r.id + ":" + (r.message || "").length; }).join(",");
      if (sig === lastRenderedSig) return;
      lastRenderedSig = sig;

      var sess = getSession();
      var myEmail = (sess && sess.user && sess.user.email) ? sess.user.email.toLowerCase().trim() : "";
      var isFounderMe = (myEmail === FOUNDER_EMAIL);

      var wasAtBottom = (feed.scrollHeight - feed.scrollTop - feed.clientHeight) < 110;
      feed.innerHTML = "";

      if (activeRoom === "dm" && !myEmail) {
        feed.appendChild(el("div", "text-align:center;padding:50px 16px;color:#f472b6;font:700 15px Manrope,sans-serif;", "👤 Please Login with your Verified Gmail to unlock Private 1-on-1 DMs!"));
        return;
      }

      if (activeRoom === "secret" && (!secretRoomName || !secretPasscode)) {
        feed.appendChild(el("div", "text-align:center;padding:50px 16px;color:#34d399;font:700 15px Manrope,sans-serif;", "🔐 Enter a Secret Room Name & Secret Passcode above to start End-to-End Encrypted Chat!"));
        return;
      }

      if (!rows.length) {
        feed.appendChild(el("div", "text-align:center;padding:50px 16px;color:#94a3b8;font-size:15px;", "✨ No messages here yet. Start the conversation!"));
        return;
      }

      rows.forEach(function (m) {
        var rawText = m.message || "";
        if (activeRoom === "secret") {
          rawText = e2eDecrypt(rawText, secretPasscode);
        }

        var replyMeta = null;
        var imgData = "";
        var callSlug = "";
        var callMode = "video";

        if (rawText.indexOf("__PA_JSON__:") === 0) {
          try {
            var parsed = JSON.parse(rawText.slice(12));
            rawText = parsed.text || "";
            replyMeta = parsed.reply || null;
            imgData = parsed.img || "";
            callSlug = parsed.callSlug || "";
            callMode = parsed.callMode || "video";
          } catch (e) {}
        }

        var msgEmail = (m.email || "").toLowerCase().trim();
        var isMine = !!(myEmail && msgEmail === myEmail);
        var isFounderMsg = (msgEmail === FOUNDER_EMAIL);

        var row = el("div", "display:flex;align-items:flex-end;gap:10px;animation:paMsgPop 0.2s ease-out;justify-content:" + (isMine ? "flex-end" : "flex-start") + ";");

        if (!isMine) {
          var av = el("div",
            "width:38px;height:38px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;" +
            "font:800 14.5px Manrope,sans-serif;color:#fff;" +
            "background:" + (isFounderMsg ? "linear-gradient(135deg,#f59e0b,#db2777)" : "linear-gradient(135deg,#3b82f6,#8b5cf6)") + ";" +
            "border:1.5px solid " + (isFounderMsg ? "#fde047" : "#475569") + ";"
          );
          if (isFounderMsg) {
            var fAvImg = el("img", "width:100%;height:100%;object-fit:cover;");
            fAvImg.src = "founder.png";
            av.appendChild(fAvImg);
          } else {
            av.textContent = (m.sender || "S").slice(0, 1).toUpperCase();
          }
          av.title = "View " + (m.sender || "Scholar") + "'s Student ID Card";
          av.onclick = function () { openStudentIdCard(msgEmail, m.sender); };
          row.appendChild(av);
        }

        var bubble = el("div",
          "width:100%;padding:12px 16px;position:relative;word-break:break-word;" +
          (isMine
            ? "border-radius:18px 18px 4px 18px;background:linear-gradient(135deg,#6d28d9,#4f46e5);color:#fff;box-shadow:0 5px 16px rgba(109,40,217,0.32);"
            : "border-radius:18px 18px 18px 4px;background:rgba(17,24,39,0.94);border:1px solid " + (isFounderMsg ? "rgba(251,191,36,0.55)" : "#1e293b") + ";color:#f8fafc;")
        );

        if (!isMine) {
          var head = el("div", "display:flex;align-items:center;gap:7px;margin-bottom:5px;flex-wrap:wrap;");
          var nameLink = el("span", "font:800 13.5px Manrope,sans-serif;cursor:pointer;text-decoration:underline dotted;color:" + (isFounderMsg ? "#fde047" : "#38bdf8") + ";", m.sender || "Scholar");
          nameLink.onclick = function () { openStudentIdCard(msgEmail, m.sender); };
          head.appendChild(nameLink);
          if (isFounderMsg) {
            head.appendChild(el("span", "padding:2px 8px;border-radius:999px;background:rgba(245,158,11,0.22);border:1px solid #fbbf24;color:#fef08a;font:800 10px DM Mono,monospace;", "👑 FOUNDER"));
          }
          bubble.appendChild(head);
        }

        if (replyMeta) {
          var qBox = el("div", "padding:6px 10px;margin-bottom:6px;border-radius:8px;background:rgba(0,0,0,0.3);border-left:3px solid #38bdf8;font-size:13px;color:#cbd5e1;");
          qBox.appendChild(el("div", "font-weight:800;color:#38bdf8;", replyMeta.sender));
          qBox.appendChild(el("div", "", (replyMeta.text || "").slice(0, 75)));
          bubble.appendChild(qBox);
        }

        if (imgData) {
          var pic = el("img", "max-width:100%;max-height:240px;border-radius:11px;margin-bottom:6px;display:block;cursor:pointer;");
          pic.src = imgData;
          pic.onclick = function () { window.open(imgData, "_blank"); };
          bubble.appendChild(pic);
        }

             if (rawText) {
       var fmtDiv = el("div", "font-size:15.5px;line-height:1.55;white-space:pre-wrap;");
       var safeHtml = rawText
         .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
         .replace(/\$\$(.+?)\$\$/g, "<div style='margin:6px 0;padding:8px 12px;border-radius:10px;background:rgba(56,189,248,0.12);border:1px solid rgba(56,189,248,0.38);font-family:Georgia,serif;font-style:italic;font-size:16.5px;color:#e0f2fe;'>$1</div>")
         .replace(/\^([0-9a-zA-Z+-]+)/g, "<sup style='color:#7dd3fc;'>$1</sup>")
         .replace(/_([0-9a-zA-Z]+)/g, "<sub style='color:#c4b5fd;'>$1</sub>");
       fmtDiv.innerHTML = safeHtml;
       bubble.appendChild(fmtDiv);
     }

        if (callSlug) {
          var joinLabel = (callMode === "screen") ? "🖥️ Join Live Screen Share" : "📹 Join Live Video Call";
          var joinBtn = el("button", "margin-top:8px;padding:7px 14px;border-radius:9px;background:#22c55e;border:none;color:#052e16;font:800 12.5px Manrope,sans-serif;cursor:pointer;display:block;", joinLabel);
          joinBtn.type = "button";
          joinBtn.onclick = function () { startLiveSession(callMode, callSlug); };
          bubble.appendChild(joinBtn);
        }

        var tStr = m.created_at ? new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Now";
        bubble.appendChild(el("div", "text-align:right;margin-top:4px;font:500 10.5px DM Mono,monospace;opacity:0.82;", tStr + (isMine ? " ✓✓" : "")));

        if (localReactions[m.id]) {
          bubble.appendChild(el("div", "position:absolute;bottom:-10px;" + (isMine ? "left:10px;" : "right:10px;") + "background:#1e293b;border:1px solid #475569;border-radius:999px;padding:1px 7px;font-size:12px;", localReactions[m.id]));
        }

        bubble.ondblclick = function () {
          localReactions[m.id] = "❤️";
          localStorage.setItem("pa_chat_reacts_v1", JSON.stringify(localReactions));
          lastRenderedSig = "";
          loadMessages();
        };

        var msgCol = el("div", "display:flex;flex-direction:column;max-width:82%;align-items:" + (isMine ? "flex-end" : "flex-start") + ";");
        msgCol.appendChild(bubble);

        var outBar = el("div", "display:flex;align-items:center;gap:9px;margin-top:5px;padding:0 4px;font-size:11.5px;color:#94a3b8;");
        var repBtn = el("button", "background:none;border:none;color:#94a3b8;font:700 11.5px Manrope,sans-serif;cursor:pointer;padding:0;", "↩ Reply");
        repBtn.type = "button";
        repBtn.onclick = function () {
          replyObj = { sender: m.sender || "Scholar", text: rawText || "📷 Photo" };
          replyText.textContent = "Replying to " + replyObj.sender + ": " + replyObj.text.slice(0, 50);
          replyBar.style.display = "flex";
          msgInp.focus();
        };
        outBar.appendChild(repBtn);

        if (!isMine && activeRoom !== "dm" && activeRoom !== "secret") {
          var idQuick = el("button", "background:none;border:none;color:#c084fc;font:700 11.5px Manrope,sans-serif;cursor:pointer;padding:0;", "🪪 ID Card");
          idQuick.type = "button";
          idQuick.onclick = function () { openStudentIdCard(msgEmail, m.sender); };
          outBar.appendChild(idQuick);
        }

        ["❤️", "🔥", "👍"].forEach(function (emo) {
          var eb = el("button", "background:none;border:none;font-size:12.5px;cursor:pointer;padding:0;", emo);
          eb.type = "button";
          eb.onclick = function () {
            localReactions[m.id] = emo;
            localStorage.setItem("pa_chat_reacts_v1", JSON.stringify(localReactions));
            lastRenderedSig = "";
            loadMessages();
          };
          outBar.appendChild(eb);
        });
             if (!isMine && activeRoom !== "secret") {
       var solBtn = el("button", "background:rgba(34,197,94,0.16);border:1px solid #22c55e;border-radius:999px;padding:1px 8px;color:#4ade80;font:800 10.5px Manrope,sans-serif;cursor:pointer;", "✅ Best Solution (+50 XP)");
       solBtn.type = "button";
       solBtn.onclick = function () {
         if (!myEmail) { alert("🔐 Please Login first!"); return; }
         solBtn.textContent = "🏆 Verified (+50 XP)";
         solBtn.disabled = true;
         sbChat("/rest/v1/pa_analytics?email=eq." + encodeURIComponent(msgEmail) + "&select=xp")
           .then(function (r) {
             var curXp = (Array.isArray(r) && r[0] && r[0].xp) ? r[0].xp : 100;
             return sbChat("/rest/v1/pa_analytics?email=eq." + encodeURIComponent(msgEmail), "PATCH", { xp: curXp + 50 });
           })
           .then(function () {
             alert("🎉 Verified Solution! +50 XP awarded to " + (m.sender || "Scholar") + "!");
           });
       };
       outBar.appendChild(solBtn);
     }

        if (isFounderMe || isMine) {
          var delBtn = el("button", "background:none;border:none;color:#fda4af;font:700 11.5px Manrope,sans-serif;cursor:pointer;padding:0;", "🗑️");
          delBtn.type = "button";
          delBtn.onclick = function () {
            if (!confirm("Delete this message?")) return;
            sbChat("/rest/v1/pa_live_chat?id=eq." + m.id, "DELETE").then(function () { lastRenderedSig = ""; loadMessages(); });
          };
          outBar.appendChild(delBtn);
        }

        msgCol.appendChild(outBar);
        row.appendChild(msgCol);
        feed.appendChild(row);
      });

      if (wasAtBottom) feed.scrollTop = feed.scrollHeight;
    }

    function loadMessages() {
      if (document.hidden) return;
      var sess = getSession();
      var myEmail = (sess && sess.user && sess.user.email) ? sess.user.email.toLowerCase().trim() : "";
      var queryRoom = getActiveRoomId(myEmail);
      if (!queryRoom) { renderMessages([]); return; }

      sbChat("/rest/v1/pa_live_chat?room=eq." + encodeURIComponent(queryRoom) + "&select=*&order=created_at.asc&limit=80")
        .then(function (rows) {
          if (Array.isArray(rows)) renderMessages(rows);
        })
        .catch(function () {});
    }

    function sendMessage() {
      var sess = getSession();
      if (!sess || !sess.user || !sess.user.email) {
        alert("🔐 Please verify your Gmail & Login first (bottom-left Cloud ID button) to chat!");
        var loginBtn = document.getElementById("paFloatingCloudBtn");
        if (loginBtn) loginBtn.click();
        return;
      }

      if (activeRoom === "secret" && (!secretRoomName || !secretPasscode)) {
        alert("🔐 Please enter Secret Room Name & Secret Passcode above and click Create / Enter!");
        return;
      }

      var txt = msgInp.value.trim();
      if (!txt && !pendingImage) return;

      var myEmail = sess.user.email.toLowerCase().trim();
      var prof = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
      var senderName = (prof.name && prof.name !== "undefined") ? prof.name : myEmail.split("@")[0];
      var targetRoom = getActiveRoomId(myEmail);

      var finalPayload = txt;
      if (replyObj || pendingImage) {
        finalPayload = "__PA_JSON__:" + JSON.stringify({ text: txt, reply: replyObj, img: pendingImage });
      }
      if (activeRoom === "secret") {
        finalPayload = e2eEncrypt(finalPayload, secretPasscode);
      }

      msgInp.value = "";
      replyObj = null;
      replyBar.style.display = "none";
      pendingImage = "";
      imgPreviewBar.style.display = "none";

      sbChat("/rest/v1/pa_live_chat", "POST", {
        room: targetRoom,
        sender: senderName,
        email: myEmail,
        message: finalPayload
      }).then(function () {
        lastRenderedSig = "";
        loadMessages();
        setTimeout(function () { feed.scrollTop = feed.scrollHeight; }, 100);
      });
    }

    sendBtn.onclick = sendMessage;
    msgInp.onkeydown = function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    };

    loadMessages();
    setInterval(loadMessages, 3500);
  }

    function ensureChatMounted() {
    initWhatsAppCommunity();
    var sec = document.getElementById("community");
    var sh = document.getElementById("paWaChatShell");
    if (sec && sh) {
      sh.style.display = "flex";
      sh.style.visibility = "visible";
      sh.style.opacity = "1";
    }
  }

  ensureChatMounted();
  window.addEventListener("load", ensureChatMounted);
  window.addEventListener("hashchange", function () {
    setTimeout(ensureChatMounted, 80);
  });
  setTimeout(ensureChatMounted, 1200);
})();