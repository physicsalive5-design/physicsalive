(function () {
  var SB_URL = "https://" + "rzksyeimdamzefeckrem.supabase.co";
  var SB_KEY = "sb_publishable_ahs4VhFeZtePxhXKk6aaaA_p3uCBojF";
  var SESSION_KEY = "pa_cloud_session_v1";

  var EJS_PUBLIC_KEY = "KQoBXcNYu6d4KJhTh";
  var EJS_SERVICE_ID = "service_ftk03v9";
  var EJS_TEMPLATE_ID = "template_22hu5hl";

  if (window.emailjs) {
    emailjs.init({ publicKey: EJS_PUBLIC_KEY });
  }

  function sbReq(path, method, body, token) {
    return fetch(SB_URL + path, {
      method: method || "GET",
      headers: {
        "apikey": SB_KEY,
        "Content-Type": "application/json",
        "Authorization": "Bearer " + (token || SB_KEY)
      },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) {
      return r.text().then(function (t) {
        var d = {};
        try { d = t ? JSON.parse(t) : {}; } catch (e) { d = { message: t }; }
        if (!r.ok) throw new Error(d.msg || d.error_description || d.message || "Error");
        return d;
      });
    });
  }

  function applyUser(u) {
    if (!u) return;
    var m = u.user_metadata || {};
    var c = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    c.name = m.full_name || c.name || (u.email ? u.email.split("@")[0] : "Student");
    c.email = u.email || c.email || "";
    c.exam = m.exam || c.exam || "JEE Main & Advanced";
    c.category = m.category || c.category || "General";
    c.dream = m.dream || c.dream || "IIT Bombay / AIIMS Delhi";
    c.mobile = m.mobile || c.mobile || "";
    c.motto = m.motto || c.motto || "";
    if (m.avatar && m.avatar.length > 10) c.avatar = m.avatar;
    c.xp = typeof m.xp === "number" ? Math.max(100, m.xp) : Math.max(100, c.xp || 100);
    c.lockedCore = true;
    localStorage.setItem("pa_super_pro_v6", JSON.stringify(c));
  }

  // Global Cross-Device Cloud Profile Sync Function
  window.syncProfileToCloud = function () {
    var sess = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!sess || !sess.access_token) return;
    var c = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    var avatarToSave = (c.avatar && c.avatar.length < 45000) ? c.avatar : "";
    sbReq("/auth/v1/user", "PUT", {
      data: {
        full_name: c.name || "",
        exam: c.exam || "JEE Main & Advanced",
        category: c.category || "General",
        dream: c.dream || "",
        mobile: c.mobile || "",
        motto: c.motto || "",
        avatar: avatarToSave,
        xp: c.xp || 100,
        locked_core: true
      }
    }, sess.access_token).then(function (updatedUser) {
      if (updatedUser && updatedUser.id) {
        sess.user = updatedUser;
        localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
      }
    }).catch(function () {});
  };

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function initCloudUI() {
    if (document.getElementById("paFloatingCloudBtn")) return;
    var sess = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");

    // Fetch latest cloud metadata on page load so cross-device updates appear immediately
    if (sess && sess.access_token) {
      sbReq("/auth/v1/user", "GET", null, sess.access_token).then(function (freshUser) {
        if (freshUser && freshUser.email) {
          sess.user = freshUser;
          localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
          applyUser(freshUser);
        }
      }).catch(function () {});
    }

    var floatBtn = el("button", "position:fixed;bottom:22px;left:22px;z-index:999998;padding:12px 18px;border-radius:999px;border:1px solid #a855f7;background:linear-gradient(135deg,#1e1b4b,#3b0764);color:#fff;font:800 13px Manrope,sans-serif;box-shadow:0 10px 30px rgba(139,92,246,0.45);cursor:pointer;", (sess && sess.user) ? "☁️ " + sess.user.email : "🔐 Login / Sign Up (Cloud ID)");
    floatBtn.id = "paFloatingCloudBtn";
    floatBtn.type = "button";
    document.body.appendChild(floatBtn);

    var modal = el("div", "display:none;position:fixed;inset:0;background:rgba(4,7,14,0.88);backdrop-filter:blur(8px);z-index:999999;align-items:center;justify-content:center;padding:16px;");
    var box = el("div", "width:100%;max-width:410px;background:#0e1525;border:1px solid #8b5cf6;border-radius:18px;padding:24px;color:#fff;font-family:DM Sans,sans-serif;");

    var top = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    var title = el("h3", "margin:0;font:800 19px Manrope,sans-serif;", "Cloud Student Login");
    var xBtn = el("button", "background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;", "✕");
    xBtn.onclick = function () { modal.style.display = "none"; };
    top.appendChild(title);
    top.appendChild(xBtn);

    var tabs = el("div", "display:flex;gap:6px;margin-bottom:14px;background:#090d16;padding:4px;border-radius:10px;");
    var bLog = el("button", "flex:1;padding:8px;border:none;border-radius:8px;background:#8b5cf6;color:#fff;font-weight:700;font-size:12px;cursor:pointer;", "Login");
    var bReg = el("button", "flex:1;padding:8px;border:none;border-radius:8px;background:transparent;color:#94a3b8;font-weight:700;font-size:12px;cursor:pointer;", "Create Account");
    var bFgt = el("button", "flex:1;padding:8px;border:none;border-radius:8px;background:transparent;color:#94a3b8;font-weight:700;font-size:12px;cursor:pointer;", "Forgot Password");
    [bLog, bReg, bFgt].forEach(function (b) { b.type = "button"; tabs.appendChild(b); });

    var bodyArea = el("div");
    var msg = el("div", "margin-top:12px;font-size:12px;color:#38bdf8;line-height:1.4;");

    box.appendChild(top);
    box.appendChild(tabs);
    box.appendChild(bodyArea);
    box.appendChild(msg);
    modal.appendChild(box);
    document.body.appendChild(modal);

    function field(type, ph) {
      var i = el("input", "width:100%;box-sizing:border-box;margin:5px 0 11px 0;padding:10px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:13px;");
      i.type = type; i.placeholder = ph; return i;
    }

    function setTab(active) {
      [bLog, bReg, bFgt].forEach(function (b) { b.style.background = "transparent"; b.style.color = "#94a3b8"; });
      active.style.background = "#8b5cf6"; active.style.color = "#fff";
      msg.textContent = ""; bodyArea.innerHTML = "";
    }

    function openLogin() {
      setTab(bLog); title.textContent = "Login (Any Phone / PC)";
      if (sess && sess.user) {
        bodyArea.appendChild(el("div", "padding:12px;border-radius:10px;background:#090d16;margin-bottom:12px;font-size:13px;", "✅ Verified Cloud ID: " + sess.user.email));
        var out = el("button", "width:100%;padding:10px;border-radius:9px;border:none;background:#ef4444;color:#fff;font-weight:800;cursor:pointer;", "Logout from Cloud");
        out.onclick = function () { localStorage.removeItem(SESSION_KEY); location.reload(); };
        bodyArea.appendChild(out); return;
      }
            var eIn = field("text", "11-Digit Student ID  OR  Verified Gmail");
      var pIn = field("password", "Password");
      var go = el("button", "width:100%;padding:11px;border-radius:10px;border:none;background:linear-gradient(90deg,#8b5cf6,#ec4899);color:#fff;font-weight:800;cursor:pointer;", "🔐 Login with Student ID / Gmail");
      go.onclick = function () {
        var rawId = eIn.value.trim(), pw = pIn.value;
        if (!rawId || !pw) { msg.style.color = "#f87171"; msg.textContent = "⚠️ Enter Student ID (or Gmail) and Password."; return; }
        msg.style.color = "#38bdf8"; msg.textContent = "Verifying credentials & syncing profile...";

        var resolveEmailPromise = /^\d{11}$/.test(rawId)
          ? fetch(SB_URL + "/rest/v1/pa_analytics?id=eq.sid_" + rawId + "&select=email", {
              headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
            })
              .then(function (r) { return r.json(); })
              .then(function (rows) {
                if (Array.isArray(rows) && rows.length && rows[0].email) return rows[0].email;
                throw new Error("11-Digit Student ID not found! Login once with Gmail to link ID.");
              })
          : Promise.resolve(rawId);

        resolveEmailPromise
          .then(function (resolvedEmail) {
            return sbReq("/auth/v1/token?grant_type=password", "POST", { email: resolvedEmail, password: pw });
          })
          .then(function (r) {
            localStorage.setItem(SESSION_KEY, JSON.stringify(r));
            applyUser(r.user);
            msg.style.color = "#4ade80";
            msg.textContent = "✅ Student ID Verified & Synced! Loading...";
            setTimeout(function () { location.reload(); }, 600);
          })
          .catch(function (e) {
            msg.style.color = "#f87171";
            msg.textContent = "❌ " + e.message;
          });
      };
      bodyArea.appendChild(eIn); bodyArea.appendChild(pIn); bodyArea.appendChild(go);
    }

    function openSignup() {
      setTab(bReg); title.textContent = "Create Verified Cloud ID";

      var step1 = el("div");
      var nIn = field("text", "Full Name * (Permanent after save)");
      var eIn = field("email", "Gmail Address * (OTP will be sent here)");
      var streamSel = el("select", "width:100%;box-sizing:border-box;margin:5px 0 11px 0;padding:10px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:13px;");
      ["", "JEE Main & Advanced", "NEET UG (Medical)", "Class 11 & 12 Boards / Olympiad"].forEach(function (opt, i) {
        var o = document.createElement("option");
        o.value = opt;
        o.textContent = i === 0 ? "Select Target Stream / Exam * (Required)" : opt;
        streamSel.appendChild(o);
      });
      var pIn = field("password", "Create Password * (min 6 chars)");
      var sendOtpBtn = el("button", "width:100%;padding:11px;border-radius:10px;border:none;background:#8b5cf6;color:#fff;font-weight:800;cursor:pointer;", "📩 Send 6-Digit Verification OTP");
      sendOtpBtn.type = "button";
      step1.appendChild(nIn); step1.appendChild(eIn); step1.appendChild(streamSel); step1.appendChild(pIn); step1.appendChild(sendOtpBtn);
      var step2 = el("div", "display:none;");
      var infoBox = el("div", "padding:10px 12px;border-radius:9px;background:rgba(56,189,248,0.12);border:1px solid #38bdf8;font-size:12px;color:#bae6fd;margin-bottom:10px;");
      var otpIn = field("text", "Enter 6-Digit OTP");
      otpIn.maxLength = 6;
      otpIn.style.letterSpacing = "6px";
      otpIn.style.fontSize = "18px";
      otpIn.style.textAlign = "center";
      otpIn.style.fontWeight = "800";

      var verifyBtn = el("button", "width:100%;padding:11px;border-radius:10px;border:none;background:#22c55e;color:#052e16;font-weight:800;cursor:pointer;margin-bottom:8px;", "✅ Verify OTP & Lock Details");
      verifyBtn.type = "button";

      var backBtn = el("button", "width:100%;padding:8px;border-radius:8px;border:1px solid #334155;background:transparent;color:#94a3b8;font-size:11px;cursor:pointer;", "← Change Email / Resend OTP");
      backBtn.type = "button";

      step2.appendChild(infoBox); step2.appendChild(otpIn); step2.appendChild(verifyBtn); step2.appendChild(backBtn);
      bodyArea.appendChild(step1);
      bodyArea.appendChild(step2);

      var generatedOtp = "";
      var otpExpiry = 0;

      sendOtpBtn.onclick = function () {
        var nm = nIn.value.trim(), em = eIn.value.trim(), st = streamSel.value, pw = pIn.value;
        if (!nm || !em || em.indexOf("@") === -1 || !st || pw.length < 6) {
          msg.style.color = "#f87171";
          msg.textContent = "⚠️ Full Name, Gmail, Target Stream & 6+ char Password are required!";
          return;
        }
        if (!window.emailjs) {
          msg.style.color = "#f87171";
          msg.textContent = "❌ EmailJS library not loaded.";
          return;
        }

        emailjs.init({ publicKey: EJS_PUBLIC_KEY });
        generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
        otpExpiry = Date.now() + 15 * 60 * 1000;
        var validTill = new Date(otpExpiry).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

        sendOtpBtn.disabled = true;
        msg.style.color = "#38bdf8";
        msg.textContent = "⏳ Sending 6-digit OTP to " + em + "...";

        emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_ID, {
          email: em,
          passcode: generatedOtp,
          time: validTill
        }).then(function () {
          sendOtpBtn.disabled = false;
          step1.style.display = "none";
          step2.style.display = "block";
          infoBox.textContent = "📩 6-digit OTP sent to " + em + " (Check Inbox & Spam).";
          msg.style.color = "#4ade80";
          msg.textContent = "Enter the 6-digit OTP received on your Gmail.";
          otpIn.focus();
        }).catch(function (err) {
          sendOtpBtn.disabled = false;
          msg.style.color = "#f87171";
          msg.textContent = "❌ Failed to send OTP: " + (err.text || err.message || "Error");
        });
      };

      backBtn.onclick = function () {
        step2.style.display = "none";
        step1.style.display = "block";
        msg.textContent = "";
      };

      verifyBtn.onclick = function () {
        var code = otpIn.value.trim();
        if (Date.now() > otpExpiry) {
          msg.style.color = "#f87171";
          msg.textContent = "❌ OTP expired! Resend OTP.";
          return;
        }
        if (code !== generatedOtp) {
          msg.style.color = "#f87171";
          msg.textContent = "❌ Incorrect OTP!";
          return;
        }

        var nm = nIn.value.trim(), em = eIn.value.trim(), st = streamSel.value, pw = pIn.value;
        verifyBtn.disabled = true;
        msg.style.color = "#38bdf8";
        msg.textContent = "✅ Email Verified! Locking your profile & awarding 100 XP...";

        sbReq("/auth/v1/signup", "POST", {
          email: em,
          password: pw,
          data: { full_name: nm, exam: st, email_verified_otp: true, xp: 100, locked_core: true }
        })
          .then(function (r) {
            if (r.access_token) {
              localStorage.setItem(SESSION_KEY, JSON.stringify(r));
              applyUser(r.user);
              setTimeout(function () { location.reload(); }, 700);
            } else {
              return sbReq("/auth/v1/token?grant_type=password", "POST", { email: em, password: pw })
                .then(function (lr) {
                  localStorage.setItem(SESSION_KEY, JSON.stringify(lr));
                  applyUser(lr.user);
                  setTimeout(function () { location.reload(); }, 700);
                });
            }
          })
          .catch(function (e) {
            verifyBtn.disabled = false;
            msg.style.color = "#f87171";
            msg.textContent = "❌ " + e.message;
          });
      };
    }

    function openForgot() {
      setTab(bFgt); title.textContent = "Reset Password via Gmail";
      var eIn = field("email", "Enter Registered Gmail");
      var go = el("button", "width:100%;padding:11px;border-radius:10px;border:none;background:#0284c7;color:#fff;font-weight:800;cursor:pointer;", "📩 Send Reset Email to Gmail");
      go.onclick = function () {
        msg.textContent = "Sending email...";
        sbReq("/auth/v1/recover", "POST", { email: eIn.value.trim() })
          .then(function () { msg.style.color = "#4ade80"; msg.textContent = "✅ Reset link sent to your Gmail!"; })
          .catch(function (e) { msg.style.color = "#f87171"; msg.textContent = "❌ " + e.message; });
      };
      bodyArea.appendChild(eIn); bodyArea.appendChild(go);
    }

    bLog.onclick = openLogin; bReg.onclick = openSignup; bFgt.onclick = openForgot;
    floatBtn.onclick = function () { openLogin(); modal.style.display = "flex"; };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initCloudUI);
  else initCloudUI();
})();

