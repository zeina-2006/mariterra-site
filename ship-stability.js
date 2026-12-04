"use strict";

/* =========================================================
   MARITERRA — SHIP STABILITY & HYDRODYNAMICS
   Academic discipline engine
========================================================= */

(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const safeNumber = (id) => {
    const element = document.getElementById(id);
    if (!element) return NaN;
    return Number(element.value);
  };

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);

  const modules = [
    {
      title: "Fundamentals of Ship Equilibrium",
      subtitle: "Hydrostatic equilibrium • Forces • Moments",
      description: "A floating vessel reaches static equilibrium when the resultant vertical forces and moments satisfy the required balance. This module establishes the physical model used throughout ship stability analysis.",
      image: "",
      sections: [
        ["Physical foundation", "A floating body displaces fluid until the buoyant force balances its weight. The centre of buoyancy B is the centroid of the displaced volume, while G is the ship's centre of gravity. Their relative positions govern the initial response to heel."],
        ["Force equilibrium", "For a vessel in static equilibrium, buoyancy equals weight. The vertical line of action of buoyancy and the vessel's weight must also be compatible with the equilibrium attitude. A vessel may be upright, listed or trimmed and still be in equilibrium."],
        ["Engineering interpretation", "A small disturbance changes the underwater geometry and shifts B. The resulting separation between the weight and buoyancy lines produces a restoring or overturning moment depending on the geometry and loading condition."]
      ],
      equations: ["∇ = m / ρ", "B = ρ g ∇", "ΣFᵥ = 0", "ΣM = 0"],
      symbols: [["∇","Displaced volume","m³"],["m","Ship mass","kg"],["ρ","Water density","kg/m³"],["B","Buoyant force","N"],["g","Gravitational acceleration","m/s²"]],
      example: "A vessel with mass 12,000 tonnes in seawater of density 1,025 kg/m³ displaces approximately 11,707 m³. The displaced volume changes with water density even when the ship's mass remains constant.",
      application: "Use the equilibrium model to investigate loading changes, draft, list, trim, flooding and the relationship between a ship's weight distribution and underwater geometry.",
      limitations: "This is a static model. It does not describe transient wave forces, slamming, nonlinear roll, flooding progression or structural flexibility.",
      reference: [1, 5, 6],
      visual: null
    },
    {
      title: "Centres of Gravity, Buoyancy & Metacentre",
      subtitle: "G • B • M • KM • KG",
      description: "The positions of G, B and M form the geometric basis of initial transverse stability. Understanding these reference points is essential before interpreting GM or a righting-arm curve.",
      equations: ["KM = KB + BM", "GM = KM − KG", "BM = I / ∇"],
      symbols: [["G","Centre of gravity","Reference point"],["B","Centre of buoyancy","Reference point"],["M","Transverse metacentre","Reference point"],["I","Waterplane second moment of area","m⁴"],["∇","Displaced volume","m³"]],
      sections: [
        ["Centre of gravity G", "G is determined by the distribution of all ship weights, including lightweight, cargo, fuel, ballast, stores, crew and consumables. Adding or moving weights changes KG and may also change the longitudinal and transverse positions of G."],
        ["Centre of buoyancy B", "B is the centroid of the underwater volume. When a vessel heels, the shape of the immersed volume changes and B moves toward the newly immersed side."],
        ["Metacentre M", "For sufficiently small angles of heel, the buoyancy verticals intersect near a point called the metacentre. Its height above the keel is KM. The initial metacentric height is GM = KM − KG."]
      ],
      example: "If KB = 3.8 m, BM = 2.1 m and KG = 4.9 m, then KM = 5.9 m and GM = 1.0 m. This positive initial GM indicates an initially restoring tendency under the assumptions of small-angle stability.",
      application: "Calculate initial stability after a loading change and identify how raising or lowering weights influences KG and GM.",
      limitations: "The metacentric approximation is primarily a small-angle concept. It cannot replace the full GZ curve when assessing large-angle stability.",
      reference: [5, 6],
      visual: "hydrostatic"
    },
    {
      title: "Initial Stability & Metacentric Height",
      subtitle: "Small-angle stability • GM • Roll response",
      description: "Initial stability describes the vessel's response to small angular disturbances. GM is a geometric measure, not a complete measure of safety or seaworthiness.",
      equations: ["GZ ≈ GM sin θ", "Mᵣ = Δ g × GZ", "Tφ ≈ 2π k / √(g GM)"],
      symbols: [["GZ","Righting arm","m"],["GM","Metacentric height","m"],["θ","Heel angle","degrees or rad"],["Δ","Displacement mass","kg"],["k","Roll radius of gyration","m"]],
      sections: [
        ["Positive, zero and negative GM", "A positive GM normally produces a restoring tendency at small heel angles. A zero GM indicates neutral initial stability in the idealised model. A negative GM indicates an initially unstable upright equilibrium."],
        ["The influence of loading", "Vertical weight shifts alter KG. Adding weight high in the ship usually raises KG and reduces GM, while lowering weight can reduce KG. The actual result depends on the full loading condition and buoyancy geometry."],
        ["Stability versus comfort", "A large GM may produce a stiff vessel with a short roll period and potentially severe accelerations. A smaller GM may produce a tender vessel with slower roll. Neither comfort nor safety can be judged from GM alone."]
      ],
      example: "For an illustrative GM of 0.8 m and a heel angle of 10°, the small-angle estimate gives GZ ≈ 0.139 m. The estimate becomes less reliable as heel increases.",
      application: "Compare loading conditions and understand why a vessel's initial stability and motion comfort must be evaluated separately.",
      limitations: "The roll-period expression assumes a simplified natural-roll model. Damping, added inertia, loading, hull form and wave excitation affect real roll behaviour.",
      reference: [1, 5, 6],
      visual: "gz"
    },
    {
      title: "Righting Arms & GZ Stability Curves",
      subtitle: "Large-angle stability • Range • Energy",
      description: "The GZ curve describes the righting lever over a range of heel angles. It reveals information that cannot be obtained from GM alone.",
      equations: ["Mᵣ = Δ g GZ", "GZ = KN − KG sin θ", "E = ∫ Mᵣ dθ"],
      symbols: [["KN","Cross-curves of stability ordinate","m"],["KG","Vertical centre of gravity","m"],["θ","Heel angle","rad for integration"],["E","Dynamic stability energy","J"]],
      sections: [
        ["Reading a GZ curve", "The curve plots righting lever against heel angle. Its initial slope is related to GM. Its maximum, range of positive stability, downflooding angle and area under the curve are important characteristics."],
        ["Righting energy", "The area under the righting-moment curve represents work required to heel the vessel quasi-statically through an angular range. This provides an energy interpretation of stability."],
        ["Downflooding and limiting angles", "Openings, deck-edge immersion and downflooding points can limit the usable stability range. A positive GZ value at an angle does not automatically mean the vessel can safely operate at that angle."]
      ],
      example: "For a displacement mass of 10,000 tonnes and GZ = 0.4 m, the righting moment is approximately 39.24 MN·m when g = 9.81 m/s².",
      application: "Interpret approved stability information and compare intact stability characteristics across loading conditions.",
      limitations: "Actual criteria depend on ship type, applicable IMO instruments, flag administration and approved stability documentation. A theoretical curve is not itself proof of statutory compliance.",
      reference: [1, 2, 5, 6],
      visual: "gz"
    },
    {
      title: "Free Surface Effect & Slack Tanks",
      subtitle: "Liquid movement • Virtual rise of G",
      description: "A partially filled tank allows liquid to move as the ship heels. This changes the effective transverse stability and can reduce corrected GM.",
      equations: ["FSC = Σ(ρₗ × iₜ) / Δ", "GMcorrected = GM − FSC"],
      symbols: [["ρₗ","Liquid density","t/m³"],["iₜ","Transverse second moment of free-surface area","m⁴"],["Δ","Ship displacement mass","t"],["FSC","Free-surface correction","m"]],
      sections: [
        ["Why free surface matters", "When a slack tank heels, the liquid surface remains approximately horizontal. The liquid shifts toward the low side, producing a virtual rise in the ship's centre of gravity."],
        ["Tank geometry", "The free-surface moment depends strongly on tank breadth and geometry. For a rectangular free surface, the transverse second moment is proportional to length multiplied by breadth cubed divided by 12."],
        ["Operational controls", "Reducing the number of slack tanks, using suitable subdivision and following approved tank-management procedures can reduce free-surface effects. Tank arrangements and liquid density must be considered."]
      ],
      example: "For a liquid density of 1.025 t/m³, transverse inertia of 45 m⁴ and displacement of 12,500 t, FSC = 0.00369 m approximately. Multiple tanks require summing their moments.",
      application: "Review ballast and consumables tank conditions, assess slack-tank combinations and understand why tank subdivision can be important.",
      limitations: "The simplified formula assumes consistent units and idealised free-surface geometry. Actual approved calculations may require corrections for tank shape, permeability and multiple liquid spaces.",
      reference: [1, 5, 6],
      visual: "hydrostatic"
    },
    {
      title: "Hydrostatic Properties & Curves",
      subtitle: "Displacement • TPC • LCB • LCF",
      description: "Hydrostatic particulars describe how the underwater hull geometry changes with draft. They form the basis of loading calculations and naval-architectural design.",
      equations: ["Δ = ρ ∇", "TPC = ρ AWP / 100", "BM = IWP / ∇", "KB = VCB"],
      symbols: [["AWP","Waterplane area","m²"],["TPC","Tonnes per centimetre immersion","t/cm"],["LCB","Longitudinal centre of buoyancy","m"],["LCF","Longitudinal centre of flotation","m"]],
      sections: [
        ["Displacement and draft", "Displacement is the mass of water displaced by the underwater hull. Hydrostatic tables relate draft to displacement, waterplane area and other geometric properties."],
        ["TPC", "TPC estimates the mass required to change mean draft by one centimetre under the local waterplane-area approximation. It is useful for small draft changes."],
        ["LCB and LCF", "LCB is the longitudinal centroid of displaced volume. LCF is the centroid of the waterplane area and is often used as the approximate pivot point for small trim changes."]
      ],
      example: "If waterplane area is 2,000 m² in seawater at 1.025 t/m³, the approximate TPC is 20.5 t/cm.",
      application: "Interpret hydrostatic tables, estimate draft changes and understand loading and trim calculations.",
      limitations: "Hydrostatic data must correspond to the actual hull form and reference conventions. Large changes in draft or trim require appropriate hydrostatic interpolation or direct calculation.",
      reference: [5, 6],
      visual: "hydrostatic"
    },
    {
      title: "Trim, Longitudinal Stability & Weight Shifts",
      subtitle: "LCG • LCB • LCF • MCT 1 cm",
      description: "Longitudinal stability concerns the vessel's trim response. Weight additions, removals and transfers can alter forward and aft drafts.",
      equations: ["Trim moment = w × d", "Change of trim (cm) ≈ trimming moment / MCT₁cm"],
      symbols: [["w","Weight shifted or added","t"],["d","Longitudinal lever","m"],["MCT₁cm","Moment to change trim by 1 cm","t·m/cm"]],
      sections: [
        ["Trim equilibrium", "The longitudinal positions of G and B determine the vessel's longitudinal balance. The distribution of weights influences LCG and the vessel's trim."],
        ["Weight transfer", "Moving a weight longitudinally creates a trimming moment equal to weight multiplied by distance moved. Moving weight aft usually tends to trim the ship by the stern."],
        ["MCT 1 cm", "MCT 1 cm expresses the moment required to change trim by one centimetre. Its value is derived from longitudinal hydrostatic properties and varies with draft."]
      ],
      example: "Moving a 100 t weight 20 m longitudinally produces a trimming moment of 2,000 t·m. The trim change cannot be calculated without the applicable MCT 1 cm.",
      application: "Assess cargo transfers, ballast distribution, draft survey interpretation and longitudinal loading changes.",
      limitations: "This simplified treatment does not account for all nonlinear hydrostatic changes, hogging, sagging, squat or confined-water effects.",
      reference: [5, 6],
      visual: "hydrostatic"
    },
    {
      title: "Damage Stability & Flooding",
      subtitle: "Compartmentation • Permeability • Residual stability",
      description: "Damage stability evaluates the consequences of flooding after hull damage. It considers lost buoyancy, added water weight, progressive flooding and residual stability.",
      equations: ["Floodwater mass ≈ ρ × flooded volume × permeability", "Residual condition ≠ intact condition"],
      symbols: [["ρ","Floodwater density","kg/m³"],["V","Compartment volume","m³"],["μ","Permeability","dimensionless"]],
      sections: [
        ["Flooding mechanisms", "Floodwater may enter through a damaged shell, openings, ducts or connected spaces. The actual path and rate depend on damage geometry, pressure head and compartment arrangement."],
        ["Permeability", "Permeability represents the proportion of a compartment's volume available to flooding. It depends on the contents and internal structure of the space."],
        ["Residual stability", "A damaged vessel must be assessed for equilibrium, heel, trim, freeboard, progressive flooding and residual righting ability under applicable damage-stability requirements."]
      ],
      example: "A compartment with a geometric volume of 500 m³ and an illustrative permeability of 0.85 may contain up to 425 m³ of floodwater under a simplified full-flooding assumption.",
      application: "Understand subdivision, watertight integrity, damage scenarios and emergency flooding response.",
      limitations: "Real damage stability is a specialist calculation governed by applicable statutory criteria and vessel-specific approved documentation. The simple volume estimate is not a damage-stability assessment.",
      reference: [1, 2, 3],
      visual: "hydrostatic"
    },
    {
      title: "Loading Conditions & Stability Management",
      subtitle: "Cargo • Ballast • Consumables • Approved data",
      description: "A vessel's stability condition changes throughout a voyage. Loading management requires consistent mass data, tank soundings, cargo positions and approved limits.",
      equations: ["KG = Σ(wᵢ × kgᵢ) / Σwᵢ", "LCG = Σ(wᵢ × lᵢ) / Σwᵢ", "TCG = Σ(wᵢ × tᵢ) / Σwᵢ"],
      symbols: [["wᵢ","Individual weight","t"],["kgᵢ","Vertical position of weight","m"],["lᵢ","Longitudinal position","m"],["tᵢ","Transverse position","m"]],
      sections: [
        ["Weight moments", "The overall centre of gravity is calculated from the moments of individual weights about selected reference axes. Sign conventions and datum locations must remain consistent."],
        ["Voyage changes", "Fuel and freshwater consumption, ballast operations, cargo movement, icing and water accumulation can alter the vessel's condition during a voyage."],
        ["Operational verification", "A loading condition must be checked against approved stability information, strength limits, load line requirements and operational restrictions."]
      ],
      example: "Two weights of 100 t at KG 2 m and 300 t at KG 6 m give combined KG = (100×2 + 300×6)/400 = 5 m.",
      application: "Review loading sequences, cargo distribution, tank plans and departure/arrival conditions.",
      limitations: "The calculation is only as reliable as the weight data, centres, tank calibration and reference conventions supplied.",
      reference: [1, 2, 6, 8],
      visual: null
    },
    {
      title: "Longitudinal Strength & Hull Girder Response",
      subtitle: "Hogging • Sagging • Shear force • Bending",
      description: "The ship's hull acts as a longitudinal girder under distributed weight and buoyancy. Their difference creates shear-force and bending-moment distributions.",
      equations: ["Net load q(x) = b(x) − w(x)", "dV/dx = −q(x)", "dM/dx = V(x)"],
      symbols: [["q","Net load per unit length","N/m"],["V","Shear force","N"],["M","Bending moment","N·m"],["b","Buoyancy distribution","N/m"],["w","Weight distribution","N/m"]],
      sections: [
        ["Hogging and sagging", "In a simplified wave-loading picture, hogging and sagging describe opposite longitudinal bending conditions. Actual hull-girder loads depend on weight, buoyancy, wave position and dynamic response."],
        ["Shear-force distribution", "The cumulative difference between distributed buoyancy and weight produces internal shear force along the hull."],
        ["Bending-moment distribution", "Integrating shear force along the ship gives the bending-moment distribution. Structural assessment compares calculated effects with allowable strength limits."]
      ],
      example: "A simplified uniform net load over a beam can produce a bending-moment distribution. A real ship requires the actual longitudinal weight and buoyancy distributions.",
      application: "Understand loading computer outputs, cargo distribution restrictions and hull-girder strength monitoring.",
      limitations: "A beam model does not capture all local stresses, torsion, dynamic whipping, springing or three-dimensional structural behaviour.",
      reference: [3, 5, 8],
      visual: null
    },
    {
      title: "Ship Resistance & Components",
      subtitle: "Frictional • Pressure • Wave-making resistance",
      description: "Resistance is the force opposing a vessel's motion through water. It depends on speed, hull geometry, Reynolds number, Froude number, surface condition and water depth.",
      equations: ["Rₜ = ½ ρ V² S Cₜ", "Fn = V / √(gL)", "Re = VL / ν"],
      symbols: [["Rₜ","Total resistance","N"],["V","Speed through water","m/s"],["S","Wetted surface area","m²"],["Cₜ","Total resistance coefficient","Dimensionless"],["ν","Kinematic viscosity","m²/s"]],
      sections: [
        ["Viscous resistance", "Viscous effects arise from fluid viscosity and boundary-layer development along the hull. Frictional resistance is strongly influenced by wetted area and Reynolds number."],
        ["Wave-making resistance", "A moving hull generates a free-surface wave system. Wave-making effects are linked to Froude number, hull form and speed."],
        ["Additional components", "Appendage resistance, air resistance, roughness, fouling and wave-added resistance may be relevant depending on vessel type and operating condition."]
      ],
      example: "The dimensionless Froude number compares vessel speed with the characteristic gravity-wave speed based on length. It is useful when comparing model and full-scale behaviour.",
      application: "Interpret resistance tests, estimate powering trends and understand the effect of hull cleaning and speed changes.",
      limitations: "The coefficient method is not a complete prediction method without an appropriate resistance model, correlation allowance and validated input data.",
      reference: [4, 7],
      visual: "cfd"
    },
    {
      title: "Propulsion, Wake & Hull Interaction",
      subtitle: "Effective power • Delivered power • Propeller inflow",
      description: "The hull and propeller operate as an interacting system. The wake changes propeller inflow, while propeller action alters the pressure and velocity field around the stern.",
      equations: ["Pₑ = Rₜ × V", "Pₑ = ηD × PD", "ηD = ηH × ηO × ηR"],
      symbols: [["Pₑ","Effective power","W"],["PD","Delivered power","W"],["ηD","Quasi-propulsive efficiency","Dimensionless"],["ηH","Hull efficiency","Dimensionless"],["ηO","Open-water propeller efficiency","Dimensionless"]],
      sections: [
        ["Effective power", "Effective power is the power required to overcome total resistance at the specified speed. It is not the same as delivered shaft power."],
        ["Wake fraction", "The hull boundary layer and stern flow reduce the average inflow speed experienced by the propeller relative to ship speed."],
        ["Thrust deduction", "Propeller action can increase resistance at the hull through pressure-field interaction. Wake and thrust-deduction factors are part of the propulsion analysis."]
      ],
      example: "If total resistance is 500 kN at 8 m/s, effective power is 4 MW. Delivered power must be higher when overall propulsive efficiency is below unity.",
      application: "Understand powering predictions, propeller matching, fuel-performance monitoring and hull-propeller interaction.",
      limitations: "Efficiency factors depend on the adopted definitions and test method. Avoid mixing open-water, behind-hull and overall efficiency definitions.",
      reference: [4, 7],
      visual: "cfd"
    },
    {
      title: "Seakeeping & Wave Encounter",
      subtitle: "Wave spectrum • Encounter frequency • Added resistance",
      description: "Seakeeping examines the response of a vessel in waves. Wave direction, speed, frequency, hull form and loading condition influence motions and operational performance.",
      equations: ["ω = 2π / T", "ωₑ = ω − kU cos μ", "k = ω² / g  (deep water)"],
      symbols: [["ω","Wave angular frequency","rad/s"],["ωₑ","Encounter angular frequency","rad/s"],["k","Wave number","rad/m"],["U","Ship speed","m/s"],["μ","Wave direction angle under stated convention","degrees"]],
      sections: [
        ["Wave description", "Regular waves can be described by amplitude, wavelength, period and direction. Real seas are irregular and are often represented by wave spectra."],
        ["Encounter frequency", "A moving vessel encounters waves at a frequency different from the intrinsic wave frequency. The sign and angle convention must be stated before interpreting the equation."],
        ["Added resistance", "Waves can increase resistance and required propulsion power. The effect depends on sea state, heading, speed and hull characteristics."]
      ],
      example: "In deep water, a wave with period 8 s has angular frequency approximately 0.785 rad/s and wave number approximately 0.0628 rad/m.",
      application: "Interpret operational weather routing, speed reduction decisions and ship performance in waves.",
      limitations: "The displayed encounter-frequency expression uses a defined heading convention. Different references define μ differently, so signs must not be transferred without checking the convention.",
      reference: [4, 5, 7],
      visual: "motions"
    },
    {
      title: "Six Degrees of Freedom & Ship Motions",
      subtitle: "Surge • Sway • Heave • Roll • Pitch • Yaw",
      description: "A rigid ship has six principal degrees of freedom. Real motions are coupled and depend on hydrodynamic forces, restoring forces, damping and wave excitation.",
      equations: ["Surge: x", "Sway: y", "Heave: z", "Roll: φ", "Pitch: θ", "Yaw: ψ"],
      symbols: [["x","Longitudinal translation","m"],["y","Transverse translation","m"],["z","Vertical translation","m"],["φ","Rotation about longitudinal axis","rad"],["θ","Rotation about transverse axis","rad"],["ψ","Rotation about vertical axis","rad"]],
      sections: [
        ["Translational motions", "Surge, sway and heave describe translation along the vessel's longitudinal, transverse and vertical axes."],
        ["Rotational motions", "Roll, pitch and yaw describe rotations about the longitudinal, transverse and vertical axes respectively."],
        ["Coupling and response", "The six motions are not independent in general. Hull form, loading, speed, wave direction and frequency can produce coupled responses."]
      ],
      example: "A head-sea condition commonly excites heave and pitch, while beam seas can strongly excite roll. These are tendencies, not universal rules.",
      application: "Understand passenger comfort, cargo securing, operability, green-water exposure and motion-sensitive equipment.",
      limitations: "A rigid-body six-degree-of-freedom model does not by itself represent structural flexibility, local slamming or nonlinear flooding.",
      reference: [4, 5, 6],
      visual: "motions"
    },
    {
      title: "Wave Loads, Slamming & Structural Response",
      subtitle: "Wave bending • Green water • Impact loads",
      description: "Waves impose global and local loads on a vessel. Severe responses may include slamming, bow flare impacts, green water on deck and transient structural loads.",
      equations: ["F = ∫ p dA", "Mwave = ∫ x q(x) dx", "σ = M y / I"],
      symbols: [["p","Pressure distribution","Pa"],["A","Loaded area","m²"],["M","Bending moment","N·m"],["y","Distance from neutral axis","m"],["I","Second moment of area","m⁴"]],
      sections: [
        ["Global wave loads", "Wave-induced buoyancy and inertia effects contribute to vertical bending, horizontal bending and torsional loads."],
        ["Slamming", "Slamming is a rapid impact between the hull and water, often associated with bow emergence and re-entry. Local pressure peaks can be severe."],
        ["Green water", "Green water occurs when waves come over the deck. It can impose significant loads on deck structures, equipment and cargo."]
      ],
      example: "The elementary beam relation σ = My/I illustrates how bending moment, distance from the neutral axis and section geometry relate to nominal bending stress.",
      application: "Understand structural design loads, operational limits and why speed and heading changes may reduce exposure to severe wave impacts.",
      limitations: "Impact pressures and transient structural response require appropriate hydrodynamic and structural models. The elementary beam equation is not a slamming design method.",
      reference: [3, 4, 5, 8],
      visual: "motions"
    },
    {
      title: "Manoeuvring & Course-Keeping",
      subtitle: "Turning circle • Zig-zag • Stopping",
      description: "Manoeuvring describes the vessel's response to rudder and propulsion commands. Turning, course-keeping and stopping ability are assessed using recognised trial procedures and standards.",
      equations: ["Advance = distance along initial heading", "Transfer = lateral displacement at a defined point", "Tactical diameter = lateral displacement after 180° heading change"],
      symbols: [["L","Ship length used by applicable standard","m"],["V","Ship speed","m/s"],["δ","Rudder angle","degrees"],["r","Yaw rate","rad/s"]],
      sections: [
        ["Turning circle", "A turning-circle trial provides advance, transfer and tactical diameter. The exact definitions and measurement procedures must follow the applicable standard."],
        ["Zig-zag manoeuvre", "A zig-zag trial evaluates yaw-checking and course-keeping behaviour through prescribed rudder and heading changes."],
        ["Stopping ability", "Stopping trials evaluate track reach and stopping time under specified conditions. Results depend on initial speed, propulsion configuration and environmental conditions."]
      ],
      example: "IMO Resolution MSC.137(76) sets manoeuvrability standards including criteria for turning, initial turning, yaw-checking and stopping ability.",
      application: "Interpret sea-trial results and understand how hull, rudder, propeller and operating conditions affect manoeuvrability.",
      limitations: "The trial criteria apply within their stated scope and assumptions. They should not be treated as a prediction of every real-world emergency manoeuvre.",
      reference: [3, 10],
      visual: null
    },
    {
      title: "Computational Fluid Dynamics Fundamentals",
      subtitle: "Navier–Stokes • Mesh • Boundary conditions",
      description: "CFD uses numerical methods to approximate fluid flow around a hull. The credibility of a simulation depends on physical assumptions, mesh quality, boundary conditions and numerical verification.",
      equations: ["∇ · U = 0", "ρ(∂U/∂t + U·∇U) = −∇p + μ∇²U + ρg"],
      symbols: [["U","Velocity vector","m/s"],["p","Pressure","Pa"],["ρ","Density","kg/m³"],["μ","Dynamic viscosity","Pa·s"],["∇","Spatial differential operator","1/m"]],
      sections: [
        ["Governing equations", "The incompressible continuity and Navier–Stokes equations express conservation of mass and momentum. Their numerical solution requires a defined computational domain."],
        ["Mesh and discretisation", "The domain is divided into cells or elements. Mesh resolution, cell quality and near-wall treatment influence the numerical solution."],
        ["Boundary conditions", "Inlet velocity, outlet pressure, wall conditions, symmetry planes and free-surface treatment must represent the physical problem."]
      ],
      example: "A hull-resistance simulation may use a moving or fixed hull reference frame, a free-surface model and turbulence closure. Each modelling choice should be justified.",
      application: "Explore flow separation, pressure distribution, wave patterns and resistance trends around alternative hull forms.",
      limitations: "These equations assume an incompressible Newtonian fluid with constant viscosity in the displayed form. Turbulence, free-surface and multiphase effects require additional modelling choices.",
      reference: [4, 7, 9],
      visual: "cfd"
    },
    {
      title: "CFD Verification, Validation & Engineering Use",
      subtitle: "Grid convergence • Model tests • Uncertainty",
      description: "A visually convincing CFD result is not necessarily accurate. Verification and validation are essential to establish numerical and physical credibility.",
      equations: ["Relative error = |Xnum − Xref| / |Xref| × 100%", "Grid refinement study: coarse → medium → fine"],
      symbols: [["Xnum","Numerical result","Consistent units"],["Xref","Reference or experimental result","Consistent units"],["GCI","Grid Convergence Index","Dimensionless or percentage"]],
      sections: [
        ["Verification", "Verification asks whether the equations are solved correctly. It includes numerical checks, iterative convergence, conservation and mesh-sensitivity studies."],
        ["Validation", "Validation asks whether the model represents the real physical system sufficiently well. It requires comparison with suitable experimental data or trusted benchmarks."],
        ["Uncertainty and reporting", "A responsible CFD report documents geometry, mesh, boundary conditions, solver settings, turbulence model, convergence criteria and uncertainty."]
      ],
      example: "If a predicted resistance is 520 kN and a suitable reference value is 500 kN, the relative difference is 4%. This difference alone does not establish whether the model is acceptable.",
      application: "Evaluate CFD studies, compare hull-form alternatives and build an evidence trail for engineering decisions.",
      limitations: "Validation is specific to the tested conditions and quantities. Agreement in one condition does not automatically validate all speeds, drafts or wave conditions.",
      reference: [4, 7, 9],
      visual: "cfd"
    }
  ];

  const visualData = {
    hydrostatic: {
      title: "Hydrostatic Engineering — Reading the Underwater Hull",
      image: "images/hydrostatic-engineering.png",
      description: "Hydrostatic analysis studies the geometry and properties of the underwater hull. The diagram should be read as a relationship between the displaced volume, centre of buoyancy, waterplane and reference points used in naval architecture.",
      points: [
        "Displacement volume: the volume of water displaced by the immersed hull.",
        "Centre of buoyancy B: centroid of the displaced underwater volume.",
        "Waterplane area: the intersection of the hull with the undisturbed water surface.",
        "KB: vertical position of B above the keel datum.",
        "BM: metacentric radius, linked to waterplane second moment of area.",
        "Draft: vertical distance from the keel reference to the waterline."
      ],
      caution: "Exact labels and dimensions depend on the actual illustration and vessel geometry. Do not infer numerical values from a conceptual image."
    },
    gz: {
      title: "Righting Arm Dynamics — Understanding GZ",
      image: "images/righting-arm-dynamics.png",
      description: "A righting-arm diagram explains the separation between the lines of action of weight and buoyancy when the vessel heels. The GZ curve represents the righting lever as heel angle changes.",
      points: [
        "G: centre of gravity of the complete loaded vessel.",
        "B: centre of buoyancy at the current heel angle.",
        "GZ: perpendicular distance between the relevant force lines.",
        "Positive GZ: restoring tendency under the adopted sign convention.",
        "GZ maximum: peak righting lever in the plotted range.",
        "Range of positive stability: interval over which the righting lever remains positive.",
        "Downflooding angle: angle at which an opening may immerse and permit progressive flooding."
      ],
      caution: "A conceptual GZ curve is not a vessel's approved stability curve. Actual curves require vessel-specific hydrostatics and loading data."
    },
    motions: {
      title: "Seakeeping — Ship Motions in Waves",
      image: "images/ship-motions-seakeeping.png",
      description: "Seakeeping connects the incoming wave field to the ship's six degrees of freedom and the operational consequences of motion.",
      points: [
        "Surge: longitudinal translation.",
        "Sway: transverse translation.",
        "Heave: vertical translation.",
        "Roll: rotation about the longitudinal axis.",
        "Pitch: rotation about the transverse axis.",
        "Yaw: rotation about the vertical axis.",
        "Wave heading and encounter frequency affect the vessel response."
      ],
      caution: "The illustration is conceptual. Real response amplitudes require wave conditions, vessel particulars, loading condition and hydrodynamic response data."
    },
    cfd: {
      title: "Ship CFD — Flow Around a Hull",
      image: "images/ship-cfd-simulation.png",
      description: "Computational fluid dynamics approximates fluid velocity, pressure and free-surface behaviour around a hull using a discretised numerical domain.",
      points: [
        "Velocity field: direction and magnitude of local fluid motion.",
        "Pressure field: local pressure distribution around the hull.",
        "Boundary layer: viscous region adjacent to the hull surface.",
        "Wake: disturbed flow downstream of the vessel.",
        "Free surface: interface between water and air.",
        "Mesh: computational subdivision used to solve the governing equations."
      ],
      caution: "A CFD colour map is meaningful only when its legend, units, boundary conditions, numerical settings and validation are available."
    }
  };

  const cases = [
    {
      title: "High KG After Cargo Loading",
      problem: "Cargo is loaded on upper decks, raising the vertical centre of gravity and reducing initial GM.",
      analysis: "Recalculate all weight moments, verify the updated KG, assess the approved GZ curve and check the relevant stability criteria.",
      action: "Do not rely on a single GM estimate. Confirm the complete loading condition using approved stability information.",
      refs: [1, 6]
    },
    {
      title: "Multiple Slack Ballast Tanks",
      problem: "Several partially filled tanks produce simultaneous free-surface effects.",
      analysis: "Calculate each tank's free-surface moment with consistent density and units, then sum the corrections for the condition.",
      action: "Review tank sequencing and subdivision while respecting ballast, stability and operational requirements.",
      refs: [1, 6]
    },
    {
      title: "Heavy Weather Voyage",
      problem: "Beam or quartering seas may generate large roll responses, accelerations and green-water exposure.",
      analysis: "Consider wave direction, encounter frequency, speed, loading condition, stability characteristics and vessel-specific operating guidance.",
      action: "Use approved heavy-weather procedures and competent bridge judgement. There is no universal safe speed or heading from this simplified model.",
      refs: [1, 4, 5]
    },
    {
      title: "Damage and Progressive Flooding",
      problem: "A damaged compartment admits water and may alter heel, trim, displacement and residual stability.",
      analysis: "Consider damage extent, permeability, cross-flooding arrangements, watertight boundaries and approved damage-stability criteria.",
      action: "Follow emergency procedures and vessel damage-control information. The simplified flooding estimate is not a substitute for damage-stability calculations.",
      refs: [1, 2, 3]
    },
    {
      title: "Unexpected Resistance Increase",
      problem: "A vessel experiences increased power demand at a comparable speed.",
      analysis: "Investigate hull fouling, roughness, draft, trim, sea state, water depth, propeller condition and machinery performance.",
      action: "Compare measurements under matched conditions before attributing the change to a single cause.",
      refs: [4, 7]
    },
    {
      title: "CFD Result Without Validation",
      problem: "A CFD study predicts lower resistance, but mesh sensitivity and experimental comparison are missing.",
      analysis: "Review mesh quality, convergence, boundary conditions, turbulence treatment, free-surface modelling and benchmark data.",
      action: "Treat the result as preliminary until verification and validation evidence supports the intended engineering use.",
      refs: [4, 9]
    }
  ];

  const references = [
    {
      id: 1,
      title: "IMO — International Code on Intact Stability, 2008",
      type: "INTERNATIONAL REGULATORY CODE",
      organization: "International Maritime Organization",
      scope: "The 2008 IS Code consolidates intact-stability criteria and related guidance, including general criteria, severe wind and rolling criteria, free-surface considerations and operational information.",
      relevance: "Core reference for Modules 2–9, especially GM, GZ curves, free-surface effect, loading conditions and intact stability assessment.",
      limitations: "The applicable amendments, mandatory provisions and vessel-specific criteria must be checked. This listing is not a compliance determination.",
      url: "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.267%2885%29.pdf",
      linkLabel: "Open IMO Resolution MSC.267(85) — 2008 IS Code"
    },
    {
      id: 2,
      title: "IMO — SOLAS Convention",
      type: "INTERNATIONAL CONVENTION",
      organization: "International Maritime Organization",
      scope: "The International Convention for the Safety of Life at Sea establishes a broad framework of ship safety requirements, including construction, subdivision, fire protection, lifesaving appliances and operational safety.",
      relevance: "Provides the wider statutory safety context for intact and damage stability, subdivision, watertight integrity and safe ship operation.",
      limitations: "SOLAS is a convention with chapters, amendments and ship-specific applicability. It is not a standalone stability calculation manual.",
      url: "https://www.imo.org/en/About/Conventions/Pages/International-Convention-for-the-Safety-of-Life-at-Sea-(SOLAS),-1974.aspx",
      linkLabel: "Open IMO SOLAS Convention page"
    },
    {
      id: 3,
      title: "IACS — International Association of Classification Societies",
      type: "CLASSIFICATION TECHNICAL REQUIREMENTS",
      organization: "International Association of Classification Societies",
      scope: "IACS develops Unified Requirements, Unified Interpretations and procedural material for classification societies across areas such as subdivision, stability, load lines and structural strength.",
      relevance: "Supports Modules 8–10 and 16, particularly classification context, structural integrity and technical requirements.",
      limitations: "IACS Unified Requirements are not a substitute for the rules of the vessel's own classification society or applicable flag requirements.",
      url: "https://iacs.org.uk/resolutions/unified-requirements",
      linkLabel: "Open IACS Unified Requirements"
    },
    {
      id: 4,
      title: "ITTC — Recommended Procedures and Guidelines",
      type: "MODEL TESTING & HYDRODYNAMIC METHODS",
      organization: "International Towing Tank Conference",
      scope: "ITTC procedures and guidelines provide recognised methods and recommendations for hydrodynamic experiments, resistance and propulsion testing, uncertainty analysis and related technical work.",
      relevance: "Supports Modules 11–15 and 17–18: resistance, propulsion, seakeeping, motions, model testing and CFD verification/validation.",
      limitations: "Use the current procedure revision appropriate to the experiment or numerical method. A procedure does not eliminate the need to document test conditions and uncertainty.",
      url: "https://www.ittc.info/",
      linkLabel: "Open ITTC official website"
    },
    {
      id: 5,
      title: "Rawson & Tupper — Basic Ship Theory",
      type: "ACADEMIC TEXTBOOK",
      organization: "K. J. Rawson and E. C. Tupper — Butterworth-Heinemann / Elsevier",
      scope: "A foundational naval-architecture text covering ship geometry, flotation, trim, stability, structural strength, ship dynamics, hydrodynamics, manoeuvrability and seakeeping.",
      relevance: "Broad foundational support for Modules 1–4, 6–7 and 10–16.",
      limitations: "Use the edition and volume appropriate to the topic. Textbook explanations do not replace current statutory requirements or vessel-approved data.",
      url: "https://www.sciencedirect.com/book/9780750653985/basic-ship-theory",
      linkLabel: "Open publisher book information"
    },
    {
      id: 6,
      title: "Derrett & Barrass — Ship Stability for Masters and Mates",
      type: "ACADEMIC & PROFESSIONAL TEXTBOOK",
      organization: "Captain D. R. Derrett and C. B. Barrass — Butterworth-Heinemann / Elsevier",
      scope: "A practical treatment of ship stability and strength, weight moments, hydrostatics, GM, free-surface effects, trim, loading conditions and ship motions.",
      relevance: "Especially relevant to Modules 2–9 and 13–14, including worked stability calculations and operational interpretation.",
      limitations: "The textbook is educational. Always use current statutory criteria and the vessel's approved stability documentation for operational decisions.",
      url: "https://www.sciencedirect.com/book/monograph/9780080970936/ship-stability-for-masters-and-mates",
      linkLabel: "Open publisher book information"
    },
    {
      id: 7,
      title: "Molland, Turnock & Hudson — Ship Resistance and Propulsion",
      type: "ADVANCED HYDRODYNAMICS TEXTBOOK",
      organization: "Anthony F. Molland, Stephen R. Turnock and Dominic A. Hudson — Cambridge University Press",
      scope: "Covers ship resistance, propulsion power, model-ship extrapolation, wake and thrust deduction, propeller characteristics and numerical resistance estimation.",
      relevance: "Primary academic support for Modules 11 and 12, with further relevance to CFD and performance analysis in Modules 17–18.",
      limitations: "Predictions depend on assumptions, model-test methods, correlation procedures and the vessel's operating condition.",
      url: "https://www.cambridge.org/core/books/ship-resistance-and-propulsion/567A08976F5A1B4C6D1CC7E9100092F3",
      linkLabel: "Open Cambridge University Press book page"
    },
    {
      id: 8,
      title: "DNV — Maritime Rules and Standards",
      type: "CLASSIFICATION RULES & STANDARDS",
      organization: "DNV",
      scope: "DNV publishes maritime rules, standards and technical services relevant to ship classification, structural integrity, safety and marine systems.",
      relevance: "Supports the classification and engineering context of Modules 8–10 and 15–16, and helps students understand rule-based design and assessment.",
      limitations: "DNV rules apply within their stated scope and contractual/class context. The current rule edition and vessel class notation must be verified.",
      url: "https://www.dnv.com/rules-standards/",
      linkLabel: "Open DNV Rules and Standards"
    },
    {
      id: 9,
      title: "OpenFOAM — Official Documentation",
      type: "OPEN-SOURCE CFD DOCUMENTATION",
      organization: "OpenFOAM Foundation / OpenFOAM project",
      scope: "Documentation for computational fluid dynamics tools, solvers, physical models, numerical schemes, boundary conditions and simulation workflows.",
      relevance: "Supports Modules 17 and 18, including CFD fundamentals, setup, numerical modelling and simulation interpretation.",
      limitations: "The user must identify the exact OpenFOAM distribution and version. Solver capabilities and syntax can differ between distributions and releases.",
      url: "https://doc.openfoam.com/",
      linkLabel: "Open OpenFOAM documentation"
    },
    {
      id: 10,
      title: "IMO Resolution MSC.137(76) — Standards for Ship Manoeuvrability",
      type: "IMO PERFORMANCE STANDARD",
      organization: "International Maritime Organization — Maritime Safety Committee",
      scope: "Defines manoeuvrability standards addressing turning ability, initial turning, yaw-checking and course-keeping, and stopping ability.",
      relevance: "Direct reference for Module 16, particularly the interpretation of turning-circle, zig-zag and stopping trials.",
      limitations: "This resolution concerns manoeuvrability standards. It is not the 2008 Intact Stability Code and must not be cited as an intact-stability criterion.",
      url: "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.137%2876%29.pdf",
      linkLabel: "Open IMO Resolution MSC.137(76)"
    }
  ];

  const questions = [
    {
      q: "A floating vessel is in static vertical equilibrium when:",
      a: ["Buoyancy is greater than weight", "Buoyancy equals weight", "GM equals KG", "The centre of buoyancy is always above G"],
      c: 1,
      why: "For static vertical equilibrium, the resultant buoyant force balances the vessel's weight. Moment equilibrium must also be considered."
    },
    {
      q: "The centre of buoyancy is the centroid of:",
      a: ["The waterplane area", "The ship's lightweight", "The displaced underwater volume", "The cargo volume"],
      c: 2,
      why: "B is the geometric centroid of the displaced underwater volume."
    },
    {
      q: "The metacentric radius BM is commonly expressed as:",
      a: ["KG − KB", "I / ∇", "Δ / GM", "LCG / LCB"],
      c: 1,
      why: "For the transverse initial-stability model, BM = IWP / ∇, using the transverse second moment of the waterplane area."
    },
    {
      q: "A positive initial GM generally indicates:",
      a: ["An initially restoring tendency", "Certain compliance with all stability criteria", "Zero righting energy", "No rolling motion"],
      c: 0,
      why: "Positive GM normally gives a restoring tendency at small heel angles. It does not prove compliance with all stability criteria."
    },
    {
      q: "Which statement about a large GM is most accurate?",
      a: ["It always improves comfort", "It may produce a stiff ship with rapid roll", "It eliminates wave excitation", "It guarantees a large range of stability"],
      c: 1,
      why: "A large GM may create a short roll period and high accelerations. Overall safety and comfort require broader assessment."
    },
    {
      q: "The righting moment is calculated from:",
      a: ["Displacement force multiplied by GZ", "KG multiplied by draft", "TPC multiplied by speed", "Wave period multiplied by BM"],
      c: 0,
      why: "Righting moment equals displacement weight force multiplied by the righting lever GZ."
    },
    {
      q: "The area under a righting-moment versus heel-angle curve represents:",
      a: ["Wetted surface area", "Work or energy", "Waterplane inertia", "Ship speed"],
      c: 1,
      why: "Moment integrated over angular displacement gives work, provided the angle is expressed consistently in radians."
    },
    {
      q: "Free-surface effect in a slack tank tends to:",
      a: ["Lower the virtual KG", "Increase the effective GM", "Raise the virtual KG and reduce GM", "Eliminate liquid movement"],
      c: 2,
      why: "The shifting liquid creates a virtual rise in G and a corresponding reduction in corrected GM."
    },
    {
      q: "For FSC = Σ(ρₗ × iₜ) / Δ, the density should be expressed in:",
      a: ["kg/m³ when Δ is in tonnes without conversion", "t/m³ when Δ is in tonnes and iₜ in m⁴", "m/s", "Pa"],
      c: 1,
      why: "Using density in t/m³, inertia in m⁴ and displacement in tonnes gives FSC in metres."
    },
    {
      q: "TPC estimates the mass required to change mean draft by:",
      a: ["One metre", "One centimetre", "One degree", "One knot"],
      c: 1,
      why: "TPC means tonnes per centimetre immersion, under the relevant hydrostatic approximation."
    },
    {
      q: "The longitudinal moment produced by moving a weight is:",
      a: ["Weight × distance moved", "Weight ÷ water density", "GM × draft", "Speed × resistance"],
      c: 0,
      why: "A weight transfer produces a moment equal to the weight multiplied by its shift distance."
    },
    {
      q: "Permeability in a damage-stability context represents:",
      a: ["Water viscosity", "The proportion of a space available to flooding", "Hull roughness", "Propeller slip"],
      c: 1,
      why: "Permeability is the fraction of a compartment's volume that can be occupied by floodwater."
    },
    {
      q: "Hogging and sagging are associated with:",
      a: ["Longitudinal hull-girder bending", "Only propeller cavitation", "Tank free surface", "Wave frequency alone"],
      c: 0,
      why: "Hogging and sagging describe opposite longitudinal bending conditions of the hull girder."
    },
    {
      q: "The Froude number compares:",
      a: ["Viscous force with elastic force", "Ship speed with a characteristic gravity-wave speed", "Displacement with KG", "Pressure with density"],
      c: 1,
      why: "Fn = V / √(gL), a dimensionless speed parameter important in free-surface and wave-making effects."
    },
    {
      q: "Effective power is:",
      a: ["Total resistance multiplied by ship speed", "Fuel mass multiplied by GM", "Propeller rpm divided by draft", "Displacement multiplied by wave period"],
      c: 0,
      why: "Effective power is the power needed to overcome resistance at the specified speed: PE = RT × V."
    },
    {
      q: "Which set contains all six rigid-body degrees of freedom?",
      a: ["Surge, sway, heave, roll, pitch, yaw", "Draft, trim, heel, KG, GM, GZ", "Thrust, torque, rpm, wake, drag, lift", "Bow, stern, keel, deck, mast, rudder"],
      c: 0,
      why: "The six degrees of freedom are three translations and three rotations."
    },
    {
      q: "Encounter frequency differs from intrinsic wave frequency because:",
      a: ["The vessel moves relative to the wave field", "Water density is always changing", "GM becomes zero", "The ship has no forward speed"],
      c: 0,
      why: "Relative motion between the ship and waves changes the frequency at which the ship encounters wave crests."
    },
    {
      q: "In the incompressible continuity equation, ∇·U = 0 means:",
      a: ["Velocity is zero everywhere", "The velocity field is divergence-free", "Pressure is zero", "Viscosity is infinite"],
      c: 1,
      why: "For incompressible flow, the divergence of velocity is zero, expressing local conservation of volume."
    },
    {
      q: "CFD verification primarily investigates:",
      a: ["Whether the equations are solved correctly", "Whether the ship is legally certified", "Whether the hull is painted", "Whether the crew is trained"],
      c: 0,
      why: "Verification addresses numerical correctness: convergence, discretisation, mesh sensitivity and conservation."
    },
    {
      q: "IMO Resolution MSC.137(76) is specifically associated with:",
      a: ["The 2008 Intact Stability Code", "Standards for Ship Manoeuvrability", "SOLAS fire protection", "Free-surface correction formulae"],
      c: 1,
      why: "MSC.137(76) establishes ship manoeuvrability standards, including turning, zig-zag and stopping criteria."
    }
  ];

  let currentModule = 0;
  let completed = new Set();
  let quizStarted = false;
  let quizSubmitted = false;

  /* ---------- Progress storage ---------- */

  const STORAGE_KEY = "mariterra_ship_stability_progress_v1";

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) {
        completed = new Set(saved.filter(n => Number.isInteger(n) && n >= 0 && n < modules.length));
      }
    } catch (error) {
      completed = new Set();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]));
    } catch (error) {
      console.warn("Progress could not be saved in this browser.", error);
    }
  }

  function updateProgress() {
    const percent = Math.round(completed.size / modules.length * 100);
    const percentNode = $("#progress-percent");
    const fill = $("#progress-fill");
    const label = $("#progress-label");

    if (percentNode) percentNode.textContent = `${percent}%`;
    if (fill) fill.style.width = `${percent}%`;
    if (label) label.textContent = `${completed.size} of ${modules.length} modules completed`;
  }

  /* ---------- Discipline index ---------- */

  function renderIndex() {
    const container = $("#discipline-index");
    if (!container) return;

    container.innerHTML = modules.map((module, index) => `
      <button type="button" class="${index === currentModule ? "active" : ""}" data-module="${index}">
        <span class="index-no">${String(index + 1).padStart(2, "0")}</span>
        <span>${escapeHTML(module.title)}</span>
        ${completed.has(index) ? '<span class="index-check">✓</span>' : ""}
      </button>
    `).join("");

    $$("[data-module]", container).forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.module);
        if (Number.isInteger(index)) renderModule(index);
      });
    });
  }

  /* ---------- Module rendering ---------- */

  function renderModule(index) {
    if (!Number.isInteger(index) || index < 0 || index >= modules.length) return;

    currentModule = index;
    const module = modules[index];
    const content = $("#module-content");
    const number = $("#module-number");

    if (!content || !number) return;

    number.textContent = `MODULE ${String(index + 1).padStart(2, "0")} / ${modules.length}`;

    const sectionHTML = module.sections.map(([heading, body]) => `
      <article class="knowledge-card">
        <h4>${escapeHTML(heading)}</h4>
        <p>${escapeHTML(body)}</p>
      </article>
    `).join("");

    const equationHTML = module.equations.map(eq =>
      `<div class="equation">${escapeHTML(eq)}</div>`
    ).join("");

    const symbolHTML = module.symbols.map(([symbol, meaning, unit]) =>
      `<tr><td>${escapeHTML(symbol)}</td><td>${escapeHTML(meaning)}</td><td>${escapeHTML(unit)}</td></tr>`
    ).join("");

    const visual = module.visual ? visualData[module.visual] : null;
    const imageHTML = visual
      ? `<div class="knowledge-card">
           <h4>Engineering visual reference</h4>
           <img class="module-image" src="${escapeHTML(visual.image)}" alt="${escapeHTML(visual.title)}" data-visual="${escapeHTML(module.visual)}">
           <p class="image-caption">Select the image to inspect the engineering notes.</p>
         </div>`
      : "";

    content.innerHTML = `
      <div class="module-subtitle">${escapeHTML(module.subtitle)}</div>
      <h2 class="module-heading">${escapeHTML(module.title)}</h2>
      <p class="module-description">${escapeHTML(module.description)}</p>

      <div class="module-content-grid">
        ${sectionHTML}
        <article class="knowledge-card">
          <h4>Governing equations</h4>
          ${equationHTML}
        </article>
        <article class="knowledge-card">
          <h4>Symbols & engineering units</h4>
          <table class="symbol-table">
            <thead><tr><th>Symbol</th><th>Meaning</th><th>Unit</th></tr></thead>
            <tbody>${symbolHTML}</tbody>
          </table>
        </article>
        <article class="knowledge-card">
          <h4>Worked engineering interpretation</h4>
          <p>${escapeHTML(module.example)}</p>
        </article>
        <article class="knowledge-card">
          <h4>Practical application</h4>
          <p>${escapeHTML(module.application)}</p>
        </article>
        <article class="knowledge-card">
          <h4>Assumptions & limitations</h4>
          <p>${escapeHTML(module.limitations)}</p>
        </article>
        ${imageHTML}
        <article class="knowledge-card">
          <h4>Related academic references</h4>
          <ul>${module.reference.map(id => {
            const ref = references.find(item => item.id === id);
            return ref ? `<li><button type="button" class="inline-reference" data-reference="${id}">${escapeHTML(ref.title)}</button></li>` : "";
          }).join("")}</ul>
          <p>Open a reference to inspect its scope and source link.</p>
        </article>
      </div>

      <div class="module-callout">
        <strong>Engineering judgement:</strong>
        Equations are only as reliable as their assumptions, units, input data and reference conventions.
        Always identify what the model includes — and what it leaves out.
      </div>
    `;

    content.querySelectorAll("[data-visual]").forEach(image => {
      image.addEventListener("click", () => openVisual(image.dataset.visual));
    });

    content.querySelectorAll("[data-reference]").forEach(button => {
      button.addEventListener("click", () => openReference(Number(button.dataset.reference)));
    });

    const previous = $("#previous-module");
    const next = $("#next-module");
    const complete = $("#complete-module");

    if (previous) previous.disabled = index === 0;
    if (next) next.disabled = index === modules.length - 1;
    if (complete) {
      complete.textContent = completed.has(index) ? "✓ Completed — mark again" : "Mark as completed ✓";
    }

    renderIndex();
    updateProgress();
  }

  /* ---------- References ---------- */

  function renderReferences() {
    const container = $("#reference-list");
    if (!container) return;

    container.innerHTML = references.map(ref => `
      <button class="reference-card" type="button" data-reference="${ref.id}">
        <span class="reference-number">${String(ref.id).padStart(2, "0")}</span>
        <span>
          <strong>${escapeHTML(ref.title)}</strong>
          <small>${escapeHTML(ref.type)} · ${escapeHTML(ref.organization)}</small>
        </span>
        <span class="reference-open">↗</span>
      </button>
    `).join("");

    container.querySelectorAll("[data-reference]").forEach(button => {
      button.addEventListener("click", () => openReference(Number(button.dataset.reference)));
    });
  }

  function openReference(id) {
    const ref = references.find(item => item.id === id);
    if (!ref) return;

    showModal(`
      <div class="reference-detail">
        <div class="modal-meta">ACADEMIC REFERENCE ${String(ref.id).padStart(2, "0")} / 10</div>
        <h2 id="modal-title">${escapeHTML(ref.title)}</h2>
        <p><strong>Issuing body / authors:</strong> ${escapeHTML(ref.organization)}</p>
        <p><strong>Reference category:</strong> ${escapeHTML(ref.type)}</p>
        <h3>Scope and technical coverage</h3>
        <p>${escapeHTML(ref.scope)}</p>
        <h3>Relevance to this discipline</h3>
        <p>${escapeHTML(ref.relevance)}</p>
        <h3>Limitations and correct use</h3>
        <p>${escapeHTML(ref.limitations)}</p>
        <a href="${escapeHTML(ref.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(ref.linkLabel)} ↗</a>
      </div>
    `);
  }

  /* ---------- Visual library and image modal ---------- */

  function openVisual(key) {
    const visual = visualData[key];
    if (!visual) return;

    showModal(`
      <div class="modal-meta">ENGINEERING VISUAL ANALYSIS</div>
      <h2 id="modal-title">${escapeHTML(visual.title)}</h2>
      <img src="${escapeHTML(visual.image)}" alt="${escapeHTML(visual.title)}">
      <p>${escapeHTML(visual.description)}</p>
      <h3>Components and engineering meaning</h3>
      <ul>${visual.points.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
      <div class="module-callout">${escapeHTML(visual.caution)}</div>
    `);
  }

  function showModal(html) {
    const modal = $("#detail-modal");
    const content = $("#modal-content");
    if (!modal || !content) return;

    content.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = $("#detail-modal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- Operational cases ---------- */

  function renderCases() {
    const container = $("#case-studies");
    if (!container) return;

    container.innerHTML = cases.map((item, index) => `
      <article class="case-card">
        <div class="case-no">CASE STUDY ${String(index + 1).padStart(2, "0")}</div>
        <h3>${escapeHTML(item.title)}</h3>
        <p><strong>Situation:</strong> ${escapeHTML(item.problem)}</p>
        <p><strong>Engineering analysis:</strong> ${escapeHTML(item.analysis)}</p>
        <p><strong>Operational lesson:</strong> ${escapeHTML(item.action)}</p>
        <p><strong>References:</strong> ${item.refs.map(id => `REF ${id}`).join(" · ")}</p>
      </article>
    `).join("");
  }

  /* ---------- Calculators ---------- */

  function setResult(id, html) {
    const output = document.getElementById(id);
    if (output) output.innerHTML = html;
  }

  function validNonNegative(value) {
    return Number.isFinite(value) && value >= 0;
  }

  function calculateHydro() {
    const rho = safeNumber("hydro-rho");
    const volume = safeNumber("hydro-volume");
    const inertia = safeNumber("hydro-inertia");
    const kb = safeNumber("hydro-kb");
    const kg = safeNumber("hydro-kg");

    if (![rho, volume, inertia, kb, kg].every(Number.isFinite) ||
        rho <= 0 || volume <= 0 || inertia < 0) {
      setResult("hydro-result", "Check inputs. Density and volume must be positive; inertia cannot be negative.");
      return;
    }

    const displacementKg = rho * volume;
    const bm = inertia / volume;
    const gm = kb + bm - kg;

    setResult("hydro-result", `
      Displacement: <strong>${(displacementKg / 1000).toFixed(2)} tonnes</strong><br>
      BM: <strong>${bm.toFixed(3)} m</strong><br>
      KM: <strong>${(kb + bm).toFixed(3)} m</strong><br>
      Initial GM: <strong>${gm.toFixed(3)} m</strong><br>
      ${gm > 0 ? "Positive initial GM in this simplified model." : gm < 0 ? "Negative initial GM: initially unstable upright condition in this simplified model." : "Zero initial GM in this simplified model."}
    `);
  }

  function calculateGZ() {
    const massTonnes = safeNumber("gz-mass");
    const gz = safeNumber("gz-arm");

    if (!validNonNegative(massTonnes) || !Number.isFinite(gz)) {
      setResult("gz-result", "Enter a non-negative displacement mass and a valid signed GZ value.");
      return;
    }

    const momentMNm = massTonnes * 1000 * 9.81 * gz / 1e6;
    const interpretation = gz > 0
      ? "Positive GZ under the selected sign convention: restoring tendency."
      : gz < 0
        ? "Negative GZ under the selected sign convention: overturning tendency."
        : "Zero GZ: no righting lever at this angle.";

    setResult("gz-result", `
      Signed righting moment: <strong>${momentMNm.toFixed(4)} MN·m</strong><br>
      ${interpretation}
    `);
  }

  function calculateFSC() {
    const density = safeNumber("fsc-density");
    const inertia = safeNumber("fsc-inertia");
    const delta = safeNumber("fsc-delta");

    if (![density, inertia, delta].every(Number.isFinite) ||
        density < 0 || inertia < 0 || delta <= 0) {
      setResult("fsc-result", "Use ρ in t/m³, inertia in m⁴ and displacement in tonnes. Displacement must be positive.");
      return;
    }

    const fsc = density * inertia / delta;
    setResult("fsc-result", `
      Free-surface correction: <strong>${fsc.toFixed(5)} m</strong><br>
      Corrected GM = original GM − ${fsc.toFixed(5)} m.<br>
      This is a single-tank illustrative calculation.
    `);
  }

  function calculateWave() {
    const period = safeNumber("wave-period");
    const speed = safeNumber("wave-speed");
    const angle = safeNumber("wave-angle");

    if (!Number.isFinite(period) || period <= 0 ||
        !Number.isFinite(speed) || speed < 0 ||
        !Number.isFinite(angle) || angle < 0 || angle > 360) {
      setResult("wave-result", "Enter T > 0, speed ≥ 0 and a direction angle between 0° and 360°.");
      return;
    }

    const omega = 2 * Math.PI / period;
    const k = omega * omega / 9.81;

    // Adopted convention: μ = 0° means waves travelling in the ship's
    // forward direction; μ = 180° means waves travelling towards the bow.
    // ωe = ω - k U cos(μ) under this explicitly stated convention.
    const mu = angle * Math.PI / 180;
    const omegaEncounter = omega - k * speed * Math.cos(mu);

    setResult("wave-result", `
      Intrinsic frequency ω: <strong>${omega.toFixed(4)} rad/s</strong><br>
      Deep-water wave number k: <strong>${k.toFixed(4)} rad/m</strong><br>
      Signed encounter frequency ωₑ: <strong>${omegaEncounter.toFixed(4)} rad/s</strong><br>
      Convention: 0° = waves travelling forward with the ship; 180° = waves travelling towards the bow.
      Check the sign convention used by your reference before comparing results.
    `);
  }

  function setupCalculators() {
    $$("[data-calc]").forEach(button => {
      button.addEventListener("click", () => {
        const type = button.dataset.calc;
        if (type === "hydro") calculateHydro();
        if (type === "gz") calculateGZ();
        if (type === "fsc") calculateFSC();
        if (type === "wave") calculateWave();
      });
    });
  }

  /* ---------- Quiz engine ---------- */

  function startQuiz() {
    quizStarted = true;
    quizSubmitted = false;

    const startPanel = $("#quiz-start-panel");
    const quizContainer = $("#quiz-container");
    const results = $("#quiz-results");

    if (startPanel) startPanel.hidden = true;
    if (quizContainer) quizContainer.hidden = false;
    if (results) results.hidden = true;

    renderQuiz();
  }

  function renderQuiz() {
    const container = $("#quiz-questions");
    if (!container) return;

    container.innerHTML = questions.map((question, index) => `
      <article class="quiz-question" data-question="${index}">
        <h4>${index + 1}. ${escapeHTML(question.q)}</h4>
        ${question.a.map((answer, answerIndex) => `
          <label>
            <input type="radio" name="question-${index}" value="${answerIndex}">
            <span>${String.fromCharCode(65 + answerIndex)}. ${escapeHTML(answer)}</span>
          </label>
        `).join("")}
        <div class="feedback-slot"></div>
      </article>
    `).join("");

    container.querySelectorAll("input[type=radio]").forEach(input => {
      input.addEventListener("change", updateQuizProgress);
    });

    const submit = $("#submit-quiz");
    if (submit) submit.disabled = false;
    updateQuizProgress();
  }

  function updateQuizProgress() {
    const answered = questions.reduce((count, question, index) => {
      return count + (document.querySelector(`input[name="question-${index}"]:checked`) ? 1 : 0);
    }, 0);

    const text = $("#quiz-progress-text");
    const score = $("#quiz-score-live");
    const fill = $("#quiz-progress-fill");

    if (text) text.textContent = `Question set: ${questions.length} questions`;
    if (score) score.textContent = `${answered} answered`;
    if (fill) fill.style.width = `${answered / questions.length * 100}%`;
  }

  function submitQuiz() {
    if (!quizStarted || quizSubmitted) return;

    const unanswered = questions.reduce((list, question, index) => {
      if (!document.querySelector(`input[name="question-${index}"]:checked`)) list.push(index + 1);
      return list;
    }, []);

    if (unanswered.length) {
      const proceed = window.confirm(
        `${unanswered.length} question(s) are unanswered. Submit anyway?`
      );
      if (!proceed) return;
    }

    quizSubmitted = true;
    let correct = 0;

    questions.forEach((question, index) => {
      const selected = document.querySelector(`input[name="question-${index}"]:checked`);
      const selectedValue = selected ? Number(selected.value) : -1;
      const isCorrect = selectedValue === question.c;

      if (isCorrect) correct++;

      const article = document.querySelector(`[data-question="${index}"]`);
      if (!article) return;

      const correctAnswer = question.a[question.c];
      const chosenAnswer = selectedValue >= 0 ? question.a[selectedValue] : "No answer selected";

      const feedback = article.querySelector(".feedback-slot");
      if (feedback) {
        feedback.innerHTML = `
          <div class="answer-feedback ${isCorrect ? "correct" : "wrong"}">
            <strong>${isCorrect ? "Correct answer ✓" : "Incorrect answer ✕"}</strong><br>
            Your answer: ${escapeHTML(chosenAnswer)}<br>
            Correct answer: ${escapeHTML(correctAnswer)}<br>
            <strong>Engineering explanation:</strong> ${escapeHTML(question.why)}
            ${!isCorrect ? "<br><strong>Why your selection is not correct:</strong> It does not satisfy the physical definition or engineering relationship tested by this question." : ""}
          </div>
        `;
      }

      article.querySelectorAll("input").forEach(input => {
        input.disabled = true;
      });
    });

    const percentage = Math.round(correct / questions.length * 100);
    const passed = percentage >= 70;
    const results = $("#quiz-results");
    const container = $("#quiz-container");

    if (container) container.hidden = true;
    if (results) {
      results.hidden = false;
      results.innerHTML = `
        <div class="quiz-result-score">${percentage}%</div>
        <h3>${passed ? "Assessment passed" : "Further study recommended"}</h3>
        <p>${correct} correct answers out of ${questions.length}. ${passed ? "You reached the 70% learning threshold." : "Review the explanations and revisit the related modules before trying again."}</p>
        <p>Score: ${correct} / ${questions.length}</p>
        <button type="button" class="primary-button" id="retry-quiz">RETRY ASSESSMENT ↻</button>
        <button type="button" class="secondary-button" id="review-answers">REVIEW ANSWERS</button>
      `;

      $("#retry-quiz")?.addEventListener("click", () => {
        quizStarted = true;
        quizSubmitted = false;
        results.hidden = true;
        container.hidden = false;
        renderQuiz();
      });

      $("#review-answers")?.addEventListener("click", () => {
        results.hidden = true;
        container.hidden = false;
        const submit = $("#submit-quiz");
        if (submit) submit.disabled = true;
      });
    }

    const submit = $("#submit-quiz");
    if (submit) submit.disabled = true;
  }

  /* ---------- Global event setup ---------- */

  function setupEvents() {
    $("#previous-module")?.addEventListener("click", () => {
      if (currentModule > 0) renderModule(currentModule - 1);
    });

    $("#next-module")?.addEventListener("click", () => {
      if (currentModule < modules.length - 1) renderModule(currentModule + 1);
    });

    $("#complete-module")?.addEventListener("click", () => {
      if (completed.has(currentModule)) {
        completed.delete(currentModule);
      } else {
        completed.add(currentModule);
      }
      saveProgress();
      renderModule(currentModule);
    });

    $("#reset-progress")?.addEventListener("click", () => {
      if (!window.confirm("Reset all saved learning progress for this discipline?")) return;
      completed.clear();
      saveProgress();
      renderModule(currentModule);
    });

    $("#start-quiz")?.addEventListener("click", startQuiz);
    $("#submit-quiz")?.addEventListener("click", submitQuiz);

    $$("[data-visual]").forEach(button => {
      button.addEventListener("click", () => openVisual(button.dataset.visual));
    });

    $$("[data-close-modal]").forEach(button => {
      button.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeModal();
    });
  }

  /* ---------- Image fallback ---------- */

  function setupImageFallbacks() {
    $$("img").forEach(img => {
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied === "true") return;
        img.dataset.fallbackApplied = "true";

        const fallback = document.createElement("div");
        fallback.className = "image-missing";
        fallback.textContent = `Image unavailable: ${img.getAttribute("src") || "image path not set"}`;

        img.replaceWith(fallback);
      }, { once: true });
    });
  }

  /* ---------- Initialisation ---------- */

  function init() {
    loadProgress();
    renderReferences();
    renderCases();
    setupCalculators();
    setupEvents();
    renderModule(0);
    setupImageFallbacks();
    updateProgress();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();