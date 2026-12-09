/* ================= PHYSICS ALIVE: 45-Q HARD CBT (ORIGINAL MATH SYMBOLS + SVG DIAGRAMS & GRAPHS) ================= */
(function () {
  function fmtMath(str) {
    if (!str) return "";
    return str
      .replace(/√\(([^)]+)\)/g, '<span style="display:inline-flex;align-items:center;font-family:Cambria Math,Times New Roman,serif;font-size:1.08em;">√<span style="border-top:1.5px solid #e2e8f0;padding:0 3px;margin-left:1px;">$1</span></span>')
      .replace(/√([a-zA-Z0-9₁₂₀]+)/g, '<span style="display:inline-flex;align-items:center;font-family:Cambria Math,Times New Roman,serif;font-size:1.08em;">√<span style="border-top:1.5px solid #e2e8f0;padding:0 2px;margin-left:1px;">$1</span></span>')
      .replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;font-size:0.9em;line-height:1.15;"><span style="border-bottom:1.5px solid #94a3b8;padding:0 4px;">$1</span><span style="padding:0 4px;">$2</span></span>')
      .replace(/([a-zA-Z0-9²³⁴₁₂₀ωαπμρσλγΔ]+)\s*\/\s*([a-zA-Z0-9²³⁴₁₂₀ωαπμρσλγΔ]+)/g, '<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 4px;font-size:0.9em;line-height:1.15;"><span style="border-bottom:1.5px solid #94a3b8;padding:0 4px;">$1</span><span style="padding:0 4px;">$2</span></span>')
      .replace(/_([a-zA-Z0-9]+)/g, '<sub style="font-size:0.75em;color:#7dd3fc;">$1</sub>')
      .replace(/\^([0-9\/\-]+)/g, '<sup style="font-size:0.75em;color:#fda4af;">$1</sup>');
  }

  var DIAGRAMS = {
    2: '<svg viewBox="0 0 320 140" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><line x1="20" y1="120" x2="300" y2="120" stroke="#64748b" stroke-width="2"/><line x1="20" y1="120" x2="260" y2="30" stroke="#38bdf8" stroke-width="2.5"/><path d="M 20 120 Q 110 15 195 54" fill="none" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5,4"/><line x1="20" y1="120" x2="85" y2="55" stroke="#fde047" stroke-width="2"/><text x="75" y="114" fill="#38bdf8" font-size="12" font-family="monospace">30°</text><text x="48" y="96" fill="#fde047" font-size="12" font-family="monospace">60°</text><text x="88" y="55" fill="#fde047" font-size="13" font-weight="bold">u</text><text x="195" y="45" fill="#f43f5e" font-size="12">Range R</text></svg>',
    3: '<svg viewBox="0 0 320 140" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><line x1="20" y1="120" x2="300" y2="120" stroke="#64748b" stroke-width="2"/><polygon points="50,120 230,120 230,35" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2"/><rect x="125" y="52" width="34" height="22" transform="rotate(-25 142 63)" fill="rgba(244,63,94,0.3)" stroke="#fb7185" stroke-width="2"/><line x1="235" y1="78" x2="285" y2="78" stroke="#fde047" stroke-width="2.5"/><polygon points="285,78 275,73 275,83" fill="#fde047"/><text x="250" y="70" fill="#fde047" font-size="13" font-weight="bold">a →</text><text x="78" y="114" fill="#38bdf8" font-size="12">θ</text><text x="135" y="67" fill="#fff" font-size="12">m</text><text x="190" y="105" fill="#94a3b8" font-size="13">M</text></svg>',
    7: '<svg viewBox="0 0 320 130" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><circle cx="55" cy="45" r="7" fill="none" stroke="#fde047" stroke-width="2.5"/><rect x="55" y="40" width="210" height="10" fill="rgba(168,85,247,0.3)" stroke="#c084fc" stroke-width="2"/><line x1="160" y1="50" x2="160" y2="105" stroke="#f43f5e" stroke-width="2"/><polygon points="160,105 155,95 165,95" fill="#f43f5e"/><text x="168" y="95" fill="#f43f5e" font-size="12">Mg</text><text x="40" y="30" fill="#fde047" font-size="11">Hinge O</text><text x="145" y="32" fill="#cbd5e1" font-size="12">Length L, Mass M</text></svg>',
    16: '<svg viewBox="0 0 320 150" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><line x1="45" y1="125" x2="290" y2="125" stroke="#94a3b8" stroke-width="2"/><line x1="45" y1="125" x2="45" y2="15" stroke="#94a3b8" stroke-width="2"/><text x="25" y="25" fill="#38bdf8" font-size="13" font-weight="bold">P</text><text x="275" y="140" fill="#38bdf8" font-size="13" font-weight="bold">V</text><line x1="85" y1="100" x2="85" y2="35" stroke="#4ade80" stroke-width="2.5"/><path d="M 85 35 Q 145 78 235 100" fill="none" stroke="#f43f5e" stroke-width="2.5"/><line x1="235" y1="100" x2="85" y2="100" stroke="#fde047" stroke-width="2.5"/><text x="70" y="114" fill="#fff" font-size="12">A</text><text x="70" y="33" fill="#fff" font-size="12">B</text><text x="242" y="105" fill="#fff" font-size="12">C</text><text x="145" y="58" fill="#fb7185" font-size="11">Isothermal</text></svg>',
    21: '<svg viewBox="0 0 320 140" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><circle cx="160" cy="70" r="56" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="2.5"/><circle cx="188" cy="70" r="28" fill="#070c18" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4,3"/><circle cx="160" cy="70" r="3" fill="#fde047"/><circle cx="188" cy="70" r="3" fill="#f43f5e"/><text x="148" y="64" fill="#fde047" font-size="11">O</text><text x="183" y="64" fill="#f43f5e" font-size="11">O\'</text><text x="115" y="45" fill="#7dd3fc" font-size="11">ρ, R</text><text x="172" y="88" fill="#fda4af" font-size="10">Cavity R/2</text></svg>',
    24: '<svg viewBox="0 0 320 130" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><line x1="25" y1="35" x2="275" y2="35" stroke="#38bdf8" stroke-width="2"/><line x1="25" y1="100" x2="275" y2="100" stroke="#38bdf8" stroke-width="2"/><rect x="55" y="28" width="32" height="14" fill="#1e293b" stroke="#fde047" stroke-width="1.5"/><text x="61" y="22" fill="#fde047" font-size="11">1Ω</text><rect x="135" y="28" width="32" height="14" fill="#1e293b" stroke="#fde047" stroke-width="1.5"/><text x="141" y="22" fill="#fde047" font-size="11">1Ω</text><line x1="108" y1="35" x2="108" y2="100" stroke="#38bdf8" stroke-width="2"/><rect x="101" y="52" width="14" height="30" fill="#1e293b" stroke="#f43f5e" stroke-width="1.5"/><text x="119" y="72" fill="#fb7185" font-size="11">2Ω</text><line x1="190" y1="35" x2="190" y2="100" stroke="#38bdf8" stroke-width="2"/><rect x="183" y="52" width="14" height="30" fill="#1e293b" stroke="#f43f5e" stroke-width="1.5"/><text x="201" y="72" fill="#fb7185" font-size="11">2Ω</text><text x="245" y="70" fill="#94a3b8" font-size="16">... ∞</text></svg>',
    44: '<svg viewBox="0 0 320 135" style="width:100%;max-width:340px;height:auto;background:#070c18;border:1px solid #1e293b;border-radius:10px;padding:6px;"><line x1="30" y1="30" x2="260" y2="30" stroke="#38bdf8" stroke-width="2"/><line x1="30" y1="105" x2="260" y2="105" stroke="#38bdf8" stroke-width="2"/><rect x="70" y="23" width="44" height="14" fill="#1e293b" stroke="#fde047" stroke-width="1.5"/><text x="73" y="18" fill="#fde047" font-size="11">R_s=200Ω</text><line x1="155" y1="30" x2="155" y2="105" stroke="#f43f5e" stroke-width="2"/><polygon points="145,75 165,75 155,58" fill="#f43f5e"/><line x1="143" y1="58" x2="167" y2="58" stroke="#fde047" stroke-width="2"/><text x="115" y="72" fill="#fda4af" font-size="11">V_Z=10V</text><line x1="230" y1="30" x2="230" y2="105" stroke="#38bdf8" stroke-width="2"/><rect x="223" y="50" width="14" height="35" fill="#1e293b" stroke="#4ade80" stroke-width="1.5"/><text x="242" y="72" fill="#4ade80" font-size="11">R_L=1kΩ</text><text x="15" y="70" fill="#fff" font-size="11">15V</text></svg>'
  };

  var MOCK_QS = [
    { q: "1. A particle moves along x-axis such that v = α√x (α > 0). The average velocity of the particle during the time it covers a distance S starting from rest is:", opts: ["α√S", "α√S / 2", "2α√S", "α√S / 4"], ans: 1 },
    { q: "2. A projectile is thrown from the base of an incline of angle 30° with speed u at an angle 60° with the horizontal. The range along the inclined plane is:", opts: ["2u² / (3g)", "4u² / (3g)", "u² / (√3 g)", "2u² / (√3 g)"], ans: 0 },
    { q: "3. A block of mass m rests on a wedge of mass M (smooth) inclined at angle θ. The horizontal acceleration a given to the wedge so that the block remains stationary relative to the wedge is:", opts: ["g sinθ", "g cosθ", "g tanθ", "g cotθ"], ans: 2 },
    { q: "4. A chain of mass M and length L is held vertical such that its lower end just touches the floor. It is released from rest. The force exerted by the chain on the floor when length x has fallen is:", opts: ["Mgx / L", "2Mgx / L", "3Mgx / L", "4Mgx / L"], ans: 2 },
    { q: "5. A particle of mass m moves in a circular path of constant radius r such that its centripetal acceleration a_c = k² r t². The power delivered to the particle by all forces acting on it is:", opts: ["2π m k² r² t", "m k² r² t", "(m k⁴ r² t⁵) / 3", "Zero"], ans: 1 },
    { q: "6. A ball hits a floor elastically at an angle θ with the normal and rebounds. If coefficient of friction is μ, the angle of reflection will equal θ only if:", opts: ["μ = 0", "μ = tanθ", "μ = cotθ", "For all μ"], ans: 0 },
    { q: "7. A uniform rod of mass M and length L is hinged at one end and released from horizontal position. The initial angular acceleration and vertical reaction at the hinge immediately after release are:", opts: ["3g / (2L) , Mg / 4", "3g / (2L) , Mg / 2", "g / L , Mg / 4", "3g / L , 3Mg / 4"], ans: 0 },
    { q: "8. A solid cylinder rolls without slipping on a rough horizontal surface with angular speed ω. It hits a smooth vertical wall elastically. After collision, when pure rolling resumes, its speed of center of mass is:", opts: ["ωR", "ωR / 3", "ωR / 2", "2ωR / 3"], ans: 1 },
    { q: "9. A tunnel is dug along a chord of the Earth at a perpendicular distance R/2 from the center. The time period of small oscillations of a particle released inside this smooth tunnel is:", opts: ["2π √(R/g)", "π √(R/g)", "2π √(R/2g)", "4π √(R/g)"], ans: 0 },
    { q: "10. A satellite of mass m is orbiting Earth in a circular orbit of radius 2R. The minimum additional energy required to shift it to a circular orbit of radius 4R is:", opts: ["GMm / (4R)", "GMm / (8R)", "GMm / (2R)", "3GMm / (8R)"], ans: 1 },
    { q: "11. A metal wire of length L, area A, and Young's modulus Y is stretched by a force F. If its Poisson's ratio is σ, the fractional change in its volume (ΔV/V) is:", opts: ["(F/AY)(1 − 2σ)", "(F/AY)(1 + 2σ)", "(F/AY)(2σ − 1)", "Zero"], ans: 0 },
    { q: "12. A U-tube of uniform cross-section contains water up to height h in each limb. If the water in one limb is depressed slightly and released, the time period of oscillation is:", opts: ["2π √(h/g)", "2π √(2h/g)", "2π √(h/2g)", "π √(h/g)"], ans: 0 },
    { q: "13. Two soap bubbles of radii r₁ and r₂ coalesce in vacuum under isothermal conditions to form a single bubble of radius R. Then R is equal to:", opts: ["r₁ + r₂", "√(r₁² + r₂²)", "(r₁³ + r₂³)^1/3", "(r₁ + r₂) / 2"], ans: 1 },
    { q: "14. A spherical black body of radius 12 cm radiates 450 W power at 500 K. If the radius is halved and the temperature is doubled, the power radiated in Watts will be:", opts: ["225 W", "450 W", "900 W", "1800 W"], ans: 3 },
    { q: "15. One mole of an ideal gas (γ = 1.4) undergoes a process where P ∝ V². The molar heat capacity of the gas for this process is:", opts: ["2.5 R", "3.0 R", "3.5 R", "1.5 R"], ans: 1 },
    { q: "16. An ideal gas undergoes cyclic process ABCA: A→B (isochoric heating), B→C (isothermal expansion), C→A (isobaric compression). Which statement is ALWAYS true?", opts: ["ΔU_net > 0", "Work done by gas is positive", "Heat absorbed is zero", "Net entropy change > 0"], ans: 1 },
    { q: "17. A spring-block system (mass m, spring constant k) oscillates on a rough horizontal surface with coefficient of friction μ. The loss in amplitude per half-cycle is:", opts: ["μmg / k", "2μmg / k", "4μmg / k", "μmg / (2k)"], ans: 1 },
    { q: "18. Two sound sources of frequencies 256 Hz and 260 Hz are sounded together. The time interval between two consecutive maxima of sound intensity is:", opts: ["0.25 s", "0.50 s", "1.00 s", "0.125 s"], ans: 0 },
    { q: "19. A source of sound moves towards a stationary wall with speed v_s. If speed of sound is v and emitted frequency is f, the beat frequency heard by the source itself is:", opts: ["2f v_s / (v − v_s)", "2f v_s / (v + v_s)", "f v_s / (v − v_s)", "f v_s / v"], ans: 0 },
    { q: "20. Eight point charges each of magnitude +q are placed at the 8 corners of a cube of side a. The electrostatic potential energy of the system is:", opts: ["(4kq²/a)(3 + 3/√2 + 1/√3)", "(8kq²/a)(3 + 3/√2 + 1/√3)", "(4kq²/a)(3 + √2 + 1/√3)", "(2kq²/a)(3 + 3/√2 + 1/√3)"], ans: 0 },
    { q: "21. A solid non-conducting sphere of radius R has uniform volume charge density ρ. A spherical cavity of radius R/2 is carved out with its center at R/2 from the sphere's center. The electric field inside the cavity is:", opts: ["Uniform, ρR / (6ε₀)", "Non-uniform", "Zero everywhere", "Uniform, ρR / (3ε₀)"], ans: 0 },
    { q: "22. A parallel plate capacitor of plate area A and separation d is filled with two dielectrics of constants K₁ and K₂ each of thickness d/2 in series. The equivalent dielectric constant is:", opts: ["(K₁ + K₂) / 2", "2K₁K₂ / (K₁ + K₂)", "√(K₁K₂)", "(K₁ + K₂) / (2K₁K₂)"], ans: 1 },
    { q: "23. In an RC charging circuit, the time taken for the energy stored in the capacitor to reach 25% of its maximum steady-state value is:", opts: ["RC ln(2)", "2 RC ln(2)", "RC ln(4)", "0.5 RC ln(2)"], ans: 0 },
    { q: "24. An infinite ladder network is constructed with 1 Ω and 2 Ω resistors (1 Ω in series branch, 2 Ω in shunt branch). The equivalent resistance between the input terminals is:", opts: ["1 Ω", "2 Ω", "3 Ω", "1.5 Ω"], ans: 1 },
    { q: "25. A galvanometer of resistance 50 Ω gives full-scale deflection for 10 mA current. To convert it into an ammeter of range 0–5 A, the shunt resistance required is approximately:", opts: ["0.1 Ω", "0.5 Ω", "1.0 Ω", "0.01 Ω"], ans: 0 },
    { q: "26. A charged particle enters a region of crossed uniform electric field E and magnetic field B with velocity v perpendicular to both. If it passes undeflected, and then E is switched off, the radius of its circular path will be:", opts: ["mE / (qB²)", "mB / (qE²)", "qE / (mB²)", "mE² / (qB)"], ans: 0 },
    { q: "27. A square loop of side L carrying current I is placed in a uniform magnetic field B such that its plane makes an angle 30° with B. The magnitude of torque on the loop is:", opts: ["I L² B / 2", "(√3 / 2) I L² B", "I L² B", "Zero"], ans: 1 },
    { q: "28. A paramagnetic substance has susceptibility χ = 1.5 × 10⁻² at 300 K. At what temperature will its susceptibility become 3.0 × 10⁻²?", opts: ["150 K", "600 K", "75 K", "450 K"], ans: 0 },
    { q: "29. A conducting rod of length L rotates with angular speed ω in a uniform magnetic field B perpendicular to its plane about an axis passing through one end. The induced EMF across its ends is:", opts: ["B ω L²", "B ω L² / 2", "B ω L² / 4", "2 B ω L²"], ans: 1 },
    { q: "30. Two coils have mutual inductance 0.005 H. The current in the first coil changes according to I = I₀ sin(ωt), where I₀ = 10 A and ω = 100π rad/s. The maximum EMF induced in the second coil is:", opts: ["π Volts", "5π Volts", "2π Volts", "10π Volts"], ans: 1 },
    { q: "31. In a series LCR circuit, the voltage across R, L, and C are 40 V, 80 V, and 50 V respectively. The RMS voltage of the AC source is:", opts: ["170 V", "50 V", "70 V", "90 V"], ans: 1 },
    { q: "32. At resonance in a series LCR circuit, if L is doubled and C is halved while keeping R constant, the quality factor Q of the circuit becomes:", opts: ["Half", "Double", "Four times", "Unchanged"], ans: 1 },
    { q: "33. The electric field of a plane EM wave in vacuum is E = 60 cos(2×10⁸ t + kx) ĵ V/m. The average energy density of the wave is:", opts: ["1.59 × 10⁻⁸ J/m³", "3.18 × 10⁻⁸ J/m³", "7.96 × 10⁻⁹ J/m³", "6.36 × 10⁻⁸ J/m³"], ans: 0 },
    { q: "34. A point object is placed at distance 30 cm from a convex lens (f = 20 cm). A plane mirror is placed 10 cm behind the lens. Where is the final image formed?", opts: ["At the object itself", "30 cm in front of lens", "60 cm behind lens", "At the mirror"], ans: 1 },
    { q: "35. An equilateral glass prism (μ = √3) produces minimum deviation. The angle of incidence and angle of minimum deviation are respectively:", opts: ["60°, 60°", "45°, 30°", "60°, 30°", "30°, 60°"], ans: 0 },
    { q: "36. In YDSE, light of wavelength 600 nm is used. When a thin mica sheet (μ = 1.5) of thickness 1.2 μm is placed in front of one slit, the central bright fringe shifts by:", opts: ["1 fringe width", "2 fringe widths", "0.5 fringe width", "3 fringe widths"], ans: 0 },
    { q: "37. In a single-slit diffraction experiment, the first minimum for red light (λ₁ = 660 nm) coincides with the first maximum of another wavelength λ₂. The value of λ₂ is:", opts: ["440 nm", "330 nm", "550 nm", "220 nm"], ans: 0 },
    { q: "38. Unpolarized light of intensity I₀ passes through 3 polaroids. The first and third are crossed (90°), while the middle one is at 45° to the first. Emergent intensity is:", opts: ["I₀ / 8", "I₀ / 4", "I₀ / 16", "Zero"], ans: 0 },
    { q: "39. When light of wavelength λ falls on a metal, stopping potential is V₀. When wavelength becomes 2λ, stopping potential drops to V₀/3. The threshold wavelength λ₀ is:", opts: ["3 λ", "4 λ", "5 λ", "6 λ"], ans: 1 },
    { q: "40. An α-particle and a proton are accelerated from rest through the same potential difference V. The ratio of their de Broglie wavelengths (λ_α : λ_p) is:", opts: ["1 : 2√2", "2√2 : 1", "1 : 2", "1 : 4"], ans: 0 },
    { q: "41. In a Hydrogen atom, an electron jumps from n = 4 to n = 1. The recoil speed of the Hydrogen atom (mass M) is proportional to:", opts: ["15 R h / (16 M)", "3 R h / (4 M)", "R h / M", "15 R h / (8 M)"], ans: 0 },
    { q: "42. Two radioactive substances A and B have decay constants 5λ and λ respectively. Initially they have the same number of nuclei. The time after which the ratio of nuclei of A to B becomes 1/e² is:", opts: ["1 / (2λ)", "1 / (4λ)", "2 / λ", "1 / λ"], ans: 0 },
    { q: "43. A nucleus of mass number 240 breaks into two fragments of mass numbers 110 and 130. If binding energy per nucleon is 7.6 MeV for parent and 8.5 MeV for fragments, total energy released is:", opts: ["216 MeV", "180 MeV", "240 MeV", "108 MeV"], ans: 0 },
    { q: "44. In a Zener diode voltage regulator circuit, R_s = 200 Ω, V_in = 15 V, V_Z = 10 V, and load resistance R_L = 1 kΩ. The current flowing through the Zener diode is:", opts: ["15 mA", "25 mA", "10 mA", "35 mA"], ans: 0 },
    { q: "45. In a Metre Bridge experiment, null point is obtained at 40 cm from the left end. If a 12 Ω resistor is connected in parallel with the right-gap resistance, null point shifts to 60 cm. The left-gap resistance is:", opts: ["6 Ω", "8 Ω", "4 Ω", "12 Ω"], ans: 1 }
  ];

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function initNtaMockEngine() {
    var pracSec = document.getElementById("practice");
    if (!pracSec || document.getElementById("paNtaLaunchBanner")) return;

    var banner = el("div", "margin-top:24px;padding:22px;border-radius:18px;background:linear-gradient(135deg,#1e1b4b,#0f172a);border:1.5px solid #f43f5e;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;box-shadow:0 15px 40px rgba(244,63,94,0.25);");
    banner.id = "paNtaLaunchBanner";
    banner.className = "wrap";

    var bLeft = el("div");
    bLeft.appendChild(el("div", "font:700 10.5px DM Mono,monospace;color:#fb7185;letter-spacing:1.2px;", "🔥 HARD JEE ADV & NEET CHALLENGER CBT • +4 / -1"));
    bLeft.appendChild(el("h3", "margin:4px 0 0 0;font:800 20px Manrope,sans-serif;color:#fff;", "Full 45-Question Ranker Mock Test (180 Marks • 90 Mins)"));

    var startBtn = el("button", "padding:12px 20px;border-radius:12px;background:linear-gradient(90deg,#f43f5e,#8b5cf6);border:none;color:#fff;font:800 13px Manrope,sans-serif;cursor:pointer;box-shadow:0 8px 25px rgba(244,63,94,0.45);", "🚀 Start 45-Q Hard CBT Test");
    startBtn.type = "button";

    banner.appendChild(bLeft);
    banner.appendChild(startBtn);
    pracSec.insertBefore(banner, pracSec.firstChild);

    var modal = el("div", "display:none;position:fixed;inset:0;background:#060913;z-index:1000010;flex-direction:column;color:#fff;font-family:DM Sans,sans-serif;");
    document.body.appendChild(modal);

    startBtn.onclick = function () {
      var cur = 0, timeLeft = 90 * 60;
      var answers = new Array(MOCK_QS.length).fill(null);
      var review = new Array(MOCK_QS.length).fill(false);
      var submitted = false;

      modal.style.display = "flex";
      modal.innerHTML = "";

      var topBar = el("div", "padding:14px 22px;background:#0f172a;border-bottom:1px solid #1e293b;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;");
      topBar.appendChild(el("div", "font:800 15px Manrope,sans-serif;color:#fb7185;", "⚛️ NTA HARD CHALLENGER CBT • 45 Qs (180 MARKS)"));
      var timerEl = el("div", "padding:6px 14px;border-radius:8px;background:#1e1b4b;border:1px solid #a855f7;font:800 15px DM Mono,monospace;color:#fde047;", "⏱️ 90:00");
      var exitBtn = el("button", "padding:7px 14px;border-radius:8px;background:#ef4444;border:none;color:#fff;font:700 12px Manrope,sans-serif;cursor:pointer;", "✕ Exit");
      exitBtn.onclick = function () { clearInterval(tmr); modal.style.display = "none"; };
      topBar.appendChild(timerEl);
      topBar.appendChild(exitBtn);

      var mainArea = el("div", "flex:1;display:grid;grid-template-columns:" + (window.innerWidth < 800 ? "1fr" : "2fr 1fr") + ";gap:18px;padding:20px;overflow-y:auto;");
      var qPane = el("div", "padding:22px;border-radius:16px;background:#0b1120;border:1px solid #1e293b;display:flex;flex-direction:column;justify-content:space-between;");
      var palPane = el("div", "padding:20px;border-radius:16px;background:#0b1120;border:1px solid #1e293b;display:flex;flex-direction:column;justify-content:space-between;");

      mainArea.appendChild(qPane);
      mainArea.appendChild(palPane);
      modal.appendChild(topBar);
      modal.appendChild(mainArea);

      var tmr = setInterval(function () {
        if (submitted) return;
        timeLeft--;
        var m = Math.floor(timeLeft / 60), s = timeLeft % 60;
        timerEl.textContent = "⏱️ " + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
        if (timeLeft <= 0) submitTest();
      }, 1000);

      function submitTest() {
        if (submitted) return;
        submitted = true;
        clearInterval(tmr);
        var score = 0, right = 0, wrong = 0;
        MOCK_QS.forEach(function (item, idx) {
          if (answers[idx] !== null) {
            if (answers[idx] === item.ans) { score += 4; right++; }
            else { score -= 1; wrong++; }
          }
        });
        var u = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "{}");
        var earnedXp = Math.max(50, score * 4);
        u.xp = (u.xp || 100) + earnedXp;
        localStorage.setItem("pa_super_pro_v6", JSON.stringify(u));

        qPane.innerHTML =
          "<div style='text-align:center;padding:30px 10px;'>" +
          "<div style='font:800 12px monospace;color:#4ade80;'>HARD CHALLENGER CBT SUBMITTED</div>" +
          "<h2 style='font:800 36px Manrope,sans-serif;margin:10px 0;color:#fff;'>Score: " + score + " / 180</h2>" +
          "<p style='color:#cbd5e1;font-size:15px;'>✅ Correct: <b>" + right + "</b> (+4) &nbsp;|&nbsp; ❌ Wrong: <b>" + wrong + "</b> (−1) &nbsp;|&nbsp; ⏭️ Unattempted: <b>" + (45 - right - wrong) + "</b></p>" +
          "<div style='margin-top:16px;padding:12px;border-radius:10px;background:rgba(250,204,21,0.12);border:1px solid #facc15;color:#fde047;font-weight:700;'>🏆 +" + earnedXp + " XP Added to Your Profile & Leaderboard!</div>" +
          "</div>";
      }

      function renderTest() {
        if (submitted) return;
        var item = MOCK_QS[cur];
        qPane.innerHTML = "";

        var qTop = el("div");
        qTop.appendChild(el("div", "font:700 11px DM Mono,monospace;color:#fb7185;margin-bottom:8px;", "HARD QUESTION " + (cur + 1) + " OF " + MOCK_QS.length + "  •  +4 / −1"));

        var qBox = el("div", "font:600 16.5px Manrope,sans-serif;line-height:1.75;margin-bottom:14px;color:#f8fafc;");
        qBox.innerHTML = fmtMath(item.q);
        qTop.appendChild(qBox);

        if (DIAGRAMS[cur + 1]) {
          var diagWrap = el("div", "margin-bottom:16px;");
          diagWrap.innerHTML = DIAGRAMS[cur + 1];
          qTop.appendChild(diagWrap);
        }

        item.opts.forEach(function (op, oi) {
          var sel = answers[cur] === oi;
          var btn = el("button", "display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:12px 16px;margin-bottom:10px;border-radius:10px;background:" + (sel ? "rgba(244,63,94,0.22)" : "#111827") + ";border:1.5px solid " + (sel ? "#fb7185" : "#293548") + ";color:#fff;font:600 15px Cambria Math,Manrope,sans-serif;cursor:pointer;");
          btn.innerHTML = "<span style='color:#94a3b8;font-family:DM Mono,monospace;font-size:13px;'>(" + ["A", "B", "C", "D"][oi] + ")</span> <span>" + fmtMath(op) + "</span>";
          btn.onclick = function () { answers[cur] = oi; renderTest(); };
          qTop.appendChild(btn);
        });
        qPane.appendChild(qTop);

        var navRow = el("div", "display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;");
        var prevBtn = el("button", "padding:9px 13px;border-radius:8px;background:#1e293b;border:none;color:#fff;font-weight:700;cursor:pointer;", "← Prev");
        prevBtn.onclick = function () { if (cur > 0) { cur--; renderTest(); } };
        var clr = el("button", "padding:9px 13px;border-radius:8px;background:#334155;border:none;color:#fff;font-weight:700;cursor:pointer;", "Clear");
        clr.onclick = function () { answers[cur] = null; renderTest(); };
        var revBtn = el("button", "padding:9px 13px;border-radius:8px;background:#7c3aed;border:none;color:#fff;font-weight:700;cursor:pointer;", review[cur] ? "★ Marked" : "Mark Review");
        revBtn.onclick = function () { review[cur] = !review[cur]; renderTest(); };
        var nextBtn = el("button", "padding:9px 16px;border-radius:8px;background:#22c55e;border:none;color:#052e16;font-weight:800;cursor:pointer;margin-left:auto;", cur < MOCK_QS.length - 1 ? "Save & Next →" : "Save");
        nextBtn.onclick = function () { if (cur < MOCK_QS.length - 1) { cur++; renderTest(); } };
        navRow.appendChild(prevBtn); navRow.appendChild(clr); navRow.appendChild(revBtn); navRow.appendChild(nextBtn);
        qPane.appendChild(navRow);

        palPane.innerHTML = "";
        var pTop = el("div");
        pTop.appendChild(el("div", "font:800 12.5px DM Mono,monospace;color:#c084fc;margin-bottom:10px;", "NTA PALETTE (45 Qs)"));
        var grid = el("div", "display:grid;grid-template-columns:repeat(5,1fr);gap:6px;max-height:340px;overflow-y:auto;padding-right:4px;");
        MOCK_QS.forEach(function (_, idx) {
          var bg = "#1e293b";
          if (review[idx]) bg = "#7c3aed";
          else if (answers[idx] !== null) bg = "#16a34a";
          var b = el("button", "padding:8px 4px;border-radius:7px;border:" + (idx === cur ? "2px solid #fff" : "none") + ";background:" + bg + ";color:#fff;font:800 11.5px DM Mono,monospace;cursor:pointer;", String(idx + 1));
          b.onclick = function () { cur = idx; renderTest(); };
          grid.appendChild(b);
        });
        pTop.appendChild(grid);
        palPane.appendChild(pTop);

        var subBtn = el("button", "width:100%;padding:13px;border-radius:10px;background:linear-gradient(90deg,#ec4899,#8b5cf6);border:none;color:#fff;font:800 14px Manrope,sans-serif;cursor:pointer;margin-top:16px;", "✅ Submit 45-Q Final Test");
        subBtn.onclick = submitTest;
        palPane.appendChild(subBtn);
      }

      renderTest();
    };
  }

  setTimeout(initNtaMockEngine, 900);
})();