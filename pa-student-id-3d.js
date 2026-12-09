(function () {
  if (window.__pa3dIdLoaded) return;
  window.__pa3dIdLoaded = true;

  var SB_URL = "https://" + "rzksyeimdamzefeckrem.supabase.co";
  var SB_KEY = "sb_publishable_ahs4VhFeZtePxhXKk6aaaA_p3uCBojF";

  // Realistic 3D Braided Jute Rope Frame SVG
  var ROPE_FRAME_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://w3.org" width="220" height="220" viewBox="0 0 220 220">' +
    '<defs>' +
      '<pattern id="juteH" width="24" height="16" patternUnits="userSpaceOnUse">' +
        '<rect width="24" height="16" fill="#5c3310"/>' +
        '<path d="M0,16 Q6,0 12,8 T24,0 L24,16 Q18,8 12,16 T0,16 Z" fill="#b46924"/>' +
        '<path d="M0,12 Q6,2 12,10 T24,4" stroke="#f5b041" stroke-width="2.2" fill="none"/>' +
        '<path d="M0,15 Q12,6 24,14" stroke="#3b1d06" stroke-width="2" fill="none"/>' +
      '</pattern>' +
      '<pattern id="juteV" width="16" height="24" patternUnits="userSpaceOnUse">' +
        '<rect width="16" height="24" fill="#5c3310"/>' +
        '<path d="M16,0 Q0,6 8,12 T0,24 L16,24 Q8,18 16,12 T16,0 Z" fill="#b46924"/>' +
        '<path d="M12,0 Q2,6 10,12 T4,24" stroke="#f5b041" stroke-width="2.2" fill="none"/>' +
        '<path d="M15,0 Q6,12 14,24" stroke="#3b1d06" stroke-width="2" fill="none"/>' +
      '</pattern>' +
    '</defs>' +
    '<rect x="2" y="2" width="216" height="16" rx="8" fill="url(#juteH)" stroke="#2b1404" stroke-width="2"/>' +
    '<rect x="2" y="202" width="216" height="16" rx="8" fill="url(#juteH)" stroke="#2b1404" stroke-width="2"/>' +
    '<rect x="2" y="2" width="16" height="216" rx="8" fill="url(#juteV)" stroke="#2b1404" stroke-width="2"/>' +
    '<rect x="202" y="2" width="16" height="216" rx="8" fill="url(#juteV)" stroke="#2b1404" stroke-width="2"/>' +
    '</svg>'
  );

  var style = document.createElement("style");
  style.textContent = `
    #studentProfileModal, #paFullProfileModal, [data-old-profile-modal] { display: none !important; }
    #pa3dOverlay {
      display:none; position:fixed; inset:0; z-index:999999;
      background:rgba(3,6,15,0.93); backdrop-filter:blur(12px);
      align-items:center; justify-content:center; padding:16px; overflow-y:auto;
    }
    .pa3d-wrap { max-width:710px; width:100%; display:flex; flex-direction:column; align-items:center; gap:14px; }
    .pa3d-scene { width:100%; height:425px; perspective:1600px; cursor:pointer; }
    .pa3d-card {
      width:100%; height:100%; position:relative;
      transform-style:preserve-3d; transition:transform 0.75s cubic-bezier(0.22,1,0.36,1);
    }
    .pa3d-card.is-flipped { transform:rotateY(180deg); }
    .pa3d-face {
      position:absolute; inset:0; backface-visibility:hidden; border-radius:22px;
      background-color:#070b16;
      background-image:
        url("physics-wave-purple.svg"),
        linear-gradient(rgba(139,92,246,0.13) 1px, transparent 1px),
        linear-gradient(90deg, rgba(56,189,248,0.13) 1px, transparent 1px);
      background-size:cover, 22px 22px, 22px 22px;
      background-position:bottom center, 0 0, 0 0;
      border:1.5px solid rgba(139,92,246,0.6);
      box-shadow:0 26px 65px rgba(0,0,0,0.85), inset 0 0 40px rgba(56,189,248,0.09);
      padding:20px 24px; display:flex; flex-direction:column; justify-content:space-between; color:#f8fafc;
    }
    .pa3d-back { transform:rotateY(180deg); }
    .pa3d-horiz-body {
      display:grid; grid-template-columns:184px 1fr 94px; gap:18px; align-items:center;
    }
    @media (max-width: 660px) {
      .pa3d-scene { height:610px; }
      .pa3d-horiz-body { grid-template-columns:1fr; justify-items:center; text-align:center; }
    }
        .pa3d-rope-box {
      position:relative; width:180px; height:180px; padding:13px; border-radius:16px;
      background:
        repeating-linear-gradient(45deg, #d97706 0px, #f59e0b 4px, #78350f 4px, #451a03 9px),
        linear-gradient(135deg, #b45309, #78350f);
      border:3px solid #f59e0b;
      box-shadow:0 14px 30px rgba(0,0,0,0.85), inset 0 0 10px rgba(0,0,0,0.9);
    }
    .pa3d-rope-box img {
      width:100%; height:100%; object-fit:cover; border-radius:6px; display:block;
      border:2px solid #1e1207; background:#0f172a;
    }
    .pa3d-nail {
      position:absolute; width:15px; height:15px; border-radius:50%;
      background:radial-gradient(circle at 32% 32%, #ffffff, #cbd5e1 45%, #475569 80%, #0f172a 100%);
      border:1px solid #1e293b; box-shadow:0 3px 6px rgba(0,0,0,0.95); z-index:4;
    }
    .pa3d-nail::after {
      content:""; position:absolute; top:6px; left:3px; right:3px; height:1.5px;
      background:#334155; transform:rotate(-35deg);
    }
    .pa3d-nail.tl { top:2px; left:2px; } .pa3d-nail.tr { top:2px; right:2px; }
    .pa3d-nail.bl { bottom:2px; left:2px; } .pa3d-nail.br { bottom:2px; right:2px; }
    .pa3d-qr-box {
      background:#ffffff; padding:6px; border-radius:10px; border:2px solid #38bdf8;
      box-shadow:0 8px 20px rgba(0,0,0,0.6); display:flex; flex-direction:column; align-items:center;
    }
    .pa3d-qr-box img { width:78px; height:78px; display:block; }
    .pa3d-pencil {
      position:absolute; top:15px; right:16px; width:36px; height:36px; border-radius:10px;
      background:rgba(139,92,246,0.28); border:1px solid rgba(168,85,247,0.75);
      color:#fff; font-size:16px; cursor:pointer; display:flex; align-items:center; justify-content:center; z-index:5;
    }
    .pa3d-pencil:hover { background:#8b5cf6; }
    .pa3d-info-grid {
      display:grid; grid-template-columns:1fr 1fr; gap:8px 12px;
      background:rgba(11,17,32,0.88); border:1px solid rgba(56,189,248,0.3);
      border-radius:14px; padding:11px 13px; margin-top:8px; text-align:left;
    }
    .pa3d-field-lbl { font:700 9.5px DM Mono,monospace; color:#94a3b8; text-transform:uppercase; letter-spacing:0.08em; }
    .pa3d-field-val { font:700 12.5px Manrope,sans-serif; color:#f8fafc; margin-top:2px; }
    .pa3d-edit-drawer {
      display:none; width:100%; background:#0b1120; border:1px solid rgba(56,189,248,0.45);
      border-radius:18px; padding:16px; color:#f8fafc; gap:10px; flex-direction:column;
    }
    .pa3d-edit-drawer input, .pa3d-edit-drawer select, .pa3d-edit-drawer textarea {
      width:100%; padding:9px 11px; border-radius:9px; border:1px solid #334155;
      background:#060a14; color:#fff; font:600 13px Manrope,sans-serif;
    }
    .pa3d-edit-drawer input:disabled { opacity:0.55; cursor:not-allowed; background:#090d16; color:#94a3b8; }
  `;
  document.head.appendChild(style);

  // Deterministic 11-Digit Student ID
  window.paCompute11DigitId = function (seedStr) {
    var h1 = 2166136261, h2 = 374761393;
    var s = (seedStr || "physicsalive_student").toLowerCase().trim();
    for (var i = 0; i < s.length; i++) {
      h1 ^= s.charCodeAt(i); h1 = Math.imul(h1, 16777619);
      h2 ^= s.charCodeAt(i); h2 = Math.imul(h2, 2246822519);
    }
    var partA = String((Math.abs(h1) % 90000) + 10000);
    var partB = String((Math.abs(h2) % 900000) + 100000);
    return (partA + partB).slice(0, 11);
  };

  function getQrImageUrl(d) {
    var payload = "PHYSICS ALIVE VERIFIED ID\nID: " + d.id11 + "\nName: " + d.name + "\nExam: " + d.exam + " (" + d.year + ")\nPortal: https://physicsalive.vercel.app/";
    return "https://api" + ".qrserver" + ".com/v1/create-qr-code/?size=160x160&margin=2&data=" + encodeURIComponent(payload);
  }

      function captureLiveNavbarAvatar() {
    var imgs = Array.from(document.querySelectorAll("header img, nav img, img"));
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.closest("#pa3dOverlay")) continue;
      var src = im.src || "";
      if (/logo|icon|wave|favicon|svg/i.test(src)) continue;
      if (im.closest("#studentProfileTrigger, .profile-avatar, [data-open-profile]") && im.naturalWidth > 0) {
        return src;
      }
    }
    return "";
  }

  function getStudentData(customOverride) {
    var pro = {}, sess = null;
    try { pro = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}"); } catch (e) {}
    try { sess = JSON.parse(localStorage.getItem("pa_cloud_session_v1") || "null"); } catch (e) {}

    var meta = (sess && sess.user && sess.user.user_metadata) || {};
    var fallbackAvatar = "data:image/svg+xml;utf8," + encodeURIComponent(
      '<svg xmlns="http://w3.org" width="220" height="220" viewBox="0 0 220 220">' +
      '<rect width="220" height="220" fill="#1e1b4b"/>' +
      '<circle cx="110" cy="82" r="38" fill="#a855f7"/>' +
      '<path d="M40,200 C40,148 180,148 180,200" fill="#38bdf8"/></svg>'
    );

    var email = (customOverride && customOverride.email) || pro.email || (sess && sess.user && sess.user.email) || "";
    var name = (customOverride && customOverride.name) || pro.name || meta.full_name || (email ? email.split("@")[0] : "Ashish Kumar");
    var exam = (customOverride && customOverride.exam) || localStorage.getItem("pa_target_exam") || pro.exam || meta.exam || "JEE Main & Advanced";
    var year = (customOverride && customOverride.year) || localStorage.getItem("pa_target_year") || pro.year || "2027";
    var dream = (customOverride && customOverride.dream) || localStorage.getItem("pa_dream_college") || pro.dream || meta.dream || "IIT Bombay / AIIMS Delhi";
    var bio = (customOverride && customOverride.bio) || localStorage.getItem("pa_student_bio") || pro.motto || meta.motto || "Focused on serious Physics, deep derivations & rank-boosting problem solving.";
    var xp = (customOverride && customOverride.xp) || pro.xp || meta.xp || 510;

    var livePic = !customOverride ? captureLiveNavbarAvatar() : "";
        var photo = (customOverride && customOverride.photo) ||
                localStorage.getItem("pa_custom_avatar_v1") ||
                (pro.avatar && pro.avatar.length > 30 ? pro.avatar : "") ||
                (meta.avatar && meta.avatar.length > 30 ? meta.avatar : "") ||
                (meta.avatar_url && meta.avatar_url.length > 10 ? meta.avatar_url : "") ||
                livePic ||
                fallbackAvatar;

    var id11 = (customOverride && customOverride.id11) || meta.student_id_11 || pro.student_id_11 || localStorage.getItem("pa_11digit_id") || window.paCompute11DigitId(email || name);
    if (!customOverride) localStorage.setItem("pa_11digit_id", id11);

    if (!customOverride && email && id11 && !sessionStorage.getItem("pa_id_mapped_" + id11)) {
      sessionStorage.setItem("pa_id_mapped_" + id11, "1");
      fetch(SB_URL + "/rest/v1/pa_analytics?on_conflict=id", {
        method: "POST",
        headers: {
          "apikey": SB_KEY,
          "Authorization": "Bearer " + SB_KEY,
          "Content-Type": "application/json",
          "Prefer": "resolution=merge-duplicates,return=minimal"
        },
        body: JSON.stringify({
          id: "sid_" + id11,
          visitor_id: id11,
          email: email.toLowerCase().trim(),
          name: name,
          is_registered: true,
          last_seen: new Date().toISOString()
        })
      }).catch(function () {});
    }

    var isFounder = (pro.email || (sess && sess.user && sess.user.email) || "").toLowerCase() === "physicsalive5@gmail.com";
    return { email: email, name: name, exam: exam, year: year, dream: dream, bio: bio, xp: xp, photo: photo, id11: id11, isFounder: isFounder };
  }

  function saveEditableFields(patch) {
    var pro = {};
    try { pro = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}"); } catch (e) {}
    if (patch.exam) { pro.exam = patch.exam; localStorage.setItem("pa_target_exam", patch.exam); }
    if (patch.year) { pro.year = patch.year; localStorage.setItem("pa_target_year", patch.year); }
    if (patch.dream) { pro.dream = patch.dream; localStorage.setItem("pa_dream_college", patch.dream); }
    if (patch.bio) { pro.motto = patch.bio; localStorage.setItem("pa_student_bio", patch.bio); }
    pro.student_id_11 = localStorage.getItem("pa_11digit_id") || "";
    localStorage.setItem("pa_super_pro_v6", JSON.stringify(pro));
    if (typeof window.syncProfileToCloud === "function") window.syncProfileToCloud();
  }

  var overlay = document.createElement("div");
  overlay.id = "pa3dOverlay";
  overlay.innerHTML = `
    <div class="pa3d-wrap">
      <div style="width:100%;display:flex;justify-content:space-between;align-items:center;">
        <span style="font:800 13px DM Mono,monospace;color:#38bdf8;letter-spacing:0.12em;">⚛ OFFICIAL 3D STUDENT ID</span>
        <button type="button" id="pa3dCloseBtn" style="padding:6px 14px;border-radius:9px;background:#ef4444;border:none;color:#fff;font:700 12.5px Manrope,sans-serif;cursor:pointer;">✕ Close</button>
      </div>

      <div class="pa3d-scene" id="pa3dScene">
        <div class="pa3d-card" id="pa3dCard">
          <!-- FRONT FACE (HORIZONTAL PVC CARD LAYOUT) -->
          <div class="pa3d-face pa3d-front">
            <button type="button" class="pa3d-pencil" id="pa3dEditToggle" title="Edit Target & Bio">✏️</button>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-right:42px;">
              <div>
                <div style="font:800 17px Manrope,sans-serif;letter-spacing:0.16em;color:#fff;">PHYSICS ALIVE</div>
                <div style="font:700 10px DM Mono,monospace;color:#38bdf8;letter-spacing:0.12em;">VERIFIED ASPIRANT CREDENTIAL · INDIA</div>
              </div>
              <span style="font:700 11px DM Mono,monospace;padding:4px 10px;border-radius:999px;background:rgba(34,197,94,0.16);color:#4ade80;border:1px solid rgba(34,197,94,0.45);">● ACTIVE</span>
            </div>

            <div class="pa3d-horiz-body">
              <div class="pa3d-rope-box">
                <span class="pa3d-nail tl"></span><span class="pa3d-nail tr"></span>
                <span class="pa3d-nail bl"></span><span class="pa3d-nail br"></span>
                <img id="pa3dPhoto" alt="Student Photo" />
              </div>

              <div>
                <div id="pa3dName" style="font:800 23px Manrope,sans-serif;color:#fff;text-transform:uppercase;letter-spacing:0.04em;"></div>
                <div id="pa3dExamBadge" style="display:inline-block;margin-top:4px;padding:3px 12px;border-radius:999px;background:rgba(139,92,246,0.28);border:1px solid rgba(168,85,247,0.6);font:700 10.5px DM Mono,monospace;color:#e9d5ff;"></div>

                <div class="pa3d-info-grid">
                  <div>
                    <div class="pa3d-field-lbl">Student ID (11-Digit)</div>
                    <div class="pa3d-field-val" id="pa3dIdNum" style="font-family:DM Mono,monospace;color:#fbbf24;letter-spacing:0.09em;"></div>
                  </div>
                  <div>
                    <div class="pa3d-field-lbl">Target Batch</div>
                    <div class="pa3d-field-val" id="pa3dYearVal" style="color:#38bdf8;"></div>
                  </div>
                  <div>
                    <div class="pa3d-field-lbl">Dream Institute</div>
                    <div class="pa3d-field-val" id="pa3dDream"></div>
                  </div>
                  <div>
                    <div class="pa3d-field-lbl">Lab Status</div>
                    <div class="pa3d-field-val" id="pa3dXpVal" style="color:#4ade80;"></div>
                  </div>
                </div>
              </div>

              <div class="pa3d-qr-box" title="Scan to Verify Student ID">
                <img id="pa3dQrImg" alt="Student QR" />
                <span style="font:800 8.5px DM Mono,monospace;color:#0f172a;margin-top:3px;letter-spacing:0.06em;">SCAN ID</span>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;font:700 10.5px DM Mono,monospace;color:#94a3b8;border-top:1px solid rgba(255,255,255,0.08);padding-top:8px;">
              <span>LOGIN WITH 11-DIGIT ID OR GMAIL · TAP TO FLIP ↻</span>
              <span>physicsalive.vercel.app</span>
            </div>
          </div>

          <!-- BACK FACE -->
          <div class="pa3d-face pa3d-back">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(139,92,246,0.4);padding-bottom:10px;">
              <div>
                <div style="font:800 16px Manrope,sans-serif;color:#fff;">PHYSICS ALIVE · ASPIRANT BIO</div>
                <div style="font:700 10px DM Mono,monospace;color:#38bdf8;">SELF-STUDY, SIMULATIONS & AI DOUBT LAB</div>
              </div>
              <span style="font-size:24px;">⚛</span>
            </div>

            <div style="flex:1;display:grid;grid-template-columns:1fr 110px;gap:16px;align-items:center;padding:10px 0;">
              <div>
                <div style="font:700 11px DM Mono,monospace;color:#c084fc;letter-spacing:0.14em;margin-bottom:8px;">PERSONAL STUDY MOTTO & BIO</div>
                <blockquote id="pa3dBio" style="margin:0;padding:15px 16px;border-radius:14px;background:rgba(11,17,32,0.92);border-left:4px solid #38bdf8;font:600 15px/1.6 Manrope,sans-serif;color:#f1f5f9;font-style:italic;"></blockquote>
              </div>
              <div class="pa3d-qr-box" style="margin:auto;">
                <img id="pa3dBackQrImg" alt="Back QR" />
                <span style="font:800 8.5px DM Mono,monospace;color:#0f172a;margin-top:3px;">VERIFIED QR</span>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(11,17,32,0.88);border:1px solid rgba(139,92,246,0.35);border-radius:12px;padding:10px 14px;font-size:12px;color:#94a3b8;">
              <span>Credential ID: <strong id="pa3dBackId" style="font-family:DM Mono,monospace;color:#fbbf24;letter-spacing:0.1em;"></strong></span>
              <span>TAP TO FLIP FRONT ↺</span>
            </div>
          </div>
        </div>
      </div>

      <div style="width:100%;display:flex;gap:10px;">
        <button type="button" id="pa3dFlipBtn" style="flex:1;padding:11px;border-radius:12px;border:1px solid rgba(139,92,246,0.6);background:#0f172a;color:#e9d5ff;font:800 13px Manrope,sans-serif;cursor:pointer;">↻ Flip 3D Card</button>
        <button type="button" id="pa3dDownloadBtn" style="flex:1.5;padding:11px;border-radius:12px;border:none;background:linear-gradient(135deg,#6d28d9,#0284c7);color:#fff;font:800 13px Manrope,sans-serif;cursor:pointer;box-shadow:0 8px 22px rgba(109,40,217,0.45);">⬇ Download Physical Card (High-Res PNG)</button>
      </div>

      <div class="pa3d-edit-drawer" id="pa3dEditDrawer">
        <strong style="font-size:14px;color:#38bdf8;">✏️ Edit Allowed Card Fields</strong>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <input type="text" id="pa3dLockedName" disabled />
          <input type="text" id="pa3dLockedId" disabled />
        </div>
                <div style="font-size:11px;color:#64748b;">🔒 Name, Email & 11-Digit ID are permanently locked.</div>
        <label style="font-size:11.5px;color:#38bdf8;font-weight:700;">📷 Update Profile Photo (Syncs to Card & Navbar):
          <input type="file" id="pa3dPhotoUploadInp" accept="image/*" style="margin-top:4px;" />
        </label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <select id="pa3dInpExam">
            <option value="JEE Main & Advanced">JEE Main & Advanced</option>
            <option value="NEET UG">NEET UG</option>
            <option value="Class 11 & 12 Boards">Class 11 & 12 Boards</option>
          </select>
          <input type="text" id="pa3dInpYear" placeholder="Target Year (e.g. 2027)" />
        </div>
        <input type="text" id="pa3dInpDream" placeholder="Dream College & Branch" />
        <textarea id="pa3dInpBio" rows="2" placeholder="Your Study Bio / Motto (Shown on Card Back)"></textarea>
        <button type="button" id="pa3dSaveBtn" style="padding:10px;border-radius:10px;border:none;background:#10b981;color:#052e16;font:800 13.5px Manrope,sans-serif;cursor:pointer;">Save & Sync to Cloud ✓</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  var cardEl = document.getElementById("pa3dCard");
  var drawerEl = document.getElementById("pa3dEditDrawer");

  function refreshCardUI() {
    var d = getStudentData();
    var qrUrl = getQrImageUrl(d);
    document.getElementById("pa3dPhoto").src = d.photo;
     document.getElementById("pa3dPhoto").onerror = function () { this.src = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://w3.org" width="220" height="220"><rect width="220" height="220" fill="#1e1b4b"/><circle cx="110" cy="82" r="38" fill="#a855f7"/><path d="M40,200 C40,148 180,148 180,200" fill="#38bdf8"/></svg>'); };
    document.getElementById("pa3dQrImg").src = qrUrl;
    document.getElementById("pa3dBackQrImg").src = qrUrl;
    document.getElementById("pa3dName").textContent = d.name;
    document.getElementById("pa3dExamBadge").textContent = d.exam.toUpperCase();
    document.getElementById("pa3dIdNum").textContent = d.id11;
    document.getElementById("pa3dYearVal").textContent = "Target " + d.year;
    document.getElementById("pa3dDream").textContent = d.dream;
    document.getElementById("pa3dXpVal").textContent = "⚡ " + d.xp + " XP · Verified";
    document.getElementById("pa3dBackId").textContent = d.id11;
    document.getElementById("pa3dBio").textContent = "“" + d.bio + "”";

    document.getElementById("pa3dLockedName").value = "🔒 " + d.name;
    document.getElementById("pa3dLockedId").value = "🔒 ID: " + d.id11;
    document.getElementById("pa3dInpYear").value = d.year;
    document.getElementById("pa3dInpDream").value = d.dream;
    document.getElementById("pa3dInpBio").value = d.bio;
  }

  document.getElementById("pa3dScene").onclick = function (e) {
    if (e.target.closest("#pa3dEditToggle")) return;
    cardEl.classList.toggle("is-flipped");
  };
  document.getElementById("pa3dFlipBtn").onclick = function () { cardEl.classList.toggle("is-flipped"); };
  document.getElementById("pa3dCloseBtn").onclick = function () { overlay.style.display = "none"; drawerEl.style.display = "none"; };
  document.getElementById("pa3dEditToggle").onclick = function (e) {
    e.stopPropagation();
    drawerEl.style.display = drawerEl.style.display === "flex" ? "none" : "flex";
  };

    document.getElementById("pa3dPhotoUploadInp").onchange = function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var dataUrl = ev.target.result;
      localStorage.setItem("pa_custom_avatar_v1", dataUrl);
      var pro = {};
      try { pro = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}"); } catch (err) {}
      pro.avatar = dataUrl;
      localStorage.setItem("pa_super_pro_v6", JSON.stringify(pro));
      if (typeof window.syncProfileToCloud === "function") window.syncProfileToCloud();
      refreshCardUI();
    };
    reader.readAsDataURL(file);
  };
  document.getElementById("pa3dSaveBtn").onclick = function () {
    saveEditableFields({
      exam: document.getElementById("pa3dInpExam").value,
      year: document.getElementById("pa3dInpYear").value.trim() || "2027",
      dream: document.getElementById("pa3dInpDream").value.trim() || "IIT / AIIMS",
      bio: document.getElementById("pa3dInpBio").value.trim() || "Focused on serious Physics."
    });
    refreshCardUI();
    drawerEl.style.display = "none";
  };

  // === High-Res Physical Card PNG Download (Front + Back with Braided Rope, Nails & Aadhaar QR) ===
  document.getElementById("pa3dDownloadBtn").onclick = function () {
    var d = getStudentData();
    var c = document.createElement("canvas");
    c.width = 1100;
    c.height = 1360;
    var ctx = c.getContext("2d");

    ctx.fillStyle = "#03060f";
    ctx.fillRect(0, 0, c.width, c.height);

    function drawCardShell(x, y, w, h) {
      ctx.save();
      ctx.fillStyle = "#070b16";
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 32);
      ctx.fill();
      ctx.clip();

      ctx.strokeStyle = "rgba(139,92,246,0.15)";
      ctx.lineWidth = 1.5;
      for (var gx = x; gx <= x + w; gx += 32) {
        ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
      }
      for (var gy = y; gy <= y + h; gy += 32) {
        ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#8b5cf6";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 32);
      ctx.stroke();
    }

    var waveImg = new Image();
    waveImg.src = "physics-wave-purple.svg";

    var qrImg = new Image();
    qrImg.crossOrigin = "anonymous";
    qrImg.src = getQrImageUrl(d);

    var imgObj = new Image();
    imgObj.crossOrigin = "anonymous";

    function buildAndDownload(hasPhoto) {
      // 1. FRONT CARD
      drawCardShell(50, 40, 1000, 610);
      if (waveImg.complete && waveImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath(); ctx.roundRect(50, 40, 1000, 610, 32); ctx.clip();
        ctx.globalAlpha = 0.5;
        ctx.drawImage(waveImg, 50, 220, 1000, 430);
        ctx.restore();
      }

      ctx.textAlign = "left";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 30px Arial";
      ctx.fillText("PHYSICS ALIVE", 95, 105);
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 16px monospace";
      ctx.fillText("OFFICIAL ASPIRANT CREDENTIAL · INDIA", 95, 132);

      ctx.textAlign = "right";
      ctx.fillStyle = "#4ade80";
      ctx.font = "bold 18px monospace";
      ctx.fillText("● VERIFIED ACTIVE", 1005, 112);

      // Braided Rope Frame & Nails
      var rx = 100, ry = 185, rw = 240, rh = 240;
      ctx.fillStyle = "#78350f";
      ctx.beginPath(); ctx.roundRect(rx - 16, ry - 16, rw + 32, rh + 32, 18); ctx.fill();
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 8; ctx.stroke();
      ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 2; ctx.setLineDash([10, 8]);
      ctx.strokeRect(rx - 10, ry - 10, rw + 20, rh + 20);
      ctx.setLineDash([]);

      if (hasPhoto) ctx.drawImage(imgObj, rx, ry, rw, rh);

      [[rx - 10, ry - 10], [rx + rw + 10, ry - 10], [rx - 10, ry + rh + 10], [rx + rw + 10, ry + rh + 10]].forEach(function (pt) {
        ctx.fillStyle = "#e2e8f0";
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 10, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.stroke();
      });

      // Center Details
      var tx = 385;
      ctx.textAlign = "left";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 34px Arial";
      ctx.fillText(d.name.toUpperCase(), tx, 222);

      ctx.fillStyle = "#c084fc";
      ctx.font = "bold 18px monospace";
      ctx.fillText(d.exam.toUpperCase(), tx, 256);

      ctx.fillStyle = "rgba(11,17,32,0.92)";
      ctx.beginPath(); ctx.roundRect(tx, 282, 455, 220, 18); ctx.fill();
      ctx.strokeStyle = "rgba(56,189,248,0.45)"; ctx.lineWidth = 2; ctx.stroke();

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 14px monospace";
      ctx.fillText("STUDENT ID (11-DIGIT)", tx + 20, 322);
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 24px monospace";
      ctx.fillText(d.id11, tx + 20, 354);

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 14px monospace";
      ctx.fillText("TARGET BATCH", tx + 275, 322);
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 20px Arial";
      ctx.fillText("Target " + d.year, tx + 275, 354);

      ctx.fillStyle = "#94a3b8"; ctx.font = "bold 14px monospace";
      ctx.fillText("DREAM INSTITUTE", tx + 20, 405);
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 20px Arial";
      ctx.fillText(d.dream.slice(0, 28), tx + 20, 436);

      ctx.fillStyle = "#4ade80"; ctx.font = "bold 16px monospace";
      ctx.fillText("⚡ " + d.xp + " XP · Physics Alive Lab", tx + 20, 478);

      // Right Aadhaar-Style QR Box
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.roundRect(865, 282, 145, 175, 14); ctx.fill();
      if (qrImg.complete && qrImg.naturalWidth > 0) {
        ctx.drawImage(qrImg, 877, 292, 121, 121);
      }
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px monospace"; ctx.textAlign = "center";
      ctx.fillText("SCAN VERIFY", 937, 442);

      ctx.textAlign = "left";
      ctx.fillStyle = "#94a3b8"; ctx.font = "15px monospace";
      ctx.fillText("FRONT SIDE · Login with 11-Digit ID or Gmail · physicsalive.vercel.app", 95, 615);

      // 2. BACK CARD
      drawCardShell(50, 700, 1000, 610);
      if (waveImg.complete && waveImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath(); ctx.roundRect(50, 700, 1000, 610, 32); ctx.clip();
        ctx.globalAlpha = 0.5;
        ctx.drawImage(waveImg, 50, 880, 1000, 430);
        ctx.restore();
      }

      ctx.textAlign = "left";
      ctx.fillStyle = "#ffffff"; ctx.font = "bold 28px Arial";
      ctx.fillText("PHYSICS ALIVE · ASPIRANT BIO", 95, 765);
      ctx.fillStyle = "#38bdf8"; ctx.font = "bold 16px monospace";
      ctx.fillText("SELF-STUDY, SIMULATIONS & AI DOUBT LAB", 95, 792);

      ctx.fillStyle = "rgba(11,17,32,0.92)";
      ctx.beginPath(); ctx.roundRect(95, 835, 735, 320, 20); ctx.fill();
      ctx.strokeStyle = "#8b5cf6"; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.fillStyle = "#c084fc"; ctx.font = "bold 16px monospace";
      ctx.fillText("PERSONAL STUDY MOTTO & BIO", 130, 882);

      ctx.fillStyle = "#f8fafc"; ctx.font = "italic 24px Georgia";
      var words = ("“" + d.bio + "”").split(" "), line = "", ly = 935;
      words.forEach(function (w) {
        if ((line + w).length > 42) { ctx.fillText(line, 130, ly); line = w + " "; ly += 40; }
        else { line += w + " "; }
      });
      ctx.fillText(line, 130, ly);

      // Back QR Box
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.roundRect(855, 895, 155, 190, 14); ctx.fill();
      if (qrImg.complete && qrImg.naturalWidth > 0) {
        ctx.drawImage(qrImg, 868, 908, 129, 129);
      }
      ctx.fillStyle = "#0f172a"; ctx.font = "bold 14px monospace"; ctx.textAlign = "center";
      ctx.fillText("VERIFIED ID", 932, 1068);

      ctx.textAlign = "left";
      ctx.fillStyle = "#fbbf24"; ctx.font = "bold 20px monospace";
      ctx.fillText("CREDENTIAL ID: " + d.id11, 95, 1245);
      ctx.textAlign = "right";
      ctx.fillStyle = "#94a3b8"; ctx.font = "16px monospace";
      ctx.fillText("BACK SIDE · CR80 PRINT-READY · physicsalive.vercel.app", 1005, 1245);

      var a = document.createElement("a");
      a.download = "PhysicsAlive_3D_Card_" + d.id11 + ".png";
      a.href = c.toDataURL("image/png");
      a.click();
    }

    imgObj.onload = function () { buildAndDownload(true); };
    imgObj.onerror = function () { buildAndDownload(false); };
    imgObj.src = d.photo;
  };

    // Founder-Only Student Directory & Lookup Bar inside 3D Card Overlay
  var founderBar = document.createElement("div");
  founderBar.id = "paFounderLookupBar";
  founderBar.style.cssText =
    "display:none;width:100%;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.5);" +
    "border-radius:14px;padding:10px 12px;gap:8px;flex-direction:column;";
  founderBar.innerHTML =
    "<div style='display:flex;gap:8px;align-items:center;flex-wrap:wrap;width:100%;'>" +
      "<span style='font:800 11px DM Mono,monospace;color:#fbbf24;'>👑 FOUNDER INSPECTOR:</span>" +
      "<input type='text' id='paFounderSearchInp' placeholder='Search Student Name or 11-Digit ID...' style='flex:1;min-width:170px;padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#070b16;color:#fff;font:600 12px Manrope,sans-serif;' />" +
      "<button type='button' id='paFounderSearchBtn' style='padding:6px 12px;border-radius:8px;border:none;background:#fbbf24;color:#0f172a;font:800 12px Manrope,sans-serif;cursor:pointer;'>Inspect ID</button>" +
      "<button type='button' id='paFounderResetBtn' style='padding:6px 10px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#cbd5e1;font:700 11px Manrope,sans-serif;cursor:pointer;'>My Card</button>" +
    "</div>" +
    "<div id='paFounderStudentList' style='display:flex;gap:6px;flex-wrap:wrap;max-height:74px;overflow-y:auto;'></div>";

  var wrapEl = overlay.querySelector(".pa3d-wrap");
  if (wrapEl) wrapEl.insertBefore(founderBar, wrapEl.children[1]);

  function inspectStudentRow(st) {
    var d = getStudentData({
      name: st.name || "Student",
      id11: st.visitor_id || window.paCompute11DigitId(st.email || st.name),
      email: st.email || "",
      bio: "Verified Student Account · Last Active: " + (st.last_seen ? new Date(st.last_seen).toLocaleDateString("en-IN") : "Recently")
    });
    document.getElementById("pa3dPhoto").src = d.photo;
    document.getElementById("pa3dQrImg").src = getQrImageUrl(d);
    document.getElementById("pa3dBackQrImg").src = getQrImageUrl(d);
    document.getElementById("pa3dName").textContent = d.name;
    document.getElementById("pa3dIdNum").textContent = d.id11;
    document.getElementById("pa3dBackId").textContent = d.id11;
    document.getElementById("pa3dBio").textContent = "“" + d.bio + "”";
  }

  function loadAllStudentsDirectory() {
    var listWrap = document.getElementById("paFounderStudentList");
    if (!listWrap) return;
    listWrap.innerHTML = "<span style='font-size:11px;color:#94a3b8;'>Loading all registered students...</span>";
    fetch(SB_URL + "/rest/v1/pa_analytics?is_registered=eq.true&select=name,visitor_id,email,last_seen&order=last_seen.desc&limit=30", {
      headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
    })
      .then(function (r) { return r.json(); })
      .then(function (rows) {
        listWrap.innerHTML = "";
        if (!Array.isArray(rows) || !rows.length) {
          listWrap.innerHTML = "<span style='font-size:11px;color:#94a3b8;'>No registered students found yet.</span>";
          return;
        }
        var seen = {};
        rows.forEach(function (st) {
          var key = (st.email || st.visitor_id || st.name || "").toLowerCase();
          if (!key || seen[key]) return;
          seen[key] = true;
          var sid = /^\d{11}$/.test(st.visitor_id || "") ? st.visitor_id : window.paCompute11DigitId(st.email || st.name);
          st.visitor_id = sid;
          var pill = document.createElement("button");
          pill.type = "button";
          pill.textContent = "👤 " + (st.name || "Student") + " (" + sid + ")";
          pill.style.cssText = "padding:4px 9px;border-radius:999px;border:1px solid rgba(251,191,36,0.45);background:#090d1a;color:#fde68a;font:700 11px DM Mono,monospace;cursor:pointer;";
          pill.onclick = function () { inspectStudentRow(st); };
          listWrap.appendChild(pill);
        });
      });
  }

  document.getElementById("paFounderSearchBtn").onclick = function () {
    var q = (document.getElementById("paFounderSearchInp").value || "").trim();
    if (!q) return;
    var filter = /^\d{11}$/.test(q) ? "visitor_id=eq." + q : "name=ilike.*" + encodeURIComponent(q) + "*";
    fetch(SB_URL + "/rest/v1/pa_analytics?" + filter + "&select=name,visitor_id,email,last_seen&limit=1", {
      headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY }
    })
      .then(function (r) { return r.json(); })
      .then(function (rows) {
        if (!Array.isArray(rows) || !rows.length) { alert("No student found for: " + q); return; }
        inspectStudentRow(rows[0]);
      });
  };

  document.getElementById("paFounderResetBtn").onclick = function () {
    document.getElementById("paFounderSearchInp").value = "";
    refreshCardUI();
  };

  function open3dIdCard(inspectedStudent) {
    refreshCardUI();
    var me = getStudentData();
    founderBar.style.display = me.isFounder ? "flex" : "none";
    if (me.isFounder) loadAllStudentsDirectory();
    cardEl.classList.remove("is-flipped");
    overlay.style.display = "flex";
    if (inspectedStudent) {
      document.getElementById("paFounderSearchInp").value = inspectedStudent;
      document.getElementById("paFounderSearchBtn").click();
    }
  }
  window.openPa3dStudentCard = open3dIdCard;

  setTimeout(getStudentData, 900);

  // Trigger ONLY on top-right Profile Avatar (NEVER on bottom-left email badge!)
  document.addEventListener("click", function (e) {
    if (e.target.closest("#pa3dOverlay")) return;
    var txt = (e.target.textContent || "").trim();
    if (txt.indexOf("@") !== -1) return;

    var hit = e.target.closest("#studentProfileTrigger, .profile-avatar, [data-open-profile], header img, nav img");
    if (hit) {
      e.preventDefault();
      e.stopPropagation();
      open3dIdCard();
    }
  }, true);
})();