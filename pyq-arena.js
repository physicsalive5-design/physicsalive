/* ================= PHYSICS ALIVE: QUANTUM JEE & NEET PYQ PRACTICE ARENA (36 PYQs + SEARCH + BOOKMARKS) ================= */
(function () {
  var PYQ_BANK = [
    {
      id: 1, exam: "JEE Main", unit: "Mechanics", year: "JEE Main PYQ",
      q: "A projectile is fired at an angle θ with the horizontal with speed u. What is the radius of curvature of its trajectory at the highest point?",
      opts: ["u² cos²θ / g", "u² sin²θ / g", "u² / g", "u² cosθ / g"],
      ans: 0,
      sol: "At the highest point of projectile motion, vertical velocity becomes zero, so speed v = u cosθ and normal acceleration a_n = g. Using R = v² / a_n, we get R = (u² cos²θ) / g."
    },
    {
      id: 2, exam: "NEET", unit: "Mechanics", year: "NEET PYQ",
      q: "Two bodies of masses 4 kg and 16 kg are moving with equal kinetic energies. The ratio of the magnitudes of their linear momenta is:",
      opts: ["1 : 4", "1 : 2", "2 : 1", "4 : 1"],
      ans: 1,
      sol: "Linear momentum p = √(2mK). Since kinetic energy K is identical for both bodies, p₁ / p₂ = √(m₁ / m₂) = √(4 / 16) = 1 : 2."
    },
    {
      id: 3, exam: "JEE Advanced", unit: "Mechanics", year: "JEE Adv PYQ",
      q: "A uniform solid sphere and a uniform thin ring of the same mass M and radius R roll without slipping down an inclined plane from rest. The ratio of their translational kinetic energies at the bottom is:",
      opts: ["7 : 10", "10 : 7", "5 : 7", "1 : 1"],
      ans: 1,
      sol: "By conservation of energy, Mgh = ½ mv² (1 + I/mR²). For solid sphere, I/mR² = 2/5 ⇒ K_trans = (5/7)Mgh. For thin ring, I/mR² = 1 ⇒ K_trans = (1/2)Mgh. Ratio = (5/7) / (1/2) = 10 : 7."
    },
    {
      id: 4, exam: "JEE Main", unit: "Mechanics", year: "JEE Main PYQ",
      q: "If the radius of the Earth were to shrink by 1% with its mass remaining the same, the acceleration due to gravity on the Earth's surface would:",
      opts: ["Decrease by 1%", "Increase by 1%", "Increase by 2%", "Decrease by 2%"],
      ans: 2,
      sol: "Since g = GM / R², taking percentage differential gives Δg/g = −2(ΔR/R). For ΔR/R = −1%, Δg/g = −2(−1%) = +2% (increases by 2%)."
    },
    {
      id: 5, exam: "NEET", unit: "Mechanics", year: "NEET PYQ",
      q: "The excess pressure inside a spherical soap bubble of radius R and surface tension T is:",
      opts: ["2T / R", "4T / R", "T / R", "T / 2R"],
      ans: 1,
      sol: "A soap bubble has two free air-liquid interfaces (inner and outer). Therefore, total excess pressure ΔP = 2T/R + 2T/R = 4T / R."
    },
    {
      id: 6, exam: "JEE Main", unit: "Mechanics", year: "JEE Main PYQ",
      q: "A particle executes SHM with amplitude A. At what displacement from the mean position is its kinetic energy equal to three times its potential energy?",
      opts: ["A / 4", "A / 2", "A / √2", "√3 A / 2"],
      ans: 1,
      sol: "Given K = 3U ⇒ ½ k(A² − x²) = 3 (½ kx²) ⇒ A² − x² = 3x² ⇒ 4x² = A² ⇒ x = A / 2."
    },
    {
      id: 7, exam: "JEE Main", unit: "Thermal Physics", year: "JEE Main PYQ",
      q: "A Carnot engine operates between a source at 500 K and a sink at 300 K. If it absorbs 1000 J of heat from the source, the work done by the engine per cycle is:",
      opts: ["600 J", "400 J", "500 J", "200 J"],
      ans: 1,
      sol: "Efficiency η = 1 − T_sink / T_source = 1 − 300/500 = 2/5 = 0.4. Work done W = η × Q_in = 0.4 × 1000 J = 400 J."
    },
    {
      id: 8, exam: "NEET", unit: "Thermal Physics", year: "NEET PYQ",
      q: "At what temperature will the rms speed of oxygen molecules be sufficient for escaping from the Earth? (Given v_escape = 11.2 km/s, M = 32 g/mol)",
      opts: ["1.6 × 10⁵ K", "8.0 × 10⁴ K", "3.2 × 10⁴ K", "5.0 × 10⁴ K"],
      ans: 0,
      sol: "Using v_rms = √(3RT / M) = v_e ⇒ T = (M v_e²) / (3R) = (0.032 × (1.12 × 10⁴)²) / (3 × 8.314) ≈ 1.61 × 10⁵ K."
    },
    {
      id: 9, exam: "JEE Advanced", unit: "Thermal Physics", year: "JEE Adv PYQ",
      q: "One mole of an ideal monoatomic gas undergoes a process P = α T², where α is a constant. The molar heat capacity of the gas in this process is:",
      opts: ["(3/2) R", "(5/2) R", "(1/2) R", "2 R"],
      ans: 2,
      sol: "From PV = RT and P = αT², we get V = (R/α) T⁻¹ ⇒ V T = constant ⇒ P V² = constant (polytropic index x = 2). Molar heat capacity C = C_v + R/(1 − x) = (3/2)R + R/(1 − 2) = (1/2) R."
    },
    {
      id: 10, exam: "JEE Main", unit: "Thermal Physics", year: "JEE Main PYQ",
      q: "Two identical metal rods are joined end-to-end in series and conduct heat Q in time t. If they are joined in parallel across the same temperature difference, the heat conducted in time t will be:",
      opts: ["Q / 4", "Q / 2", "2 Q", "4 Q"],
      ans: 3,
      sol: "In series, R_eq = 2R. In parallel, R_eq = R/2. Ratio of thermal resistances is 4 : 1, so heat flow rate in parallel becomes 4 times, i.e., 4Q."
    },
    {
      id: 11, exam: "JEE Main", unit: "Electrodynamics", year: "JEE Main PYQ",
      q: "Eight identical spherical drops of mercury, each charged to a potential of 10 V, coalesce to form a single big drop. The potential of the big drop is:",
      opts: ["20 V", "40 V", "80 V", "10 V"],
      ans: 1,
      sol: "Volume conservation gives R_big = n^(1/3) r = 8^(1/3) r = 2r. Charge Q_big = 8q. Potential V_big = k(8q)/(2r) = 4 (kq/r) = 4 × 10 V = 40 V."
    },
    {
      id: 12, exam: "NEET", unit: "Electrodynamics", year: "NEET PYQ",
      q: "A parallel plate capacitor with air between the plates has capacitance 8 pF. If the distance between plates is halved and the space is filled with a dielectric of K = 6, the new capacitance is:",
      opts: ["48 pF", "96 pF", "24 pF", "12 pF"],
      ans: 1,
      sol: "New capacitance C' = K ε₀ A / (d/2) = 2K (ε₀ A / d) = 2 × 6 × 8 pF = 96 pF."
    },
    {
      id: 13, exam: "JEE Main", unit: "Electrodynamics", year: "JEE Main PYQ",
      q: "A copper wire of resistance R is stretched uniformly until its length becomes 3 times its original length. What is its new resistance?",
      opts: ["3 R", "6 R", "9 R", "R / 9"],
      ans: 2,
      sol: "Since volume remains constant (A'L' = AL), stretching length n times reduces area by n times. Thus R' = n² R = 3² R = 9R."
    },
    {
      id: 14, exam: "JEE Advanced", unit: "Electrodynamics", year: "JEE Adv PYQ",
      q: "A proton, a deuteron, and an α-particle having the same kinetic energy enter a uniform magnetic field perpendicularly. The ratio of the radii of their circular paths (r_p : r_d : r_α) is:",
      opts: ["1 : √2 : 1", "1 : 2 : 1", "2 : 1 : 1", "1 : 1 : 2"],
      ans: 0,
      sol: "Radius r = √(2mK) / (qB). Since K and B are identical, r ∝ √m / q. Substituting (m, q) as (1,1) for proton, (2,1) for deuteron, and (4,2) for α-particle gives 1 : √2 : (2/2) = 1 : √2 : 1."
    },
    {
      id: 15, exam: "JEE Main", unit: "Electrodynamics", year: "JEE Main PYQ",
      q: "In a series LCR circuit, R = 30 Ω, X_L = 70 Ω, and X_C = 30 Ω connected to a 200 V AC source. What is the power factor of the circuit?",
      opts: ["0.5", "0.6", "0.8", "1.0"],
      ans: 1,
      sol: "Impedance Z = √[R² + (X_L − X_C)²] = √[30² + (70 − 30)²] = √(900 + 1600) = 50 Ω. Power factor cosφ = R / Z = 30 / 50 = 0.6."
    },
    {
      id: 16, exam: "NEET", unit: "Optics & Waves", year: "NEET PYQ",
      q: "A convex lens of focal length 20 cm (μ = 1.5) is immersed in water (μ = 4/3). Its new focal length in water will be:",
      opts: ["20 cm", "40 cm", "60 cm", "80 cm"],
      ans: 3,
      sol: "Using Lens Maker's formula: f_water / f_air = (μ_g − 1) / (μ_g/μ_w − 1) = (1.5 − 1) / (1.5 / 1.333 − 1) = 0.5 / 0.125 = 4. Thus f_water = 4 × 20 cm = 80 cm."
    },
    {
      id: 17, exam: "JEE Main", unit: "Optics & Waves", year: "JEE Main PYQ",
      q: "In Young's Double Slit Experiment (YDSE), if the slit separation is halved and the distance between the slits and screen is doubled, the fringe width becomes:",
      opts: ["Half", "Double", "Four times", "Unchanged"],
      ans: 2,
      sol: "Fringe width β = λD / d. When D' = 2D and d' = d/2, β' = λ(2D) / (d/2) = 4 (λD / d) = 4β."
    },
    {
      id: 18, exam: "JEE Main", unit: "Optics & Waves", year: "JEE Main PYQ",
      q: "When unpolarized light of intensity I₀ passes through two polaroids whose pass axes are inclined at 60° to each other, the intensity of the transmitted light is:",
      opts: ["I₀ / 2", "I₀ / 4", "I₀ / 8", "3 I₀ / 4"],
      ans: 2,
      sol: "After passing through the first polaroid, intensity becomes I₀ / 2. By Malus's Law, after the second polaroid: I = (I₀ / 2) cos²(60°) = (I₀ / 2) × (1/4) = I₀ / 8."
    },
    {
      id: 19, exam: "NEET", unit: "Modern Physics", year: "NEET PYQ",
      q: "The work function of a photosensitive metal is 2.0 eV. If light of wavelength 4000 Å falls on it, the maximum kinetic energy of emitted photoelectrons is: (Take hc = 12400 eV·Å)",
      opts: ["1.1 eV", "2.0 eV", "3.1 eV", "0.9 eV"],
      ans: 0,
      sol: "Incident photon energy E = hc / λ = 12400 / 4000 = 3.1 eV. By Einstein's photoelectric equation, K_max = E − Φ₀ = 3.1 − 2.0 = 1.1 eV."
    },
    {
      id: 20, exam: "JEE Main", unit: "Modern Physics", year: "JEE Main PYQ",
      q: "In a Hydrogen atom, the ratio of the shortest wavelength of the Lyman series to the shortest wavelength of the Balmer series is:",
      opts: ["1 : 4", "1 : 2", "4 : 1", "3 : 4"],
      ans: 0,
      sol: "Shortest wavelength corresponds to n₂ = ∞. For Lyman (n₁ = 1), 1/λ_L = R ⇒ λ_L = 1/R. For Balmer (n₁ = 2), 1/λ_B = R/4 ⇒ λ_B = 4/R. Ratio λ_L : λ_B = 1 : 4."
    },
    {
      id: 21, exam: "JEE Advanced", unit: "Modern Physics", year: "JEE Adv PYQ",
      q: "A radioactive sample has an initial activity of 1600 disintegrations/sec. After 12 hours, its activity drops to 100 disintegrations/sec. What is the half-life of the sample?",
      opts: ["2 hours", "3 hours", "4 hours", "6 hours"],
      ans: 1,
      sol: "A / A₀ = (1/2)^n ⇒ 100 / 1600 = 1/16 = (1/2)⁴ ⇒ n = 4 half-lives. Since total time t = n × T_½ = 12 hours, T_½ = 12 / 4 = 3 hours."
    },
    {
      id: 22, exam: "NEET", unit: "Modern Physics", year: "NEET PYQ",
      q: "Which logic gate is formed when the output of a NOR gate is connected to both inputs of another NOR gate?",
      opts: ["AND gate", "OR gate", "NAND gate", "XOR gate"],
      ans: 1,
      sol: "A NOR gate with both inputs tied together acts as a NOT gate. Passing the output of a NOR gate through a NOT gate gives (A + B)'' = A + B, which is an OR gate."
    },
    {
      id: 23, exam: "JEE Main", unit: "Optics & Waves", year: "JEE Main PYQ",
      q: "In an electromagnetic wave travelling along the +z direction, if the electric field vector points along +x at a given instant, the magnetic field vector points along:",
      opts: ["+y direction", "−y direction", "−x direction", "+z direction"],
      ans: 0,
      sol: "Direction of wave propagation is given by E × B. Since (+i) × (+j) = +k (+z direction), the magnetic field B must point along the +y direction."
    },
    {
      id: 24, exam: "JEE Main", unit: "Mechanics", year: "JEE Main PYQ",
      q: "In a Vernier Calipers, 10 divisions of the Vernier scale coincide with 9 divisions of the main scale. If 1 main scale division is 1 mm, the least count is:",
      opts: ["0.01 mm", "0.1 mm", "0.05 mm", "0.2 mm"],
      ans: 1,
      sol: "10 VSD = 9 MSD ⇒ 1 VSD = 0.9 MSD. Least Count = 1 MSD − 1 VSD = 1 mm − 0.9 mm = 0.1 mm."
    },
    {
      id: 25, exam: "JEE Main", unit: "Mechanics", year: "JEE Main PYQ",
      q: "A solid cylinder of mass 2 kg and radius 4 cm is rotating about its own axis at 3 rpm. The torque required to stop it after 2π revolutions is:",
      opts: ["2 × 10⁻⁶ N·m", "2 × 10⁻³ N·m", "12 × 10⁻⁴ N·m", "2 × 10⁻⁴ N·m"],
      ans: 0,
      sol: "ω₀ = 3 × (2π / 60) = π/10 rad/s, θ = 2π × 2π = 4π² rad. Using ω² = ω₀² − 2αθ ⇒ α = (π²/100) / (8π²) = 1/800 rad/s². Torque τ = Iα = (½ × 2 × 0.04²) × (1/800) = 1.6 × 10⁻³ / 800 = 2 × 10⁻⁶ N·m."
    },
    {
      id: 26, exam: "NEET", unit: "Mechanics", year: "NEET PYQ",
      q: "A ball is dropped from a height of 20 m onto a horizontal floor. If the coefficient of restitution e = 0.5, the height to which it rebounds after the first bounce is:",
      opts: ["10 m", "5 m", "2.5 m", "15 m"],
      ans: 1,
      sol: "Rebound height after nth bounce is h_n = e^(2n) h₀. For n = 1, h₁ = (0.5)² × 20 m = 0.25 × 20 = 5 m."
    },
    {
      id: 27, exam: "JEE Advanced", unit: "Mechanics", year: "JEE Adv PYQ",
      q: "A geostationary satellite is orbiting the Earth at a height of 6R above the surface of Earth, where R is the radius of Earth. The time period of another satellite at a height of 2.5R from the surface is:",
      opts: ["6√2 hours", "6 hours", "12 hours", "8√2 hours"],
      ans: 0,
      sol: "Orbital radii from Earth's center are r₁ = R + 6R = 7R (T₁ = 24 h) and r₂ = R + 2.5R = 3.5R. By Kepler's 3rd law, (T₂/T₁)² = (r₂/r₁)³ = (3.5R / 7R)³ = (1/2)³ = 1/8 ⇒ T₂ = 24 / (2√2) = 6√2 hours."
    },
    {
      id: 28, exam: "NEET", unit: "Thermal Physics", year: "NEET PYQ",
      q: "The ratio of specific heats C_p / C_v = γ for a rigid diatomic gas molecule (without vibrational modes) is:",
      opts: ["5 / 3", "7 / 5", "9 / 7", "4 / 3"],
      ans: 1,
      sol: "For a rigid diatomic gas, degrees of freedom f = 5 (3 translational + 2 rotational). Thus γ = 1 + 2/f = 1 + 2/5 = 7 / 5."
    },
    {
      id: 29, exam: "JEE Main", unit: "Thermal Physics", year: "JEE Main PYQ",
      q: "A black body at 227°C radiates heat at the rate of 7 cal/(cm²·s). At a temperature of 727°C, the rate of heat radiated in the same units will be:",
      opts: ["50", "112", "80", "60"],
      ans: 1,
      sol: "Convert to Kelvin: T₁ = 227 + 273 = 500 K, T₂ = 727 + 273 = 1000 K. By Stefan's Law, E ∝ T⁴ ⇒ E₂ / E₁ = (1000 / 500)⁴ = 2⁴ = 16. Therefore, E₂ = 16 × 7 = 112 cal/(cm²·s)."
    },
    {
      id: 30, exam: "JEE Main", unit: "Electrodynamics", year: "JEE Main PYQ",
      q: "In a potentiometer experiment, a cell of emf 1.25 V gives a balance point at 35.0 cm length of the wire. If the cell is replaced by another cell and the balance point shifts to 63.0 cm, what is the emf of the second cell?",
      opts: ["2.25 V", "2.00 V", "1.80 V", "2.50 V"],
      ans: 0,
      sol: "By potentiometer principle, E₂ / E₁ = l₂ / l₁ ⇒ E₂ = 1.25 × (63.0 / 35.0) = 1.25 × (9 / 5) = 2.25 V."
    },
    {
      id: 31, exam: "NEET", unit: "Electrodynamics", year: "NEET PYQ",
      q: "A step-down transformer connected to a 240 V AC mains supplies 12 V to a 24 W lamp. Ignoring power losses, the current drawn from the primary mains is:",
      opts: ["0.1 A", "0.2 A", "2.0 A", "1.0 A"],
      ans: 0,
      sol: "For an ideal transformer, P_in = P_out ⇒ V_p I_p = 24 W ⇒ 240 × I_p = 24 ⇒ I_p = 24 / 240 = 0.1 A."
    },
    {
      id: 32, exam: "JEE Main", unit: "Optics & Waves", year: "JEE Main PYQ",
      q: "A car sounding a horn of frequency 1000 Hz approaches a stationary observer at 20 m/s. If the speed of sound in air is 340 m/s, the apparent frequency heard by the observer is:",
      opts: ["1062.5 Hz", "944.4 Hz", "1058.8 Hz", "1100 Hz"],
      ans: 0,
      sol: "By Doppler's effect for approaching source: f' = f [v / (v − v_s)] = 1000 × [340 / (340 − 20)] = 1000 × (340 / 320) = 1062.5 Hz."
    },
    {
      id: 33, exam: "JEE Advanced", unit: "Optics & Waves", year: "JEE Adv PYQ",
      q: "A thin prism of refracting angle 6° made of glass of refractive index 1.5 is combined with another thin prism of refractive index 1.6 to produce dispersion without deviation. The angle of the second prism is:",
      opts: ["5°", "6°", "4.5°", "7.2°"],
      ans: 0,
      sol: "For zero net deviation: δ₁ + δ₂ = 0 ⇒ (μ₁ − 1)A₁ = (μ₂ − 1)A₂ ⇒ (1.5 − 1) × 6° = (1.6 − 1) × A₂ ⇒ 3° = 0.6 A₂ ⇒ A₂ = 5°."
    },
    {
      id: 34, exam: "JEE Main", unit: "Modern Physics", year: "JEE Main PYQ",
      q: "According to Bohr's model, the radius of the 3rd stationary orbit of a singly ionized Helium atom (He⁺, Z = 2) is:",
      opts: ["0.529 Å", "2.38 Å", "4.76 Å", "1.59 Å"],
      ans: 1,
      sol: "Bohr radius r_n = 0.529 × (n² / Z) Å. For n = 3 and Z = 2 (He⁺), r₃ = 0.529 × (9 / 2) = 0.529 × 4.5 ≈ 2.38 Å."
    },
    {
      id: 35, exam: "NEET", unit: "Modern Physics", year: "NEET PYQ",
      q: "The binding energy per nucleon of Deuteron (²H) and Helium nucleus (⁴He) are 1.1 MeV and 7.0 MeV respectively. When two deuterons fuse to form a helium nucleus, the energy released is:",
      opts: ["23.6 MeV", "26.8 MeV", "19.2 MeV", "13.6 MeV"],
      ans: 0,
      sol: "Initial total BE = 2 × (2 × 1.1) = 4.4 MeV. Final BE of ⁴He = 4 × 7.0 = 28.0 MeV. Energy released Q = BE_final − BE_initial = 28.0 − 4.4 = 23.6 MeV."
    },
    {
      id: 36, exam: "JEE Main", unit: "Modern Physics", year: "JEE Main PYQ",
      q: "In an unbiased p-n junction, holes diffuse from the p-region to n-region because:",
      opts: ["Free electrons in n-region attract them", "They move across due to potential difference", "Hole concentration in p-region is higher than in n-region", "All of the above"],
      ans: 2,
      sol: "Diffusion current in an unbiased p-n junction is driven purely by the concentration gradient—hole concentration is much higher on the p-side than on the n-side."
    }
  ];

  var SOLVED_KEY = "pa_solved_pyqs_v1";
  var BOOKMARK_KEY = "pa_bookmarked_pyqs_v1";
  var solvedMap = JSON.parse(localStorage.getItem(SOLVED_KEY) || "{}");
  var bookmarkMap = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "{}");

  function el(t, css, txt) {
    var n = document.createElement(t);
    if (css) n.style.cssText = css;
    if (txt !== undefined) n.textContent = txt;
    return n;
  }

  function buildArena() {
    var pracSec = document.getElementById("practice");
    if (!pracSec || document.getElementById("paQuantumPyqArena")) return;

    var arena = el("div", "margin-top:32px;padding:26px;border-radius:22px;background:radial-gradient(circle at top right,#1b1438,#090e1a 65%);border:1px solid rgba(168,85,247,0.45);box-shadow:0 24px 60px rgba(0,0,0,0.55);position:relative;overflow:hidden;");
    arena.id = "paQuantumPyqArena";
    arena.className = "wrap";

    // Header + Live Scoreboard & Accuracy
    var header = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid rgba(255,255,255,0.08);");
    var hLeft = el("div");
    var tag = el("div", "font:700 11px DM Mono,monospace;color:#38bdf8;letter-spacing:1.4px;text-transform:uppercase;", "⚛️ QUANTUM PHYSICS PYQ ARENA • JEE & NEET");
    var title = el("h3", "margin:4px 0 0 0;font:800 24px Manrope,sans-serif;color:#fff;", "Solve 36 High-Yield Past Year Questions (+20 XP / Q)");
    hLeft.appendChild(tag);
    hLeft.appendChild(title);

    var statsPill = el("div", "display:flex;gap:10px;align-items:center;flex-wrap:wrap;");
    var scoreBadge = el("div", "padding:9px 15px;border-radius:12px;background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.4);font:700 12px DM Mono,monospace;color:#4ade80;");
    statsPill.appendChild(scoreBadge);
    header.appendChild(hLeft);
    header.appendChild(statsPill);

    // Filters + Search + Saved Only Bar
    var filterBar = el("div", "display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;align-items:center;");

    var searchBox = el("input", "padding:9px 14px;border-radius:10px;background:#0d1424;border:1px solid #334155;color:#fff;font:500 12.5px DM Sans,sans-serif;min-width:210px;flex:1;");
    searchBox.type = "text";
    searchBox.placeholder = "🔍 Search topic (e.g. Carnot, YDSE, Bohr, Zener)...";

    var examSel = el("select", "padding:9px 14px;border-radius:10px;background:#0d1424;border:1px solid #334155;color:#fff;font:600 12px DM Sans,sans-serif;cursor:pointer;");
    ["All Exams (36 PYQs)", "JEE Main", "JEE Advanced", "NEET"].forEach(function (x) {
      var o = el("option", "", x); o.value = x; examSel.appendChild(o);
    });

    var unitSel = el("select", "padding:9px 14px;border-radius:10px;background:#0d1424;border:1px solid #334155;color:#fff;font:600 12px DM Sans,sans-serif;cursor:pointer;");
    ["All Physics Units", "Mechanics", "Thermal Physics", "Electrodynamics", "Optics & Waves", "Modern Physics"].forEach(function (u) {
      var o = el("option", "", u); o.value = u; unitSel.appendChild(o);
    });

    var savedOnly = false;
    var savedBtn = el("button", "padding:9px 14px;border-radius:10px;background:rgba(250,204,21,0.1);border:1px solid rgba(250,204,21,0.35);color:#fde047;font:700 12px DM Sans,sans-serif;cursor:pointer;", "☆ Saved PYQs (0)");
    savedBtn.type = "button";

    var resetBtn = el("button", "padding:9px 14px;border-radius:10px;background:rgba(244,63,94,0.12);border:1px solid rgba(244,63,94,0.35);color:#fda4af;font:700 12px DM Sans,sans-serif;cursor:pointer;", "↺ Reset");
    resetBtn.type = "button";
    resetBtn.onclick = function () {
      solvedMap = {};
      localStorage.setItem(SOLVED_KEY, JSON.stringify(solvedMap));
      updateScore();
      renderCards();
    };

    filterBar.appendChild(searchBox);
    filterBar.appendChild(examSel);
    filterBar.appendChild(unitSel);
    filterBar.appendChild(savedBtn);
    filterBar.appendChild(resetBtn);

    var qContainer = el("div", "display:grid;grid-template-columns:1fr;gap:18px;");

    function updateScore() {
      var keys = Object.keys(solvedMap);
      var correctCount = keys.filter(function (k) { return solvedMap[k].correct; }).length;
      var acc = keys.length > 0 ? Math.round((correctCount / keys.length) * 100) : 100;
      scoreBadge.textContent = "✓ Solved: " + correctCount + "/" + PYQ_BANK.length + "  |  Accuracy: " + acc + "%  |  +" + (correctCount * 20) + " XP";
      var bmCount = Object.keys(bookmarkMap).filter(function (k) { return bookmarkMap[k]; }).length;
      savedBtn.textContent = (savedOnly ? "★ Showing Saved (" : "☆ Saved PYQs (") + bmCount + ")";
    }

    savedBtn.onclick = function () {
      savedOnly = !savedOnly;
      savedBtn.style.background = savedOnly ? "rgba(250,204,21,0.28)" : "rgba(250,204,21,0.1)";
      updateScore();
      renderCards();
    };

    function renderCards() {
      var ex = examSel.value;
      var un = unitSel.value;
      var query = searchBox.value.trim().toLowerCase();
      qContainer.innerHTML = "";
      var shown = 0;

      PYQ_BANK.forEach(function (item, idx) {
        if (ex !== "All Exams (36 PYQs)" && item.exam !== ex) return;
        if (un !== "All Physics Units" && item.unit !== un) return;
        if (savedOnly && !bookmarkMap[item.id]) return;
        if (query && item.q.toLowerCase().indexOf(query) === -1 && item.sol.toLowerCase().indexOf(query) === -1 && item.unit.toLowerCase().indexOf(query) === -1) return;

        shown++;
        var prev = solvedMap[item.id];
        var isBm = !!bookmarkMap[item.id];
        var card = el("div", "padding:20px;border-radius:16px;background:linear-gradient(145deg,rgba(17,25,45,0.92),rgba(10,15,28,0.96));border:1px solid " + (prev ? (prev.correct ? "#22c55e" : "#ef4444") : "#1e293b") + ";transition:0.2s;");

        var metaRow = el("div", "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;");
        var badgeColor = item.exam === "JEE Advanced" ? "#f43f5e" : (item.exam === "JEE Main" ? "#38bdf8" : "#34d399");
        metaRow.appendChild(el("span", "padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.06);border:1px solid " + badgeColor + ";color:" + badgeColor + ";font:700 10px DM Mono,monospace;", item.exam + " • " + item.unit));

        var rightMeta = el("div", "display:flex;align-items:center;gap:8px;");
        var bmBtn = el("button", "padding:3px 9px;border-radius:999px;background:" + (isBm ? "rgba(250,204,21,0.22)" : "rgba(255,255,255,0.05)") + ";border:1px solid " + (isBm ? "#facc15" : "#334155") + ";color:" + (isBm ? "#fde047" : "#94a3b8") + ";font:700 10.5px DM Sans,sans-serif;cursor:pointer;", isBm ? "★ Saved" : "☆ Save");
        bmBtn.type = "button";
        bmBtn.onclick = function () {
          if (bookmarkMap[item.id]) delete bookmarkMap[item.id];
          else bookmarkMap[item.id] = true;
          localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarkMap));
          updateScore();
          renderCards();
        };

        rightMeta.appendChild(bmBtn);
        rightMeta.appendChild(el("span", "font:700 11px DM Mono,monospace;color:" + (prev && prev.correct ? "#4ade80" : "#94a3b8") + ";", prev && prev.correct ? "✓ +20 XP" : "Q" + (idx + 1) + " • +20 XP"));
        metaRow.appendChild(rightMeta);

        var qText = el("div", "font:600 15px Manrope,sans-serif;color:#f8fafc;line-height:1.65;margin-bottom:14px;letter-spacing:0.1px;", item.q);
        var optsGrid = el("div", "display:grid;grid-template-columns:" + (window.innerWidth < 680 ? "1fr" : "1fr 1fr") + ";gap:10px;");

        var solBox = el("div", "display:" + (prev ? "block" : "none") + ";margin-top:14px;padding:14px 16px;border-radius:12px;background:rgba(56,189,248,0.08);border-left:4px solid #38bdf8;font:500 13px DM Sans,sans-serif;color:#e0f2fe;line-height:1.6;");
        solBox.textContent = "💡 Step-by-Step Physics Solution: " + item.sol;

        var labels = ["(A) ", "(B) ", "(C) ", "(D) "];
        item.opts.forEach(function (optText, oIdx) {
          var bg = "#0c1322", brd = "#293548", col = "#e2e8f0";
          if (prev) {
            if (oIdx === item.ans) { bg = "rgba(34,197,94,0.18)"; brd = "#22c55e"; col = "#86efac"; }
            else if (oIdx === prev.chosen && !prev.correct) { bg = "rgba(239,68,68,0.18)"; brd = "#ef4444"; col = "#fca5a5"; }
          }
          var optBtn = el("button", "text-align:left;padding:12px 14px;border-radius:10px;background:" + bg + ";border:1px solid " + brd + ";color:" + col + ";font:600 13px DM Mono,monospace;cursor:pointer;transition:0.15s;", labels[oIdx] + optText);
          optBtn.type = "button";
          optBtn.onclick = function () {
            if (solvedMap[item.id]) return;
            var isRight = (oIdx === item.ans);
            solvedMap[item.id] = { chosen: oIdx, correct: isRight };
            localStorage.setItem(SOLVED_KEY, JSON.stringify(solvedMap));
            if (isRight) {
              var u = JSON.parse(localStorage.getItem("pa_super_pro_v6") || "null");
              if (u) { u.xp = (u.xp || 200) + 20; localStorage.setItem("pa_super_pro_v6", JSON.stringify(u)); }
              if (typeof window.syncProfileToCloud === "function") window.syncProfileToCloud();
              if (typeof toast === "function") toast("Correct! +20 XP added & synced!");
            } else {
              if (typeof toast === "function") toast("Check the step-by-step physics explanation below!");
            }
            updateScore();
            renderCards();
          };
          optsGrid.appendChild(optBtn);
        });

        card.appendChild(metaRow);
        card.appendChild(qText);
        card.appendChild(optsGrid);
        card.appendChild(solBox);
        qContainer.appendChild(card);
      });

      if (shown === 0) {
        qContainer.appendChild(el("div", "padding:28px;text-align:center;color:#94a3b8;font:600 14px DM Sans,sans-serif;", "No matching PYQs found. Try clearing your search or filters!"));
      }
    }

    searchBox.oninput = renderCards;
    examSel.onchange = renderCards;
    unitSel.onchange = renderCards;

    arena.appendChild(header);
    arena.appendChild(filterBar);
    arena.appendChild(qContainer);
    pracSec.appendChild(arena);

    updateScore();
    renderCards();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", buildArena);
  else setTimeout(buildArena, 500);
})();
