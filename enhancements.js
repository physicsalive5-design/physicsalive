
(() => {
  'use strict';
  const $ = (q, root=document) => root.querySelector(q);
  const $$ = (q, root=document) => [...root.querySelectorAll(q)];
  const toast = (msg) => {
    const el=$('#toast'); if(!el) return;
    el.textContent=msg; el.classList.add('show');
    clearTimeout(el._hide); el._hide=setTimeout(()=>el.classList.remove('show'),2600);
  };
  const openModal = id => { const m=$('#'+id); if(m){m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.classList.add('modal-open');} };
  const closeModal = id => { const m=$('#'+id); if(m){m.classList.remove('open');m.setAttribute('aria-hidden','true');if(!$('.pa-modal.open')&&!$('.search-modal.open'))document.body.classList.remove('modal-open');} };
  $$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
  $$('.pa-modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m.id)}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.pa-modal.open').forEach(m=>closeModal(m.id));});

  const lessons = {
    "Units, Dimensions & Errors": ["FOUNDATION · MEASUREMENT", "Dimensions test physical consistency, not numerical correctness.", ["Dimensional formula: [Q] = MᵃLᵇTᶜ", "Percentage error in a product Q = AᵐBⁿ: ΔQ/Q ≈ |m|ΔA/A + |n|ΔB/B", "For a sum, absolute uncertainties add in a worst-case estimate.", "A dimensionally correct equation may still be physically wrong; dimensionless constants are not determined."], "Example: If T ∝ l¹ᐟ²g⁻¹ᐟ², then [T] = [L]¹ᐟ²[LT⁻²]⁻¹ᐟ² = [T]."],
    "Vectors": ["FOUNDATION · VECTOR ALGEBRA", "Resolve vectors along convenient perpendicular axes before combining them.", ["A·B = AB cosθ; A×B = AB sinθ n̂", "|A+B|² = A²+B²+2AB cosθ", "For components: A = Aₓ î + Aᵧ ĵ + A𝓏 k̂", "Relative velocity: vₐᵦ = vₐ − vᵦ"], "Example: Two perpendicular vectors of magnitudes 3 and 4 have resultant magnitude 5."],
    "Motion in a Straight Line": ["KINEMATICS · 1D MOTION", "Use signed displacement and velocity; distance is not interchangeable with displacement.", ["v = u + at", "s = ut + ½at²", "v² = u² + 2as", "Slope of x–t graph = velocity; slope of v–t graph = acceleration", "Area under v–t graph = displacement"], "Example: From rest with constant a = 2 m s⁻² for 5 s, v = 10 m s⁻¹ and s = 25 m."],
    "Motion in a Plane": ["KINEMATICS · PROJECTILE MOTION", "Treat horizontal and vertical components independently; time is common.", ["x = u cosθ · t", "y = u sinθ · t − ½gt²", "Time of flight T = 2u sinθ/g (same launch and landing level)", "Range R = u² sin2θ/g", "Maximum height H = u²sin²θ/(2g)"], "The standard range and time formulae assume uniform gravity and equal launch/landing heights."],
    "Laws of Motion": ["DYNAMICS · NEWTON'S LAWS", "Draw a free-body diagram for the chosen body before writing ΣF = ma.", ["ΣF⃗ = m a⃗", "Static friction: fₛ ≤ μₛN; limiting value fₛ,max = μₛN", "Kinetic friction: fₖ = μₖN", "On an incline: components mg sinθ parallel and mg cosθ normal", "Action–reaction forces act on different bodies"], "For a connected system, internal tension forces cancel when equations for all bodies are added."],
    "Work, Energy & Power": ["ENERGY · WORK–ENERGY THEOREM", "Energy methods are often faster than solving acceleration as a function of time.", ["W = ∫F⃗·dr⃗", "W_net = ΔK = ½m(v²−u²)", "U_spring = ½kx²; U_gravity = mgh near Earth's surface", "P = dW/dt = F⃗·v⃗", "Conservative force: W_path-independent and F⃗ = −∇U"], "Check whether non-conservative work is zero before conserving mechanical energy."],
    "Centre of Mass": ["SYSTEMS · CENTRE OF MASS", "The centre of mass follows the motion set by the net external force.", ["r⃗_cm = (Σmᵢr⃗ᵢ)/(Σmᵢ)", "V⃗_cm = P⃗_total/M", "M a⃗_cm = F⃗_external", "For two masses: m₁r⃗₁ + m₂r⃗₂ = 0 relative to COM"], "Internal forces cannot change total momentum of an isolated system."],
    "Rotational Motion": ["ROTATION · TORQUE & ANGULAR MOMENTUM", "Choose a fixed axis and check whether torque and angular momentum are measured about that same axis.", ["τ⃗ = r⃗×F⃗; τ = Iα for a fixed axis", "L = Iω; τ_ext = dL/dt", "K_rot = ½Iω²", "Rolling without slipping: v_cm = Rω", "Parallel-axis theorem: I = I_cm + Md²"], "For pure rolling, contact point has zero instantaneous velocity relative to the ground."],
    "Gravitation": ["FIELDS · NEWTONIAN GRAVITY", "Use gravitational potential energy with a clear zero reference.", ["F = GMm/r²", "g(r) = GM/r² outside a spherical body", "V = −GM/r; U = −GMm/r", "Escape speed v_e = √(2GM/R) = √(2gR)", "Circular orbit speed v_o = √(GM/r)"], "For a circular orbit, total energy is −GMm/(2r)."],
    "Electrostatics": ["ELECTRIC FIELDS · COULOMB'S LAW", "Superpose electric fields as vectors and potential as scalars.", ["F = (1/4πε₀)|q₁q₂|/r²", "E = F/q₀; point charge E = kq/r² r̂", "V = kq/r; U = kq₁q₂/r", "Gauss law: ∮E⃗·dA⃗ = Q_enclosed/ε₀", "E⃗ = −∇V"], "Gauss's law is always true, but symmetry is what makes it easy to calculate E."],
    "Capacitance": ["ELECTRIC FIELDS · CAPACITORS", "Capacitance depends on geometry and dielectric, not on charge stored.", ["C = Q/V", "Parallel plate: C = εA/d", "Parallel: C_eq = ΣCᵢ; series: 1/C_eq = Σ1/Cᵢ", "U = ½CV² = Q²/(2C) = ½QV", "Dielectric fully inserted: C becomes κC"], "Before using energy formulae, identify whether battery is connected (fixed V) or disconnected (fixed Q)."],
    "Current Electricity": ["CIRCUITS · DC NETWORKS", "Keep current directions consistent; a negative solved current means the actual direction is opposite.", ["I = dQ/dt; V = IR", "P = VI = I²R = V²/R", "Series: R_eq = ΣR; parallel: 1/R_eq = Σ1/R", "Kirchhoff junction rule: ΣI_in = ΣI_out", "Cell terminal voltage: V = E − Ir while discharging"], "For a balanced Wheatstone bridge, P/Q = R/S."],
    "Moving Charges & Magnetism": ["MAGNETISM · LORENTZ FORCE", "Magnetic force is perpendicular to velocity and cannot change a particle's speed by itself.", ["F⃗ = q(E⃗ + v⃗×B⃗)", "Circular radius r = mv/(|q|B) for v ⟂ B", "Cyclotron angular frequency ω = |q|B/m", "Long straight wire: B = μ₀I/(2πr)", "Solenoid: B ≈ μ₀nI"], "Use the right-hand rule for positive charge; reverse direction for negative charge."],
    "Electromagnetic Induction": ["INDUCTION · FARADAY & LENZ", "Induced emf opposes the change in magnetic flux, not necessarily the field itself.", ["Φ_B = ∫B⃗·dA⃗", "ε = −dΦ_B/dt", "Motional emf ε = Blv (mutually perpendicular)", "Inductor: ε = −L dI/dt; U = ½LI²"], "The minus sign encodes Lenz's law and energy conservation."],
    "Alternating Current": ["CIRCUITS · AC", "Use RMS values for average power in sinusoidal steady-state circuits.", ["V_rms = V₀/√2; I_rms = I₀/√2", "X_L = ωL; X_C = 1/(ωC)", "Z = √(R²+(X_L−X_C)²)", "P_avg = V_rms I_rms cosφ", "Resonance: ω₀ = 1/√(LC)"], "At series resonance, impedance is minimum and power factor is one."],
    "Oscillations": ["PERIODIC MOTION · SHM", "SHM occurs when acceleration is proportional to displacement and directed toward equilibrium.", ["x = A cos(ωt+φ)", "a = −ω²x; v_max = ωA", "T_spring = 2π√(m/k)", "T_pendulum = 2π√(l/g) for small oscillations", "E = ½kA²"], "At equilibrium, speed is maximum; at extremes, speed is zero."],
    "Waves": ["WAVE MOTION · SUPERPOSITION", "A travelling wave transfers energy; particles of the medium oscillate about equilibrium.", ["y = A sin(kx−ωt+φ)", "v = ω/k = fλ", "String wave speed v = √(T/μ)", "Intensity ∝ A²", "Beat frequency = |f₁−f₂|"], "For a standing wave, nodes have zero displacement at all times."],
    "Ray Optics": ["OPTICS · GEOMETRICAL OPTICS", "Use a consistent sign convention throughout a lens or mirror calculation.", ["Mirror: 1/f = 1/v + 1/u", "Thin lens: 1/f = 1/v − 1/u (Cartesian convention)", "Magnification lens m = v/u", "Power P = 1/f in metres (dioptre)", "Snell law: n₁sin i = n₂sin r"], "At a critical angle for denser-to-rarer transition, sin C = n₂/n₁."],
    "Wave Optics": ["OPTICS · INTERFERENCE", "Interference requires coherent sources with a stable phase difference.", ["Path difference δ = d sinθ", "Bright fringe: δ = nλ; dark fringe: δ = (n+½)λ", "YDSE fringe width β = λD/d", "Single-slit minima: a sinθ = nλ (n ≠ 0)"], "The small-angle approximation sinθ ≈ tanθ ≈ θ is used when θ is small."],
    "Thermodynamics": ["THERMAL · FIRST LAW", "State the sign convention for heat and work before applying the first law.", ["ΔQ = ΔU + W_by_system", "Ideal gas: PV = nRT", "Isothermal ideal-gas process: ΔU = 0", "Adiabatic: PV^γ = constant (reversible ideal-gas case)", "Carnot efficiency η = 1 − T_c/T_h"], "For a cyclic process, ΔU = 0, so net heat equals net work done by the system."],
    "Kinetic Theory": ["GAS LAWS · MOLECULAR MODEL", "Temperature measures average translational kinetic energy in an ideal gas.", ["P = ⅓ρ c_rms²", "c_rms = √(3RT/M)", "Average translational kinetic energy per molecule = 3k_BT/2", "Mean free path ∝ 1/(number density × collision diameter²)"], "Use kelvin for all gas-law temperature ratios."],
    "Dual Nature of Radiation": ["QUANTUM · PHOTOELECTRIC EFFECT", "The photon model explains threshold frequency and maximum photoelectron energy.", ["E_photon = hν = hc/λ", "K_max = hν − φ", "Stopping potential: eV_s = K_max", "de Broglie wavelength λ = h/p"], "Increasing intensity raises photocurrent (above threshold); increasing frequency raises K_max."],
    "Atoms": ["ATOMIC PHYSICS · BOHR MODEL", "The Bohr model is a useful approximation for hydrogen-like one-electron ions.", ["r_n ∝ n²/Z", "E_n = −13.6 Z²/n² eV", "Photon energy: |ΔE| = hν", "Spectral lines: 1/λ = RZ²(1/n₁²−1/n₂²)"], "The model does not accurately describe multi-electron atoms."],
    "Nuclei": ["NUCLEAR PHYSICS · BINDING ENERGY", "Mass defect corresponds to binding energy through mass–energy equivalence.", ["E = mc²", "Binding energy = Δm c²", "N(t) = N₀e^(−λt)", "T₁/₂ = ln2/λ; mean life τ = 1/λ", "Q = (m_initial−m_final)c²"], "A larger binding energy per nucleon generally indicates greater nuclear stability."],
    "Semiconductor Electronics": ["ELECTRONICS · PN JUNCTION", "Understand carrier motion and the depletion region before memorising device behaviour.", ["Intrinsic semiconductor: n = p", "Conductivity σ = e(nμₙ+pμₚ)", "Forward bias reduces the depletion barrier", "A diode conducts strongly in forward bias and weakly in reverse bias"], "An ideal diode is a model; real devices have a forward voltage drop and reverse breakdown limit."],
    "Mechanical Properties of Solids": ["PROPERTIES · ELASTICITY", "Stress is force per area; strain is the corresponding fractional deformation.", ["Longitudinal stress = F/A", "Longitudinal strain = ΔL/L", "Young's modulus Y = (F/A)/(ΔL/L)", "Bulk modulus B = −ΔP/(ΔV/V)", "Elastic energy density = ½ × stress × strain"], "Hooke's law is valid only within the proportional/linear elastic limit."],
    "Mechanical Properties of Fluids": ["FLUIDS · PRESSURE & FLOW", "Apply continuity and Bernoulli only along a streamline for steady, ideal flow.", ["Pressure at depth h: P = P₀ + ρgh", "Buoyant force = weight of displaced fluid", "Continuity: A₁v₁ = A₂v₂ (incompressible flow)", "Bernoulli: P + ½ρv² + ρgh = constant", "Stokes drag: F = 6πηrv for slow spherical motion"], "Bernoulli's equation assumes steady, incompressible, non-viscous flow."],
    "Magnetism & Matter": ["MAGNETISM · MATERIALS", "Magnetic materials respond differently to an applied magnetic field.", ["Magnetic dipole moment of a current loop: μ = IA", "Torque: τ⃗ = μ⃗×B⃗", "Potential energy: U = −μ⃗·B⃗", "For a long solenoid, B ≈ μ₀nI", "Magnetic susceptibility χ_m = M/H"], "Diamagnetic, paramagnetic and ferromagnetic materials differ in susceptibility and response to field."],
    "Electromagnetic Waves": ["FIELDS · ELECTROMAGNETIC WAVES", "Changing electric and magnetic fields sustain each other as an electromagnetic wave.", ["c = 1/√(μ₀ε₀)", "In vacuum, E₀/B₀ = c", "Intensity ∝ E₀²", "Electromagnetic waves are transverse", "Momentum carried per energy absorbed: 1/c (for full absorption)"], "All electromagnetic waves travel at c in vacuum; frequency determines the band."],
    "Thermal Properties of Matter": ["THERMAL · HEAT & EXPANSION", "Separate heat transfer from temperature change and account for phase changes.", ["Q = mcΔT", "Latent heat: Q = mL", "Linear expansion: ΔL = αL₀ΔT", "Conduction rate: dQ/dt = kAΔT/L", "Stefan law: P = εσAT⁴ (net radiation also depends on surroundings)"], "During a phase change of a pure substance at fixed pressure, temperature remains constant while latent heat is exchanged."]
  };

  const lessonModal=$('#lessonModal');
  function showLesson(name){
    const d=lessons[name] || ["JEE PHYSICS · CHAPTER OVERVIEW","Build the chapter from definitions, assumptions and worked examples.",["Write the governing principle before substituting values.","Check dimensions and limiting cases.","Draw a diagram and identify the system."],"Use the chapter browser to select a more specific topic."];
    $('#lessonMeta').textContent=d[0]; $('#lessonTitle').textContent=name;
    $('#lessonContent').innerHTML=`<p class="pa-lead">${d[1]}</p><h3>Core relations & ideas</h3><ul class="pa-formulas">${d[2].map(x=>`<li>${x}</li>`).join('')}</ul><div class="pa-note"><b>Worked check</b><p>${d[3]}</p></div><p class="pa-muted">Study note: these are concise revision notes, not a substitute for derivations, textbook examples or the official current exam syllabus.</p>`;
    openModal('lessonModal');
  }
  // Chapter browser rows now open the matching lesson instead of all going to the practice section.
  const chapterObserver=new MutationObserver(()=>$$('#chapterList .chapter-row').forEach(a=>{
    if(a.dataset.lessonBound)return; a.dataset.lessonBound='1';
    const title=$('span',a)?.childNodes[0]?.textContent?.trim() || a.textContent.trim();
    a.href='#lesson'; a.addEventListener('click',e=>{e.preventDefault();showLesson(title)});
  }));
  const chapterList=$('#chapterList'); if(chapterList)chapterObserver.observe(chapterList,{childList:true});

  // Make study tasks real and persist their state locally.
  const taskNames=["Revise — Laws of Motion","Solve — NLM practice set","Learn — Work, Energy & Power","Practice — Rotational Motion","Review — Error notebook"];
  const tasks=$$('.workspace-main .task');
  const savedTasks=JSON.parse(localStorage.getItem('paTasks')||'null');
  tasks.forEach((task,i)=>{
    task.setAttribute('role','checkbox'); task.setAttribute('tabindex','0');
    const done=savedTasks?savedTasks[i]:(i<2);
    const apply=v=>{task.classList.toggle('pa-task-done',v);task.setAttribute('aria-checked',String(v));const mark=$('.task-check',task);if(mark)mark.textContent=v?'✓':'';const status=$('.task-status',task);if(status)status.textContent=v?'DONE':(i===2?'NEXT':'UP NEXT');};
    apply(done);
    const toggle=()=>{const values=tasks.map(t=>t.getAttribute('aria-checked')==='true');values[i]=!values[i];localStorage.setItem('paTasks',JSON.stringify(values));tasks.forEach((t,j)=>{const mark=$('.task-check',t);const v=values[j];t.classList.toggle('pa-task-done',v);t.setAttribute('aria-checked',String(v));if(mark)mark.textContent=v?'✓':'';const st=$('.task-status',t);if(st)st.textContent=v?'DONE':(j===2?'NEXT':'UP NEXT');});const count=values.filter(Boolean).length;const line=$('.progress-line span');if(line)line.style.width=(count/tasks.length*100)+'%';const b=$('.progress-meta b'),pct=$('.progress-meta span');if(b)b.textContent=`${count} of ${tasks.length} tasks complete`;if(pct)pct.textContent=`${Math.round(count/tasks.length*100)}% of daily target`;};
    task.addEventListener('click',toggle);task.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
  });
  if(savedTasks){const c=savedTasks.filter(Boolean).length;const line=$('.progress-line span');if(line)line.style.width=(c/tasks.length*100)+'%';const b=$('.progress-meta b'),pct=$('.progress-meta span');if(b)b.textContent=`${c} of ${tasks.length} tasks complete`;if(pct)pct.textContent=`${Math.round(c/tasks.length*100)}% of daily target`;}

  // Search modal: live results across chapters, study tools and resource links.
  const searchInput=$('#globalSearch'),suggestions=$('.search-suggestions');
  if(searchInput&&suggestions){
    const defaultContent=suggestions.innerHTML;
    const targets=[...Object.keys(lessons).map(name=>({name,type:'CHAPTER',action:()=>showLesson(name)})),
      {name:'JEE Advanced Master Formula Sheet',type:'FREE RESOURCE',href:'resources/master-formula-sheet.html'},
      {name:'Experimental Physics & Error Analysis',type:'PRACTICAL GUIDE',href:'#experimental-guide'},
      {name:'Pomodoro Focus Timer',type:'STUDY TOOL',href:'#plan'},
      {name:'Interactive Wave Generator',type:'VISUAL LAB',href:'#lab'},
      {name:'Daily JEE Physics MCQ',type:'PRACTICE',href:'#question'}];
    const render=()=>{const q=searchInput.value.trim().toLowerCase();if(!q){suggestions.innerHTML=defaultContent;return;}
      const hits=targets.filter(x=>(x.name+' '+x.type).toLowerCase().includes(q)).slice(0,9);
      suggestions.innerHTML=`<small>SEARCH RESULTS · ${hits.length}</small>`+(hits.length?hits.map((x,i)=>`<a href="${x.href||'#lesson'}" data-search-result="${i}"><span>${x.name}</span><small>${x.type} ↗</small></a>`).join(''):'<p class="pa-muted">No matches. Try a chapter name, formula sheet, timer or quiz.</p>');
      $$('[data-search-result]',suggestions).forEach((a,i)=>a.addEventListener('click',e=>{if(hits[i].action){e.preventDefault();hits[i].action();}$('#searchModal').classList.remove('open');document.body.classList.remove('modal-open');}));
    };
    searchInput.addEventListener('input',render);
    const oldOpen=$('#searchOpen'); if(oldOpen)oldOpen.addEventListener('click',()=>{searchInput.value='';suggestions.innerHTML=defaultContent;});
  }

  // Auth is explicitly a local-only demo profile; never collect passwords.
  const profile=JSON.parse(localStorage.getItem('paProfile')||'null');
  const authOpeners=$$('a[href="#workspace"]');
  authOpeners.forEach(a=>{const label=a.textContent.toLowerCase();if(label.includes('log in')||label.includes('start free'))a.addEventListener('click',e=>{e.preventDefault();$('#authTitle').textContent=profile?`Welcome back, ${profile.name}.`:'Create your study profile.';$('#authName').value=profile?.name||'';$('#authEmail').value=profile?.email||'';$('#authSubmit').textContent=profile?'Open my workspace ↗':'Continue to workspace ↗';openModal('authModal');});});
  const form=$('#authForm'); if(form)form.addEventListener('submit',e=>{e.preventDefault();const data={name:$('#authName').value.trim(),email:$('#authEmail').value.trim()};localStorage.setItem('paProfile',JSON.stringify(data));$('#authStatus').textContent=`Profile saved on this browser for ${data.name}. No password or cloud account was created.`;$('#authTitle').textContent=`Welcome, ${data.name}.`;toast('Local demo profile saved');setTimeout(()=>{closeModal('authModal');location.hash='plan';},900);});

  // Community entry points open an honest prototype notice instead of dead-ending.
  // $$('a[href="#community"], a[href="#workspace"]').filter(a=>/discussion|workspace/i.test(a.textContent)).forEach(a=>a.addEventListener('click',e=>{if(/discussion/i.test(a.textContent)){e.preventDefault();openModal('communityModal');}}));

  // Expand challenge links into the question card; add next-question control to the existing MCQ.
  const qCard=$('#question');
  if(qCard){
    const bank=[
      {topic:'MECHANICS · ENERGY',level:'JEE MAIN · SINGLE CORRECT',q:'A body starts from rest and moves with constant acceleration 2 m s⁻². Its displacement in the fifth second is:',opts:['5 m','9 m','10 m','25 m'],ans:1,sol:'Distance in the nth second is u + a(2n−1)/2. With u = 0, a = 2 and n = 5, s₅ = 9 m.'},
      {topic:'ELECTROSTATICS · POTENTIAL',level:'JEE MAIN · SINGLE CORRECT',q:'The electric potential at distance r from a point charge q is V. At distance 2r, the potential is:',opts:['V/4','V/2','2V','4V'],ans:1,sol:'For a point charge V = kq/r. Doubling r halves the potential: V′ = V/2.'},
      {topic:'WAVES · SUPERPOSITION',level:'JEE MAIN · SINGLE CORRECT',q:'Two coherent waves of equal amplitude A arrive with phase difference π. The resultant amplitude is:',opts:['0','A','2A','A/2'],ans:0,sol:'The phasors are equal and opposite for phase difference π, so the resultant amplitude is zero.'},
      {topic:'CURRENT ELECTRICITY · RESISTANCE',level:'JEE MAIN · SINGLE CORRECT',q:'Two identical resistors R are connected in parallel. Their equivalent resistance is:',opts:['2R','R','R/2','R/4'],ans:2,sol:'For two equal resistors in parallel, 1/R_eq = 1/R + 1/R = 2/R, hence R_eq = R/2.'},
      {topic:'GRAVITATION · ORBITS',level:'JEE ADVANCED FOUNDATION · SINGLE CORRECT',q:'A satellite moves in a circular orbit of radius r. If its orbital radius becomes 4r, its orbital speed becomes:',opts:['4v','2v','v/2','v/4'],ans:2,sol:'Circular orbital speed v = √(GM/r). At 4r, speed becomes √(GM/4r) = v/2.'}
    ];
    let index=-1,locked=false;
    const qTitle=$('h3',qCard),qMeta=$('.q-level',qCard),qNum=$('.q-number',qCard),feedback=$('#answerFeedback'),answers=$$('.answers button',qCard),hint=$('#hint');
    const next=document.createElement('button');next.className='pa-next';next.type='button';next.textContent='Next question →';next.hidden=true;$('.q-bottom',qCard).append(next);
    answers.forEach(b=>b.addEventListener('click',()=>{if(index===-1){next.hidden=false;next.textContent='Start 5-question practice →';}}));
    const original={title:qTitle.textContent,meta:qMeta.textContent,num:qNum.innerHTML,opts:answers.map(x=>x.innerHTML)};
    function load(n){index=n;locked=false;const item=bank[index];qTitle.textContent=item.q;qMeta.textContent=item.level;qNum.textContent=`QUESTION ${String(index+2).padStart(3,'0')} · SINGLE CORRECT`;answers.forEach((b,i)=>{b.innerHTML=String.fromCharCode(65+i)+` <span>${item.opts[i]}</span>`;b.classList.remove('correct','wrong');b.disabled=false;b.onclick=()=>choose(i);});feedback.textContent='Choose an option to check your reasoning.';hint.textContent=item.sol;hint.classList.remove('show');next.hidden=true;}
    function choose(i){if(locked)return;locked=true;const item=bank[index];answers.forEach((b,j)=>{b.disabled=true;if(j===item.ans)b.classList.add('correct');else if(j===i)b.classList.add('wrong');});feedback.textContent=(i===item.ans?'Correct. ':'Not quite. ')+item.sol;next.hidden=false;next.textContent=index===bank.length-1?'Restart quiz ↻':'Next question →';}
    next.addEventListener('click',()=>{if(index>=bank.length-1){index=-1;answers.forEach((b,i)=>{b.innerHTML=original.opts[i];b.classList.remove('correct','wrong');b.disabled=false;});qTitle.textContent=original.title;qMeta.textContent=original.meta;qNum.innerHTML=original.num;feedback.textContent='Choose an option to check your reasoning.';hint.textContent='At the highest point, the particle is at a distance 2R from the planet centre. Equate initial and final mechanical energy using gravitational potential energy −GMm/r.';next.hidden=true;locked=false;}else load(index+1);});
  }

  // Accessible quick links from search and CTA controls.
  $$('.challenge a[href="#question"]').forEach(a=>a.addEventListener('click',()=>toast('Practice arena opened — solve the question below.')));
  $$('.challenge a[href="#lab"], a[href="#waveLab"]').forEach(a=>a.addEventListener('click',()=>toast('Wave generator is ready below.')));
  const start=$('#timerStart'),reset=$('#timerReset');
  if(start){start.addEventListener('click',()=>{if(start.textContent==='Start')toast('25-minute focus session started.');});}
  if(reset)reset.addEventListener('click',()=>toast('Focus timer reset to 25:00.'));
})();
/* ================= PHYSICS ALIVE: 3D INTERACTIVE PHYSICS VISUAL LAB (PROJECTILE, WAVES & RAY OPTICS) ================= */
(function () {
  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function init3DVisualLab() {
    var targetSec = document.getElementById("lab") || document.getElementById("learn") || document.getElementById("practice");
    if (!targetSec || document.getElementById("pa3dVisualLab")) return;

    var labWrap = el("div",
      "margin-top:34px;padding:26px;border-radius:24px;" +
      "background:radial-gradient(circle at 15% 15%, rgba(56,189,248,0.16), rgba(139,92,246,0.14) 45%, #070b14 85%);" +
      "border:1px solid rgba(56,189,248,0.45);box-shadow:0 28px 70px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.12);" +
      "position:relative;overflow:hidden;"
    );
    labWrap.id = "pa3dVisualLab";
    labWrap.className = "wrap";

    // Top Header + Mode Switcher Tabs
    var head = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.08);");
    var hLeft = el("div");
    hLeft.appendChild(el("div", "font:700 11px DM Mono,monospace;color:#38bdf8;letter-spacing:1.5px;", "🌌 3D INTERACTIVE VISUAL SIMULATION ENGINE"));
    hLeft.appendChild(el("h3", "margin:4px 0 0 0;font:800 24px Manrope,sans-serif;color:#fff;", "Physics Alive 3D Lab: See Formulas Move in Real Time"));

    var tabBar = el("div", "display:flex;gap:8px;flex-wrap:wrap;background:rgba(9,13,22,0.85);padding:5px;border-radius:14px;border:1px solid rgba(148,163,184,0.2);");
    var modes = [
      { id: "proj", label: "🚀 3D Projectile" },
      { id: "wave", label: "🌊 Wave Interference" },
      { id: "lens", label: "🔭 Ray Optics Lens" }
    ];
    var activeMode = "proj";
    var tabBtns = {};

    modes.forEach(function (m) {
      var b = el("button", "padding:9px 15px;border-radius:10px;border:none;font:800 12px Manrope,sans-serif;cursor:pointer;transition:0.25s;", m.label);
      b.type = "button";
      tabBtns[m.id] = b;
      tabBar.appendChild(b);
    });

    head.appendChild(hLeft);
    head.appendChild(tabBar);
    labWrap.appendChild(head);

    // Main Split Layout: Left 3D Canvas + Right Controls & Live Telemetry
    var bodyGrid = el("div", "display:grid;grid-template-columns:" + (window.innerWidth < 860 ? "1fr" : "1.55fr 1fr") + ";gap:20px;align-items:stretch;");

    var canvasBox = el("div", "position:relative;border-radius:18px;background:radial-gradient(circle at 50% 40%, #10192e, #050811);border:1px solid rgba(56,189,248,0.3);overflow:hidden;min-height:330px;box-shadow:inset 0 0 40px rgba(0,0,0,0.8);");
    var canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:340px;display:block;";
    canvasBox.appendChild(canvas);

    var hudBadge = el("div", "position:absolute;top:12px;left:12px;padding:5px 11px;border-radius:999px;background:rgba(15,23,42,0.78);backdrop-filter:blur(6px);border:1px solid rgba(56,189,248,0.4);font:700 10px DM Mono,monospace;color:#7dd3fc;", "● 60 FPS REAL-TIME PHYSICS");
    canvasBox.appendChild(hudBadge);

    var ctrlPanel = el("div", "padding:18px;border-radius:18px;background:rgba(12,18,32,0.88);border:1px solid rgba(139,92,246,0.32);display:flex;flex-direction:column;justify-content:space-between;gap:14px;");

    bodyGrid.appendChild(canvasBox);
    bodyGrid.appendChild(ctrlPanel);
    labWrap.appendChild(bodyGrid);
    targetSec.appendChild(labWrap);

    // Simulation State Variables
    var state = {
      u: 35, angle: 45, projT: 0,
      freq1: 2.0, phase: 0, waveT: 0,
      objDist: 30, focal: 15
    };

    function makeSlider(label, min, max, step, val, unit, onChange) {
      var wrap = el("div", "margin-bottom:10px;");
      var top = el("div", "display:flex;justify-content:space-between;font:700 12px DM Sans,sans-serif;color:#e2e8f0;margin-bottom:5px;");
      var valSpan = el("span", "font:700 12px DM Mono,monospace;color:#38bdf8;", val + " " + unit);
      top.appendChild(el("span", "", label));
      top.appendChild(valSpan);

      var inp = document.createElement("input");
      inp.type = "range";
      inp.min = min; inp.max = max; inp.step = step; inp.value = val;
      inp.style.cssText = "width:100%;accent-color:#8b5cf6;cursor:pointer;";
      inp.oninput = function () {
        var v = parseFloat(inp.value);
        valSpan.textContent = v + " " + unit;
        onChange(v);
      };
      wrap.appendChild(top);
      wrap.appendChild(inp);
      return wrap;
    }

    var telemetryBox = el("div", "padding:14px;border-radius:12px;background:#080c16;border:1px solid rgba(56,189,248,0.28);font:600 12px DM Mono,monospace;color:#bae6fd;line-height:1.7;");

    function updateTelemetry() {
      if (activeMode === "proj") {
        var g = 9.8;
        var rad = state.angle * Math.PI / 180;
        var R = (state.u * state.u * Math.sin(2 * rad)) / g;
        var H = (state.u * state.u * Math.pow(Math.sin(rad), 2)) / (2 * g);
        var T = (2 * state.u * Math.sin(rad)) / g;
        telemetryBox.innerHTML =
          "<div style='color:#fbbf24;font-weight:800;margin-bottom:4px;'>📊 LIVE KINEMATICS TELEMETRY</div>" +
          "• Range (R = u²sin2θ/g): <b style='color:#4ade80;'>" + R.toFixed(1) + " m</b><br>" +
          "• Max Height (H = u²sin²θ/2g): <b style='color:#38bdf8;'>" + H.toFixed(1) + " m</b><br>" +
          "• Time of Flight (T = 2usinθ/g): <b style='color:#f472b6;'>" + T.toFixed(2) + " s</b>";
      } else if (activeMode === "wave") {
        var deg = state.phase;
        var ampFactor = Math.abs(2 * Math.cos((deg * Math.PI / 180) / 2));
        var type = deg === 0 || deg === 360 ? "Constructive (Max)" : (deg === 180 ? "Destructive (Zero)" : "Partial Superposition");
        telemetryBox.innerHTML =
          "<div style='color:#fbbf24;font-weight:800;margin-bottom:4px;'>📊 SUPERPOSITION TELEMETRY</div>" +
          "• Phase Diff (Δφ): <b style='color:#38bdf8;'>" + deg + "°</b><br>" +
          "• Resultant Amp (2A cos Δφ/2): <b style='color:#4ade80;'>" + ampFactor.toFixed(2) + " A</b><br>" +
          "• Interference State: <b style='color:#f472b6;'>" + type + "</b>";
      } else {
        var u = -state.objDist;
        var f = state.focal;
        var v = (u * f) / (u + f);
        var m = v / u;
        var nature = v > 0 ? "Real & Inverted" : "Virtual & Erect";
        telemetryBox.innerHTML =
          "<div style='color:#fbbf24;font-weight:800;margin-bottom:4px;'>📊 GAUSSIAN LENS TELEMETRY</div>" +
          "• Image Distance (v): <b style='color:#4ade80;'>" + (Number.isFinite(v) ? v.toFixed(1) + " cm" : "∞ (Infinity)") + "</b><br>" +
          "• Magnification (m = v/u): <b style='color:#38bdf8;'>" + (Number.isFinite(m) ? m.toFixed(2) + "x" : "∞") + "</b><br>" +
          "• Image Nature: <b style='color:#f472b6;'>" + nature + "</b>";
      }
    }

    function renderControls() {
      Object.keys(tabBtns).forEach(function (k) {
        var act = (k === activeMode);
        tabBtns[k].style.background = act ? "linear-gradient(135deg,#8b5cf6,#38bdf8)" : "transparent";
        tabBtns[k].style.color = act ? "#fff" : "#94a3b8";
      });

      ctrlPanel.innerHTML = "";
      var slidersDiv = el("div");

      if (activeMode === "proj") {
        slidersDiv.appendChild(makeSlider("Launch Speed (u)", 15, 55, 1, state.u, "m/s", function (v) { state.u = v; state.projT = 0; updateTelemetry(); }));
        slidersDiv.appendChild(makeSlider("Launch Angle (θ)", 10, 85, 1, state.angle, "deg", function (v) { state.angle = v; state.projT = 0; updateTelemetry(); }));
        var fireBtn = el("button", "width:100%;padding:10px;border-radius:10px;border:none;background:linear-gradient(90deg,#ec4899,#8b5cf6);color:#fff;font:800 12.5px Manrope,sans-serif;cursor:pointer;margin-top:4px;", "🔥 Re-Launch Projectile");
        fireBtn.type = "button";
        fireBtn.onclick = function () { state.projT = 0; };
        slidersDiv.appendChild(fireBtn);
      } else if (activeMode === "wave") {
        slidersDiv.appendChild(makeSlider("Wave Frequency (f)", 1, 5, 0.5, state.freq1, "Hz", function (v) { state.freq1 = v; updateTelemetry(); }));
        slidersDiv.appendChild(makeSlider("Phase Difference (Δφ)", 0, 360, 15, state.phase, "deg", function (v) { state.phase = v; updateTelemetry(); }));
      } else {
        slidersDiv.appendChild(makeSlider("Object Distance (|u|)", 8, 50, 1, state.objDist, "cm", function (v) { state.objDist = v; updateTelemetry(); }));
        slidersDiv.appendChild(makeSlider("Convex Focal Length (f)", 10, 25, 1, state.focal, "cm", function (v) { state.focal = v; updateTelemetry(); }));
      }

      ctrlPanel.appendChild(slidersDiv);
      ctrlPanel.appendChild(telemetryBox);
      updateTelemetry();
    }

    Object.keys(tabBtns).forEach(function (k) {
      tabBtns[k].onclick = function () {
        activeMode = k;
        renderControls();
      };
    });

    // 3D Perspective Grid & Live Canvas Loop
    var ctx = canvas.getContext("2d");

    function draw3DFloor(w, h) {
      ctx.strokeStyle = "rgba(56,189,248,0.12)";
      ctx.lineWidth = 1;
      var horizon = h * 0.78;
      for (var y = horizon; y <= h; y += 16) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      for (var x = -w; x <= w * 2; x += 48) {
        ctx.beginPath(); ctx.moveTo(w * 0.5 + (x - w * 0.5) * 0.35, horizon); ctx.lineTo(x, h); ctx.stroke();
      }
    }

    function loop() {
      if (canvas.offsetWidth > 0) {
        if (canvas.width !== canvas.offsetWidth) canvas.width = canvas.offsetWidth;
        if (canvas.height !== 340) canvas.height = 340;
      }
      var w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      draw3DFloor(w, h);

      if (activeMode === "proj") {
        var g = 9.8, rad = state.angle * Math.PI / 180;
        var T = (2 * state.u * Math.sin(rad)) / g;
        state.projT += 0.035;
        if (state.projT > T + 0.6) state.projT = 0;

        var ox = 45, oy = h * 0.78;
        var scale = Math.min((w - 90) / 310, (oy - 35) / 155);

        // Glowing Parabolic Path
        ctx.beginPath();
        ctx.strokeStyle = "rgba(168,85,247,0.75)";
        ctx.lineWidth = 2.5;
        for (var t = 0; t <= T; t += 0.05) {
          var px = ox + state.u * Math.cos(rad) * t * scale;
          var py = oy - (state.u * Math.sin(rad) * t - 0.5 * g * t * t) * scale;
          if (t === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Moving 3D Sphere Ball
        var curT = Math.min(state.projT, T);
        var bx = ox + state.u * Math.cos(rad) * curT * scale;
        var by = oy - (state.u * Math.sin(rad) * curT - 0.5 * g * curT * curT) * scale;

        var grad = ctx.createRadialGradient(bx - 3, by - 3, 2, bx, by, 12);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.4, "#38bdf8");
        grad.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(bx, by, 12, 0, Math.PI * 2); ctx.fill();

        // Velocity Vector Arrow
        var vx = state.u * Math.cos(rad) * 0.9;
        var vy = (state.u * Math.sin(rad) - g * curT) * 0.9;
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + vx, by - vy); ctx.stroke();
      } else if (activeMode === "wave") {
        state.waveT += 0.05;
        var midY = h * 0.46;
        var phi = state.phase * Math.PI / 180;

        // Wave 1 (Cyan)
        ctx.strokeStyle = "rgba(56,189,248,0.45)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (var x = 20; x < w - 20; x += 3) {
          var y1 = midY + Math.sin(x * 0.025 * state.freq1 - state.waveT) * 32;
          if (x === 20) ctx.moveTo(x, y1); else ctx.lineTo(x, y1);
        }
        ctx.stroke();

        // Wave 2 (Pink)
        ctx.strokeStyle = "rgba(244,114,182,0.45)";
        ctx.beginPath();
        for (var x2 = 20; x2 < w - 20; x2 += 3) {
          var y2 = midY + Math.sin(x2 * 0.025 * state.freq1 - state.waveT + phi) * 32;
          if (x2 === 20) ctx.moveTo(x2, y2); else ctx.lineTo(x2, y2);
        }
        ctx.stroke();

        // Resultant Superposition Wave (Glowing Gold/Green)
        ctx.strokeStyle = "#4ade80";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (var x3 = 20; x3 < w - 20; x3 += 3) {
          var yr = midY + (Math.sin(x3 * 0.025 * state.freq1 - state.waveT) + Math.sin(x3 * 0.025 * state.freq1 - state.waveT + phi)) * 32;
          if (x3 === 20) ctx.moveTo(x3, yr); else ctx.lineTo(x3, yr);
        }
        ctx.stroke();
      } else {
        // Ray Optics Convex Lens Simulation
        var cx = w * 0.5, cy = h * 0.48, pxScale = 5.2;
        // Principal Axis
        ctx.strokeStyle = "rgba(148,163,184,0.4)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(w - 20, cy); ctx.stroke();

        // 3D Glass Convex Lens
        ctx.fillStyle = "rgba(56,189,248,0.22)";
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 12, 85, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();

        // Focus Points F1 & F2
        var fPx = state.focal * pxScale;
        ctx.fillStyle = "#fbbf24";
        ctx.beginPath(); ctx.arc(cx - fPx, cy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + fPx, cy, 4, 0, Math.PI * 2); ctx.fill();
        ctx.font = "700 11px DM Mono,monospace";
        ctx.fillText("F", cx - fPx - 4, cy + 16);
        ctx.fillText("F'", cx + fPx - 6, cy + 16);

        // Object Arrow
        var ox = cx - state.objDist * pxScale;
        var objH = 44;
        ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(ox, cy); ctx.lineTo(ox, cy - objH); ctx.stroke();

        // Image Calculation & Rays
        var u = -state.objDist, f = state.focal;
        var v = (u * f) / (u + f);
        if (Number.isFinite(v) && Math.abs(v) < 120) {
          var ix = cx + v * pxScale;
          var imgH = objH * (v / u);
          ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(ix, cy); ctx.lineTo(ix, cy - imgH); ctx.stroke();

          // Principal Rays
          ctx.strokeStyle = "rgba(250,204,21,0.75)"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.moveTo(ox, cy - objH); ctx.lineTo(cx, cy - objH); ctx.lineTo(ix, cy - imgH); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(ox, cy - objH); ctx.lineTo(ix, cy - imgH); ctx.stroke();
        }
      }

      requestAnimationFrame(loop);
    }

    renderControls();
    loop();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init3DVisualLab);
  else setTimeout(init3DVisualLab, 600);
})();
