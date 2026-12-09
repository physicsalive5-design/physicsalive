(function () {
  if (document.getElementById("paNovaLauncher")) return;

  var NOVA_BASE_URL = "https://nova-ai-three-jade.vercel.app";

    function getVerifiedProfile() {
    var profile = { email: "", name: "", exam: "" };
    try {
      var u = JSON.parse(localStorage.getItem("pa_verified_user") || localStorage.getItem("pa_user") || "{}");
      profile.email = u.email || localStorage.getItem("pa_email") || localStorage.getItem("pa_user_email") || "";
      profile.name = u.name || u.full_name || localStorage.getItem("pa_name") || "";
      profile.exam = u.exam || localStorage.getItem("pa_exam") || "";

      // Also scan Supabase auth token in localStorage if present
      if (!profile.email) {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k && k.indexOf("auth-token") !== -1) {
            var tok = JSON.parse(localStorage.getItem(k) || "{}");
            if (tok && tok.user && tok.user.email) {
              profile.email = tok.user.email;
              profile.name = (tok.user.user_metadata && tok.user.user_metadata.full_name) || profile.email.split("@")[0];
              break;
            }
          }
        }
      }

      // Fallback: read logged-in email/name directly from website navbar/footer pill
      if (!profile.email) {
        var bodyTxt = document.body.innerText || "";
        var m = bodyTxt.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        if (m) profile.email = m[0];
      }
      if (!profile.name && profile.email) {
        profile.name = profile.email.split("@")[0];
      }
    } catch (e) {}
    return profile;
  }

  function buildSyncedNovaUrl(autoPrompt) {
    var u = getVerifiedProfile();
    var params = [];
    if (u.email) params.push("email=" + encodeURIComponent(u.email));
    if (u.name) params.push("name=" + encodeURIComponent(u.name));
    if (u.exam) params.push("exam=" + encodeURIComponent(u.exam));
    if (autoPrompt) params.push("q=" + encodeURIComponent(autoPrompt));
    return params.length ? NOVA_BASE_URL + "/?" + params.join("&") : NOVA_BASE_URL;
  }

  // 1. Floating Launcher + Top Navbar Button
  var launcher = document.createElement("button");
  launcher.id = "paNovaLauncher";
  launcher.type = "button";
  launcher.innerHTML = "⚛ NOVA AI Pro";
  launcher.style.cssText =
    "position:fixed;right:18px;bottom:22px;z-index:99985;padding:11px 18px;border-radius:999px;" +
    "border:1.5px solid rgba(168,85,247,0.8);background:linear-gradient(135deg,#6d28d9,#ec4899);" +
    "color:#fff;font:800 13.5px Manrope,sans-serif;cursor:pointer;" +
    "box-shadow:0 10px 28px rgba(109,40,217,0.55);display:flex;align-items:center;gap:7px;";

  var navLinks = document.querySelector(".nav-links, nav");
  if (navLinks && !document.getElementById("paNavNovaBtn")) {
    var navBtn = document.createElement("button");
    navBtn.id = "paNavNovaBtn";
    navBtn.type = "button";
    navBtn.textContent = "⚛ NOVA AI";
    navBtn.style.cssText =
      "padding:6px 13px;border-radius:999px;border:1px solid rgba(168,85,247,0.65);" +
      "background:rgba(139,92,246,0.2);color:#e9d5ff;font:800 12.5px Manrope,sans-serif;cursor:pointer;";
    navBtn.onclick = function () { openNovaModal(""); };
    navLinks.appendChild(navBtn);
  }

  // 2. Full-Screen Embedded NOVA AI Modal
  var modal = document.createElement("div");
  modal.id = "paNovaModal";
  modal.style.cssText =
    "display:none;position:fixed;inset:0;z-index:99999;background:rgba(4,7,17,0.95);" +
    "backdrop-filter:blur(12px);flex-direction:column;";

  var topBar = document.createElement("div");
  topBar.style.cssText =
    "padding:10px 18px;background:#090e1c;border-bottom:1px solid rgba(139,92,246,0.35);" +
    "display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;";

  var titleGroup = document.createElement("div");
  titleGroup.style.cssText = "display:flex;align-items:center;gap:10px;flex-wrap:wrap;";
  titleGroup.innerHTML =
    "<span style='font:800 14.5px Manrope,sans-serif;color:#fff;'>⚛ NOVA AI PRO</span>" +
    "<span id='paNovaSyncChip' style='font:700 11px DM Mono,monospace;padding:3px 10px;border-radius:999px;background:rgba(34,197,94,0.16);color:#4ade80;border:1px solid rgba(34,197,94,0.4);'>● Cloud Synced</span>";

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.textContent = "✕ Back to Physics Alive";
  closeBtn.style.cssText =
    "padding:7px 14px;border-radius:9px;background:#ef4444;border:none;color:#fff;" +
    "font:700 12.5px Manrope,sans-serif;cursor:pointer;";
  closeBtn.onclick = function () { modal.style.display = "none"; };

  topBar.appendChild(titleGroup);
  topBar.appendChild(closeBtn);

  var iframe = document.createElement("iframe");
  iframe.style.cssText = "flex:1;width:100%;border:none;background:#040711;";
  iframe.allow = "microphone";

  modal.appendChild(topBar);
  modal.appendChild(iframe);

  function pushUserToIframe(pendingPrompt) {
    var u = getVerifiedProfile();
    var chip = document.getElementById("paNovaSyncChip");
    if (chip) {
      chip.textContent = u.email ? "● Cloud Synced: " + (u.name || u.email) : "● Guest Mode (Log in to sync)";
    }
    if (iframe.contentWindow) {
      iframe.contentWindow.postMessage(
        { type: "PA_SYNC_USER", email: u.email || "", name: u.name || "Student", exam: u.exam || "" },
        "*"
      );
      if (pendingPrompt) {
        iframe.contentWindow.postMessage({ type: "PA_ASK_QUESTION", prompt: pendingPrompt }, "*");
      }
    }
  }

  function openNovaModal(autoPrompt) {
    var targetUrl = buildSyncedNovaUrl(autoPrompt);
    modal.style.display = "flex";
    if (!iframe.src || iframe.src === "about:blank") {
      iframe.src = targetUrl;
    } else if (autoPrompt) {
      pushUserToIframe(autoPrompt);
    } else {
      pushUserToIframe("");
    }
  }

  window.openNovaWithDoubt = openNovaModal;
  iframe.onload = function () { pushUserToIframe(""); };
  window.addEventListener("storage", function (e) {
    if (e.key === "pa_verified_user") pushUserToIframe("");
  });

  // 3. One-Click "Ask NOVA AI Why" Auto-Injector on Practice Questions & Chapter Notes
  function injectAskNovaButtons() {
    document.querySelectorAll("button, .option-btn, [data-option]").forEach(function (el) {
      if (el.dataset.paNovaHooked) return;
      el.dataset.paNovaHooked = "1";
      el.addEventListener("click", function () {
        setTimeout(function () {
          var qContainer = el.closest(".question-card, .practice-card, section, .modal-card") || document.body;
          var qHeading = qContainer.querySelector("h3, h2, .question-text");
          if (!qHeading) return;
          var qText = (qHeading.innerText || "").trim();
          if (qText.length < 18 || qContainer.querySelector(".pa-ask-nova-inline")) return;

          var askBtn = document.createElement("button");
          askBtn.type = "button";
          askBtn.className = "pa-ask-nova-inline";
          askBtn.innerHTML = "🤖 Ask NOVA AI: Step-by-Step Solution & Why";
          askBtn.style.cssText =
            "margin-top:12px;padding:9px 15px;border-radius:10px;border:1px solid rgba(56,189,248,0.65);" +
            "background:linear-gradient(135deg,rgba(109,40,217,0.32),rgba(56,189,248,0.22));" +
            "color:#e0f2fe;font:800 12.5px Manrope,sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:6px;";
          askBtn.onclick = function () {
            openNovaModal("Solve this Physics question step-by-step and explain the concept & common traps:\n\n" + qText);
          };
          qHeading.parentNode.insertBefore(askBtn, qHeading.nextSibling);
        }, 180);
      });
    });
  }

  setInterval(injectAskNovaButtons, 2000);
  launcher.onclick = function () { openNovaModal(""); };
  document.body.appendChild(launcher);
  document.body.appendChild(modal);
})();