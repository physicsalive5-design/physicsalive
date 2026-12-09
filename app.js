const chapters=[
["Units, Dimensions & Errors","Mechanics","FOUNDATION"],["Vectors","Mechanics","FOUNDATION"],["Motion in a Straight Line","Mechanics","KINEMATICS"],["Motion in a Plane","Mechanics","KINEMATICS"],["Laws of Motion","Mechanics","DYNAMICS"],["Work, Energy & Power","Mechanics","ENERGY"],["Centre of Mass","Mechanics","SYSTEMS"],["Rotational Motion","Mechanics","ROTATION"],["Gravitation","Mechanics","FIELDS"],["Mechanical Properties of Solids","Mechanics","PROPERTIES"],["Mechanical Properties of Fluids","Mechanics","FLUIDS"],["Electrostatics","Electrodynamics","ELECTRIC FIELDS"],["Capacitance","Electrodynamics","ELECTRIC FIELDS"],["Current Electricity","Electrodynamics","CIRCUITS"],["Moving Charges & Magnetism","Electrodynamics","MAGNETISM"],["Magnetism & Matter","Electrodynamics","MAGNETISM"],["Electromagnetic Induction","Electrodynamics","INDUCTION"],["Alternating Current","Electrodynamics","CIRCUITS"],["Electromagnetic Waves","Electrodynamics","FIELDS"],["Oscillations","Waves & Optics","PERIODIC MOTION"],["Waves","Waves & Optics","WAVE MOTION"],["Ray Optics","Waves & Optics","OPTICS"],["Wave Optics","Waves & Optics","OPTICS"],["Thermal Properties of Matter","Thermodynamics","THERMAL"],["Kinetic Theory","Thermodynamics","GAS LAWS"],["Thermodynamics","Thermodynamics","THERMAL"],["Dual Nature of Radiation","Modern Physics","QUANTUM"],["Atoms","Modern Physics","ATOMIC"],["Nuclei","Modern Physics","NUCLEAR"],["Semiconductor Electronics","Modern Physics","ELECTRONICS"]
];
const list=document.getElementById('chapterList'),search=document.getElementById('chapterSearch'),filter=document.getElementById('domainFilter');
function renderChapters(){const q=(search.value||'').toLowerCase(),d=filter.value;const filtered=chapters.filter(c=>(d==='all'||c[1]===d)&&c[0].toLowerCase().includes(q));list.innerHTML=filtered.map((c,i)=>`<a class="chapter-row" href="#practice"><span>${c[0]}<small>${c[1].toUpperCase()} · ${c[2]}</small></span><b>↗</b></a>`).join('')||'<p style="color:#8da0b3;font-size:12px">No matching chapter.</p>'}
search.addEventListener('input',renderChapters);filter.addEventListener('change',renderChapters);renderChapters();
const feedback=document.getElementById('answerFeedback');
document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-answer]').forEach(x=>x.classList.remove('correct','wrong'));if(b.dataset.answer==='A'){b.classList.add('correct');feedback.textContent='Correct. At r = 2R, conservation of energy gives v²/2 = GM/(2R), hence v = √(GM/R) = √(gR).'}else{b.classList.add('wrong');feedback.textContent='Not quite. Use conservation of mechanical energy between r = R and r = 2R. Check the hint below.'}}));
document.getElementById('showHint').addEventListener('click',()=>document.getElementById('hint').classList.toggle('show'));
let remaining=1500,interval=null;const timer=document.getElementById('timer');function drawTimer(){timer.textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0')}
document.getElementById('timerStart').addEventListener('click',e=>{if(interval){clearInterval(interval);interval=null;e.target.textContent='Resume';return}e.target.textContent='Pause';interval=setInterval(()=>{remaining=Math.max(0,remaining-1);drawTimer();if(!remaining){clearInterval(interval);interval=null;e.target.textContent='Start';toast('Focus session complete. Take a short break.')}},1000)});
document.getElementById('timerReset').addEventListener('click',()=>{clearInterval(interval);interval=null;remaining=1500;drawTimer();document.getElementById('timerStart').textContent='Start'});drawTimer();
const modal=document.getElementById('searchModal');document.getElementById('searchOpen').onclick=()=>{modal.classList.add('open');document.getElementById('globalSearch').focus()};document.getElementById('searchClose').onclick=()=>modal.classList.remove('open');modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();modal.classList.add('open');document.getElementById('globalSearch').focus()}if(e.key==='Escape')modal.classList.remove('open')});
document.getElementById('hamb').onclick=()=>document.getElementById('mainNav').classList.toggle('open');document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
const canvas=document.getElementById('waveCanvas'),ctx=canvas.getContext('2d'),freq=document.getElementById('freq'),amp=document.getElementById('amp');let phase=0;
function wave(){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.strokeStyle='#263b50';ctx.lineWidth=1;for(let y=30;y<h;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke()}ctx.beginPath();ctx.strokeStyle='#80c0ff';ctx.lineWidth=3;for(let x=0;x<=w;x++){const y=h/2-Math.sin(x*.018*Number(freq.value)+phase)*Number(amp.value);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke();ctx.beginPath();ctx.strokeStyle='#66839f';ctx.setLineDash([5,6]);ctx.moveTo(0,h/2);ctx.lineTo(w,h/2);ctx.stroke();ctx.setLineDash([]);phase+=.025;document.getElementById('waveReadout').textContent=`f = ${freq.value} · A = ${amp.value}`;requestAnimationFrame(wave)}wave();


/* ================= MOTION ENGINE ================= */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const root = document.documentElement;
  const glow = document.querySelector('.pointer-glow');
  let pointerFrame = 0;
  let pointerX = window.innerWidth * .5;
  let pointerY = window.innerHeight * .35;

  // Cursor-following ambient light + slow page-wide parallax.
  if (!reduceMotion && !coarsePointer) {
    document.addEventListener('pointermove', (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        root.style.setProperty('--motion-x', pointerX + 'px');
        root.style.setProperty('--motion-y', pointerY + 'px');
        if (glow) {
          glow.style.left = pointerX + 'px';
          glow.style.top = pointerY + 'px';
        }
        document.body.classList.add('pointer-active');
        pointerFrame = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', () => document.body.classList.remove('pointer-active'));
  }

  // Subtle 3D tilt only on larger pointer devices; keep movement restrained.
  if (!reduceMotion && !coarsePointer) {
    const tiltTargets = document.querySelectorAll('.domain-card, .resource-grid a, .challenge, .lab-card, .workspace-card, .practice-card');
    tiltTargets.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 4;
        const ry = (px - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
        card.style.setProperty('--shine-x', (px * 100) + '%');
        card.style.setProperty('--shine-y', (py * 100) + '%');
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });

    // Hero art follows the pointer very slightly, without moving its contents independently.
    const heroArt = document.querySelector('.hero-art');
    if (heroArt) {
      heroArt.addEventListener('pointermove', (event) => {
        const r = heroArt.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        heroArt.style.transform = `perspective(1000px) rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg)`;
      });
      heroArt.addEventListener('pointerleave', () => heroArt.style.transform = '');
    }
  }

  // Reveal content as it enters the viewport.
  const revealSelectors = [
    '.metrics > div', '.section-head', '.domain-card', '.browser-title',
    '.chapter-row', '.practice-layout > *', '.workspace-grid > *',
    '.discussion', '.challenge', '.lab-layout > *', '.resource-grid > *',
    '.final-cta > *'
  ];
  const revealItems = document.querySelectorAll(revealSelectors.join(','));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-on-scroll', 'is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((el, i) => {
      el.classList.add('reveal-on-scroll');
      el.dataset.revealDelay = String(i % 4);
      observer.observe(el);
    });
  }

  // Sticky header responds to scroll depth.
  const topbar = document.querySelector('.topbar');
  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      if (topbar) topbar.classList.toggle('scrolled', window.scrollY > 18);
      scrollTick = false;
    });
  }, { passive: true });

  // Give links and buttons a quick tactile press response.
  document.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('pointerdown', () => el.classList.add('is-pressed'));
    ['pointerup', 'pointerleave', 'blur'].forEach((name) => {
      el.addEventListener(name, () => el.classList.remove('is-pressed'));
    });
  });
})();
/* ================= PHYSICS ALIVE SUPER-PRO: PHOTO PROFILE PANEL & CATEGORY RANK PREDICTOR ================= */
setTimeout(function () {
  var STORE = "pa_super_pro_v6";
  var user = JSON.parse(localStorage.getItem(STORE) || "null") || {
    name: "",
    phone: "",
    email: "",
    exam: "JEE",
    category: "General",
    year: "2027",
    dream: "IIT Bombay / AIIMS Delhi",
    bio: "Focused on cracking top rank with strong Physics concepts.",
    photo: "",
    color: "#c084fc",
    xp: 200,
    mistakes: []
  };

  function save() {
    localStorage.setItem(STORE, JSON.stringify(user));
    renderProfileUI();
  }

  // 1. Build Dedicated Full Student Profile Panel Modal
    if (!document.getElementById("paFullProfileModal")) {
    var modalBg = document.createElement("div");
    modalBg.id = "paFullProfileModal";
    modalBg.style.cssText = "position:fixed;inset:0;z-index:1500;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(4,7,15,0.85);backdrop-filter:blur(12px);";

    var dialog = document.createElement("div");
    dialog.style.cssText = "width:100%;max-width:540px;max-height:90vh;overflow-y:auto;padding:26px;border-radius:20px;background:linear-gradient(145deg,#131629,#0a0e1a);border:1px solid rgba(192,132,252,0.4);color:#f1f5f9;box-shadow:0 25px 80px rgba(0,0,0,0.7);position:relative;";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "×";
    closeBtn.style.cssText = "position:absolute;right:18px;top:16px;width:34px;height:34px;border-radius:50%;border:1px solid #334155;background:#1e293b;color:#fff;font-size:20px;cursor:pointer;";
    closeBtn.onclick = function () { modalBg.style.display = "none"; };

    var heading = document.createElement("h2");
    heading.textContent = "Student Profile & ID Studio";
    heading.style.cssText = "font:800 22px Manrope,sans-serif;margin:0 0 4px 0;color:#fff;";

    var subText = document.createElement("p");
    subText.textContent = "Upload your profile photo, add contact details, and customize your JEE/NEET aspirant card.";
    subText.style.cssText = "font-size:12px;color:#94a3b8;margin-bottom:16px;";

    // Photo Upload Preview Row
    var photoRow = document.createElement("div");
    photoRow.style.cssText = "display:flex;align-items:center;gap:16px;padding:14px;border-radius:14px;background:rgba(255,255,255,0.03);border:1px solid #26334d;margin-bottom:14px;";

    var previewImg = document.createElement("img");
    previewImg.id = "paPhotoPreview";
    previewImg.style.cssText = "width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid #c084fc;background:#1e1b4b;";
    previewImg.src = user.photo || "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='64' height='64'><rect width='64' height='64' fill='%232e1065'/><text x='50%' y='55%' font-size='28' text-anchor='middle' fill='%23e9d5ff'>⚛️</text></svg>";

    var uploadCol = document.createElement("div");
    var fileLabel = document.createElement("label");
    fileLabel.textContent = "📷 Upload Profile Photo";
    fileLabel.style.cssText = "display:inline-block;padding:8px 14px;border-radius:8px;background:#7c3aed;color:#fff;font-size:12px;font-weight:700;cursor:pointer;";
    var fileInp = document.createElement("input");
    fileInp.type = "file";
    fileInp.accept = "image/*";
    fileInp.style.display = "none";
    fileInp.onchange = function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        previewImg.src = ev.target.result;
        previewImg.dataset.newPhoto = ev.target.result;
      };
      reader.readAsDataURL(file);
    };
    fileLabel.appendChild(fileInp);

    var photoHint = document.createElement("div");
    photoHint.textContent = "JPG, PNG or WebP (Saved securely on your device)";
    photoHint.style.cssText = "font-size:11px;color:#64748b;margin-top:5px;";
    uploadCol.appendChild(fileLabel);
    uploadCol.appendChild(photoHint);
    photoRow.appendChild(previewImg);
    photoRow.appendChild(uploadCol);

    function createInput(labelStr, id, type, placeholder) {
      var wrap = document.createElement("div");
      wrap.style.marginBottom = "11px";
      var l = document.createElement("label");
      l.textContent = labelStr;
      l.style.cssText = "display:block;font-size:11px;color:#94a3b8;margin-bottom:4px;font-weight:600;";
      var i = document.createElement("input");
      i.id = id;
      i.type = type || "text";
      i.placeholder = placeholder || "";
      i.style.cssText = "width:100%;padding:10px 12px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:13px;";
      wrap.appendChild(l);
      wrap.appendChild(i);
      return wrap;
    }

    function createSelect(labelStr, id, opts) {
      var wrap = document.createElement("div");
      wrap.style.marginBottom = "11px";
      var l = document.createElement("label");
      l.textContent = labelStr;
      l.style.cssText = "display:block;font-size:11px;color:#94a3b8;margin-bottom:4px;font-weight:600;";
      var s = document.createElement("select");
      s.id = id;
      s.style.cssText = "width:100%;padding:10px 12px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:13px;";
      opts.forEach(function (o) {
        var op = document.createElement("option");
        op.value = o;
        op.textContent = o;
        s.appendChild(op);
      });
      wrap.appendChild(l);
      wrap.appendChild(s);
      return wrap;
    }

    var row1 = document.createElement("div");
    row1.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;";
    row1.appendChild(createInput("Full Name", "pFullName", "text", "e.g. Ashish Sharma"));
    row1.appendChild(createInput("Mobile Number", "pPhone", "tel", "+91 98765 43210"));

    var row2 = document.createElement("div");
    row2.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;";
    row2.appendChild(createInput("Gmail Address", "pEmail", "email", "ashish@gmail.com"));
    row2.appendChild(createSelect("Category", "pCat", ["General", "OBC-NCL", "EWS", "SC", "ST"]));

    var row3 = document.createElement("div");
    row3.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;";
    row3.appendChild(createSelect("Target Exam", "pExam", ["JEE", "NEET"]));
    row3.appendChild(createSelect("Target Year", "pYear", ["2027", "2026", "2028"]));

    var dreamWrap = createInput("Dream College & Branch", "pDream", "text", "e.g. IIT Bombay CSE / AIIMS New Delhi");
    var bioWrap = createInput("Study Motto / Bio", "pBio", "text", "Your personal focus goal...");

    var saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "btn-primary";
    saveBtn.textContent = "Save Full Student Profile ✓";
    saveBtn.style.cssText = "width:100%;justify-content:center;padding:12px;margin-top:6px;cursor:pointer;font-size:13px;";

    saveBtn.onclick = function () {
      user.name = document.getElementById("pFullName").value.trim() || "Student";
      user.phone = document.getElementById("pPhone").value.trim();
      user.email = document.getElementById("pEmail").value.trim();
      user.category = document.getElementById("pCat").value;
      user.exam = document.getElementById("pExam").value;
      user.year = document.getElementById("pYear").value;
      user.dream = document.getElementById("pDream").value.trim() || "IIT Bombay / AIIMS Delhi";
      user.bio = document.getElementById("pBio").value.trim() || "Focused on serious Physics.";
      if (previewImg.dataset.newPhoto) {
        user.photo = previewImg.dataset.newPhoto;
      }
      user.xp += 50;
      save();
      modalBg.style.display = "none";
      if (typeof toast === "function") toast("Profile & Photo updated! +50 XP");
    };

    dialog.appendChild(closeBtn);
    dialog.appendChild(heading);
    dialog.appendChild(subText);
    dialog.appendChild(photoRow);
    dialog.appendChild(row1);
    dialog.appendChild(row2);
    dialog.appendChild(row3);
    dialog.appendChild(dreamWrap);
    dialog.appendChild(bioWrap);
    dialog.appendChild(saveBtn);
    modalBg.appendChild(dialog);
    document.body.appendChild(modalBg);

    window.openSuperProfile = function () {
      document.getElementById("pFullName").value = user.name;
      document.getElementById("pPhone").value = user.phone;
      document.getElementById("pEmail").value = user.email;
      document.getElementById("pCat").value = user.category;
      document.getElementById("pExam").value = user.exam;
      document.getElementById("pYear").value = user.year;
      document.getElementById("pDream").value = user.dream;
      document.getElementById("pBio").value = user.bio;
      modalBg.style.display = "flex";
    };

    // Intercept Topbar Log in & Start free buttons to open Super Profile Panel
    document.querySelectorAll(".top-actions .login, .top-actions .join").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
        window.openSuperProfile();
      }, true);
    });
  }

  // 2. Render Profile Card in Workspace & Topbar Avatar
  function renderProfileUI() {
    var loginBtn = document.querySelector(".top-actions .login");
    var joinBtn = document.querySelector(".top-actions .join");
    var avatarSrc = user.photo || "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='40' height='40'><rect width='40' height='40' fill='%232e1065'/><text x='50%' y='58%' font-size='18' text-anchor='middle' fill='%23e9d5ff'>⚛️</text></svg>";

    if (loginBtn) {
      loginBtn.innerHTML = "";
      loginBtn.style.cssText = "display:inline-flex;align-items:center;gap:8px;padding:5px 11px;border-radius:22px;border:1px solid #8b5cf6;background:rgba(139,92,246,0.12);color:#fff;font-weight:700;";
      var miniImg = document.createElement("img");
      miniImg.src = avatarSrc;
      miniImg.style.cssText = "width:22px;height:22px;border-radius:50%;object-fit:cover;";
      var nameSpan = document.createElement("span");
      nameSpan.textContent = user.name || "My Profile";
      loginBtn.appendChild(miniImg);
      loginBtn.appendChild(nameSpan);
    }
    if (joinBtn) {
      joinBtn.textContent = "⚡ " + user.xp + " XP · Edit Profile ↗";
    }

    var planSec = document.getElementById("plan");
    var wsGrid = planSec ? planSec.querySelector(".workspace-grid") : null;
    if (!planSec || !wsGrid) return;

    var card = document.getElementById("paSuperProfileCard");
    if (!card) {
      card = document.createElement("div");
      card.id = "paSuperProfileCard";
      planSec.insertBefore(card, wsGrid);
    }
    card.style.cssText = "margin-bottom:20px;padding:20px;border-radius:18px;border:1px solid rgba(192,132,252,0.45);background:linear-gradient(135deg,rgba(26,20,48,0.96),rgba(10,16,28,0.98));display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;";
    card.innerHTML = "";

    var left = document.createElement("div");
    left.style.cssText = "display:flex;align-items:center;gap:16px;";
    var bigImg = document.createElement("img");
    bigImg.src = avatarSrc;
    bigImg.style.cssText = "width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid #c084fc;box-shadow:0 0 20px rgba(192,132,252,0.3);";

    var info = document.createElement("div");
    var t1 = document.createElement("div");
    t1.textContent = (user.name || "Aspirant Student") + "  •  " + user.exam + " " + user.year + " (" + user.category + ")";
    t1.style.cssText = "font:800 17px Manrope,sans-serif;color:#fff;";
    var t2 = document.createElement("div");
    t2.textContent = "🎯 Dream: " + user.dream + (user.email ? "  |  ✉️ " + user.email : "") + (user.phone ? "  |  📞 " + user.phone : "");
    t2.style.cssText = "font-size:12px;color:#cbd5e1;margin-top:4px;";
    var t3 = document.createElement("div");
    t3.textContent = "💬 " + user.bio;
    t3.style.cssText = "font-size:11px;color:#94a3b8;margin-top:3px;font-style:italic;";

    info.appendChild(t1);
    info.appendChild(t2);
    info.appendChild(t3);
    left.appendChild(bigImg);
    left.appendChild(info);

    var right = document.createElement("div");
    right.style.cssText = "display:flex;align-items:center;gap:12px;";
    var editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn-primary";
    editBtn.textContent = "📷 Edit Photo & Profile ✎";
    editBtn.style.cursor = "pointer";
    editBtn.onclick = function () { window.openSuperProfile(); };
    right.appendChild(editBtn);

    card.appendChild(left);
    card.appendChild(right);
  }
  renderProfileUI();

  // 3. Category-Wise JEE Main + NEET UG Rank & Best College Predictor
  var planSection = document.getElementById("plan");
  if (planSection && !document.getElementById("paCatPredictor")) {
    var pCard = document.createElement("div");
    pCard.id = "paCatPredictor";
    pCard.className = "workspace-main";
    pCard.style.cssText = "margin-top:20px;border-radius:18px;border:1px solid #8b5cf6;background:linear-gradient(135deg,rgba(24,20,44,0.98),rgba(11,18,30,0.99));";

    var title = document.createElement("h3");
    title.textContent = "🎯 Category-Wise JEE & NEET Rank, Percentile & Best College Predictor";
    title.style.margin = "0 0 6px 0";

    var desc = document.createElement("p");
    desc.textContent = "Select Exam & Category (General, OBC-NCL, EWS, SC, ST), enter marks, and see your Category Rank + Top Colleges.";
    desc.style.cssText = "font-size:12px;color:#94a3b8;margin-bottom:14px;";

    var ctrl = document.createElement("div");
    ctrl.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;align-items:center;";

    var exSel = document.createElement("select");
    exSel.style.cssText = "padding:11px 12px;border-radius:8px;border:1px solid #354b63;background:#0b121b;color:#fff;font-size:12px;font-weight:700;";
    ["JEE Main (Out of 300)", "NEET UG (Out of 720)"].forEach(function (txt, idx) {
      var o = document.createElement("option");
      o.value = idx === 0 ? "JEE" : "NEET";
      o.textContent = txt;
      exSel.appendChild(o);
    });

    var catSel = document.createElement("select");
    catSel.style.cssText = "padding:11px 12px;border-radius:8px;border:1px solid #354b63;background:#0b121b;color:#c084fc;font-size:12px;font-weight:700;";
    ["General", "OBC-NCL", "EWS", "SC", "ST"].forEach(function (c) {
      var o = document.createElement("option");
      o.value = c;
      o.textContent = "Category: " + c;
      catSel.appendChild(o);
    });
    catSel.value = user.category || "General";

    var mInp = document.createElement("input");
    mInp.type = "number";
    mInp.placeholder = "Enter Marks (e.g. 185 or 635)";
    mInp.style.cssText = "flex:1;min-width:170px;padding:11px 14px;border-radius:8px;border:1px solid #354b63;background:#0b121b;color:#fff;font-size:12px;";

    var pBtn = document.createElement("button");
    pBtn.type = "button";
    pBtn.className = "btn-primary";
    pBtn.textContent = "Predict Category Rank ↗";
    pBtn.style.cursor = "pointer";

    var out = document.createElement("div");
    out.style.marginTop = "16px";

    ctrl.appendChild(exSel);
    ctrl.appendChild(catSel);
    ctrl.appendChild(mInp);
    ctrl.appendChild(pBtn);
    pCard.appendChild(title);
    pCard.appendChild(desc);
    pCard.appendChild(ctrl);
    pCard.appendChild(out);
    planSection.appendChild(pCard);

    pBtn.onclick = function () {
      var ex = exSel.value;
      var cat = catSel.value;
      var m = Number(mInp.value);
      out.innerHTML = "";

      if (isNaN(m) || m <= 0 || (ex === "JEE" && m > 300) || (ex === "NEET" && m > 720)) {
        var er = document.createElement("p");
        er.textContent = ex === "JEE" ? "⚠️ Enter valid JEE marks (1 to 300)." : "⚠️ Enter valid NEET marks (1 to 720).";
        er.style.cssText = "color:#fca5a5;font-size:12px;";
        out.appendChild(er);
        return;
      }

      var bonus = cat === "General" ? 0 : (cat === "EWS" ? 12 : (cat === "OBC-NCL" ? 18 : (cat === "SC" ? 45 : 60)));
      if (ex === "NEET") bonus = bonus * 2.2;
      var effMarks = m + bonus;

      var perc = "", air = "", catRank = "", colleges = [];

      if (ex === "JEE") {
        perc = effMarks >= 250 ? "99.92 %ile" : (effMarks >= 200 ? "99.40 %ile" : (effMarks >= 150 ? "97.85 %ile" : (48 + m * 0.4).toFixed(2) + " %ile"));
        if (effMarks >= 250) {
          air = "CRL ~650 – 1,200"; catRank = cat + " Rank ~120 – 350";
          colleges = ["NIT Trichy — Computer Science (CSE)", "IIIT Hyderabad — CSE (JEE Main)", "NIT Surathkal — Computer Science (CSE)"];
        } else if (effMarks >= 205) {
          air = "CRL ~5,200 – 8,500"; catRank = cat + " Rank ~1,100 – 2,400";
          colleges = ["MNIT Jaipur — Computer Science (CSE)", "MNNIT Allahabad — CSE / IT", "NIT Warangal — Electronics (ECE)"];
        } else if (effMarks >= 155) {
          air = "CRL ~22,000 – 32,000"; catRank = cat + " Rank ~4,800 – 8,200";
          colleges = ["MNIT Jaipur — Electrical / Mechanical", "NIT Calicut / Surat — Core & Circuit", "IIIT Gwalior / Lucknow — IT"];
        } else {
          air = "CRL ~75,000+"; catRank = cat + " Rank ~18,000+";
          colleges = ["Home State NIT — Core Branches (" + cat + " Quota)", "IIIT Kota / Una / Nagpur — ECE", "State Govt. Colleges (REAP / MHT-CET / UPTAC)"];
        }
      } else {
        perc = effMarks >= 680 ? "99.94 %ile" : (effMarks >= 635 ? "99.15 %ile" : (50 + (m / 720) * 47).toFixed(2) + " %ile");
        if (effMarks >= 680) {
          air = "AIR ~250 – 1,100"; catRank = cat + " Rank ~40 – 280";
          colleges = ["AIIMS New Delhi / Jodhpur — MBBS", "VMMC & Safdarjung Hospital — MBBS", "Maulana Azad Medical College (MAMC) — MBBS"];
        } else if (effMarks >= 635) {
          air = "AIR ~5,500 – 12,000"; catRank = cat + " Rank ~1,200 – 3,400";
          colleges = ["SMS Medical College, Jaipur — MBBS (" + cat + ")", "AIIMS Rishikesh / Bhopal / Patna — MBBS", "KGMC Lucknow / Seth GS Mumbai — MBBS"];
        } else {
          air = "AIR ~28,000+"; catRank = cat + " Rank ~7,500+";
          colleges = ["State Govt. Medical Colleges (85% " + cat + " Quota)", "Newer AIIMS / ESIC Medical Colleges — MBBS", "Govt. Dental Colleges (BDS) & BAMS"];
        }
      }

      var resBanner = document.createElement("div");
      resBanner.style.cssText = "padding:14px;border-radius:12px;background:#0a101a;border:1px solid #38bdf8;margin-bottom:12px;font:700 14px Manrope,sans-serif;color:#66d8ad;";
      resBanner.textContent = "📊 " + perc + "   |   🌐 " + air + "   |   🏅 " + catRank;
      out.appendChild(resBanner);

      colleges.forEach(function (c) {
        var item = document.createElement("div");
        item.textContent = "🏛️ " + c;
        item.style.cssText = "padding:10px 14px;border-radius:9px;background:#0c131d;border:1px solid #26374a;margin-bottom:8px;font-size:13px;color:#e2e8f0;";
        out.appendChild(item);
      });
    };
  }
}, 400);
/* ================= CLEAN MULTI-PAGE VIEW ROUTER (NO LONG SCROLL) ================= */
setTimeout(function () {
  var pages = {
    home: ["home", "workspace"],
    learn: ["learn"],
    practice: ["practice"],
    plan: ["plan"],
    community: ["community"],
    play: ["play", "lab"],
    resources: ["resources"]
  };

  var allSectionIds = ["home", "learn", "practice", "plan", "community", "play", "lab", "resources", "workspace"];

  function showPage(pageKey) {
    var allowed = pages[pageKey] || pages.home;

    // Show/hide main sections cleanly
    allSectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.style.display = allowed.indexOf(id) !== -1 ? "" : "none";
      }
    });

    // Show metrics & domain-grid preview only on Home page
    var metrics = document.querySelector(".metrics");
    if (metrics) metrics.style.display = pageKey === "home" ? "" : "none";

    // Update active state in top navbar
    document.querySelectorAll("#mainNav a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").replace("#", "");
      if (href === pageKey) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Bind Navbar links
  document.querySelectorAll("#mainNav a, .brand, footer a[href^='#']").forEach(function (link) {
    link.addEventListener("click", function (e) {
      var target = (link.getAttribute("href") || "").replace("#", "");
      if (pages[target]) {
        e.preventDefault();
        showPage(target);
      }
    });
  });

  // Bind Hero & CTA buttons to switch pages smoothly
  document.querySelectorAll("a[href='#learn'], a[href='#chapter-browser']").forEach(function (btn) {
    btn.addEventListener("click", function (e) { e.preventDefault(); showPage("learn"); });
  });
  document.querySelectorAll("a[href='#practice'], a[href='#question']").forEach(function (btn) {
    btn.addEventListener("click", function (e) { e.preventDefault(); showPage("practice"); });
  });
  document.querySelectorAll("a[href='#plan']").forEach(function (btn) {
    btn.addEventListener("click", function (e) { e.preventDefault(); showPage("plan"); });
  });
  document.querySelectorAll("a[href='#lab'], a[href='#waveLab']").forEach(function (btn) {
    btn.addEventListener("click", function (e) { e.preventDefault(); showPage("play"); });
  });
  document.querySelectorAll("a[href='#resources'], a[href='#experimental-guide']").forEach(function (btn) {
    btn.addEventListener("click", function (e) { e.preventDefault(); showPage("resources"); });
  });

  // Start on clean compact Home view
  showPage("home");
}, 500);
/* ================= PHYSICS ALIVE: SECRET PRIVATE ROOMS, GROUP CHAT & PRIVATE VIDEO CALL ================= */
setTimeout(function () {
  var commSec = document.getElementById("community");
  if (!commSec) return;

  var CHAT_KEY = "pa_secret_community_v2";
  var userStore = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null") || {
    name: "Ashish",
    photo: ""
  };

  var defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='40' height='40'><rect width='40' height='40' fill='%232e1065'/><text x='50%' y='58%' font-size='18' text-anchor='middle' fill='%23e9d5ff'>⚛️</text></svg>";

  var chatData = JSON.parse(localStorage.getItem(CHAT_KEY) || "null") || {
    activeRoom: "🌍 Global Physics Lounge",
    unlockedPrivate: [],
    rooms: [
      { name: "🌍 Global Physics Lounge", isPrivate: false, code: "", desc: "Open discussion for all JEE & NEET aspirants" },
      { name: "⚡ JEE 2027 Toppers Group", isPrivate: false, code: "", desc: "Daily HC Verma, Irodov & PYQ doubts" },
      { name: "🩺 NEET Physics Fast-Track", isPrivate: false, code: "", desc: "Formula tricks & NCERT concepts" }
    ],
    messages: {
      "🌍 Global Physics Lounge": [
        { sender: "Rohan Verma", avatar: defaultAvatar, text: "Welcome everyone! Share your toughest Physics doubts or notes here.", mediaName: "", mediaUrl: "", mediaType: "", time: "10:15 AM" }
      ],
      "⚡ JEE 2027 Toppers Group": [],
      "🩺 NEET Physics Fast-Track": []
    }
  };

  function saveChats() {
    localStorage.setItem(CHAT_KEY, JSON.stringify(chatData));
  }

  commSec.innerHTML = "";
  var wrap = document.createElement("div");
  wrap.className = "wrap";
  wrap.id = "paChatHub";

  var header = document.createElement("div");
  header.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:20px;";
  header.innerHTML = '<div><div class="eyebrow">04 / LIVE STUDENT COMMUNITY</div><h2 style="margin:6px 0;">Global, Group & <em>Secret Private Chat.</em></h2><p style="font-size:12px;color:#94a3b8;">Private rooms stay hidden from public list & unlock only with Room Name + Secret Code.</p></div>';

  var btnGroup = document.createElement("div");
  btnGroup.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;";

  var joinPrivBtn = document.createElement("button");
  joinPrivBtn.type = "button";
  joinPrivBtn.textContent = "🔑 Find & Unlock Private Room";
  joinPrivBtn.style.cssText = "padding:10px 14px;border-radius:9px;background:#1e1b4b;border:1px solid #8b5cf6;color:#e9d5ff;font-size:12px;font-weight:700;cursor:pointer;";

  var newGrpBtn = document.createElement("button");
  newGrpBtn.type = "button";
  newGrpBtn.className = "btn-primary";
  newGrpBtn.textContent = "+ Create Private / Group Room";
  newGrpBtn.style.cursor = "pointer";

  btnGroup.appendChild(joinPrivBtn);
  btnGroup.appendChild(newGrpBtn);
  header.appendChild(btnGroup);

  var layout = document.createElement("div");
  layout.style.cssText = "display:grid;grid-template-columns:280px 1fr;gap:16px;min-height:480px;";
  if (window.innerWidth < 800) layout.style.gridTemplateColumns = "1fr";

  var sidebar = document.createElement("div");
  sidebar.style.cssText = "background:#0e1422;border:1px solid #26334d;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:8px;";

  var chatBox = document.createElement("div");
  chatBox.style.cssText = "background:#0b101b;border:1px solid #26334d;border-radius:16px;display:flex;flex-direction:column;overflow:hidden;";

  var chatTop = document.createElement("div");
  chatTop.style.cssText = "padding:14px 18px;background:#121929;border-bottom:1px solid #26334d;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;";

  var chatTopInfo = document.createElement("div");
  var chatTopActions = document.createElement("div");
  chatTopActions.style.cssText = "display:flex;align-items:center;gap:8px;";

  var vBtn = document.createElement("button");
  vBtn.id = "paVideoCallBtn";
  vBtn.type = "button";
  vBtn.textContent = "📹 Private Video Call";
  vBtn.style.cssText = "display:none;padding:7px 13px;border-radius:8px;background:#22c55e;color:#052e16;border:none;font-size:11px;font-weight:800;cursor:pointer;";

  var lockBtn = document.createElement("button");
  lockBtn.type = "button";
  lockBtn.textContent = "🔒 Lock Room";
  lockBtn.style.cssText = "display:none;padding:7px 11px;border-radius:8px;background:#1e293b;color:#cbd5e1;border:1px solid #334155;font-size:11px;font-weight:600;cursor:pointer;";

  chatTopActions.appendChild(vBtn);
  chatTopActions.appendChild(lockBtn);
  chatTop.appendChild(chatTopInfo);
  chatTop.appendChild(chatTopActions);

  var vFrameWrap = document.createElement("div");
  vFrameWrap.style.cssText = "display:none;background:#000;border-bottom:1px solid #26334d;";

  var msgFeed = document.createElement("div");
  msgFeed.style.cssText = "flex:1;padding:16px;overflow-y:auto;max-height:360px;display:flex;flex-direction:column;gap:12px;";

  var attachPreview = document.createElement("div");
  attachPreview.style.cssText = "display:none;padding:8px 16px;background:#172033;font-size:12px;color:#c084fc;justify-content:space-between;align-items:center;";

  var inputBar = document.createElement("div");
  inputBar.style.cssText = "padding:12px;background:#121929;border-top:1px solid #26334d;display:flex;gap:8px;align-items:center;flex-wrap:wrap;";

  var fileBtn = document.createElement("label");
  fileBtn.textContent = "📎 Media / PDF";
  fileBtn.style.cssText = "padding:9px 12px;border-radius:8px;background:#1e293b;border:1px solid #334155;color:#e2e8f0;font-size:12px;cursor:pointer;font-weight:600;";
  var fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = "image/*,application/pdf,video/*";
  fileInput.style.display = "none";
  fileBtn.appendChild(fileInput);

  var pendingMedia = { name: "", url: "", type: "" };

  fileInput.onchange = function (e) {
    var f = e.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      pendingMedia = { name: f.name, url: ev.target.result, type: f.type };
      attachPreview.style.display = "flex";
      attachPreview.innerHTML = '<span>📄 Attached: <b>' + f.name + '</b></span><button type="button" id="clearAttBtn" style="background:none;border:0;color:#fca5a5;cursor:pointer;">✕ Remove</button>';
      document.getElementById("clearAttBtn").onclick = function () {
        pendingMedia = { name: "", url: "", type: "" };
        attachPreview.style.display = "none";
        fileInput.value = "";
      };
    };
    reader.readAsDataURL(f);
  };

  var msgInput = document.createElement("input");
  msgInput.type = "text";
  msgInput.placeholder = "Type a message, paste a link, or share notes...";
  msgInput.style.cssText = "flex:1;min-width:160px;padding:10px 14px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:13px;";

  var sendBtn = document.createElement("button");
  sendBtn.type = "button";
  sendBtn.className = "btn-primary";
  sendBtn.textContent = "Send ↗";
  sendBtn.style.cursor = "pointer";

  inputBar.appendChild(fileBtn);
  inputBar.appendChild(msgInput);
  inputBar.appendChild(sendBtn);

  chatBox.appendChild(chatTop);
  chatBox.appendChild(vFrameWrap);
  chatBox.appendChild(msgFeed);
  chatBox.appendChild(attachPreview);
  chatBox.appendChild(inputBar);

  layout.appendChild(sidebar);
  layout.appendChild(chatBox);
  wrap.appendChild(header);
  wrap.appendChild(layout);
  commSec.appendChild(wrap);

    var sBtn = document.createElement("button");
  sBtn.id = "paScreenShareBtn";
  sBtn.type = "button";
  sBtn.textContent = "🖥️ Share Screen";
  sBtn.style.cssText = "display:none;padding:7px 13px;border-radius:8px;background:#0284c7;color:#fff;border:none;font-size:11px;font-weight:800;cursor:pointer;";
  chatTopActions.insertBefore(sBtn, lockBtn);

  function closeVideoCall() {
    vFrameWrap.style.display = "none";
    vFrameWrap.innerHTML = "";
    vBtn.textContent = "📹 Private Video Call";
    vBtn.style.background = "#22c55e";
    vBtn.style.color = "#052e16";
    sBtn.textContent = "🖥️ Share Screen";
    sBtn.style.background = "#0284c7";
  }

  function startMediaMode(mode) {
    var activeObj = chatData.rooms.find(function (x) { return x.name === chatData.activeRoom; });
    if (!activeObj || !activeObj.isPrivate) return;

    var cleanRoom = "PhysicsAlive_" + mode + "_" + activeObj.name.replace(/[^a-zA-Z0-9]/g, "") + "_" + activeObj.code;
    var uData = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null") || userStore;
    var uName = encodeURIComponent(uData.name || "Student");

    closeVideoCall();
    vFrameWrap.style.display = "block";

    var configParams = mode === "Video"
      ? "config.prejoinPageEnabled=false&config.startWithVideoMuted=false&config.toolbarButtons=%5B%22camera%22%2C%22microphone%22%2C%22hangup%22%5D"
      : "config.prejoinPageEnabled=false&config.startWithVideoMuted=true&config.toolbarButtons=%5B%22desktop%22%2C%22microphone%22%2C%22hangup%22%5D";

    if (mode === "Video") {
      vBtn.textContent = "✕ End Video";
      vBtn.style.background = "#ef4444";
      vBtn.style.color = "#fff";
    } else {
      sBtn.textContent = "✕ Stop Share";
      sBtn.style.background = "#ef4444";
    }

    var iframe = document.createElement("iframe");
    iframe.src = "https://" + "meet.jit.si/" + cleanRoom + "#userInfo.displayName=%22" + uName + "%22&" + configParams;
    iframe.allow = mode === "Video" ? "camera; microphone; autoplay" : "display-capture; microphone; autoplay";
    iframe.style.cssText = "width:100%;height:380px;border:none;display:block;";
    vFrameWrap.appendChild(iframe);
  }

  vBtn.onclick = function () {
    if (vBtn.textContent.indexOf("End") !== -1) { closeVideoCall(); return; }
    startMediaMode("Video");
  };

  sBtn.onclick = function () {
    if (sBtn.textContent.indexOf("Stop") !== -1) { closeVideoCall(); return; }
    startMediaMode("Screen");
  };

  lockBtn.onclick = function () {
    closeVideoCall();
    chatData.unlockedPrivate = chatData.unlockedPrivate.filter(function (n) { return n !== chatData.activeRoom; });
    chatData.activeRoom = "🌍 Global Physics Lounge";
    saveChats();
    renderRooms();
    renderMessages();
  };


  function renderRooms() {
    sidebar.innerHTML = '<div style="font:10px DM Mono,monospace;color:#8298ad;padding:4px 6px;">PUBLIC CHANNELS & UNLOCKED ROOMS</div>';
    chatData.rooms.forEach(function (r) {
      // Hide private rooms unless unlocked with passcode!
      if (r.isPrivate && chatData.unlockedPrivate.indexOf(r.name) === -1) return;

      var btn = document.createElement("div");
      var isAct = r.name === chatData.activeRoom;
      btn.style.cssText = "padding:11px 12px;border-radius:10px;cursor:pointer;border:1px solid " + (isAct ? "#8b5cf6" : "transparent") + ";background:" + (isAct ? "rgba(139,92,246,0.16)" : "rgba(255,255,255,0.02)") + ";";
      btn.innerHTML = '<div style="font:700 13px Manrope,sans-serif;color:#fff;">' + (r.isPrivate ? "🔒 " : "") + r.name + '</div><div style="font-size:10px;color:#94a3b8;margin-top:2px;">' + (r.isPrivate ? "Secret Private Room" : "Public Study Group") + '</div>';
      btn.onclick = function () {
        closeVideoCall();
        chatData.activeRoom = r.name;
        saveChats();
        renderRooms();
        renderMessages();
      };
      sidebar.appendChild(btn);
    });
  }

  function renderMessages() {
    var activeObj = chatData.rooms.find(function (x) { return x.name === chatData.activeRoom; }) || chatData.rooms[0];
    chatTopInfo.innerHTML = '<strong style="color:#fff;font-size:15px;">' + (activeObj.isPrivate ? "🔒 " : "") + activeObj.name + '</strong><div style="font-size:11px;color:#94a3b8;">' + activeObj.desc + '</div>';

    // Show Video Call & Lock buttons ONLY inside Private Rooms
    if (activeObj.isPrivate) {
      vBtn.style.display = "inline-block";
      sBtn.style.display = "inline-block";
      lockBtn.style.display = "inline-block";
    } else {
      closeVideoCall();
      vBtn.style.display = "none";
      sBtn.style.display = "none";
      lockBtn.style.display = "none";
    }

    msgFeed.innerHTML = "";
    var list = chatData.messages[chatData.activeRoom] || [];
    if (!list.length) {
      msgFeed.innerHTML = '<div style="text-align:center;color:#64748b;font-size:12px;margin-top:40px;">No messages yet. Start chatting or click Private Video Call above!</div>';
      return;
    }

    list.forEach(function (m) {
      var row = document.createElement("div");
      row.style.cssText = "display:flex;gap:10px;align-items:flex-start;background:#111827;padding:11px 14px;border-radius:12px;border:1px solid #1f2937;";

      var av = document.createElement("img");
      av.src = m.avatar || defaultAvatar;
      av.style.cssText = "width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid #8b5cf6;flex-shrink:0;";

      var body = document.createElement("div");
      body.style.flex = "1";

      var meta = document.createElement("div");
      meta.style.cssText = "display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;";
      meta.innerHTML = '<strong style="color:#c084fc;">' + m.sender + '</strong><span style="color:#64748b;">' + m.time + '</span>';
      body.appendChild(meta);

      if (m.text) {
        var txt = document.createElement("div");
        txt.style.cssText = "font-size:13px;color:#e2e8f0;line-height:1.5;word-break:break-word;";
        txt.innerHTML = m.text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" style="color:#38bdf8;text-decoration:underline;">$1</a>');
        body.appendChild(txt);
      }

      if (m.mediaUrl) {
        var mBox = document.createElement("div");
        mBox.style.marginTop = "8px";
        if (m.mediaType.indexOf("image/") === 0) {
          var im = document.createElement("img");
          im.src = m.mediaUrl;
          im.style.cssText = "max-width:240px;max-height:180px;border-radius:8px;border:1px solid #334155;";
          mBox.appendChild(im);
        } else if (m.mediaType.indexOf("video/") === 0) {
          var vid = document.createElement("video");
          vid.src = m.mediaUrl;
          vid.controls = true;
          vid.style.cssText = "max-width:260px;border-radius:8px;";
          mBox.appendChild(vid);
        } else {
          var pdfLink = document.createElement("a");
          pdfLink.href = m.mediaUrl;
          pdfLink.download = m.mediaName || "Study_Material.pdf";
          pdfLink.textContent = "📄 Download / View File: " + m.mediaName;
          pdfLink.style.cssText = "display:inline-block;padding:8px 12px;border-radius:8px;background:rgba(56,189,248,0.12);border:1px solid #38bdf8;color:#7dd3fc;font-size:12px;font-weight:600;";
          mBox.appendChild(pdfLink);
        }
        body.appendChild(mBox);
      }

      row.appendChild(av);
      row.appendChild(body);
      msgFeed.appendChild(row);
    });
    msgFeed.scrollTop = msgFeed.scrollHeight;
  }

  function sendMessage() {
    var latestUser = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null") || userStore;
    var textVal = msgInput.value.trim();
    if (!textVal && !pendingMedia.url) return;

    var now = new Date();
    var timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (!chatData.messages[chatData.activeRoom]) chatData.messages[chatData.activeRoom] = [];
    chatData.messages[chatData.activeRoom].push({
      sender: latestUser.name || "Student Aspirant",
      avatar: latestUser.photo || defaultAvatar,
      text: textVal,
      mediaName: pendingMedia.name,
      mediaUrl: pendingMedia.url,
      mediaType: pendingMedia.type,
      time: timeStr
    });

    msgInput.value = "";
    pendingMedia = { name: "", url: "", type: "" };
    attachPreview.style.display = "none";
    fileInput.value = "";
    saveChats();
    renderMessages();
  }

  sendBtn.onclick = sendMessage;
  msgInput.onkeydown = function (e) {
    if (e.key === "Enter") sendMessage();
  };

  // Create New Private (with Secret Code) or Public Group
  newGrpBtn.onclick = function () {
    var gName = prompt("Step 1: Enter Room Name (e.g. 'Ashish & Rahul'):");
    if (!gName || !gName.trim()) return;
    var cleanName = gName.trim();

    var isPriv = confirm("Click OK to make this a SECRET PRIVATE ROOM (with Passcode + Video Call), or Cancel for a Public Group.");
    var secretCode = "";
    if (isPriv) {
      secretCode = prompt("Step 2: Set a Secret Passcode for '" + cleanName + "' (e.g. 4590):");
      if (!secretCode || !secretCode.trim()) {
        alert("Passcode is required for a Private Room!");
        return;
      }
      secretCode = secretCode.trim();
    }

    var exists = chatData.rooms.some(function (r) { return r.name.toLowerCase() === cleanName.toLowerCase(); });
    if (exists) {
      alert("A room with this name already exists. Please choose another name.");
      return;
    }

    chatData.rooms.push({
      name: cleanName,
      isPrivate: isPriv,
      code: secretCode,
      desc: isPriv ? "Secret Room (Share Name & Code with your friend to join)" : "Public Study Group"
    });
    if (isPriv) chatData.unlockedPrivate.push(cleanName);
    chatData.activeRoom = cleanName;
    chatData.messages[cleanName] = [];
    saveChats();
    renderRooms();
    renderMessages();
    if (isPriv) {
      alert("✅ Private Room Created!\n\nRoom Name: " + cleanName + "\nSecret Code: " + secretCode + "\n\nShare both with your friend so they can unlock it using 'Find & Unlock Private Room'.");
    }
  };

    // Universal Cross-Device Find & Unlock Private Room (Works across ANY phone & laptop!)
  joinPrivBtn.onclick = function () {
    var searchName = prompt("Enter exact Private Room Name:");
    if (!searchName || !searchName.trim()) return;
    var enteredCode = prompt("Enter Secret Passcode for '" + searchName.trim() + "':");
    if (!enteredCode || !enteredCode.trim()) return;

    var cleanName = searchName.trim();
    var cleanCode = enteredCode.trim();

    var found = chatData.rooms.find(function (r) {
      return r.isPrivate && r.name.toLowerCase() === cleanName.toLowerCase();
    });

    if (found && found.code !== cleanCode) {
      alert("❌ Incorrect Secret Passcode for '" + found.name + "'!");
      return;
    }

    if (!found) {
      found = {
        name: cleanName,
        isPrivate: true,
        code: cleanCode,
        desc: "Secret Cross-Device Room (Unlocked with Room Name + Secret Code)"
      };
      chatData.rooms.push(found);
      chatData.messages[cleanName] = [];
    }

    if (chatData.unlockedPrivate.indexOf(found.name) === -1) {
      chatData.unlockedPrivate.push(found.name);
    }
    chatData.activeRoom = found.name;
    saveChats();
    renderRooms();
    renderMessages();
  };


  renderRooms();
  renderMessages();
}, 600);
/* ================= PHYSICS ALIVE: 3D PURPLE-PINK BLUR FOUNDER SHOWCASE (ADMIN LOCKED) ================= */
setTimeout(function () {
  var mainEl = document.querySelector("main");
  var workspaceSec = document.getElementById("workspace");
  if (!mainEl || document.getElementById("paFounderSection")) return;

  var FOUNDER_KEY = "pa_founder_data_v2";
  var ADMIN_PIN = "8527"; // Only you know this PIN to unlock editing!

  var founder = JSON.parse(localStorage.getItem(FOUNDER_KEY) || "null") || {
    name: "Ashish Kumar",
    role: "Founder & Lead Creator • PhysicsAlive",
    location: "Jaipur, Rajasthan, India",
    quote: "“Physics is not about memorizing formulas—it is about training your mind to see the hidden logic behind ∞ − 1 possibilities of the universe.”",
    bio: "Built with passion for curious minds and serious JEE & NEET aspirants. My mission is to give every student a distraction-free, visual, and high-impact space to master Physics from first principles.",
    photo: "founder.png"
  };

  var isAdminUnlocked = false;

  function saveFounder() {
    localStorage.setItem(FOUNDER_KEY, JSON.stringify(founder));
  }

  var defaultFounderPic = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' width='160' height='160'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23ec4899'/><stop offset='100%' stop-color='%236d28d9'/></linearGradient></defs><rect width='160' height='160' rx='80' fill='url(%23g)'/><text x='50%' y='56%' font-size='54' text-anchor='middle' fill='%23fff'>∞</text></svg>";

  var sec = document.createElement("section");
  sec.id = "paFounderSection";
  sec.className = "wrap";
  sec.style.cssText = "margin:52px auto 38px auto;";

  // Outer 3D Container
  var card = document.createElement("div");
  card.style.cssText = "position:relative;overflow:hidden;border-radius:26px;border:1px solid rgba(236,72,153,0.45);background:#090614;box-shadow:0 28px 80px rgba(139,92,246,0.28), 0 0 40px rgba(236,72,153,0.18);";

  // 1. Live 3D Purple & Pink Physics Motion Canvas (Background)
  var bgCanvas = document.createElement("canvas");
  bgCanvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;z-index:1;pointer-events:none;";
  card.appendChild(bgCanvas);

  // 2. Frosted Blur Blend Overlay
  var glassLayer = document.createElement("div");
  glassLayer.style.cssText = "position:relative;z-index:2;padding:34px;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);background:linear-gradient(135deg,rgba(24,12,46,0.68),rgba(38,10,42,0.62),rgba(10,8,24,0.78));display:grid;grid-template-columns:205px 1fr;gap:30px;align-items:center;";
  if (window.innerWidth < 760) glassLayer.style.gridTemplateColumns = "1fr";

  // Left Column: Founder Photo & Admin-Only Upload
  var leftCol = document.createElement("div");
  leftCol.style.cssText = "display:flex;flex-direction:column;align-items:center;text-align:center;";

  var imgFrame = document.createElement("div");
  imgFrame.style.cssText = "width:158px;height:158px;border-radius:50%;padding:4px;background:linear-gradient(135deg,#ec4899,#a855f7,#38bdf8);box-shadow:0 0 35px rgba(236,72,153,0.45);";

  var fImg = document.createElement("img");
  fImg.src = founder.photo ? founder.photo : "founder.png";
  fImg.alt = "Founder - " + founder.name;
  fImg.style.cssText = "width:100%;height:100%;border-radius:50%;object-fit:cover;background:#0d081c;display:block;";
  imgFrame.appendChild(fImg);

  var badge = document.createElement("span");
  badge.textContent = "∞ − 1  •  FOUNDER & CREATOR";
  badge.style.cssText = "margin-top:13px;padding:5px 13px;border-radius:20px;background:linear-gradient(90deg,rgba(236,72,153,0.2),rgba(168,85,247,0.25));border:1px solid rgba(236,72,153,0.5);color:#f9a8d4;font:700 10px DM Mono,monospace;letter-spacing:0.08em;";

  // Hidden Upload Button (Visible ONLY when Founder Admin unlocks)
  var upLabel = document.createElement("label");
  upLabel.textContent = "📷 Change Founder Photo";
  upLabel.style.cssText = "display:none;margin-top:10px;padding:6px 12px;border-radius:8px;background:rgba(236,72,153,0.22);border:1px solid #ec4899;color:#fbcfe8;font-size:11px;cursor:pointer;font-weight:700;";
  var upInp = document.createElement("input");
  upInp.type = "file";
  upInp.accept = "image/*";
  upInp.style.display = "none";
  upInp.onchange = function (e) {
        var file = e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      founder.photo = ev.target.result;
      fImg.src = ev.target.result;
      saveFounder();
      if (typeof toast === "function") toast("Founder photo updated securely!");
    };
    reader.readAsDataURL(file);
  };
  upLabel.appendChild(upInp);

  leftCol.appendChild(imgFrame);
  leftCol.appendChild(badge);
  leftCol.appendChild(upLabel);

  // Right Column: Founder Bio & Thoughts
  var rightCol = document.createElement("div");

  var topRow = document.createElement("div");
  topRow.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;";

  var k = document.createElement("div");
  k.className = "eyebrow";
  k.textContent = "ARCHITECT OF PHYSICS ALIVE  •  ∞ − 1";
  k.style.color = "#f472b6";

  // Subtle Admin Lock/Unlock Trigger
  var adminActions = document.createElement("div");
  adminActions.style.cssText = "display:flex;gap:8px;align-items:center;";

  var editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.textContent = "✎ Edit Founder Info";
  editBtn.style.cssText = "display:none;padding:6px 12px;border-radius:8px;background:rgba(168,85,247,0.25);border:1px solid #c084fc;color:#f3e8ff;font-size:11px;font-weight:700;cursor:pointer;";

  var lockToggleBtn = document.createElement("button");
  lockToggleBtn.type = "button";
  lockToggleBtn.title = "Founder Admin Access";
  lockToggleBtn.textContent = "🔐";
  lockToggleBtn.style.cssText = "padding:5px 9px;border-radius:8px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.12);color:#94a3b8;font-size:12px;cursor:pointer;";

  adminActions.appendChild(editBtn);
  adminActions.appendChild(lockToggleBtn);
  topRow.appendChild(k);
  topRow.appendChild(adminActions);

  var h2 = document.createElement("h2");
  h2.innerHTML = 'Created by <span style="background:linear-gradient(90deg,#f472b6,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">' + founder.name + '</span>';
  h2.style.cssText = "font:800 30px Manrope,sans-serif;margin:6px 0 4px 0;color:#fff;";

  var roleEl = document.createElement("div");
  roleEl.textContent = founder.role + "  •  📍 " + founder.location;
  roleEl.style.cssText = "font-size:13px;color:#e879f9;font-weight:600;margin-bottom:14px;";

  var quoteBox = document.createElement("blockquote");
  quoteBox.textContent = founder.quote;
  quoteBox.style.cssText = "margin:0 0 14px 0;padding:13px 16px;border-left:3px solid #ec4899;background:rgba(236,72,153,0.08);border-radius:0 12px 12px 0;font:italic 14px Manrope,sans-serif;color:#fce7f3;line-height:1.6;";

  var bioEl = document.createElement("p");
  bioEl.textContent = founder.bio;
  bioEl.style.cssText = "font-size:13px;color:#e2e8f0;line-height:1.65;margin:0 0 16px 0;";

  var tags = document.createElement("div");
  tags.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";
  ["∞ − 1 Quantum Thinking", "⚛️ Physics Educator & Builder", "🎯 JEE & NEET Visionary", "🇮🇳 Built in Jaipur"].forEach(function (t) {
    var pill = document.createElement("span");
    pill.textContent = t;
    pill.style.cssText = "padding:5px 12px;border-radius:20px;background:rgba(255,255,255,0.06);border:1px solid rgba(236,72,153,0.3);font-size:11px;color:#f5d0fe;";
    tags.appendChild(pill);
  });

  // Admin Lock / Unlock Logic
  lockToggleBtn.onclick = function () {
    if (isAdminUnlocked) {
      isAdminUnlocked = false;
      upLabel.style.display = "none";
      editBtn.style.display = "none";
      lockToggleBtn.textContent = "🔐";
      if (typeof toast === "function") toast("Founder controls locked.");
      return;
    }
    var pin = prompt("Enter Founder Security PIN:");
    if (pin === ADMIN_PIN) {
      isAdminUnlocked = true;
      upLabel.style.display = "inline-block";
      editBtn.style.display = "inline-block";
      lockToggleBtn.textContent = "🔓 Lock";
      if (typeof toast === "function") toast("Founder Admin unlocked!");
    } else if (pin !== null) {
      alert("❌ Incorrect Founder PIN!");
    }
  };

  editBtn.onclick = function () {
    if (!isAdminUnlocked) return;
    var n = prompt("Founder Name:", founder.name);
    if (n !== null && n.trim()) founder.name = n.trim();
    var r = prompt("Title / Role:", founder.role);
    if (r !== null && r.trim()) founder.role = r.trim();
    var loc = prompt("City / Location:", founder.location);
    if (loc !== null && loc.trim()) founder.location = loc.trim();
    var q = prompt("Your Best Thought / Quote:", founder.quote);
    if (q !== null && q.trim()) founder.quote = q.trim();
    var b = prompt("About You (Bio):", founder.bio);
    if (b !== null && b.trim()) founder.bio = b.trim();
    saveFounder();
    h2.innerHTML = 'Created by <span style="background:linear-gradient(90deg,#f472b6,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">' + founder.name + '</span>';
    roleEl.textContent = founder.role + "  •  📍 " + founder.location;
    quoteBox.textContent = founder.quote;
    bioEl.textContent = founder.bio;
  };

  rightCol.appendChild(topRow);
  rightCol.appendChild(h2);
  rightCol.appendChild(roleEl);
  rightCol.appendChild(quoteBox);
  rightCol.appendChild(bioEl);
  rightCol.appendChild(tags);

  glassLayer.appendChild(leftCol);
  glassLayer.appendChild(rightCol);
  card.appendChild(glassLayer);
  sec.appendChild(card);

  if (workspaceSec) {
    mainEl.insertBefore(sec, workspaceSec);
  } else {
mainEl.appendChild(sec);
}
// 3. 3D Purple & Pink Infinity / Orbital Quantum Motion Animation
var ctx = bgCanvas.getContext("2d");
var particles = [];
for (var i = 0; i < 48; i++) {
particles.push({
angle: (i / 48) * Math.PI * 2,
radius: 60 + (i % 5) * 35,
speed: 0.006 + (i % 4) * 0.003,
size: 2 + (i % 3) * 1.6,
isPink: i % 2 === 0
});
}
var tAngle = 0;
function animate3DBackground() {
var w = bgCanvas.width = card.offsetWidth || 800;
var h = bgCanvas.height = card.offsetHeight || 280;
ctx.clearRect(0, 0, w, h);
// Glowing Pink & Purple Orbs
var g1 = ctx.createRadialGradient(w * 0.2, h * 0.3, 10, w * 0.2, h * 0.3, 220);
g1.addColorStop(0, "rgba(236, 72, 153, 0.55)");
g1.addColorStop(1, "rgba(236, 72, 153, 0)");
ctx.fillStyle = g1;
ctx.fillRect(0, 0, w, h);
var g2 = ctx.createRadialGradient(w * 0.82, h * 0.7, 10, w * 0.82, h * 0.7, 250);
g2.addColorStop(0, "rgba(147, 51, 234, 0.6)");
g2.addColorStop(1, "rgba(147, 51, 234, 0)");
ctx.fillStyle = g2;
ctx.fillRect(0, 0, w, h);
// 3D Infinity (∞) Lemniscate Curve + Revolving Electrons
var cx = w * 0.68, cy = h * 0.5, scale = Math.min(w * 0.24, 170);
ctx.strokeStyle = "rgba(244, 114, 182, 0.35)";
ctx.lineWidth = 2.5;
ctx.beginPath();
for (var a = 0; a <= Math.PI * 2; a += 0.05) {
var denom = 1 + Math.sin(a) * Math.sin(a);
var ix = cx + (scale * Math.cos(a)) / denom;
var iy = cy + (scale * Math.sin(a) * Math.cos(a)) / denom;
if (a === 0) ctx.moveTo(ix, iy); else ctx.lineTo(ix, iy);
}
ctx.stroke();
// 3D Orbiting Quantum Nodes
particles.forEach(function (p) {
p.angle += p.speed;
var px = cx + Math.cos(p.angle) * (p.radius * 1.4);
var py = cy + Math.sin(p.angle * 1.3) * (p.radius * 0.55);
ctx.beginPath();
ctx.arc(px, py, p.size, 0, Math.PI * 2);
ctx.fillStyle = p.isPink ? "rgba(244, 114, 182, 0.85)" : "rgba(192, 132, 252, 0.85)";
ctx.fill();
});
tAngle += 0.015;
requestAnimationFrame(animate3DBackground);
}
animate3DBackground();
// Show ONLY on Home Page
function syncFounderVisibility() {
var homeSec = document.getElementById("home");
if (homeSec) {
sec.style.display = homeSec.style.display === "none" ? "none" : "block";
}
}
syncFounderVisibility();
document.addEventListener("click", function () {
setTimeout(syncFounderVisibility, 50);
});
}, 700);
/* ================= PHYSICS ALIVE: REAL CLOUD AUTH + 30 CHAPTERS MASTER NOTES ================= */
(function () {
  var SB_URL = "https://" + "rzksyeimdamzefeckrem.supabase.co";
  var SB_KEY = "sb_publishable_ahs4VhFeZtePxhXKk6aaaA_p3uCBojF";
  var SESSION_KEY = "pa_cloud_session_v1";

  function sbRequest(path, method, body, token) {
    var headers = {
      "apikey": SB_KEY,
      "Content-Type": "application/json",
      "Authorization": "Bearer " + (token || SB_KEY)
    };
    return fetch(SB_URL + path, {
      method: method || "GET",
      headers: headers,
      body: body ? JSON.stringify(body) : undefined
    }).then(function (res) {
      return res.text().then(function (txt) {
        var data = {};
        try { data = txt ? JSON.parse(txt) : {}; } catch (e) { data = { message: txt }; }
        if (!res.ok) throw new Error(data.msg || data.error_description || data.message || "Request failed");
        return data;
      });
    });
  }

  function applyCloudUserToLocal(user) {
    if (!user) return;
    var meta = user.user_metadata || {};
    var cur = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    cur.name = meta.full_name || cur.name || (user.email ? user.email.split("@")[0] : "Student");
    cur.email = user.email || cur.email || "";
    cur.phone = meta.phone || cur.phone || "";
    cur.exam = meta.exam || cur.exam || "JEE";
    cur.category = meta.category || cur.category || "GEN";
    cur.college = meta.college || cur.college || "";
    cur.xp = typeof meta.xp === "number" ? meta.xp : (cur.xp || 200);
    localStorage.setItem("pa_super_pro_v6", JSON.stringify(cur));
    if (Array.isArray(meta.revised_chapters)) {
      localStorage.setItem("pa_revised_chapters_v1", JSON.stringify(meta.revised_chapters));
    }
  }

  window.syncProfileToCloud = function () {
    var sess = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!sess || !sess.access_token) return;
    var cur = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
    var rev = JSON.parse(localStorage.getItem("pa_revised_chapters_v1") || "[]");
    sbRequest("/auth/v1/user", "PUT", {
      data: {
        full_name: cur.name || "Student",
        phone: cur.phone || "",
        exam: cur.exam || "JEE",
        category: cur.category || "GEN",
        college: cur.college || "",
        xp: cur.xp || 200,
        revised_chapters: rev
      }
    }, sess.access_token).catch(function () {});
  };

  function el(tag, css, text) {
    var node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function inp(type, ph) {
    var i = el("input", "width:100%;box-sizing:border-box;margin:4px 0 11px 0;padding:10px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:13px;");
    i.type = type;
    i.placeholder = ph;
    return i;
  }

  setTimeout(function () {
    // 1. CLOUD ACCOUNT MODAL (DOM-BUILT - ZERO HTML CORRUPTION)
    var authModal = el("div", "display:none;position:fixed;inset:0;background:rgba(4,7,14,0.88);backdrop-filter:blur(8px);z-index:999999;align-items:center;justify-content:center;padding:16px;");
    var card = el("div", "width:100%;max-width:420px;background:#0e1525;border:1px solid #8b5cf6;border-radius:18px;padding:24px;color:#fff;font-family:DM Sans,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,0.6);");

    var head = el("div", "display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;");
    var titleWrap = el("div");
    titleWrap.appendChild(el("div", "font:700 10px DM Mono,monospace;color:#c084fc;letter-spacing:1px;", "PHYSICS ALIVE CLOUD ACCOUNT"));
    var authTitle = el("h3", "margin:2px 0 0 0;font:800 20px Manrope,sans-serif;", "Student Login (Any Device)");
    titleWrap.appendChild(authTitle);

    var closeBtn = el("button", "background:none;border:none;color:#94a3b8;font-size:20px;cursor:pointer;", "✕");
    closeBtn.type = "button";
    closeBtn.onclick = function () { authModal.style.display = "none"; };
    head.appendChild(titleWrap);
    head.appendChild(closeBtn);

    var tabs = el("div", "display:flex;gap:6px;margin-bottom:16px;background:#090d16;padding:4px;border-radius:10px;");
    var tLogin = el("button", "flex:1;padding:8px;border:none;border-radius:8px;background:#8b5cf6;color:#fff;font-weight:700;font-size:12px;cursor:pointer;", "Login");
    var tSignup = el("button", "flex:1;padding:8px;border:none;border-radius:8px;background:transparent;color:#94a3b8;font-weight:700;font-size:12px;cursor:pointer;", "Create Account");
    var tForgot = el("button", "flex:1;padding:8px;border:none;border-radius:8px;background:transparent;color:#94a3b8;font-weight:700;font-size:12px;cursor:pointer;", "Forgot Password");
    [tLogin, tSignup, tForgot].forEach(function (b) { b.type = "button"; tabs.appendChild(b); });

    var formArea = el("div");
    var authMsg = el("div", "margin-top:12px;font-size:12px;color:#38bdf8;min-height:18px;");

    card.appendChild(head);
    card.appendChild(tabs);
    card.appendChild(formArea);
    card.appendChild(authMsg);
    authModal.appendChild(card);
    document.body.appendChild(authModal);

    function setTabStyle(active) {
      [tLogin, tSignup, tForgot].forEach(function (b) { b.style.background = "transparent"; b.style.color = "#94a3b8"; });
      active.style.background = "#8b5cf6";
      active.style.color = "#fff";
      authMsg.textContent = "";
      formArea.innerHTML = "";
    }

    function showLoginTab() {
      setTabStyle(tLogin);
      authTitle.textContent = "Student Login (Any Device)";
      formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "Gmail Address"));
      var emIn = inp("email", "student@gmail.com");
      formArea.appendChild(emIn);
      formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "Password"));
      var pwIn = inp("password", "Enter your password");
      formArea.appendChild(pwIn);

      var btn = el("button", "width:100%;padding:11px;border-radius:10px;border:none;background:linear-gradient(90deg,#8b5cf6,#ec4899);color:#fff;font-weight:800;font-size:13px;cursor:pointer;", "🔐 Login & Load My Cloud ID");
      btn.type = "button";
      btn.onclick = function () {
        var em = emIn.value.trim(), pw = pwIn.value;
        if (!em || !pw) { authMsg.style.color = "#f87171"; authMsg.textContent = "Enter both Gmail and Password."; return; }
        authMsg.style.color = "#38bdf8"; authMsg.textContent = "Logging into Cloud...";
        sbRequest("/auth/v1/token?grant_type=password", "POST", { email: em, password: pw })
          .then(function (res) {
            localStorage.setItem(SESSION_KEY, JSON.stringify(res));
            applyCloudUserToLocal(res.user);
            authMsg.style.color = "#4ade80"; authMsg.textContent = "✅ Welcome back! Syncing profile...";
            setTimeout(function () { location.reload(); }, 700);
          })
          .catch(function (err) { authMsg.style.color = "#f87171"; authMsg.textContent = "❌ " + err.message; });
      };
      formArea.appendChild(btn);
    }

    function showSignupTab() {
      setTabStyle(tSignup);
      authTitle.textContent = "Create New Student ID";
      formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "Full Name"));
      var nmIn = inp("text", "e.g. Ashish Kumar");
      formArea.appendChild(nmIn);
      formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "Gmail Address"));
      var emIn = inp("email", "student@gmail.com");
      formArea.appendChild(emIn);
      formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "Create Password (min 6 characters)"));
      var pwIn = inp("password", "Create strong password");
      formArea.appendChild(pwIn);

      var btn = el("button", "width:100%;padding:11px;border-radius:10px;border:none;background:#22c55e;color:#052e16;font-weight:800;font-size:13px;cursor:pointer;", "🚀 Create Cloud Account");
      btn.type = "button";
      btn.onclick = function () {
        var nm = nmIn.value.trim(), em = emIn.value.trim(), pw = pwIn.value;
        if (!nm || !em || pw.length < 6) { authMsg.style.color = "#f87171"; authMsg.textContent = "Enter Name, Gmail & 6+ char password."; return; }
        authMsg.style.color = "#38bdf8"; authMsg.textContent = "Creating your Cloud ID...";
        var localCur = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
        sbRequest("/auth/v1/signup", "POST", {
          email: em,
          password: pw,
          data: { full_name: nm, xp: localCur.xp || 200, exam: localCur.exam || "JEE", category: localCur.category || "GEN" }
        })
          .then(function (res) {
            if (res.access_token) {
              localStorage.setItem(SESSION_KEY, JSON.stringify(res));
              applyCloudUserToLocal(res.user);
              authMsg.style.color = "#4ade80"; authMsg.textContent = "✅ Account Created! Loading workspace...";
              setTimeout(function () { location.reload(); }, 700);
            } else {
              authMsg.style.color = "#4ade80"; authMsg.textContent = "✅ Account created! Check Gmail if confirmation is enabled, then Login.";
            }
          })
          .catch(function (err) { authMsg.style.color = "#f87171"; authMsg.textContent = "❌ " + err.message; });
      };
      formArea.appendChild(btn);
    }

    function showForgotTab() {
      setTabStyle(tForgot);
      authTitle.textContent = "Reset Password via Gmail";
      formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "Registered Gmail Address"));
      var emIn = inp("email", "student@gmail.com");
      formArea.appendChild(emIn);

      var btn = el("button", "width:100%;padding:11px;border-radius:9px;border:none;background:#0284c7;color:#fff;font-weight:800;font-size:12px;cursor:pointer;", "📩 Send Password Reset Email to Gmail");
      btn.type = "button";
      btn.onclick = function () {
var em = emIn.value.trim();
if (!em) { authMsg.style.color = "#f87171"; authMsg.textContent = "Please enter your registered Gmail."; return; }
authMsg.style.color = "#38bdf8"; authMsg.textContent = "Sending Reset Email to " + em + "...";
sbRequest("/auth/v1/recover", "POST", { email: em })
.then(function () { authMsg.style.color = "#4ade80"; authMsg.textContent = "✅ Reset Email sent to " + em + "! Open Gmail & click Reset Password."; })
.catch(function (err) { authMsg.style.color = "#f87171"; authMsg.textContent = "❌ " + err.message; });
};
formArea.appendChild(btn);
formArea.appendChild(el("div", "font-size:11px;color:#94a3b8;margin-top:10px;", "Open your Gmail inbox and click Reset Password — you will return here automatically to set your new password!"));
}
function showSetNewPasswordScreen(recoveryToken) {
authModal.style.display = "flex";
setTabStyle(tForgot);
authTitle.textContent = "Set Your New Password";
formArea.appendChild(el("label", "font-size:11px;color:#94a3b8;", "New Password (min 6 characters)"));
var pwIn = inp("password", "Enter new strong password");
formArea.appendChild(pwIn);
var btn = el("button", "width:100%;padding:11px;border-radius:9px;border:none;background:#22c55e;color:#052e16;font-weight:800;font-size:13px;cursor:pointer;", "✅ Save New Password & Login");
btn.type = "button";
btn.onclick = function () {
var newPw = pwIn.value;
if (newPw.length < 6) { authMsg.style.color = "#f87171"; authMsg.textContent = "Password must be at least 6 characters."; return; }
authMsg.style.color = "#38bdf8"; authMsg.textContent = "Updating password...";
sbRequest("/auth/v1/user", "PUT", { password: newPw }, recoveryToken)
.then(function (user) {
localStorage.setItem(SESSION_KEY, JSON.stringify({ access_token: recoveryToken, user: user }));
applyCloudUserToLocal(user);
history.replaceState(null, "", window.location.pathname);
authMsg.style.color = "#4ade80"; authMsg.textContent = "✅ Password Updated! Logging in...";
setTimeout(function () { location.reload(); }, 800);
})
.catch(function (err) { authMsg.style.color = "#f87171"; authMsg.textContent = "❌ " + err.message; });
};
formArea.appendChild(btn);
}
if (window.location.hash && window.location.hash.indexOf("type=recovery") !== -1) {
var params = new URLSearchParams(window.location.hash.substring(1));
var rToken = params.get("access_token");
if (rToken) showSetNewPasswordScreen(rToken);
}
tLogin.onclick = showLoginTab;
tSignup.onclick = showSignupTab;
tForgot.onclick = showForgotTab;
var modalCard = document.querySelector("#paSuperProfileModal > div");
if (modalCard && !document.getElementById("paCloudAuthBar")) {
var sess = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
var bar = el("div", "margin-top:14px;padding:12px;border-radius:10px;background:rgba(139,92,246,0.12);border:1px solid rgba(139,92,246,0.4);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;");
bar.id = "paCloudAuthBar";
if (sess && sess.user) {
bar.appendChild(el("div", "font-size:11px;color:#e2e8f0;", "☁️ Cloud Connected: " + sess.user.email));
var outBtn = el("button", "padding:6px 12px;border-radius:7px;background:#ef4444;color:#fff;border:none;font-size:11px;font-weight:700;cursor:pointer;", "Logout");
outBtn.type = "button";
outBtn.onclick = function () { localStorage.removeItem(SESSION_KEY); alert("Logged out from Cloud Account."); location.reload(); };
bar.appendChild(outBtn);
} else {
bar.appendChild(el("div", "font-size:11px;color:#cbd5e1;", "☁️ Save ID Across Devices: Login or Create Account"));
var openBtn = el("button", "padding:7px 13px;border-radius:8px;background:#8b5cf6;color:#fff;border:none;font-size:11px;font-weight:800;cursor:pointer;", "🔐 Login / Sign Up");
openBtn.type = "button";
openBtn.onclick = function () { showLoginTab(); authModal.style.display = "flex"; };
bar.appendChild(openBtn);
}
modalCard.appendChild(bar);
}
var saveProfBtn = document.getElementById("paSaveSuperProfile");
if (saveProfBtn) saveProfBtn.addEventListener("click", function () { setTimeout(window.syncProfileToCloud, 200); });
    // 2. ALL 30 CHAPTERS MASTER NOTES, FORMULAS & EXAM TRAPS HUB
    var learnSec = document.getElementById("learn");
    if (!learnSec || document.getElementById("paMasterNotesHub")) return;

    var CHAPTER_BANK = [
      { id: 1, unit: "Mechanics", title: "01. Units, Dimensions & Error Analysis", tag: "High ROI • 1-2 Qs", formulas: ["Percentage Error: ΔZ/Z = a(ΔA/A) + b(ΔB/B) + c(ΔC/C)", "Vernier Least Count = 1 MSD − 1 VSD", "Screw Gauge LC = Pitch / Total Circular Divisions"], notes: "Always add fractional errors even when quantities are divided. Check dimensional homogeneity in unfamiliar equations; dimensionless arguments apply to sin, cos, log, and exponential functions.", trap: "Zero error in Screw Gauge/Vernier: Subtract zero error with sign (Reading = Main + Circular − Zero Error)." },
      { id: 2, unit: "Mechanics", title: "02. Kinematics 1D & 2D (Projectile & Relative)", tag: "Core Base • 2 Qs", formulas: ["v² = u² + 2as (Constant acceleration)", "Projectile Range R = u² sin(2θ) / g, H_max = u² sin²θ / (2g)", "Equation of Trajectory: y = x tanθ − gx² / (2u² cos²θ)", "River-Boat shortest time t = d / v_br"], notes: "Area under v–t graph gives displacement; area under a–t graph gives change in velocity. In projectile motion, horizontal velocity remains constant while vertical acceleration is −g throughout.", trap: "Distance ≥ |Displacement|. When velocity reverses direction, split integration at v = 0 to find total distance." },
      { id: 3, unit: "Mechanics", title: "03. Laws of Motion & Friction", tag: "Must Master • 2 Qs", formulas: ["F_net = dp/dt = ma", "Static Friction: f_s ≤ μ_s N | Kinetic Friction: f_k = μ_k N", "Angle of Repose: tan θ = μ_s", "Pseudo Force in non-inertial frame: F_p = −m a_frame"], notes: "Draw clean Free Body Diagrams (FBD) isolating each block. Spring force F = kx does not change instantaneously when a string is cut, whereas string tension changes immediately.", trap: "Friction always opposes relative slipping tendency, NOT necessarily the direction of motion." },
      { id: 4, unit: "Mechanics", title: "04. Work, Energy & Power", tag: "High Weightage • 2 Qs", formulas: ["Work-Energy Theorem: W_all = ΔK = K_f − K_i", "Conservative Force: F = −dU/dx", "Vertical Circle min speed at bottom: v_bottom = √(5gR)", "Instantaneous Power: P = F · v = Fv cosθ"], notes: "Work-Energy Theorem is valid in both inertial and non-inertial frames (include work done by pseudo force in non-inertial frames). Mechanical energy is conserved only when non-conservative forces do zero work.", trap: "At the top of a vertical loop with a string, tension T = 0 gives v_top = √(gR), whereas for a massless rod v_top = 0." },
      { id: 5, unit: "Mechanics", title: "05. Centre of Mass & Collisions", tag: "JEE Favorite • 2 Qs", formulas: ["x_cm = Σ m_i x_i / Σ m_i", "Coefficient of Restitution: e = (v₂ − v₁) / (u₁ − u₂)", "Loss of KE in inelastic collision: ΔK = ½ μ (1 − e²)(u₁ − u₂)²"], notes: "If net external force is zero, v_cm remains constant. In an oblique elastic collision between two identical masses (one at rest), they move at 90° to each other after collision.", trap: "Linear momentum is conserved along the common normal and common tangent ONLY if no impulsive external force acts." },
      { id: 6, unit: "Mechanics", title: "06. Rotational Motion & Moment of Inertia", tag: "Rank Decider • 2-3 Qs", formulas: ["Parallel Axis: I = I_cm + Md² | Perpendicular Axis: I_z = I_x + I_y", "Torque τ = Iα = dL/dt", "Rolling KE = ½ mv_cm² (1 + I_cm / mR²)", "Rolling acceleration down incline: a = g sinθ / (1 + I_cm / mR²)"], notes: "Angular momentum L is conserved about any point where net external torque is zero. Pure rolling requires v_cm = ωR and a_cm = αR at the point of contact.", trap: "Perpendicular Axis Theorem applies ONLY to planar (2D) laminae, never to 3D bodies like spheres or cylinders." },
      { id: 7, unit: "Mechanics", title: "07. Gravitation & Satellite Motion", tag: "Scoring • 1-2 Qs", formulas: ["g(h) ≈ g(1 − 2h/R) for h ≪ R | g(d) = g(1 − d/R)", "Gravitational Potential V = −GM/r | U = −GMm/r", "Orbital speed v_o = √(GM/r) | Escape speed v_e = √(2GM/R)", "Kepler's 3rd Law: T² ∝ r³"], notes: "Inside a uniform solid sphere, g ∝ r, while inside a hollow spherical shell, g = 0 and potential V = −GM/R is constant everywhere.", trap: "Total mechanical energy of a bound satellite is negative: E = −GMm / (2r) = −K = U/2." },
      { id: 8, unit: "Mechanics", title: "08. Mechanical Properties of Solids (Elasticity)", tag: "Quick Score • 1 Q", formulas: ["Young's Modulus Y = (F/A) / (ΔL/L)", "Elastic Potential Energy per unit volume u = ½ × Stress × Strain", "Elongation under own weight: ΔL = ρgL² / (2Y)"], notes: "Stress–strain curve is linear up to the proportional limit. Steel is more elastic than rubber because its Young's modulus is much larger.", trap: "Thermal stress = Y α ΔT develops ONLY when expansion is restricted." },
      { id: 9, unit: "Mechanics", title: "09. Fluid Mechanics, Viscosity & Surface Tension", tag: "Important • 2 Qs", formulas: ["Bernoulli's Equation: P + ½ ρv² + ρgh = constant", "Terminal Velocity: v_T = 2r²(ρ − σ)g / (9η)", "Excess Pressure: Drop = 2T/R | Soap Bubble = 4T/R", "Capillary Rise: h = 2T cosθ / (ρgr)"], notes: "Equation of continuity A₁v₁ = A₂v₂ holds for incompressible fluids. Efflux velocity from a small orifice at depth h is v = √(2gh).", trap: "Soap bubble has TWO free surfaces (inner & outer), hence 4T/R instead of 2T/R." },
      { id: 10, unit: "Thermal Physics", title: "10. Thermal Expansion, Calorimetry & Heat Transfer", tag: "High ROI • 2 Qs", formulas: ["β = 2α, γ = 3α", "Heat Q = mcΔT | Latent Heat Q = mL", "Conduction: dQ/dt = kA(ΔT/L) | Thermal Resistance R_th = L/(kA)", "Stefan-Boltzmann Law: P = eσAT⁴ | Wien's Law: λ_m T = b"], notes: "In steady-state heat conduction, heat current is identical through slabs in series. Newton's law of cooling applies when temperature difference with surroundings is small.", trap: "Always convert temperatures to Kelvin (K) when using Stefan's Law or Wien's Displacement Law." },
      { id: 11, unit: "Thermal Physics", title: "11. Kinetic Theory of Gases (KTG)", tag: "Easy 4 Marks • 1-2 Qs", formulas: ["v_rms = √(3RT/M) | v_avg = √(8RT/πM) | v_mp = √(2RT/M)", "Internal Energy U = (f/2)nRT", "C_v = (f/2)R, C_p = C_v + R, γ = 1 + 2/f"], notes: "Degrees of freedom f = 3 (monoatomic), 5 (diatomic at room temp), 6 (non-linear triatomic). Average translational KE per molecule is (3/2)k_B T regardless of gas atomicity.", trap: "For gas mixtures: n_total C_v(mix) = n₁ C_v1 + n₂ C_v2." },
      { id: 12, unit: "Thermal Physics", title: "12. Laws of Thermodynamics & Carnot Engine", tag: "Guaranteed • 2 Qs", formulas: ["First Law: ΔQ = ΔU + ΔW", "Isothermal Work: W = nRT ln(V₂/V₁)", "Adiabatic: PV^γ = const | W = (P₁V₁ − P₂V₂) / (γ − 1)", "Carnot Efficiency: η = 1 − T_sink / T_source"], notes: "Area enclosed inside a cyclic P–V diagram gives net work done (+ve if clockwise, −ve if anticlockwise). Slope of adiabatic curve is γ times steeper than isothermal curve.", trap: "ΔU = nC_vΔT holds for ALL processes of an ideal gas, not just isochoric ones." },
      { id: 13, unit: "Waves & SHM", title: "13. Simple Harmonic Motion (SHM)", tag: "Core Topic • 1-2 Qs", formulas: ["a = −ω²x | v = ω√(A² − x²)", "Spring-block T = 2π√(m/k) | Simple Pendulum T = 2π√(L/g_eff)", "Total Energy E = ½ kA² = U + K"], notes: "In a moving elevator accelerating upward with a, g_eff = g + a. Springs in series combine like capacitors (1/k_eq = 1/k₁ + 1/k₂); in parallel they add directly.", trap: "Frequency of KE and PE oscillation in SHM is 2f (twice the frequency of displacement)." },
      { id: 14, unit: "Waves & SHM", title: "14. Mechanical Waves, Sound & Doppler Effect", tag: "Scoring • 1-2 Qs", formulas: ["String Wave Speed: v = √(T/μ) | Sound Speed: v = √(γRT/M)", "Organ Pipe: Open f_n = nv/(2L) | Closed f_n = (2n−1)v/(4L)", "Beat Frequency: f_beat = |f₁ − f₂|", "Doppler Effect: f' = f (v ± v_o) / (v ∓ v_s)"], notes: "Closed organ pipe produces only odd harmonics. Intensity of a wave is proportional to square of amplitude (I ∝ A²).", trap: "When tuning fork is waxed, its frequency decreases; when filed, its frequency increases." },
      { id: 15, unit: "Electrodynamics", title: "15. Electrostatics, Gauss's Law & Electric Potential", tag: "High Weightage • 2-3 Qs", formulas: ["Coulomb Force F = kq₁q₂ / r² | Gauss Law: ∮ E·dA = q_in / ε₀", "Dipole Axial E = 2kp/r³ | Equatorial E = kp/r³", "Potential of Ring V = kQ / √(R² + x²)", "Electrostatic Energy Density u = ½ ε₀ E²"], notes: "Inside a conductor in electrostatic equilibrium, E = 0 and potential V is constant. Electric field lines are always perpendicular to equipotential surfaces.", trap: "Flux through a closed surface depends ONLY on enclosed charge, even if outside charges distort E on the surface." },
      { id: 16, unit: "Electrodynamics", title: "16. Capacitors & Dielectrics", tag: "Must Do • 1-2 Qs", formulas: ["Parallel Plate C = ε₀ A / d | With Dielectric C = K ε₀ A / d", "Energy U = ½ CV² = Q²/(2C) = ½ QV", "RC Charging: q(t) = Q₀(1 − e^(−t/RC)), τ = RC"], notes: "If battery stays connected, V remains constant and Q becomes KQ. If battery is disconnected first, Q remains constant and V becomes V/K.", trap: "At t = 0 an uncharged capacitor acts like a short circuit (zero resistance); at t = ∞ it acts like an open circuit." },
{ id: 17, unit: "Electrodynamics", title: "17. Current Electricity & Measuring Instruments", tag: "3 Qs Guaranteed", formulas: ["Drift Velocity v_d = eEτ / m | I = n e A v_d", "R = ρL/A (If stretched n times, R' = n²R)", "Wheatstone Bridge Balance: P/Q = R/S", "Potentiometer: E₁/E₂ = l₁/l₂"], notes: "Kirchhoff's Current Law (charge conservation) and Voltage Law (energy conservation) solve any multi-loop circuit. Ideal ammeter has zero resistance; ideal voltmeter has infinite resistance.", trap: "Internal resistance of a cell r = R (l₁/l₂ − 1) in potentiometer experiments." },
{ id: 18, unit: "Electrodynamics", title: "18. Moving Charges & Magnetic Effects of Current", tag: "2-3 Qs", formulas: ["Biot-Savart: dB = (μ₀/4π) (I dl sinθ / r²)", "Circular Loop Center B = μ₀I / (2R) | Solenoid B = μ₀ n I", "Lorentz Force F = q(E + v × B) | Cyclotron Radius r = mv/(qB)", "Force between parallel wires per unit length: F/L = μ₀ I₁ I₂ / (2πd)"], notes: "Magnetic force does ZERO work on a moving charge because F is always perpendicular to v. Parallel currents attract; anti-parallel currents repel.", trap: "Time period T = 2πm/(qB) of a charged particle in uniform B is independent of its speed and radius." },
{ id: 19, unit: "Electrodynamics", title: "19. Magnetism & Matter (Dia, Para, Ferro)", tag: "Easy Theory • 1 Q", formulas: ["B = μ₀(H + I) = μ₀(1 + χ)H", "Curie's Law for Paramagnets: χ = C / T", "Torque on magnet τ = M × B | Potential Energy U = −M · B"], notes: "Diamagnetic materials have small negative χ (independent of T) and move from stronger to weaker magnetic fields. Ferromagnets lose ferromagnetism above Curie temperature.", trap: "Superconductors are perfect diamagnets with χ = −1 and μ_r = 0." },
{ id: 20, unit: "Electrodynamics", title: "20. Electromagnetic Induction (EMI)", tag: "2 Qs", formulas: ["Faraday's Law: ε = −dΦ/dt", "Motional EMF: ε = B l v | Rotating Rod: ε = ½ B ω L²", "Self Inductance Energy U = ½ L I² | Mutual Inductance M = k√(L₁L₂)"], notes: "Lenz's Law opposes the cause producing the flux change (conservation of energy). Induced charge q = ΔΦ / R is independent of how fast the flux changes.", trap: "In an LR circuit, inductor opposes sudden change in current (acts as open switch at t = 0)." },
{ id: 21, unit: "Electrodynamics", title: "21. Alternating Current (AC) & Transformers", tag: "High ROI • 2 Qs", formulas: ["I_rms = I₀ / √2 | V_rms = V₀ / √2", "Impedance Z = √[R² + (X_L − X_C)²]", "Resonant Frequency ω₀ = 1 / √(LC) | Quality Factor Q = ω₀L / R", "Average Power P_avg = V_rms I_rms cosφ, cosφ = R / Z"], notes: "At resonance, X_L = X_C, impedance Z = R is minimum, current is maximum, and power factor cosφ = 1. Pure inductor or pure capacitor consumes zero average power (wattless current).", trap: "Transformers work ONLY on AC, never on DC." },
{ id: 22, unit: "Optics & Waves", title: "22. Electromagnetic Waves (EMW)", tag: "1 Q Guaranteed", formulas: ["c = 1 / √(μ₀ε₀) = E₀ / B₀", "Direction of propagation = E × B", "Average Intensity I = ½ ε₀ c E₀² | Radiation Pressure P = I/c (absorbing)"], notes: "EM waves are transverse in nature. Order of increasing wavelength: Gamma < X-ray < UV < Visible < IR < Microwave < Radio.", trap: "Electric and magnetic fields oscillate in the SAME phase, perpendicular to each other." },
{ id: 23, unit: "Optics & Waves", title: "23. Ray Optics & Optical Instruments", tag: "3 Qs Guaranteed", formulas: ["Mirror: 1/v + 1/u = 1/f | Lens: 1/v − 1/u = 1/f", "Lens Maker: 1/f = (μ − 1)(1/R₁ − 1/R₂)", "Prism: δ = i + e − A, μ = sin[(A + δ_m)/2] / sin(A/2)", "Compound Microscope M = (L/f_o)(1 + D/f_e)"], notes: "Use Cartesian sign convention consistently: distances measured against incident light are negative. Total Internal Reflection (TIR) occurs when light travels from denser to rarer medium with i > θ_c.", trap: "Cutting a lens horizontally keeps focal length f unchanged (only intensity drops); cutting vertically doubles focal length." },
{ id: 24, unit: "Optics & Waves", title: "24. Wave Optics (YDSE, Diffraction & Polarization)", tag: "2 Qs", formulas: ["Fringe Width β = λD / d", "Resultant Intensity I = I₁ + I₂ + 2√(I₁I₂) cosφ", "Diffraction Minima: a sinθ = nλ", "Brewster's Law: μ = tan(i_p) | Malus Law: I = I₀ cos²θ"], notes: "In YDSE, inserting a thin slab of thickness t and refractive index μ shifts the central fringe by Δy = (μ − 1)t D / d toward the slab.", trap: "In YDSE, maxima have equal brightness, whereas in single-slit diffraction, secondary maxima drop rapidly in intensity." },
{ id: 25, unit: "Modern Physics", title: "25. Dual Nature of Radiation & Matter", tag: "2 Qs • Easy", formulas: ["Einstein Photoelectric Eq: K_max = hν − Φ₀ = eV₀", "de Broglie Wavelength: λ = h / p = h / √(2mK)", "For electron accelerated by V volts: λ ≈ 12.27 / √V Å"], notes: "Stopping potential V₀ depends ONLY on frequency of incident light, NOT on intensity. Saturation photocurrent is directly proportional to intensity.", trap: "Threshold wavelength λ₀ = hc / Φ₀ is the MAXIMUM wavelength capable of ejecting photoelectrons." },
{ id: 26, unit: "Modern Physics", title: "26. Atoms & Bohr's Hydrogen Model", tag: "2 Qs Guaranteed", formulas: ["Radius r_n = 0.529 (n² / Z) Å", "Velocity v_n = 2.18 × 10⁶ (Z / n) m/s", "Energy E_n = −13.6 (Z² / n²) eV", "Rydberg Formula: 1/λ = R Z² (1/n₁² − 1/n₂²)"], notes: "Lyman series lies in UV; Balmer series lies in Visible; Paschen, Brackett, Pfund lie in Infrared. Number of spectral lines emitted from level n to ground is n(n − 1)/2.", trap: "Kinetic Energy K = −E_n (positive) and Potential Energy U = 2E_n (negative)." },
{ id: 27, unit: "Modern Physics", title: "27. Nuclei, Mass Defect & Radioactivity", tag: "1-2 Qs", formulas: ["Nuclear Radius R = R₀ A^(1/3) (R₀ ≈ 1.2 fm)", "Binding Energy BE = Δm × 931.5 MeV", "Radioactive Decay: N = N₀ e^(−λt) | Half-life T_½ = 0.693 / λ"], notes: "Nuclear density is independent of mass number A (~2.3 × 10¹⁷ kg/m³). Binding energy per nucleon peaks near Fe-56 (~8.8 MeV).", trap: "In α-decay, A decreases by 4 and Z by 2; in β⁻-decay, A stays same and Z increases by 1." },
{ id: 28, unit: "Modern Physics", title: "28. Semiconductor Electronics & Logic Gates", tag: "2 Qs Guaranteed", formulas: ["Mass Action Law: n_e × n_h = n_i²", "De Morgan's Laws: (A+B)' = A'·B' and (A·B)' = A' + B'", "Zener Diode acts as Voltage Regulator in Reverse Breakdown"], notes: "In forward bias, depletion layer width decreases and resistance is very low. NAND and NOR are universal gates capable of building any other logic gate.", trap: "LEDs operate in forward bias, while Photodiodes and Solar Cells operate in reverse bias / zero bias." },
{ id: 29, unit: "Experimental Physics", title: "29. Experimental Skills & Lab Instruments", tag: "NTA Special • 1-2 Qs", formulas: ["Metre Bridge: X / R = l / (100 − l)", "Focal length by u–v method & Parallax pin method", "Young's Modulus by Searle's Apparatus"], notes: "NTA frequently asks direct conceptual questions from Class 11 & 12 lab experiments including Ohm's law graph, Zener characteristic curve, and specific heat by method of mixtures.", trap: "In Metre Bridge, balance point near 50 cm minimizes percentage error." },
{ id: 30, unit: "Revision", title: "30. High-Yield Formula & Graph Rapid Revision", tag: "Final Booster", formulas: ["y ∝ x (Straight line through origin) | y ∝ 1/x (Rectangular hyperbola)", "y ∝ x² (Parabola) | y² + x² = r² (Circle)", "Dimensional shortcuts for quick option elimination"], notes: "Before exam day, revise graphs of Gravitation (g vs r, V vs r), Electrostatics (E vs r, V vs r), Photoelectric effect (V₀ vs ν), and Binding Energy per nucleon vs A.", trap: "Always check SI units (cm to m, g to kg, eV to Joules) before marking numerical value answers." }
];
var REVISED_KEY = "pa_revised_chapters_v1";
var revisedList = JSON.parse(localStorage.getItem(REVISED_KEY) || "[]");
var hub = el("div", "margin-top:28px;padding:24px;border-radius:20px;background:#0e1422;border:1px solid #26334d;");
hub.id = "paMasterNotesHub";
hub.className = "wrap";
var topBar = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;");
var tbLeft = el("div");
var eb = el("div", "", "COMPLETE 30-CHAPTER SYLLABUS VAULT");
eb.className = "eyebrow";
tbLeft.appendChild(eb);
tbLeft.appendChild(el("h3", "margin:4px 0;font:800 22px Manrope,sans-serif;color:#c084fc;", "All 30 Chapters: Notes, Formulas & Exam Traps"));
var controls = el("div", "display:flex;gap:8px;flex-wrap:wrap;");
var searchInp = el("input", "padding:9px 13px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:12px;min-width:210px;");
searchInp.type = "text";
searchInp.placeholder = "Search any chapter or formula...";
var unitSel = el("select", "padding:9px 12px;border-radius:9px;background:#090d16;border:1px solid #2b3a55;color:#fff;font-size:12px;");
["All Units (30)", "Mechanics", "Thermal Physics", "Waves & SHM", "Electrodynamics", "Optics & Waves", "Modern Physics", "Experimental Physics", "Revision"].forEach(function (u) {
var o = el("option", "", u);
o.value = u;
unitSel.appendChild(o);
});
controls.appendChild(searchInp);
controls.appendChild(unitSel);
topBar.appendChild(tbLeft);
topBar.appendChild(controls);
var readerBox = el("div", "padding:22px;border-radius:16px;background:linear-gradient(145deg,#141b2e,#0b101b);border:1px solid #8b5cf6;margin-bottom:20px;");
var grid = el("div", "display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;");
var activeId = 1;
function renderReader(ch) {
activeId = ch.id;
readerBox.innerHTML = "";
var isDone = revisedList.indexOf(ch.id) !== -1;
var rHead = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;");
var rLeft = el("div");
rLeft.appendChild(el("span", "font:700 10px DM Mono,monospace;color:#f472b6;text-transform:uppercase;", ch.unit + " • " + ch.tag));
rLeft.appendChild(el("h3", "margin:4px 0 0 0;font:800 20px Manrope,sans-serif;color:#fff;", ch.title));
var revBtn = el("button", "padding:9px 15px;border-radius:9px;border:none;font-weight:800;font-size:12px;cursor:pointer;background:" + (isDone ? "#22c55e" : "#8b5cf6") + ";color:" + (isDone ? "#052e16" : "#fff") + ";", isDone ? "✓ Chapter Revised (+30 XP Earned)" : "★ Mark Chapter Revised (+30 XP)");
revBtn.type = "button";
revBtn.onclick = function () {
if (revisedList.indexOf(ch.id) === -1) {
revisedList.push(ch.id);
localStorage.setItem(REVISED_KEY, JSON.stringify(revisedList));
var u = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null");
if (u) { u.xp = (u.xp || 200) + 30; localStorage.setItem("pa_super_pro_v6", JSON.stringify(u)); }
window.syncProfileToCloud();
if (typeof toast === "function") toast("Chapter Revised! +30 XP synced to Cloud!");
renderReader(ch);
renderGrid();
}
};
rHead.appendChild(rLeft);
rHead.appendChild(revBtn);
var cols = el("div", "display:grid;grid-template-columns:" + (window.innerWidth < 768 ? "1fr" : "1fr 1fr") + ";gap:16px;margin-top:12px;");
var c1 = el("div");
c1.appendChild(el("div", "font:700 11px DM Mono,monospace;color:#7dd3fc;margin-bottom:8px;", "KEY FORMULAS & EQUATIONS"));
ch.formulas.forEach(function (f) {
c1.appendChild(el("div", "padding:8px 12px;border-radius:8px;background:#090d16;border-left:3px solid #38bdf8;font:500 12px DM Mono,monospace;color:#bae6fd;margin-bottom:6px;", f));
});
var c2 = el("div");
c2.appendChild(el("div", "font:700 11px DM Mono,monospace;color:#c084fc;margin-bottom:6px;", "CONCEPT SUMMARY & STRATEGY"));
c2.appendChild(el("p", "font-size:13px;color:#e2e8f0;line-height:1.6;margin:0 0 12px 0;", ch.notes));
c2.appendChild(el("div", "padding:10px 12px;border-radius:9px;background:rgba(250,204,21,0.08);border:1px solid rgba(250,204,21,0.35);font-size:12px;color:#fef08a;", "⚠️ Exam Trap to Avoid: " + ch.trap));
cols.appendChild(c1);
cols.appendChild(c2);
readerBox.appendChild(rHead);
readerBox.appendChild(cols);
}
function renderGrid() {
var q = searchInp.value.trim().toLowerCase();
var u = unitSel.value;
grid.innerHTML = "";
CHAPTER_BANK.forEach(function (ch) {
if (u !== "All Units (30)" && ch.unit !== u) return;
if (q && ch.title.toLowerCase().indexOf(q) === -1 && ch.notes.toLowerCase().indexOf(q) === -1 && ch.formulas.join(" ").toLowerCase().indexOf(q) === -1) return;
var isAct = ch.id === activeId;
var isDone = revisedList.indexOf(ch.id) !== -1;
var c = el("div", "padding:14px;border-radius:12px;cursor:pointer;transition:0.2s;border:1px solid " + (isAct ? "#c084fc" : "#1f2937") + ";background:" + (isAct ? "rgba(192,132,252,0.14)" : "#111827") + ";");
var top = el("div", "display:flex;justify-content:space-between;font-size:10px;font-family:DM Mono,monospace;color:#94a3b8;margin-bottom:4px;");
top.appendChild(el("span", "", ch.unit));
top.appendChild(el("span", "color:" + (isDone ? "#4ade80" : "#f472b6") + ";", isDone ? "✓ REVISED" : ch.tag));
c.appendChild(top);
c.appendChild(el("div", "font:700 13px Manrope,sans-serif;color:#fff;", ch.title));
c.onclick = function () { renderReader(ch); renderGrid(); readerBox.scrollIntoView({ behavior: "smooth", block: "nearest" }); };
grid.appendChild(c);
});
}
searchInp.oninput = renderGrid;
unitSel.onchange = renderGrid;
hub.appendChild(topBar);
hub.appendChild(readerBox);
hub.appendChild(grid);
learnSec.appendChild(hub);
renderReader(CHAPTER_BANK[0]);
renderGrid();
}, 850);
})();
/* === DIRECT HEADER LOGIN / CLOUD SYNC BUTTON === */
setTimeout(function () {
  var navRight = document.querySelector(".nav-right") || document.querySelector("header .wrap");
  var authModal = document.getElementById("paCloudAuthModal");
  if (navRight && authModal && !document.getElementById("paHeaderCloudBtn")) {
    var sess = JSON.parse(localStorage.getItem("pa_cloud_session_v1") || "null");
    var hBtn = document.createElement("button");
    hBtn.id = "paHeaderCloudBtn";
    hBtn.type = "button";
    hBtn.textContent = (sess && sess.user) ? "☁️ " + (sess.user.email.split("@")[0]) : "🔐 Login / Sign Up";
    hBtn.style.cssText = "padding:8px 13px;border-radius:9px;border:1px solid #8b5cf6;background:rgba(139,92,246,0.18);color:#e9d5ff;font-size:12px;font-weight:800;cursor:pointer;margin-left:6px;";
    hBtn.onclick = function () {
      var tLogin = document.getElementById("paTabLogin");
      if (tLogin) tLogin.click();
      authModal.style.display = "flex";
    };
    navRight.appendChild(hBtn);
  }
}, 1200);