/* ================= PHYSICS ALIVE: SECRET FOUNDER LIVE COMMAND CENTER ================= */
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
    try { return JSON.parse(localStorage.getItem("pa_cloud_session_v1") || "null"); } catch (e) { return null; }
  }

  function getVisitorId() {
    var vid = localStorage.getItem("pa_visitor_uid_v1");
    if (!vid) {
      vid = "vis_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
      localStorage.setItem("pa_visitor_uid_v1", vid);
    }
    return vid;
  }

  function sendHeartbeat() {
    if (document.hidden) return;
    var sess = getSession();
    var prof = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    var solved = JSON.parse(localStorage.getItem("pa_solved_pyqs_v1") || "{}");
    var rev = JSON.parse(localStorage.getItem("pa_revised_chapters_v1") || "[]");

    var isLogged = !!(sess && sess.user && sess.user.email);
    var email = isLogged ? sess.user.email.toLowerCase().trim() : "";
    var vid = getVisitorId();
    var rowId = isLogged ? ("user_" + email) : vid;
    var name = isLogged
      ? (prof.name && prof.name !== "Aspirant" ? prof.name : email.split("@")[0])
      : "Guest Visitor";

    var solvedCount = Object.keys(solved).filter(function (k) { return solved[k] && solved[k].correct; }).length;
    var activeHash = window.location.hash || "#home";

    fetch(SB_URL + "/rest/v1/pa_analytics?on_conflict=id", {
      method: "POST",
      headers: {
        "apikey": SB_KEY,
        "Authorization": "Bearer " + SB_KEY,
        "Content-Type": "application/json",
        "Prefer": "resolution=merge-duplicates,return=minimal"
      },
      body: JSON.stringify({
        id: rowId,
        visitor_id: vid,
        email: email,
        name: name,
        xp: prof.xp || 10,
        solved_pyqs: solvedCount,
        revised_chapters: Array.isArray(rev) ? rev.length : 0,
        current_page: activeHash,
        is_registered: isLogged,
        last_seen: new Date().toISOString()
      })
    }).catch(function () {});
  }

  function checkGlobalAnnouncement() {
    fetch(SB_URL + "/rest/v1/pa_analytics?id=eq.founder_banner&select=name,current_page", {
      headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
    })
      .then(function (r) { return r.json(); })
      .then(function (rows) {
        var existing = document.getElementById("paFounderGlobalBanner");
        if (!Array.isArray(rows) || !rows.length || !rows[0].name) {
          if (existing) existing.remove();
          return;
        }
        if (!existing) {
          existing = el("div", "position:fixed;top:0;left:0;right:0;z-index:999997;background:linear-gradient(90deg,#7c3aed,#db2777);color:#fff;text-align:center;padding:7px 14px;font:700 12px Manrope,sans-serif;box-shadow:0 4px 18px rgba(0,0,0,0.4);");
          existing.id = "paFounderGlobalBanner";
          document.body.appendChild(existing);
        }
        existing.textContent = "📢 FOUNDER UPDATE: " + rows[0].name;
      })
      .catch(function () {});
  }

  function initFounderCommandCenter() {
    var sess = getSession();
    var myEmail = (sess && sess.user && sess.user.email) ? sess.user.email.toLowerCase().trim() : "";
    if (myEmail !== FOUNDER_EMAIL) return;
    if (document.getElementById("paFounderCrownBtn")) return;

    var crownBtn = el("button",
      "position:fixed;bottom:74px;left:22px;z-index:999998;padding:11px 16px;border-radius:999px;" +
      "border:1px solid #fbbf24;background:linear-gradient(135deg,#78350f,#b45309);" +
      "color:#fef08a;font:800 12.5px Manrope,sans-serif;box-shadow:0 10px 28px rgba(245,158,11,0.45);cursor:pointer;",
      "👑 Founder Live Stats"
    );
    crownBtn.id = "paFounderCrownBtn";
    crownBtn.type = "button";
    document.body.appendChild(crownBtn);
    var modal = el("div", "display:none;position:fixed;inset:0;background:rgba(3,6,14,0.9);backdrop-filter:blur(10px);z-index:1000000;align-items:center;justify-content:center;padding:14px;");
    var panel = el("div", "width:100%;max-width:860px;max-height:90vh;overflow-y:auto;background:#0b1120;border:1px solid #fbbf24;border-radius:20px;padding:22px;color:#fff;font-family:DM Sans,sans-serif;box-shadow:0 25px 70px rgba(0,0,0,0.75);");

    var topBar = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;padding-bottom:14px;border-bottom:1px solid #1e293b;margin-bottom:16px;");
    var titleWrap = el("div");
    titleWrap.appendChild(el("div", "font:700 10px DM Mono,monospace;color:#fbbf24;letter-spacing:1.3px;", "EXCLUSIVE FOUNDER TELEMETRY • PHYSICSALIVE5@GMAIL.COM"));
    titleWrap.appendChild(el("h3", "margin:3px 0 0 0;font:800 21px Manrope,sans-serif;", "👑 Physics Alive Live Command Center"));

    var rightBtns = el("div", "display:flex;gap:8px;align-items:center;");
    var refBtn = el("button", "padding:7px 12px;border-radius:8px;background:#1e293b;border:1px solid #38bdf8;color:#7dd3fc;font:700 11.5px Manrope,sans-serif;cursor:pointer;", "↻ Refresh");
    var closeBtn = el("button", "padding:6px 11px;border-radius:8px;background:#ef4444;border:none;color:#fff;font:800 13px Manrope,sans-serif;cursor:pointer;", "✕");
    closeBtn.onclick = function () { modal.style.display = "none"; };
    rightBtns.appendChild(refBtn); rightBtns.appendChild(closeBtn);
    topBar.appendChild(titleWrap); topBar.appendChild(rightBtns);

    var kpiGrid = el("div", "display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px;");
    function makeKpi(label, color) {
      var c = el("div", "padding:14px;border-radius:14px;background:#0f172a;border:1px solid " + color + ";");
      c.appendChild(el("div", "font:700 10.5px DM Mono,monospace;color:#94a3b8;", label));
      var val = el("div", "font:800 26px Manrope,sans-serif;color:" + color + ";margin-top:4px;", "...");
      c.appendChild(val); kpiGrid.appendChild(c);
      return val;
    }
    var kLive = makeKpi("🟢 LIVE ONLINE NOW", "#4ade80");
    var kTotal = makeKpi("🌍 TOTAL VISITORS", "#38bdf8");
    var kUsers = makeKpi("🎓 VERIFIED STUDENTS", "#c084fc");
    var kToday = makeKpi("📅 ACTIVE TODAY", "#fbbf24");

    var annBox = el("div", "padding:14px;border-radius:14px;background:rgba(139,92,246,0.1);border:1px solid rgba(168,85,247,0.4);margin-bottom:18px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;");
    var annInp = el("input", "flex:1;min-width:210px;padding:9px 12px;border-radius:9px;background:#070b14;border:1px solid #334155;color:#fff;font-size:12.5px;");
    annInp.placeholder = "📢 Broadcast live notice to all students on website...";
    var annPub = el("button", "padding:9px 14px;border-radius:9px;background:#8b5cf6;border:none;color:#fff;font:800 12px Manrope,sans-serif;cursor:pointer;", "Publish Live");
    var annClr = el("button", "padding:9px 12px;border-radius:9px;background:#334155;border:none;color:#e2e8f0;font:700 12px Manrope,sans-serif;cursor:pointer;", "Clear Banner");
    annBox.appendChild(annInp); annBox.appendChild(annPub); annBox.appendChild(annClr);

    function setBanner(text) {
      fetch(SB_URL + "/rest/v1/pa_analytics?on_conflict=id", {
        method: "POST",
        headers: {
          "apikey": SB_KEY,
          "Authorization": "Bearer " + SB_KEY,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify({ id: "founder_banner", name: text, is_registered: false, last_seen: new Date().toISOString() })
      }).then(function () {
        checkGlobalAnnouncement();
        alert(text ? "✅ Live Banner Published to all students!" : "✅ Banner Removed!");
      });
    }
    annPub.onclick = function () { if (annInp.value.trim()) setBanner(annInp.value.trim()); };
    annClr.onclick = function () { annInp.value = ""; setBanner(""); };

    var searchInp = el("input", "width:100%;box-sizing:border-box;padding:10px 13px;border-radius:10px;background:#070b14;border:1px solid #334155;color:#fff;font-size:12.5px;margin-bottom:12px;");
    searchInp.placeholder = "🔍 Search student by Name or Gmail...";
    var listWrap = el("div", "display:flex;flex-direction:column;gap:8px;");

    panel.appendChild(topBar); panel.appendChild(kpiGrid); panel.appendChild(annBox); panel.appendChild(searchInp); panel.appendChild(listWrap);
    modal.appendChild(panel); document.body.appendChild(modal);

    var cachedRows = [];
    function renderRows() {
      var q = searchInp.value.trim().toLowerCase();
      var now = Date.now();
      var todayStr = new Date().toDateString();

      var realRows = cachedRows.filter(function (r) { return r.id !== "founder_banner"; });
      var liveRows = realRows.filter(function (r) { return (now - new Date(r.last_seen).getTime()) < 90 * 1000; });
      var regRows = realRows.filter(function (r) { return r.is_registered; });
      var todayRows = realRows.filter(function (r) { return new Date(r.last_seen).toDateString() === todayStr; });

      kLive.textContent = liveRows.length;
      kTotal.textContent = realRows.length;
      kUsers.textContent = regRows.length;
      kToday.textContent = todayRows.length;

      listWrap.innerHTML = "";
      var sorted = realRows.slice().sort(function (a, b) {
        return new Date(b.last_seen).getTime() - new Date(a.last_seen).getTime();
      });

      sorted.forEach(function (r) {
        var nm = r.name || "Guest";
        var em = r.email || "Unregistered Guest";
        if (q && nm.toLowerCase().indexOf(q) === -1 && em.toLowerCase().indexOf(q) === -1) return;

        var isOnline = (now - new Date(r.last_seen).getTime()) < 90 * 1000;
        var rowCard = el("div", "padding:12px 14px;border-radius:12px;background:#0f172a;border:1px solid " + (isOnline ? "rgba(74,222,128,0.5)" : "#1e293b") + ";display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;");

        var left = el("div");
        var badge = isOnline ? "🟢 LIVE NOW" : "⚪ Offline";
        left.appendChild(el("div", "font:800 13.5px Manrope,sans-serif;color:#f8fafc;", badge + " • " + nm + (r.is_registered ? " ✅" : "")));
        left.appendChild(el("div", "font:500 11.5px DM Mono,monospace;color:#94a3b8;margin-top:2px;", em + "  |  Section: " + (r.current_page || "#home")));

        var right = el("div", "text-align:right;font:700 11px DM Mono,monospace;color:#38bdf8;");
        var lastTime = new Date(r.last_seen).toLocaleString([], { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
        right.innerHTML = "⚡ " + (r.xp || 0) + " XP • 🎯 " + (r.solved_pyqs || 0) + " PYQs • 📘 " + (r.revised_chapters || 0) + " Ch<br><span style='color:#64748b;'>Last seen: " + lastTime + "</span>";

        rowCard.appendChild(left); rowCard.appendChild(right); listWrap.appendChild(rowCard);
      });
    }

    function loadTelemetry() {
      fetch(SB_URL + "/rest/v1/pa_analytics?select=*&order=last_seen.desc&limit=500", {
        headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
      })
        .then(function (r) { return r.json(); })
        .then(function (rows) {
          if (Array.isArray(rows)) { cachedRows = rows; renderRows(); }
        })
        .catch(function () {});
    }

    searchInp.oninput = renderRows;
    refBtn.onclick = loadTelemetry;
    crownBtn.onclick = function () { modal.style.display = "flex"; loadTelemetry(); };

    setInterval(function () {
      if (modal.style.display === "flex") loadTelemetry();
    }, 10000);
  }

  sendHeartbeat();
  checkGlobalAnnouncement();
  setInterval(sendHeartbeat, 25000);
  setInterval(checkGlobalAnnouncement, 30000);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initFounderCommandCenter);
  else setTimeout(initFounderCommandCenter, 700);
})();