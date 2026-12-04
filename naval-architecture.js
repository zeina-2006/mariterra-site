
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // -------------------------------------------------------
  // PAGE INITIALIZATION
  // -------------------------------------------------------

  const loader = $("#pageLoader");

  window.addEventListener("load", () => {
    window.setTimeout(() => loader?.classList.add("loaded"), 450);
  });

  // Fallback if the load event was already dispatched.
  window.setTimeout(() => loader?.classList.add("loaded"), 2200);

  // -------------------------------------------------------
  // IMAGE FALLBACKS
  // The original image filenames remain unchanged.
  // -------------------------------------------------------

  function activateFallback(img) {
    if (!img || img.dataset.fallbackActive === "true") return;

    img.dataset.fallbackActive = "true";
    img.style.display = "none";

    const fallback = img.parentElement?.querySelector(".image-fallback");
    if (fallback) fallback.classList.add("is-visible");
  }

  $$("img[data-fallback]").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      activateFallback(img);
    }

    img.addEventListener("error", () => activateFallback(img), { once: true });
  });

  // -------------------------------------------------------
  // MOBILE NAVIGATION
  // -------------------------------------------------------

  const mobileToggle = $("#mobileMenuToggle");
  const mainNav = $(".main-nav");

  mobileToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("is-open");
      mobileToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // -------------------------------------------------------
  // UNIT CONTENT DATABASE
  // Every unit has a dedicated technical focus.
  // -------------------------------------------------------

  const units = [
    {
      id: 1,
      title: "Ship Design & Naval Architecture Fundamentals",
      domain: "design",
      tag: "DESIGN FOUNDATIONS",
      summary: "Design requirements, ship types, design spirals, constraints and the integrated naval architecture process.",
      overview: "Naval architecture applies engineering science to the design, construction and lifecycle performance of marine vehicles. A ship must satisfy a defined mission while meeting safety, structural, stability, operational, environmental and economic requirements.",
      theory: "The design process begins with mission definition: cargo or passenger capacity, route, speed, endurance, draft restrictions, environmental conditions, autonomy and regulatory framework. These requirements become measurable design criteria. Concept design estimates principal dimensions, displacement, installed power and arrangement. Preliminary design refines hull form, stability, resistance, propulsion and structure. Detailed design produces verified construction information.",
      components: ["Mission profile and design basis", "Principal dimensions and displacement estimate", "Hull form and hydrostatic characteristics", "Propulsion and powering requirements", "Structural arrangement and scantlings", "General arrangement and subdivision", "Regulatory, class and operational constraints"],
      operation: "The design spiral is iterative rather than strictly linear. A change in payload can alter displacement and draft; this may require a different hull form, more propulsion power, revised structural scantlings and a new stability assessment. Each design iteration should document assumptions, version changes and verification status.",
      engineering: "Establish a design basis before selecting dimensions. Separate mandatory requirements from owner preferences and preliminary assumptions. Maintain traceability between each requirement, the design feature intended to satisfy it and the analysis used to verify it.",
      risks: "Common design errors include treating preliminary estimates as approved particulars, overlooking lightship growth, underestimating margins, using inconsistent loading conditions and optimizing one performance metric while degrading another.",
      safety: "The applicable statutory and class requirements depend on vessel type, size, service, flag, construction date and design basis. Verify applicability with the relevant Administration and classification society; do not assume one code covers every ship.",
      case: "A coastal cargo vessel is required to carry a specified payload through a shallow-draft route. Increasing beam may recover displacement capacity without increasing draft, but can affect resistance, stability, port access and structural weight. The design team must compare the complete consequences rather than choosing beam from capacity alone.",
      equation: "Δ = ρ ∇",
      symbols: "Δ = displacement mass (tonnes when ρ is t/m³ and ∇ is m³); ρ = water density (t/m³); ∇ = displaced underwater volume (m³).",
      example: "If the underwater volume is 8,000 m³ and the assumed water density is 1.025 t/m³, the displacement mass is Δ = 1.025 × 8,000 = 8,200 tonnes. This is a hydrostatic relationship, not a substitute for determining the actual hull volume.",
      diagram: "A practical design workflow connects mission requirements to concept dimensions, hull geometry, hydrostatics, stability, resistance, powering, structure, arrangement, regulatory verification and trials.",
      references: "Rawson & Tupper, Basic Ship Theory; SNAME, Principles of Naval Architecture; IMO conventions and codes applicable to the vessel; applicable class rules."
    },
    {
      id: 2,
      title: "Principal Dimensions & Hull Geometry",
      domain: "design",
      tag: "DIMENSIONS & FORM",
      summary: "Length, beam, depth, draft, displacement, dimensional ratios and the geometry of the underwater body.",
      overview: "Principal dimensions establish the geometric envelope of a vessel. They influence capacity, draft, stability, resistance, structural proportions, port compatibility and construction cost.",
      theory: "Common dimensions include length overall (LOA), length between perpendiculars (Lpp), length on waterline (LWL), moulded beam (B), moulded depth (D) and draft (T). Their exact reference definitions must follow the applicable design convention. Ratios such as L/B, B/T and L/D help compare hull proportions but are not universal design limits.",
      components: ["LOA: overall extremity-to-extremity length", "Lpp: length between defined perpendiculars", "LWL: length at the specified waterline", "B: beam measured to the defined moulded or extreme reference", "D: moulded depth", "T: draft at the stated loading condition"],
      operation: "Dimensions are selected through an iterative balance of payload, route restrictions, port limitations, stability, powering, structural feasibility and owner requirements. The same numerical beam can have different implications for different hull forms and loading conditions.",
      engineering: "Always identify the reference convention used for each dimension. Do not substitute LOA for Lpp in a coefficient or empirical relation unless that relation explicitly permits it. Record the waterline and loading condition associated with draft.",
      risks: "Mixing moulded and extreme dimensions, using inconsistent perpendicular definitions, confusing depth with draft, or applying empirical ratios outside their intended vessel family can produce misleading comparisons.",
      safety: "Draft and load-line limitations are operational constraints, not merely geometric preferences. The approved loading manual and applicable load-line requirements govern permissible loading conditions.",
      case: "A ship must pass a route with a maximum permitted draft. Increasing beam might allow the target displacement at a lower draft, but could create a beam restriction at a lock or berth. Both constraints must be checked together.",
      equation: "L/B = length-to-beam ratio",
      symbols: "L = the length definition specified by the design method (m); B = the corresponding beam definition (m). Both must use consistent conventions.",
      example: "For a selected Lpp of 120 m and moulded beam of 20 m, Lpp/B = 120/20 = 6.0. This is a geometric descriptor, not by itself proof that the hull is efficient or stable.",
      diagram: "A dimensioned profile and body plan should identify the reference perpendiculars, baseline, design waterline, maximum beam, moulded depth and draft marks.",
      references: "Rawson & Tupper, Basic Ship Theory; SNAME, Principles of Naval Architecture; applicable classification and load-line requirements."
    },
    {
      id: 3,
      title: "Lines Plan & Hull Surface Modeling",
      domain: "design",
      tag: "HULL GEOMETRY",
      summary: "Profile plan, body plan, half-breadth plan, offsets, fair curves and surface continuity.",
      overview: "A lines plan is a geometric description of the vessel's hull. It communicates the three-dimensional form through orthogonal projections and provides the basis for hydrostatic calculations, construction development and digital modeling.",
      theory: "The traditional lines plan contains the body plan, sheer or profile plan and half-breadth plan. Waterlines, buttocks and stations intersect the hull surface. Their intersections must form fair curves. Offsets record distances from defined reference planes and can be used to reconstruct the surface.",
      components: ["Stations and transverse sections", "Waterlines and horizontal sections", "Buttock lines and longitudinal sections", "Sheer profile and stem/stern geometry", "Baseline, centerline and reference planes", "Offsets table and surface control points"],
      operation: "A designer establishes control sections and develops curves through the intended hull form. Surface modeling then checks fairness, curvature, symmetry where appropriate and continuity between regions. The surface must remain consistent with the design waterlines and principal dimensions.",
      engineering: "Use consistent coordinate systems and units. Inspect curvature plots and section intersections, not only a shaded 3D rendering. A visually attractive surface may still contain unfair regions or unintended geometric discontinuities.",
      risks: "Poor fairness can create local flow disturbances, fabrication problems or errors in calculated hydrostatic properties. A distorted coordinate transformation can also create incorrect offsets.",
      safety: "Design geometry must be checked against structural, access, stability and regulatory constraints before it is treated as a production surface.",
      case: "A bulbous bow is introduced to improve performance at a target operating condition. Its geometry must be faired into the forward body and assessed across the intended loading and speed range; a bulb is not automatically beneficial at all conditions.",
      equation: "x = x(s, t),   y = y(s, t),   z = z(s, t)",
      symbols: "x, y, z = spatial coordinates (m); s and t = surface parameters. A CAD surface uses a defined parameterization and coordinate convention.",
      example: "If a station offset table gives half-breadths at several heights, the full symmetric section can be reconstructed by mirroring the half-breadths about the centerline, provided the vessel geometry is symmetric at that station.",
      diagram: "The body plan shows transverse sections, the half-breadth plan shows waterlines, and the profile plan shows buttocks and the sheer line. Together they describe the hull in three orthogonal views.",
      references: "Rawson & Tupper, Basic Ship Theory; SNAME, Principles of Naval Architecture; relevant ship design CAD documentation."
    },
    {
      id: 4,
      title: "Hull Form Design & Optimization",
      domain: "design",
      tag: "FORM OPTIMIZATION",
      summary: "Form coefficients, fullness distribution, bow and stern design, payload and resistance trade-offs.",
      overview: "Hull form design shapes the underwater body to meet capacity, resistance, stability, maneuverability, seakeeping and construction objectives.",
      theory: "The block coefficient Cb compares displaced volume with the enclosing L × B × T block. Midship coefficient Cm describes the fullness of the maximum transverse section. Prismatic coefficient Cp relates displaced volume to the product of maximum section area and waterline length under a stated convention. These coefficients describe different aspects of hull fullness.",
      components: ["Entrance and run", "Forebody and afterbody", "Bulbous bow where appropriate", "Transom and stern configuration", "Waterline and sectional area distribution", "Block, midship and prismatic coefficients"],
      operation: "Optimization varies hull parameters and evaluates their effect on resistance, displacement, stability and operational conditions. Model tests, CFD and empirical methods can support the process, but their validity depends on assumptions, scale effects and validation.",
      engineering: "Optimize for the actual mission profile, not a single idealized speed. Consider ballast and loaded conditions, draft changes, propeller inflow, appendages, fouling allowance and realistic sea states.",
      risks: "A hull optimized only for calm-water resistance may perform poorly in waves or at off-design loading. A high fullness coefficient does not independently indicate good design.",
      safety: "The final hull must meet intact and damage stability requirements, structural standards, load-line constraints and operational limitations relevant to the vessel.",
      case: "A displacement cargo vessel has a broad speed range. A form with low resistance at the maximum design speed may not minimize fuel use across the vessel's real operating profile. A weighted mission analysis is more appropriate.",
      equation: "Cb = ∇ / (L × B × T)",
      symbols: "Cb = block coefficient (dimensionless); ∇ = displaced volume (m³); L = stated waterline or reference length (m); B = stated beam (m); T = draft at the same condition (m).",
      example: "For ∇ = 9,800 m³, L = 140 m, B = 22 m and T = 8 m: Cb = 9,800 / (140 × 22 × 8) = 0.398. This illustrative result depends on using mutually consistent dimensions and the correct displaced volume.",
      diagram: "Compare sectional area curves along the vessel length. Their distribution helps explain forebody entrance, midbody fullness and afterbody run.",
      references: "Rawson & Tupper, Basic Ship Theory; Larsson et al., Ship Resistance and Flow; ITTC recommended procedures."
    },
    {
      id: 5,
      title: "Hydrostatics & Buoyancy",
      domain: "hydro",
      tag: "HYDROSTATIC SCIENCE",
      summary: "Archimedes' principle, displacement, centers of gravity and buoyancy, waterplanes and hydrostatic particulars.",
      overview: "Hydrostatics describes a floating vessel in static equilibrium. The underwater hull volume determines buoyancy, while the vessel's mass and center of gravity determine the gravitational force and its line of action.",
      theory: "For a floating vessel in equilibrium, the buoyant force balances the vessel's weight. The buoyant force acts vertically upward through the center of buoyancy B, the centroid of displaced volume. The weight acts vertically downward through the center of gravity G. Hydrostatic calculations determine displacement, KB, BM, KM, waterplane area and other particulars for a specified geometry and draft.",
      components: ["Displacement volume and displacement mass", "Center of buoyancy KB", "Waterplane area Aw", "Transverse and longitudinal metacentric radii", "Center of gravity KG", "Hydrostatic curves and tables"],
      operation: "For each draft and trim condition, the submerged hull volume is integrated from the hull geometry. Its centroid gives the center of buoyancy. The waterplane inertia and displaced volume contribute to metacentric calculations.",
      engineering: "Use the actual hull surface and correct water density. Hydrostatic particulars vary with draft and trim. A simple L × B × T × Cb approximation is only a preliminary estimate.",
      risks: "Using an incorrect density, inconsistent reference origin, wrong waterline or an assumed block coefficient can materially distort results. Never treat a rough calculator output as approved loading data.",
      safety: "Hydrostatic data underpin loading and stability decisions. Use approved stability information and the correct loading condition for operational decisions.",
      case: "A vessel changes from seawater to freshwater. At unchanged displacement, the lower density requires a greater displaced volume, so the vessel's draft increases. The actual increase depends on waterplane characteristics.",
      equation: "FB = ρ g ∇",
      symbols: "FB = buoyant force (N); ρ = water density (kg/m³); g = gravitational acceleration (m/s²); ∇ = displaced volume (m³).",
      example: "For ρ = 1,025 kg/m³ and ∇ = 5,000 m³, FB = 1,025 × 9.81 × 5,000 = 50,276,250 N approximately. In equilibrium, vessel weight must balance this buoyant force.",
      diagram: "A floating body diagram identifies the waterline, submerged volume, center of buoyancy B, center of gravity G and vertical buoyancy and weight forces.",
      references: "Rawson & Tupper, Basic Ship Theory; SNAME, Principles of Naval Architecture; IMO 2008 Intact Stability Code where applicable."
    },
    {
      id: 6,
      title: "Initial & Large-Angle Stability",
      domain: "hydro",
      tag: "STABILITY",
      summary: "GM, metacenter, righting lever GZ, stability curves, free-surface effect and large-angle behavior.",
      overview: "Stability concerns the ability of a vessel to develop restoring behavior after being displaced from its equilibrium orientation. Initial stability and large-angle stability require different treatment.",
      theory: "For small angles of heel, the metacentric height GM is a useful measure of initial stability. The initial righting lever is approximately GZ ≈ GM sin φ under the small-angle assumptions and an appropriate upright equilibrium. At larger angles, the actual righting-arm curve must be derived from geometry and the vessel's center of gravity; the small-angle approximation is not a general law.",
      components: ["Center of gravity G", "Center of buoyancy B", "Transverse metacenter M", "Initial GM", "Righting lever GZ curve", "Downflooding angle and range of stability", "Free-surface correction"],
      operation: "A stability assessment evaluates righting arms over a range of heel angles, the positive stability range, maximum righting lever, area under the GZ curve and relevant downflooding limits. Applicable criteria depend on vessel category and statutory context.",
      engineering: "The center of gravity must reflect the actual loading condition. Free surfaces in partially filled tanks can reduce effective stability. Weight shifts, suspended loads, icing and cargo movement may alter the assessment.",
      risks: "A high initial GM is not automatically desirable: excessive stiffness can produce rapid, uncomfortable motions and high dynamic loads. A positive initial GM alone does not establish adequate large-angle stability.",
      safety: "Follow the approved stability booklet, loading computer limitations and applicable IMO/class criteria. Do not infer safe loading from a single GM number.",
      case: "A vessel loads a slack tank. The liquid surface shifts as the ship heels, producing a virtual rise in G and reducing effective GM. The loading condition must account for the free-surface correction.",
      equation: "GM = KB + BM − KG;   GZ ≈ GM sin φ (small angles)",
      symbols: "KB = keel to center of buoyancy; BM = metacentric radius; KG = keel to center of gravity; GM = metacentric height; φ = heel angle. All vertical distances use the same datum.",
      example: "If KB = 3.2 m, BM = 1.8 m and KG = 4.1 m, then GM = 3.2 + 1.8 − 4.1 = 0.9 m. This indicates positive initial GM for that assumed condition, but the full GZ curve and required criteria still need assessment.",
      diagram: "A transverse section illustrates the shift of B as the vessel heels, the metacenter M near upright and the separation between the lines of action of weight and buoyancy.",
      references: "IMO 2008 Intact Stability Code; Rawson & Tupper, Basic Ship Theory; approved vessel stability documentation."
    },
    {
      id: 7,
      title: "Trim, List & Loading Conditions",
      domain: "hydro",
      tag: "LOADING ANALYSIS",
      summary: "Longitudinal equilibrium, trim moments, LCF, MCT, TPC and loading-condition verification.",
      overview: "Trim is the difference between forward and aft drafts. List is a persistent inclination to port or starboard. Both can result from weight distribution, tank states, cargo loading and changes in buoyancy.",
      theory: "A longitudinal weight moment shifts the vessel's center of gravity and changes trim. Hydrostatic quantities such as LCF, MCT 1 cm and TPC help estimate draft changes for small condition changes around a defined reference condition.",
      components: ["Forward and aft draft marks", "Longitudinal center of gravity LCG", "Longitudinal center of flotation LCF", "Moment to change trim one centimetre MCT 1 cm", "Tonnes per centimetre immersion TPC", "Tank and cargo weight moments"],
      operation: "The loading calculation records each weight, its longitudinal and vertical position, and its effect on displacement, trim and stability. Final drafts and tank states are checked against approved loading data.",
      engineering: "The approximation TPC = ρ Aw / 100 is valid when ρ is in t/m³ and waterplane area Aw is in m². MCT and LCF are condition-dependent. For significant changes, use hydrostatic calculations rather than extrapolating a local linear estimate.",
      risks: "Unrecorded ballast transfers, incorrect cargo positions, inaccurate tank soundings and unaccounted consumables can cause differences between calculated and observed drafts.",
      safety: "Respect maximum drafts, load line, shear force and bending moment limits, stability criteria and cargo securing requirements.",
      case: "A heavy component is moved aft. The longitudinal moment changes and the vessel trims by the stern. The response depends on the vessel's MCT and the component's longitudinal shift relative to the LCF.",
      equation: "Trimming moment = w × d",
      symbols: "w = shifted weight (tonnes); d = longitudinal shift (m); trimming moment is in tonne-metres. The resulting trim estimate requires the appropriate MCT and reference convention.",
      example: "A 40-tonne load shifts 12 m aft. The moment is 40 × 12 = 480 tonne-metres aft. To estimate trim change, divide by the applicable MCT in tonne-metres per centimetre, using the correct sign convention.",
      diagram: "A profile drawing shows forward and aft drafts, LCF, LCG, the direction of a shifted weight and the resulting change in trim.",
      references: "Rawson & Tupper, Basic Ship Theory; vessel loading manual; approved stability booklet and loading computer guidance."
    },
    {
      id: 8,
      title: "Ship Resistance & Hydrodynamics",
      domain: "performance",
      tag: "RESISTANCE",
      summary: "Viscous and wave-making resistance, Reynolds and Froude numbers, model testing and powering implications.",
      overview: "Ship resistance is the force opposing a vessel's motion through water. Understanding resistance is essential for speed prediction, propulsion selection and fuel-performance evaluation.",
      theory: "Resistance includes viscous effects, wave-making effects and other contributions such as appendage and air resistance. The relative importance varies with hull form, speed, draft, roughness and operating condition. Reynolds number characterizes viscous-flow scaling; Froude number relates speed to gravitational wave effects.",
      components: ["Frictional resistance", "Viscous pressure resistance", "Wave-making resistance", "Appendage resistance", "Air resistance", "Correlation and model-ship extrapolation"],
      operation: "Resistance can be estimated using validated empirical methods, computational fluid dynamics or towing-tank experiments. Model results require careful extrapolation to full scale and appropriate correlation allowances.",
      engineering: "Use a consistent reference length and speed. Reynolds and Froude similarity cannot generally both be satisfied in a conventional model test. Scale effects and surface roughness must be treated explicitly.",
      risks: "Treating a single model-test curve as universal, ignoring appendages, using an unsuitable turbulence model or neglecting fouling can create misleading full-scale performance predictions.",
      safety: "Resistance prediction informs power margins and operating performance, but safe speed decisions also depend on weather, visibility, traffic, machinery condition and vessel-specific limits.",
      case: "A ship experiences higher fuel use after prolonged operation. Possible causes include hull fouling, propeller condition, weather, loading changes and machinery deterioration. A fair comparison requires normalized operating data.",
      equation: "Fn = V / √(gL)",
      symbols: "Fn = Froude number (dimensionless); V = vessel speed (m/s); g = gravitational acceleration (m/s²); L = stated reference length (m).",
      example: "For V = 7 m/s, L = 100 m and g = 9.81 m/s²: Fn = 7 / √(981) ≈ 0.224. This dimensionless value helps characterize wave-related flow similarity.",
      diagram: "A resistance breakdown diagram separates frictional, pressure, wave, appendage and air contributions, while indicating the total resistance curve versus speed.",
      references: "Larsson et al., Ship Resistance and Flow; ITTC recommended procedures; Rawson & Tupper, Basic Ship Theory."
    },
    {
      id: 9,
      title: "Propulsion & Powering",
      domain: "performance",
      tag: "PROPULSION",
      summary: "Propeller interaction, delivered power, effective power, wake, thrust deduction and propulsion efficiency.",
      overview: "The powering process links hull resistance to propeller thrust and machinery output. A propulsion system must deliver the required service speed across the intended operating envelope.",
      theory: "Effective power is the product of total resistance and ship speed. Delivered power is defined at the propeller shaft boundary, while brake power is defined at the engine output boundary. Their relationship depends on transmission losses and propulsion efficiency definitions.",
      components: ["Hull resistance and effective power", "Propeller thrust and torque", "Wake fraction", "Thrust deduction fraction", "Open-water propeller characteristics", "Shafting and transmission", "Engine operating envelope"],
      operation: "Power prediction combines resistance, propeller characteristics and hull-propeller interaction. The propeller must be checked for cavitation, vibration, strength and engine matching at relevant loading and speed conditions.",
      engineering: "Clearly state each power boundary. ηD = PE/PD is a quasi-propulsive efficiency definition only when PE is effective power and PD is delivered power at the specified propeller shaft boundary. Do not mix brake, shaft and delivered power.",
      risks: "Poor propeller matching, insufficient margin, cavitation, fouling, incorrect wake estimates and off-design operation can reduce performance or damage equipment.",
      safety: "Propeller, shafting and machinery design must follow applicable class, machinery and occupational safety requirements. Personnel must never approach moving propulsion equipment.",
      case: "A vessel cannot reach design speed at the expected engine load. Investigation should compare measured speed, displacement, draft, weather, hull condition, propeller condition and actual shaft power before changing machinery settings.",
      equation: "PE = RT × V",
      symbols: "PE = effective power (W); RT = total resistance (N); V = ship speed (m/s). Unit conversion may be needed to express power in kW.",
      example: "If total resistance is 500 kN and speed is 6 m/s, PE = 500,000 × 6 = 3,000,000 W = 3,000 kW. Delivered and brake power will be higher, depending on the defined efficiencies and losses.",
      diagram: "The power chain runs from engine brake output through transmission and shafting to propeller delivered power, then through propulsive interaction to effective power.",
      references: "SNAME, Principles of Naval Architecture; ITTC recommended procedures; Larsson et al., Ship Resistance and Flow."
    },
    {
      id: 10,
      title: "Seakeeping & Ship Motions",
      domain: "performance",
      tag: "SEAKEEPING",
      summary: "Six-degree-of-freedom motions, wave encounter, response amplitude operators and operational limits.",
      overview: "Seakeeping evaluates how a vessel responds to waves and how motions affect safety, comfort, operability and structural loads.",
      theory: "A rigid vessel has six degrees of freedom: surge, sway, heave, roll, pitch and yaw. Wave-induced response depends on wave frequency, heading, speed, hull geometry, displacement distribution and damping. Response amplitude operators describe response per unit wave amplitude under defined assumptions.",
      components: ["Wave environment and spectrum", "Wave heading and encounter frequency", "Heave and pitch response", "Roll response and damping", "Slamming and green water", "Motion-related operability criteria"],
      operation: "Seakeeping analysis uses linear or nonlinear numerical methods, model testing and operational data. The selected method must match the question: motions, accelerations, slamming probability, deck wetness or structural loads.",
      engineering: "Encounter-frequency equations depend on the chosen sign convention and definition of wave direction. Always state whether the wave travels with or against the vessel and how heading angle is measured.",
      risks: "A single sea-state label does not fully describe the risk. Wave spectrum, direction, period, vessel speed and loading condition all influence response.",
      safety: "Operational restrictions must follow vessel procedures and the Master's judgment. Avoid interpreting a simplified motion model as a guaranteed safe operating envelope.",
      case: "A vessel experiences severe roll in beam seas. The response may be linked to wave encounter near a natural roll period, limited damping or loading-condition changes. A full assessment must use the actual vessel characteristics.",
      equation: "ωe = ω − kV cos μ",
      symbols: "ωe = encounter angular frequency; ω = wave angular frequency; k = wave number; V = vessel speed; μ = angle under the stated convention. This form assumes a defined direction convention; signs must be adjusted consistently.",
      example: "For deep-water waves, k and ω are related by the dispersion relation ω² = gk. A numerical encounter-frequency calculation must specify wave period, vessel speed and the direction convention before evaluating the result.",
      diagram: "The six-motion diagram labels surge, sway, heave, roll, pitch and yaw relative to the vessel's longitudinal, transverse and vertical axes.",
      references: "SNAME, Principles of Naval Architecture; ITTC seakeeping procedures; relevant vessel operational guidance."
    },
    {
      id: 11,
      title: "Structural Design & Strength",
      domain: "structure",
      tag: "STRUCTURAL ENGINEERING",
      summary: "Hull girder loads, bending, shear, local strength, buckling, fatigue and structural continuity.",
      overview: "Ship structures must withstand global and local loads throughout the vessel's design life. Structural design combines load assessment, material selection, scantling design, fatigue evaluation and classification verification.",
      theory: "The hull girder behaves broadly like a beam under longitudinal loading. Wave and still-water conditions produce vertical bending moments and shear forces. Local structure experiences pressure, impact, machinery and cargo loads. Buckling and fatigue are separate limit states that require appropriate assessment.",
      components: ["Keel, bottom and inner bottom", "Deck and side shell", "Longitudinal and transverse stiffeners", "Frames, floors and girders", "Bulkheads and structural continuity", "Welded joints and fatigue details"],
      operation: "Structural analysis begins with defined loading conditions and design loads. Global strength calculations establish hull-girder response. Local plate and stiffener checks evaluate stress, buckling and fatigue according to applicable rules and methods.",
      engineering: "Load combinations, corrosion additions, boundary conditions and material properties must match the applicable class rules. Avoid using an isolated stress result without understanding the model assumptions and failure mode.",
      risks: "Poor structural continuity, stress concentrations, inadequate buckling resistance, corrosion wastage and fatigue-sensitive weld details can cause structural failure.",
      safety: "Use approved structural drawings, inspection plans and repair procedures. Structural modifications require appropriate engineering review and class/flag approval where applicable.",
      case: "A crack appears near a deck opening. The investigation should consider stress concentration, local reinforcement, global hull-girder stress, fatigue history, fabrication quality and corrosion—not simply weld over the visible crack.",
      equation: "σ = M y / I",
      symbols: "σ = bending stress (Pa); M = bending moment (N·m); y = distance from neutral axis (m); I = second moment of area (m⁴). This is an idealized beam relation under its assumptions.",
      example: "For M = 2.0 × 10⁹ N·m, y = 5 m and I = 20 m⁴, σ = (2.0 × 10⁹ × 5) / 20 = 5.0 × 10⁸ Pa = 500 MPa. This illustrative value requires comparison with material strength, stress combinations and applicable design criteria.",
      diagram: "A longitudinal hull-girder sketch shows deck and bottom longitudinal stress regions under hogging and sagging, together with the neutral axis.",
      references: "IACS structural requirements and applicable Common Structural Rules; class rules; SNAME structural design references."
    },
    {
      id: 12,
      title: "Marine Materials & Corrosion",
      domain: "structure",
      tag: "MATERIALS",
      summary: "Marine steels, aluminium alloys, corrosion mechanisms, coatings, cathodic protection and inspection.",
      overview: "Material selection affects structural strength, weight, fabrication, fatigue, repairability and lifecycle cost. The marine environment accelerates several degradation mechanisms.",
      theory: "Marine structures may use shipbuilding steels, aluminium alloys, stainless steels, copper alloys and engineered non-metallic materials. Corrosion can be uniform, pitting, crevice, galvanic or microbiologically influenced. Material compatibility and environmental exposure must be considered together.",
      components: ["Material grade and mechanical properties", "Weldability and heat-affected zones", "Protective coating systems", "Sacrificial anodes", "Impressed-current cathodic protection", "Corrosion allowance and inspection"],
      operation: "Material selection starts from design loads, temperature, exposure, fabrication method and maintenance strategy. Coating condition, anode consumption and thickness measurements are monitored through inspection programs.",
      engineering: "Galvanic corrosion requires electrical connection and an electrolyte between dissimilar metals. Coating breakdown, local geometry and stagnant water can increase risk. Corrosion protection must be designed as a system.",
      risks: "Mixing incompatible metals, coating damage, poor drainage, trapped moisture and delayed inspection can accelerate material degradation.",
      safety: "Hot work, coating removal and confined-space inspection require formal risk assessment, permits and appropriate protective controls.",
      case: "A steel hull region is connected to a less noble metal fitting. In seawater, galvanic effects may accelerate corrosion of the less noble material unless the design controls electrical contact, material selection and protection.",
      equation: "Corrosion rate = K × Δm / (ρ A t)",
      symbols: "Δm = mass loss; ρ = material density; A = exposed area; t = exposure time; K = unit conversion factor. The chosen units determine K and the final rate units.",
      example: "A corrosion coupon loses 2 g over a known area and exposure period. The corrosion rate cannot be calculated responsibly until the coupon area, material density, time period and unit convention are specified.",
      diagram: "A marine corrosion protection schematic shows the steel hull, coating layer, sacrificial anode and seawater electrolyte.",
      references: "Applicable class corrosion protection rules; IMO and IACS material guidance; coating and cathodic-protection manufacturer technical documentation."
    },
    {
      id: 13,
      title: "General Arrangement",
      domain: "design",
      tag: "VESSEL ARRANGEMENT",
      summary: "Compartment layout, accommodation, machinery spaces, cargo spaces, access, escape and functional integration.",
      overview: "The general arrangement translates mission requirements and engineering systems into a functional spatial organization of the vessel.",
      theory: "A general arrangement drawing identifies major compartments, decks, machinery spaces, cargo areas, accommodation, access routes, escape paths and essential services. The arrangement must support the vessel's operation while respecting stability, structural, fire safety and damage-subdivision constraints.",
      components: ["Cargo and operational spaces", "Engine room and auxiliary spaces", "Accommodation and bridge", "Bulkheads and deck boundaries", "Access, ladders and escape routes", "Ventilation and service routing"],
      operation: "Arrangement development begins with functional zoning and major equipment envelopes. Designers reserve access and maintenance clearances, coordinate pipe and cable routes, and check interfaces with structure and safety systems.",
      engineering: "Consider weight distribution, vertical center of gravity, longitudinal balance, machinery removal routes, visibility, noise, vibration, fire zones and maintainability. A drawing that fits equipment geometrically may still be operationally impractical.",
      risks: "Congested routes, inaccessible valves, poor escape paths, insufficient headroom, conflicting pipe routes and late machinery changes are common integration problems.",
      safety: "Applicable SOLAS fire protection, escape, subdivision and access provisions must be checked for the actual ship category and design.",
      case: "A machinery component must be replaced during service. If the arrangement lacks a removal route or lifting access, a routine maintenance task may require extensive dismantling. Maintainability should be considered during design.",
      equation: "A = Σ Ai",
      symbols: "A = total allocated plan area (m²); Ai = individual compartment or functional-zone area (m²). This is an area-accounting identity, not a complete arrangement design criterion.",
      example: "A conceptual deck allocation reserves 120 m² for cargo support, 45 m² for accommodation and 35 m² for service spaces. Total allocated area is 200 m², before circulation, structure and other constraints are checked.",
      diagram: "A simplified plan view labels forward accommodation, bridge, cargo zones, machinery space, aft working deck and escape/access routes.",
      references: "IMO SOLAS provisions applicable to the vessel; class rules; shipyard arrangement standards and equipment maker installation requirements."
    },
    {
      id: 14,
      title: "Compartmentation & Subdivision",
      domain: "design",
      tag: "SUBDIVISION",
      summary: "Watertight boundaries, bulkhead arrangement, damage stability, permeability and flooding scenarios.",
      overview: "Subdivision divides a vessel into compartments to limit the consequences of flooding and support survivability after specified damage scenarios.",
      theory: "Subdivision design considers watertight boundaries, compartment volumes, permeability, openings, cross-flooding arrangements where applicable and the vessel's damage stability criteria. The effect of flooding depends on the location and extent of damage, compartment contents and communication paths.",
      components: ["Watertight bulkheads", "Deck boundaries", "Watertight doors and closures", "Compartment permeability", "Flooding boundaries", "Damage stability model"],
      operation: "The designer defines the required subdivision standard and evaluates damage cases. The model accounts for flooded spaces, progressive flooding paths, water levels and the resulting equilibrium or transient response.",
      engineering: "A watertight boundary is only effective when its penetrations, doors, ventilation openings and operating arrangements are properly designed and maintained. Subdivision must be integrated with machinery, cargo and access needs.",
      risks: "Uncontrolled openings, incorrect door status, undocumented modifications and unrecognized progressive flooding routes can undermine subdivision assumptions.",
      safety: "Follow the vessel's watertight integrity procedures and applicable statutory requirements. Never assume a compartment boundary is effective without checking its actual condition and approved configuration.",
      case: "A collision damages an outer compartment. The damage assessment considers the damaged volume, permeability, adjacent watertight boundaries and any opening that could allow progressive flooding.",
      equation: "Flooded volume ≈ Vc × μ",
      symbols: "Vc = compartment geometric volume (m³); μ = permeability fraction (dimensionless). This simplified expression estimates floodable volume only under the stated assumptions.",
      example: "A compartment has a geometric volume of 500 m³ and an assumed permeability of 0.85. The simplified floodable volume estimate is 425 m³. Actual damage-stability calculations require the approved flooding model and applicable criteria.",
      diagram: "A side-profile compartment diagram shows watertight bulkheads, compartment boundaries and a hypothetical damaged space.",
      references: "IMO SOLAS subdivision and damage stability provisions applicable to the ship; IMO damage stability guidance; class rules."
    },
    {
      id: 15,
      title: "Ship Design CAD & Digital Modeling",
      domain: "design",
      tag: "DIGITAL SHIP DESIGN",
      summary: "Parametric modeling, surface control, digital design reviews, model exchange and configuration management.",
      overview: "Digital ship design uses computer-aided design and engineering tools to create, analyze and coordinate vessel geometry and systems.",
      theory: "A digital model can contain hull surfaces, structural members, equipment, compartments, piping and cable routes. Parametric relationships allow controlled changes to dimensions and geometry. Different engineering tools may exchange geometry and metadata through neutral formats or dedicated interfaces.",
      components: ["Hull surface model", "Parametric dimensions and constraints", "Structural and outfit models", "Model coordination and clash checking", "Data exchange and revision control", "Analysis-ready geometry"],
      operation: "The workflow begins with a controlled coordinate system and model reference. Geometry is developed, checked, shared with engineering disciplines and revised through a documented change process. Analysis models should be verified against the design source.",
      engineering: "A visually detailed model is not automatically analysis-ready. Mesh quality, surface closure, coordinate references, model simplification and version consistency must be checked before engineering calculations.",
      risks: "Uncontrolled file versions, incorrect units, broken references, incompatible exports and duplicated geometry can cause design coordination errors.",
      safety: "Digital design information used for construction or operation must be reviewed, approved and configuration-controlled according to the project's quality system.",
      case: "A hull-form revision changes the forward body. The updated model must be propagated to hydrostatics, resistance, structural interfaces and arrangement reviews. Using an outdated geometry in one discipline can invalidate its results.",
      equation: "Model deviation = |xmodel − xreference|",
      symbols: "xmodel = measured model coordinate or parameter; xreference = approved reference value. The difference is evaluated using the project's tolerance and unit convention.",
      example: "A reference dimension is 25.000 m and the exported model measures 24.985 m. The absolute deviation is 0.015 m (15 mm). Whether this is acceptable depends on the specified tolerance and purpose of the model.",
      diagram: "The digital workflow connects requirements, master geometry, discipline models, analysis, coordination review, approved revisions and production deliverables.",
      references: "Ship design CAD vendor documentation; SNAME digital engineering resources; applicable shipyard configuration and quality procedures."
    },
    {
      id: 16,
      title: "Production Engineering",
      domain: "production",
      tag: "SHIPBUILDING",
      summary: "Production-oriented design, block construction, welding, assembly sequence, tolerances and quality control.",
      overview: "Production engineering translates the approved design into a practical shipbuilding process. It must consider fabrication sequence, access, material handling, welding, dimensional control and inspection.",
      theory: "Modern shipbuilding commonly divides the hull into panels, subassemblies and blocks. These are fabricated, outfitted and assembled in a planned sequence. Production engineering considers build strategy, block dimensions, lifting capacity, yard facilities and erection sequence.",
      components: ["Production drawings and nesting data", "Panel and block breakdown", "Welding procedures and qualifications", "Dimensional tolerances", "Material traceability", "Inspection and non-destructive testing"],
      operation: "The production plan sequences material preparation, cutting, forming, assembly, welding, inspection, coating, outfitting and erection. Feedback from production may require controlled design clarification or revision.",
      engineering: "Design for manufacturability reduces rework. Check welding access, distortion control, tolerances, lifting points, transport envelopes and the sequence of outfitting and closure.",
      risks: "Late design changes, poor fit-up, uncontrolled welding distortion, inadequate traceability and inaccessible inspection points can create costly defects.",
      safety: "Shipyard work requires risk assessment and controls for hot work, lifting, working at height, confined spaces, machinery and hazardous substances.",
      case: "A large machinery foundation is difficult to install after surrounding blocks are joined. Production planning should identify the installation sequence and preserve access before the surrounding structure is closed.",
      equation: "Production yield = accepted output / total inspected output",
      symbols: "Accepted output and total inspected output must use the same counting basis, such as units, weld length or inspected items.",
      example: "If 92 of 100 inspected fabricated components pass the defined acceptance criteria at first inspection, first-pass yield is 92%. This metric does not replace defect severity or rework analysis.",
      diagram: "A block construction sequence shows plate preparation, panel line, subassembly, block assembly, outfitting and hull erection.",
      references: "Applicable class construction rules; shipyard welding and quality procedures; IACS material and survey requirements."
    },
    {
      id: 17,
      title: "Design Validation & Sea Trials",
      domain: "production",
      tag: "VERIFICATION",
      summary: "Design reviews, model tests, acceptance trials, speed-power tests and performance verification.",
      overview: "Validation determines whether the vessel meets its intended mission and design requirements. Verification checks whether the design and construction meet specified criteria.",
      theory: "Verification and validation are related but distinct. Verification asks whether defined requirements and rules have been satisfied. Validation asks whether the vessel performs adequately for its intended use. Both require defined acceptance criteria and traceable evidence.",
      components: ["Design review and independent checking", "Model testing and numerical validation", "Construction surveys and inspections", "Harbour acceptance tests", "Sea trial measurement program", "Defect close-out and final documentation"],
      operation: "Trials are conducted under agreed conditions with calibrated instruments and documented procedures. Results are corrected or normalized where required to compare with contractual or design expectations.",
      engineering: "Record displacement, draft, trim, water depth, wind, waves, current, speed measurement method, machinery settings and instrument uncertainty. Trial conditions influence interpretation.",
      risks: "Comparing results from different environmental or loading conditions without correction can produce false conclusions. Poor instrumentation and incomplete trial records weaken evidence.",
      safety: "Sea trials require approved trial plans, competent personnel, risk assessments, communication and emergency arrangements. Trial activities must comply with the vessel's operating procedures.",
      case: "A speed trial produces a lower-than-expected speed. The team checks displacement, trim, weather, water depth, current, hull condition, propeller condition, engine output and measurement uncertainty before concluding that the design is deficient.",
      equation: "Percentage deviation = (measured − reference) / reference × 100%",
      symbols: "Measured and reference values must represent the same performance quantity and comparable conditions.",
      example: "If measured speed is 14.4 knots and the comparable reference speed is 15.0 knots, deviation = (14.4 − 15.0)/15.0 × 100 = −4%. Interpretation requires confirming comparable trial conditions.",
      diagram: "A validation loop connects design requirements, analysis, construction inspection, harbour tests, sea trials, corrective action and final acceptance.",
      references: "ITTC recommended procedures; contractual trial specification; class and statutory survey requirements."
    },
    {
      id: 18,
      title: "Integrated Ship Design Case Studies",
      domain: "production",
      tag: "INTEGRATED DESIGN",
      summary: "Multidisciplinary design decisions, trade-off studies, risk reviews and whole-vessel performance.",
      overview: "Integrated ship design combines the outputs of hull, stability, propulsion, structures, machinery, arrangement, safety and production engineering into one coherent vessel solution.",
      theory: "Design decisions are coupled. Increasing cargo capacity changes displacement and may affect draft, stability, resistance, power, structure and arrangement. A design trade study compares feasible alternatives against requirements, constraints, lifecycle cost and risk.",
      components: ["Mission and design requirements", "Weight estimate and center-of-gravity model", "Hydrostatic and stability model", "Resistance and powering estimate", "Structural and arrangement models", "Risk, cost and lifecycle assessment"],
      operation: "An integrated design review tracks interfaces, assumptions, open risks and change impacts. Each discipline reports its own analysis while the design authority evaluates the combined vessel-level outcome.",
      engineering: "Avoid optimizing one discipline independently. Use consistent revisions, loading conditions, environmental assumptions and reference definitions. Document trade-off criteria and uncertainty.",
      risks: "Local optimization can create global penalties: increased payload may demand more power; additional machinery may increase weight and space demand; added structure may reduce payload.",
      safety: "The final design must demonstrate compliance with the requirements and rules applicable to the vessel. Design acceptance is not established by a single calculation or visual model.",
      case: "A vessel owner requests a higher service speed without reducing payload. The team evaluates hull resistance, installed power, fuel capacity, machinery weight, space, emissions, cost and route profile. A feasible solution may involve trade-offs rather than a simple engine upgrade.",
      equation: "Trade-off score = Σ (wi × si)",
      symbols: "wi = documented criterion weight; si = normalized score for an alternative. This is a decision-support method, not a physical law; weighting and scoring assumptions must be transparent.",
      example: "Three criteria are weighted 0.4, 0.35 and 0.25. An alternative scores 8, 7 and 6 on a documented normalized scale. Its weighted score is 0.4×8 + 0.35×7 + 0.25×6 = 7.05. The result is meaningful only within the defined scoring model.",
      diagram: "The integrated model connects mission, hull, hydrostatics, stability, resistance, propulsion, structure, arrangement, production and validation through a controlled design-review loop.",
      references: "SNAME, Principles of Naval Architecture; Rawson & Tupper, Basic Ship Theory; IMO and IACS requirements applicable to the vessel; ITTC procedures."
    }
  ];

  const unitGrid = $("#unitGrid");
  const visibleUnitCount = $("#visibleUnitCount");
  const unitSearch = $("#unitSearch");
  const unitFilter = $("#unitFilter");

  function renderUnits(list = units) {
    if (!unitGrid) return;

    visibleUnitCount.textContent = String(list.length);

    if (!list.length) {
      unitGrid.innerHTML = '<div class="empty-state">No matching engineering units. Try another search term or domain.</div>';
      return;
    }

    unitGrid.innerHTML = list.map((unit) => `
      <button class="unit-card" type="button" data-unit-id="${unit.id}" aria-label="Open unit ${unit.id}: ${unit.title}">
        <div class="unit-card-top">
          <span class="unit-number">UNIT ${String(unit.id).padStart(2, "0")}</span>
          <span class="unit-domain">${unit.tag}</span>
        </div>
        <h3>${unit.title}</h3>
        <p>${unit.summary}</p>
        <div class="unit-card-bottom">
          <span>TECHNICAL LESSON / EXPLORE</span>
          <span class="unit-open-icon">↗</span>
        </div>
      </button>
    `).join("");

    $$(".unit-card", unitGrid).forEach((card) => {
      card.addEventListener("click", () => {
        openLesson(Number(card.dataset.unitId));
      });
    });
  }

  function filterUnits() {
    const query = (unitSearch?.value || "").trim().toLowerCase();
    const domain = unitFilter?.value || "all";

    const filtered = units.filter((unit) => {
      const matchesDomain = domain === "all" || unit.domain === domain;
      const haystack = `${unit.title} ${unit.summary} ${unit.tag} ${unit.overview}`.toLowerCase();
      return matchesDomain && haystack.includes(query);
    });

    renderUnits(filtered);
  }

  unitSearch?.addEventListener("input", filterUnits);
  unitFilter?.addEventListener("change", filterUnits);
  renderUnits();

  // -------------------------------------------------------
  // LESSON MODAL
  // -------------------------------------------------------

  const lessonModal = $("#lessonModal");
  const lessonModalTitle = $("#lessonModalTitle");
  const lessonModalKicker = $("#lessonModalKicker");
  const lessonModalBody = $("#lessonModalBody");
  const closeLessonModal = $("#closeLessonModal");
  const previousLesson = $("#previousLesson");
  const nextLesson = $("#nextLesson");

  let currentUnitId = 1;
  let lastFocusedElement = null;

  function lessonSection(number, heading, content) {
    return `
      <section class="lesson-section">
        <h3><span>${String(number).padStart(2, "0")}</span>${heading}</h3>
        ${content}
      </section>
    `;
  }

  function openLesson(unitId) {
    const unit = units.find((item) => item.id === unitId);
    if (!unit || !lessonModal) return;

    currentUnitId = unitId;
    lastFocusedElement = document.activeElement;

    lessonModalTitle.textContent = unit.title;
    lessonModalKicker.textContent = `UNIT ${String(unit.id).padStart(2, "0")} / ${unit.tag}`;

    const components = unit.components.map((item) => `<li>${item}</li>`).join("");

    lessonModalBody.innerHTML = `
      ${lessonSection(1, "Overview", `<p>${unit.overview}</p>`)}
      ${lessonSection(2, "Engineering Theory", `<p>${unit.theory}</p>`)}
      ${lessonSection(3, "Components & Design Parameters", `<ul>${components}</ul>`)}
      ${lessonSection(4, "Design Process & Application", `<p>${unit.operation}</p>`)}
      ${lessonSection(5, "Engineering Considerations", `<p>${unit.engineering}</p>`)}
      ${lessonSection(6, "Risks, Faults & Technical Limitations", `<p>${unit.risks}</p>`)}
      ${lessonSection(7, "Safety & Regulatory Context", `<p>${unit.safety}</p>`)}
      ${lessonSection(8, "Engineering Case Study", `<p>${unit.case}</p>`)}
      ${lessonSection(9, "Governing Equation", `
        <div class="lesson-equation">${unit.equation}<small>${unit.symbols}</small></div>
      `)}
      ${lessonSection(10, "Worked Example / Engineering Interpretation", `<p>${unit.example}</p>`)}
      ${lessonSection(11, "System & Design Diagram", `
        <div class="lesson-diagram">
          <svg viewBox="0 0 700 150" role="img" aria-label="Simplified engineering process diagram">
            <defs>
              <linearGradient id="lessonLine" x1="0" x2="1">
                <stop offset="0" stop-color="#9333ea"/>
                <stop offset="1" stop-color="#38bdf8"/>
              </linearGradient>
            </defs>
            <path d="M90 75 H610" stroke="url(#lessonLine)" stroke-width="2" stroke-dasharray="5 6"/>
            ${[100, 266, 433, 600].map((x, i) => `
              <circle cx="${x}" cy="75" r="21" fill="#21113e" stroke="#c4b5fd" stroke-width="1.5"/>
              <circle cx="${x}" cy="75" r="5" fill="${i === 3 ? "#38bdf8" : "#c084fc"}"/>
              <text x="${x}" y="119" fill="#c4b5fd" text-anchor="middle" font-size="10" font-family="Inter">${["INPUT", "ANALYSIS", "DESIGN", "VERIFY"][i]}</text>
            `).join("")}
          </svg>
          <p>${unit.diagram}</p>
        </div>
      `)}
      ${lessonSection(12, "Technical References", `<p class="lesson-reference">${unit.references}</p>`)}
      <div class="lesson-callout">
        Engineering note: numerical examples in this lesson are illustrative. A real vessel design requires verified inputs, appropriate methods, documented assumptions and the applicable statutory and class requirements.
      </div>
    `;

    previousLesson.disabled = unitId === 1;
    nextLesson.disabled = unitId === units.length;

    lessonModal.classList.add("is-open");
    lessonModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeLessonModal?.focus();
  }

  function closeLesson() {
    lessonModal?.classList.remove("is-open");
    lessonModal?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastFocusedElement?.focus?.();
  }

  closeLessonModal?.addEventListener("click", closeLesson);

  lessonModal?.addEventListener("click", (event) => {
    if (event.target === lessonModal) closeLesson();
  });

  previousLesson?.addEventListener("click", () => {
    if (currentUnitId > 1) openLesson(currentUnitId - 1);
  });

  nextLesson?.addEventListener("click", () => {
    if (currentUnitId < units.length) openLesson(currentUnitId + 1);
  });

  // -------------------------------------------------------
  // VISUAL LAB MODALS
  // -------------------------------------------------------

  const visualData = {
    digital: {
      title: "Digital Ship Design",
      kicker: "01 / DIGITAL ENGINEERING",
      image: "images/digital-ship-design.png",
      description: `
        <p>Digital ship design connects geometric modeling with engineering analysis and design coordination. A digital vessel model may contain the hull surface, structural members, machinery, outfit, compartments and service systems.</p>
        <h3>ENGINEERING FOCUS</h3>
        <ul>
          <li>Parametric hull and component modeling.</li>
          <li>Coordinate systems, units and model references.</li>
          <li>Design review, interference checking and revision control.</li>
          <li>Preparing geometry for hydrostatic, structural and hydrodynamic analysis.</li>
        </ul>
        <p><strong>Critical distinction:</strong> a detailed 3D model is not automatically a validated engineering model. Geometry, assumptions, mesh quality and version control must be checked before analysis.</p>
      `
    },
    hull: {
      title: "Hull Design Atelier",
      kicker: "02 / HULL GEOMETRY",
      image: "images/hull-design-atelier.png",
      description: `
        <p>The hull design atelier studies the geometry of the underwater body and its influence on displacement, resistance, stability, seakeeping and construction.</p>
        <h3>ENGINEERING FOCUS</h3>
        <ul>
          <li>Body plan, half-breadth plan and profile plan.</li>
          <li>Stations, waterlines, buttocks and offsets.</li>
          <li>Hull surface fairness and curvature continuity.</li>
          <li>Block, prismatic and midship coefficients.</li>
        </ul>
        <p>A hull form should be assessed across the intended loading and operating envelope, not judged by appearance or a single coefficient.</p>
      `
    },
    hydro: {
      title: "Hydrostatic Engineering",
      kicker: "03 / HYDROSTATICS",
      image: "images/hydrostatic-engineering.png",
      description: `
        <p>Hydrostatic engineering evaluates the equilibrium of a floating body and determines how hull geometry, displacement, water density and weight distribution influence the vessel.</p>
        <h3>ENGINEERING FOCUS</h3>
        <ul>
          <li>Displaced volume and displacement mass.</li>
          <li>Center of buoyancy and center of gravity.</li>
          <li>Waterplane area and moments of inertia.</li>
          <li>Metacentric height and righting-arm curves.</li>
          <li>Draft, trim and hydrostatic tables.</li>
        </ul>
        <p>Preliminary estimates are useful for learning, but operational decisions require approved hydrostatic and stability information for the actual vessel condition.</p>
      `
    },
    ga: {
      title: "General Arrangement",
      kicker: "04 / VESSEL ARRANGEMENT",
      image: "images/general-arrangement.png",
      description: `
        <p>The general arrangement organizes the vessel's spaces, systems, equipment and access routes into a workable and safe overall layout.</p>
        <h3>ENGINEERING FOCUS</h3>
        <ul>
          <li>Cargo spaces, machinery rooms and accommodation.</li>
          <li>Watertight and fire boundaries.</li>
          <li>Access, escape, lifting and maintenance clearances.</li>
          <li>Weight distribution and center-of-gravity implications.</li>
          <li>Coordination of pipes, cables, ventilation and structure.</li>
        </ul>
        <p>A layout that fits equipment on paper may still fail operationally if maintenance access, escape or equipment-removal routes are overlooked.</p>
      `
    }
  };

  const visualModal = $("#visualModal");
  const visualModalArt = $("#visualModalArt");
  const visualModalTitle = $("#visualModalTitle");
  const visualModalKicker = $("#visualModalKicker");
  const visualModalDescription = $("#visualModalDescription");

  function openVisual(key) {
    const visual = visualData[key];
    if (!visual || !visualModal) return;

    visualModalTitle.textContent = visual.title;
    visualModalKicker.textContent = visual.kicker;
    visualModalDescription.innerHTML = visual.description;

    visualModalArt.innerHTML = `
      <img src="${visual.image}" alt="${visual.title}" class="visual-modal-image">
      <div class="image-fallback diagram-fallback">
        <svg viewBox="0 0 500 300" aria-hidden="true">
          <g fill="none" stroke="#b58aff" stroke-width="2">
            <path d="M45 150 L250 45 L455 150 L250 255Z"/>
            <path d="M45 150 L250 255 L250 45 M455 150 L250 45"/>
            <path d="M95 150 H405 M250 85 V220" stroke-dasharray="5 7"/>
          </g>
          <circle cx="250" cy="150" r="9" fill="#38bdf8"/>
        </svg>
        <span>ENGINEERING MODEL / VISUAL STUDY</span>
      </div>
    `;

    const modalImage = $(".visual-modal-image", visualModalArt);
    modalImage?.addEventListener("error", () => {
      modalImage.style.display = "none";
      $(".image-fallback", visualModalArt)?.classList.add("is-visible");
    }, { once: true });

    visualModal.classList.add("is-open");
    visualModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    $("#closeVisualModal")?.focus();
  }

  function closeVisual() {
    visualModal?.classList.remove("is-open");
    visualModal?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  $$("[data-visual]").forEach((button) => {
    button.addEventListener("click", () => openVisual(button.dataset.visual));
  });

  $("#closeVisualModal")?.addEventListener("click", closeVisual);

  visualModal?.addEventListener("click", (event) => {
    if (event.target === visualModal) closeVisual();
  });

  // -------------------------------------------------------
  // HYDROSTATIC ESTIMATOR
  // -------------------------------------------------------

  const calcLength = $("#calcLength");
  const calcBeam = $("#calcBeam");
  const calcDraft = $("#calcDraft");
  const calcCb = $("#calcCb");
  const calcDensity = $("#calcDensity");
  const displacementResult = $("#displacementResult");
  const tpcResult = $("#tpcResult");
  const calculatorMessage = $("#calculatorMessage");

  function calculateHydrostatics() {
    const L = Number(calcLength?.value);
    const B = Number(calcBeam?.value);
    const T = Number(calcDraft?.value);
    const Cb = Number(calcCb?.value);
    const rho = Number(calcDensity?.value);

    const values = [L, B, T, Cb, rho];
    const valid = values.every(Number.isFinite) &&
      L > 0 && B > 0 && T > 0 &&
      Cb > 0 && Cb <= 1 && rho > 0;

    if (!valid) {
      calculatorMessage.innerHTML = "<span>⚠</span><p>Enter valid positive dimensions and density. The block coefficient must be greater than 0 and no greater than 1.</p>";
      displacementResult.innerHTML = "— <small>tonnes</small>";
      tpcResult.innerHTML = "— <small>t/cm</small>";
      return;
    }

    const volumeEstimate = L * B * T * Cb;
    const displacement = rho * volumeEstimate;

    // A rough Cwp correlation is used only for this learning estimator.
    // It is not a substitute for actual waterplane integration.
    const CwpEstimate = Math.min(0.98, Math.max(0.55, 0.15 + 0.85 * Cb));
    const waterplaneAreaEstimate = L * B * CwpEstimate;
    const tpc = rho * waterplaneAreaEstimate / 100;

    displacementResult.innerHTML = `${displacement.toLocaleString("en-US", { maximumFractionDigits: 1 })} <small>tonnes</small>`;
    tpcResult.innerHTML = `${tpc.toLocaleString("en-US", { maximumFractionDigits: 2 })} <small>t/cm</small>`;

    calculatorMessage.innerHTML = `
      <span>ⓘ</span>
      <p>Estimated underwater volume: ${volumeEstimate.toLocaleString("en-US", { maximumFractionDigits: 1 })} m³. Estimated waterplane area: ${waterplaneAreaEstimate.toLocaleString("en-US", { maximumFractionDigits: 1 })} m². Cwp was approximated from Cb solely for this simplified exercise.</p>
    `;
  }

  $("#calculateHydrostatics")?.addEventListener("click", calculateHydrostatics);

  [calcLength, calcBeam, calcDraft, calcCb, calcDensity].forEach((input) => {
    input?.addEventListener("change", calculateHydrostatics);
  });

  calculateHydrostatics();

  // -------------------------------------------------------
  // FINAL ASSESSMENT — 20 QUESTIONS
  // -------------------------------------------------------

  const questions = [
    {
      question: "A floating vessel is in static vertical equilibrium. Which statement is correct?",
      options: [
        "Buoyant force is greater than vessel weight.",
        "Vessel weight is greater than buoyant force.",
        "Buoyant force equals vessel weight.",
        "Buoyancy acts through the center of gravity."
      ],
      answer: 2,
      explanation: "In static vertical equilibrium, the upward buoyant force balances the vessel's weight. The buoyant force acts through the center of buoyancy, not the center of gravity."
    },
    {
      question: "Which coefficient compares displaced volume with the enclosing L × B × T block?",
      options: ["Midship coefficient Cm", "Block coefficient Cb", "Prismatic coefficient Cp", "Waterplane coefficient Cwp"],
      answer: 1,
      explanation: "Cb = ∇/(LBT), using consistent definitions of length, beam, draft and displaced volume."
    },
    {
      question: "What is the main purpose of a ship's lines plan?",
      options: [
        "To show only electrical cable routes.",
        "To describe hull geometry through orthogonal projections.",
        "To calculate engine fuel consumption directly.",
        "To replace the stability booklet."
      ],
      answer: 1,
      explanation: "The body plan, half-breadth plan and profile plan collectively describe the hull geometry."
    },
    {
      question: "For small angles of heel, the initial righting lever is approximately:",
      options: ["GZ ≈ GM sin φ", "GZ = KG × KB", "GZ = Δ / GM", "GZ = BM + KG"],
      answer: 0,
      explanation: "GZ ≈ GM sin φ is a small-angle approximation near upright equilibrium. It must not be treated as a general large-angle formula."
    },
    {
      question: "Which factor can reduce effective initial stability when a tank is slack?",
      options: ["A fixed centerline bulkhead", "Free-surface effect", "A smaller wave period only", "A lower water density always increases GM"],
      answer: 1,
      explanation: "Liquid movement in a slack tank creates a free-surface effect that reduces effective GM."
    },
    {
      question: "Which quantity is the centroid of the underwater displaced volume?",
      options: ["Center of gravity", "Center of flotation", "Center of buoyancy", "Metacenter"],
      answer: 2,
      explanation: "The center of buoyancy is the centroid of the displaced underwater volume."
    },
    {
      question: "A vessel's draft generally increases when it moves from seawater to freshwater at the same displacement because:",
      options: [
        "Freshwater is denser.",
        "Freshwater is less dense, so more volume must be displaced.",
        "The vessel's mass increases automatically.",
        "The center of gravity disappears."
      ],
      answer: 1,
      explanation: "Lower water density requires greater displaced volume to generate the same buoyant force, normally increasing draft."
    },
    {
      question: "Which dimension must not be substituted for Lpp without checking a formula's definition?",
      options: ["LOA", "Draft", "Beam", "Depth"],
      answer: 0,
      explanation: "LOA and Lpp are different length definitions. Empirical relations and coefficients require the specific reference length stated by their method."
    },
    {
      question: "What does the Froude number primarily characterize in ship hydrodynamics?",
      options: ["Electrical resistance", "Gravity-related free-surface and wave effects", "Steel yield strength", "Tank permeability"],
      answer: 1,
      explanation: "Froude number relates vessel speed to the characteristic gravitational wave speed based on a reference length."
    },
    {
      question: "A ship's effective power is defined by:",
      options: ["Engine rpm × draft", "Total resistance × ship speed", "Displacement × GM", "Propeller diameter × torque"],
      answer: 1,
      explanation: "Effective power PE = RT × V, where RT is total resistance and V is ship speed."
    },
    {
      question: "Why must the power boundary be stated when discussing propulsion efficiency?",
      options: [
        "Because brake, shaft and delivered power are different quantities.",
        "Because power has no units.",
        "Because resistance is independent of speed.",
        "Because propeller thrust is always equal to ship weight."
      ],
      answer: 0,
      explanation: "Power values depend on where they are measured. Engine brake power, shaft power and propeller delivered power are not interchangeable."
    },
    {
      question: "Which set lists the six rigid-body degrees of freedom of a ship?",
      options: [
        "Pitch, pressure, torque, stress, heat and flow",
        "Surge, sway, heave, roll, pitch and yaw",
        "Draft, beam, depth, length, trim and list",
        "Friction, wave, air, appendage, form and pressure"
      ],
      answer: 1,
      explanation: "The six motions are three translations and three rotations relative to vessel axes."
    },
    {
      question: "Why must the sign convention be stated in an encounter-frequency calculation?",
      options: [
        "Because direction of wave travel relative to ship motion affects the result.",
        "Because frequency is always negative.",
        "Because water density changes the sign.",
        "Because hull steel determines wave direction."
      ],
      answer: 0,
      explanation: "The sign depends on the definition of wave direction and heading angle. A formula is only meaningful with a consistent convention."
    },
    {
      question: "Which structural mechanism is associated with instability of a thin plate or stiffener under compression?",
      options: ["Buoyancy", "Buckling", "Wave reflection", "Cavitation"],
      answer: 1,
      explanation: "Buckling is a structural instability that may occur under compressive loading and depends on geometry, boundary conditions and material properties."
    },
    {
      question: "What is a key purpose of a corrosion protection system?",
      options: [
        "To increase the vessel's draft.",
        "To reduce material degradation in the marine environment.",
        "To eliminate the need for inspections.",
        "To increase wave-making resistance."
      ],
      answer: 1,
      explanation: "Coatings and cathodic protection systems reduce corrosion risk, but do not eliminate the need for inspection and maintenance."
    },
    {
      question: "What is a major function of the general arrangement?",
      options: [
        "To allocate spaces, equipment and access throughout the vessel.",
        "To calculate only propeller pitch.",
        "To replace hull surface modeling.",
        "To define only paint colors."
      ],
      answer: 0,
      explanation: "The GA integrates functional spaces, equipment, access, escape, maintenance and system interfaces."
    },
    {
      question: "What does permeability represent in a simplified damage-flooding model?",
      options: [
        "The fraction of a compartment volume available to flooding water.",
        "The ship's maximum speed.",
        "The density of hull steel.",
        "The propeller's open-water efficiency."
      ],
      answer: 0,
      explanation: "Permeability represents the fraction of a compartment's volume that can be occupied by water, under the defined model assumptions."
    },
    {
      question: "Why is a detailed 3D CAD model not automatically ready for engineering analysis?",
      options: [
        "It may contain incorrect geometry, units, references or mesh quality.",
        "3D models cannot represent ships.",
        "CAD models always contain approved stability data.",
        "All digital models are automatically class approved."
      ],
      answer: 0,
      explanation: "Analysis requires suitable geometry, verified assumptions, appropriate mesh and controlled model versions."
    },
    {
      question: "Which production concern should be considered before closing a machinery-space block?",
      options: [
        "Equipment removal and maintenance access.",
        "Only the color of the deck.",
        "The ship's future flag name.",
        "The wave height at the design office."
      ],
      answer: 0,
      explanation: "Installation sequence, lifting access and future equipment removal routes should be planned before surrounding structure is closed."
    },
    {
      question: "Which statement best describes integrated ship design?",
      options: [
        "Each discipline optimizes independently without exchanging information.",
        "Only hull resistance determines the final vessel.",
        "Engineering disciplines coordinate decisions and assess whole-vessel trade-offs.",
        "A 3D rendering replaces validation and trials."
      ],
      answer: 2,
      explanation: "Integrated design coordinates hull, stability, propulsion, structure, arrangement, production, safety and validation to meet the complete mission."
    }
  ];

  const quizQuestion = $("#quizQuestion");
  const quizOptions = $("#quizOptions");
  const quizCurrent = $("#quizCurrent");
  const quizTotal = $("#quizTotal");
  const quizProgressBar = $("#quizProgressBar");
  const quizFeedback = $("#quizFeedback");
  const quizNext = $("#quizNext");
  const quizPanel = $("#quizPanel");
  const quizResult = $("#quizResult");

  let questionIndex = 0;
  let selectedAnswers = Array(questions.length).fill(null);
  let checkedAnswers = Array(questions.length).fill(false);

  quizTotal.textContent = String(questions.length);

  function renderQuestion() {
    const question = questions[questionIndex];
    if (!question) return;

    quizCurrent.textContent = String(questionIndex + 1).padStart(2, "0");
    quizProgressBar.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
    quizQuestion.textContent = question.question;

    quizOptions.innerHTML = question.options.map((option, index) => {
      const isSelected = selectedAnswers[questionIndex] === index;
      const isChecked = checkedAnswers[questionIndex];
      const isCorrect = index === question.answer;
      let stateClass = isSelected ? "selected" : "";

      if (isChecked && isCorrect) stateClass = "correct";
      else if (isChecked && isSelected && !isCorrect) stateClass = "incorrect";

      return `
        <button type="button" class="quiz-option ${stateClass}" data-answer="${index}" ${isChecked ? "disabled" : ""}>
          <span class="option-letter">${String.fromCharCode(65 + index)}</span>
          <span>${option}</span>
        </button>
      `;
    }).join("");

    quizFeedback.hidden = !checkedAnswers[questionIndex];

    if (checkedAnswers[questionIndex]) {
      showFeedback();
    } else {
      quizFeedback.innerHTML = "";
    }

    quizNext.disabled = selectedAnswers[questionIndex] === null;
    quizNext.innerHTML = questionIndex === questions.length - 1 ? "FINISH ASSESSMENT ✓" : "NEXT QUESTION →";

    $$(".quiz-option", quizOptions).forEach((button) => {
      button.addEventListener("click", () => selectAnswer(Number(button.dataset.answer)));
    });
  }

  function selectAnswer(answerIndex) {
    if (checkedAnswers[questionIndex]) return;

    selectedAnswers[questionIndex] = answerIndex;

    $$(".quiz-option", quizOptions).forEach((button) => {
      button.classList.toggle("selected", Number(button.dataset.answer) === answerIndex);
    });

    quizNext.disabled = false;
  }

  function showFeedback() {
    const question = questions[questionIndex];
    const selected = selectedAnswers[questionIndex];
    const isCorrect = selected === question.answer;

    quizFeedback.hidden = false;
    quizFeedback.innerHTML = `
      <strong>${isCorrect ? "✓ CORRECT ANSWER" : "✕ NOT QUITE — REVIEW THE PRINCIPLE"}</strong>
      <p>${question.explanation}</p>
      <p><strong>Correct option:</strong> ${question.options[question.answer]}</p>
      ${selected === null ? "<p><strong>Your response:</strong> Not answered.</p>" : `<p><strong>Your response:</strong> ${question.options[selected]}</p>`}
    `;
  }

  function checkCurrentAnswer() {
    if (selectedAnswers[questionIndex] === null || checkedAnswers[questionIndex]) return;

    checkedAnswers[questionIndex] = true;
    renderQuestion();
  }

  function finishQuiz() {
    const correct = selectedAnswers.reduce((score, answer, index) => {
      return score + (answer === questions[index].answer ? 1 : 0);
    }, 0);

    const unanswered = selectedAnswers.filter((answer) => answer === null).length;
    const percentage = Math.round((correct / questions.length) * 100);
    const passed = percentage >= 70;

    quizPanel.hidden = true;
    quizResult.hidden = false;

    const review = questions.map((question, index) => {
      const answer = selectedAnswers[index];
      const isCorrect = answer === question.answer;

      return `
        <div class="quiz-review-item">
          <strong>Q${index + 1} — ${isCorrect ? "Correct" : "Review"}:</strong>
          <p>${question.question}</p>
          <p>Your answer: ${answer === null ? "Not answered" : question.options[answer]}</p>
          <p>Correct answer: ${question.options[question.answer]}</p>
          <p>${question.explanation}</p>
        </div>
      `;
    }).join("");

    quizResult.innerHTML = `
      <span class="section-kicker">ASSESSMENT COMPLETE</span>
      <h3>${passed ? "ENGINEERING KNOWLEDGE CHECK PASSED" : "KEEP BUILDING YOUR ENGINEERING KNOWLEDGE"}</h3>
      <strong>${percentage}%</strong>
      <p>${correct} correct answers out of ${questions.length}. ${unanswered} unanswered.</p>
      <p>${passed ? "You achieved the 70% learning threshold." : "The suggested learning threshold is 70%. Review the explanations and try again."}</p>
      <div class="quiz-review">
        <h3>ANSWER REVIEW</h3>
        ${review}
      </div>
      <button class="btn-primary" id="quizTryAgain" type="button">RETAKE ASSESSMENT ↻</button>
    `;

    $("#quizTryAgain")?.addEventListener("click", restartQuiz);
    quizResult.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function restartQuiz() {
    questionIndex = 0;
    selectedAnswers = Array(questions.length).fill(null);
    checkedAnswers = Array(questions.length).fill(false);
    quizPanel.hidden = false;
    quizResult.hidden = true;
    renderQuestion();
  }

  quizNext?.addEventListener("click", () => {
    if (selectedAnswers[questionIndex] === null) return;

    if (!checkedAnswers[questionIndex]) {
      checkCurrentAnswer();
      return;
    }

    if (questionIndex < questions.length - 1) {
      questionIndex += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  });

  $("#quizRestart")?.addEventListener("click", restartQuiz);

  renderQuestion();

  // -------------------------------------------------------
  // BACK TO TOP
  // -------------------------------------------------------

  const backToTop = $("#backToTop");

  window.addEventListener("scroll", () => {
    backToTop?.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // -------------------------------------------------------
  // KEYBOARD ACCESSIBILITY
  // -------------------------------------------------------

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    if (visualModal?.classList.contains("is-open")) {
      closeVisual();
    } else if (lessonModal?.classList.contains("is-open")) {
      closeLesson();
    }
  });

  // -------------------------------------------------------
  // PROCESS SIDEBAR ACTIVE STATE
  // -------------------------------------------------------

  $$(".process-step").forEach((step) => {
    step.addEventListener("click", () => {
      $$(".process-step").forEach((item) => item.classList.remove("active"));
      step.classList.add("active");
    });
  });

});