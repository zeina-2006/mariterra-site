
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* =========================================================
     01. ACADEMIC MODULE DATABASE
  ========================================================= */

  const modules = [
    {
      title: "Thermodynamic Foundations",
      kicker: "CORE PRINCIPLES / SYSTEMS & STATES",
      intro: "Thermodynamics provides the framework for analysing energy, heat, work and the physical state of engineering systems.",
      objectives: [
        "Distinguish system, surroundings and control boundary.",
        "Compare closed, open and isolated systems.",
        "Understand properties, state, process, cycle and equilibrium.",
        "Differentiate intensive and extensive properties."
      ],
      focus: "A ship's engine room contains both closed-system processes and open control volumes. A piston-cylinder test may be analysed as a closed system, while a running turbine or pump is usually treated as a control volume.",
      lessons: [
        ["Thermodynamic system", "A system is the quantity of matter or region in space selected for analysis. Its boundary may be real or imaginary, fixed or moving. The surroundings are everything outside that boundary."],
        ["Open and closed systems", "A closed system contains a fixed quantity of matter; energy may cross its boundary as heat or work. An open system allows mass and energy to cross its control surface. An isolated system exchanges neither mass nor energy."],
        ["Properties and state", "Pressure, temperature, volume, density and specific internal energy describe a system's state. Intensive properties do not depend on system mass; extensive properties do. Specific properties are extensive properties divided by mass."],
        ["Processes and cycles", "A process changes a system from one state to another. A thermodynamic cycle returns the working fluid to its initial state, although energy has been transferred during the cycle."]
      ],
      equation: "ρ = m / V",
      equationNote: "Density ρ (kg/m³) equals mass m (kg) divided by volume V (m³). Specific volume v = 1/ρ (m³/kg).",
      marine: "Use control-volume thinking for pumps, compressors, turbines, boilers and heat exchangers. Identify every mass inlet, outlet and energy interaction before writing a balance."
    },
    {
      title: "Properties of Pure Substances",
      kicker: "PROPERTY ANALYSIS / PHASE CHANGE",
      intro: "Pure-substance behaviour explains how working fluids respond to pressure and temperature changes, especially during evaporation and condensation.",
      objectives: [
        "Explain compressed liquid, saturated mixture and superheated vapour.",
        "Read saturation tables and property diagrams.",
        "Calculate quality in a liquid-vapour mixture.",
        "Interpret pressure, temperature, enthalpy and specific volume."
      ],
      focus: "Steam systems depend on accurate steam-state identification. Pressure alone does not define the state when the fluid is inside the saturation region; quality or another independent property is also required.",
      lessons: [
        ["Phase regions", "A pure substance may exist as solid, liquid or vapour. During a phase change at a specified pressure, saturation temperature is the temperature at which liquid and vapour coexist in equilibrium."],
        ["Saturated mixture", "A saturated liquid-vapour mixture is described using quality x, the mass fraction of vapour. Quality ranges from zero for saturated liquid to one for saturated vapour."],
        ["Property relations", "For a saturated mixture, y = yf + x(y g − yf), where y may represent specific volume, internal energy or enthalpy. Subscripts f and g refer to saturated liquid and saturated vapour."],
        ["Superheated vapour", "When vapour temperature exceeds saturation temperature at the same pressure, it is superheated. Superheated steam tables are needed rather than saturated-mixture relations."]
      ],
      equation: "h = hf + x(hg − hf)",
      equationNote: "Mixture enthalpy h (kJ/kg); hf saturated-liquid enthalpy; hg saturated-vapour enthalpy; x vapour quality.",
      marine: "Boiler steam, auxiliary steam services and condensate systems require correct identification of steam condition to avoid misleading calculations and unsafe operating assumptions."
    },
    {
      title: "First Law & Energy Analysis",
      kicker: "ENERGY CONSERVATION / BALANCE EQUATIONS",
      intro: "The first law is an energy-accounting principle. Energy can cross a system boundary or change form, but it cannot be created or destroyed.",
      objectives: [
        "Apply the first law to closed systems.",
        "Write steady-flow energy balances.",
        "Distinguish heat, work and energy carried by mass.",
        "Recognise assumptions used in engineering balances."
      ],
      focus: "A steady-flow pump, compressor, turbine or heat exchanger is analysed by balancing energy entering and leaving its control volume. The correct terms depend on the device and operating conditions.",
      lessons: [
        ["Closed-system energy balance", "For a closed system, ΔE = Q − W. If kinetic and potential energy changes are negligible, ΔU = Q − W. Here Q is heat added to the system and W is work done by the system."],
        ["Steady-flow energy equation", "For one inlet and one outlet, q − w = (h₂ − h₁) + (V₂² − V₁²)/2 + g(z₂ − z₁), using a consistent per-unit-mass basis."],
        ["Device interpretation", "A turbine generally produces shaft work as fluid enthalpy decreases. A pump or compressor requires shaft work. A throttling valve is often approximated as isenthalpic when heat and work are negligible."],
        ["Assumptions matter", "Steady state does not mean zero energy transfer. It means properties within the selected control volume do not change with time. Heat loss, elevation and velocity terms should only be neglected when justified."]
      ],
      equation: "ΔU = Q − W",
      equationNote: "ΔU is internal-energy change (kJ); Q is heat supplied (kJ); W is work done by the system (kJ).",
      marine: "Use energy balances to evaluate engine cooling, compressor duty, pump power, boiler heat input and turbine output. Clearly state whether values are total or specific."
    },
    {
      title: "Second Law & Entropy",
      kicker: "ENERGY QUALITY / IRREVERSIBILITY",
      intro: "The second law establishes the direction of natural processes and explains why real systems cannot convert all supplied heat into useful work.",
      objectives: [
        "Explain entropy and entropy generation.",
        "Distinguish reversible and irreversible processes.",
        "Understand thermal reservoirs and heat-engine limits.",
        "Identify sources of irreversibility in marine machinery."
      ],
      focus: "Friction, mixing, pressure drops, finite-temperature heat transfer and unrestrained expansion generate entropy. They reduce the useful work that can be obtained from an energy source.",
      lessons: [
        ["Entropy", "Entropy is a thermodynamic property associated with energy dispersal and the direction of processes. For a reversible heat transfer, the entropy change of a system is related to δQrev/T."],
        ["Second-law statement", "The entropy of an isolated system cannot decrease. For a real process, entropy generation is positive; an ideal reversible process has zero entropy generation."],
        ["Heat-engine limit", "A cyclic heat engine operating between reservoirs at TH and TL cannot exceed the Carnot efficiency ηmax = 1 − TL/TH, with temperatures expressed in kelvin."],
        ["Engineering irreversibility", "Bearing friction, throttling, turbulence and heat transfer across a finite temperature difference all destroy exergy. Reducing losses can improve system performance."]
      ],
      equation: "ηCarnot = 1 − TL / TH",
      equationNote: "Maximum theoretical heat-engine efficiency. TH and TL are absolute reservoir temperatures in kelvin.",
      marine: "Use second-law reasoning when comparing waste-heat recovery options, evaluating thermal plant performance and identifying avoidable losses in engine-room systems."
    },
    {
      title: "Gas Power Cycles",
      kicker: "POWER GENERATION / IDEALISED CYCLES",
      intro: "Gas power cycles model the conversion of fuel energy into mechanical work and provide a basis for understanding reciprocating and gas-turbine engines.",
      objectives: [
        "Describe the ideal Otto and Diesel cycles.",
        "Interpret compression ratio and cut-off ratio.",
        "Understand ideal-cycle assumptions.",
        "Compare ideal analysis with real engine behaviour."
      ],
      focus: "The ideal Diesel cycle is a useful theoretical model for compression-ignition engines, but an actual marine diesel engine involves combustion chemistry, heat loss, gas exchange, friction and finite-rate processes.",
      lessons: [
        ["Otto cycle", "The ideal Otto cycle models spark-ignition engines using isentropic compression and expansion with constant-volume heat addition and rejection."],
        ["Diesel cycle", "The ideal Diesel cycle uses isentropic compression, constant-pressure heat addition, isentropic expansion and constant-volume heat rejection."],
        ["Compression ratio", "Compression ratio is the cylinder volume at bottom dead centre divided by the clearance volume at top dead centre. It strongly affects ideal-cycle efficiency and peak conditions."],
        ["Real engine limitations", "Real combustion is not perfectly constant-pressure or constant-volume. Heat transfer, valve timing, injection characteristics and mechanical losses cause departures from ideal-cycle predictions."]
      ],
      equation: "r = Vmax / Vmin",
      equationNote: "Compression ratio r is dimensionless. Vmax is maximum cylinder volume; Vmin is clearance volume.",
      marine: "Use cycle theory to interpret cylinder pressure diagrams, compression behaviour, combustion timing and the relationship between thermal efficiency and engine operating conditions."
    },
    {
      title: "Steam & Rankine Cycles",
      kicker: "STEAM PLANTS / THERMAL POWER",
      intro: "The Rankine cycle describes the basic energy-conversion sequence in a steam power plant using a pump, boiler, turbine and condenser.",
      objectives: [
        "Trace the four principal Rankine-cycle processes.",
        "Explain the role of each major component.",
        "Calculate ideal turbine work and pump work.",
        "Understand superheating and regenerative improvements."
      ],
      focus: "A ship's auxiliary steam plant may use boilers and steam consumers even when the main propulsion system is diesel-driven. Steam condition, condensate return and feedwater management remain important.",
      lessons: [
        ["Pump process", "The condensate pump raises liquid pressure before the boiler. For an incompressible approximation, pump specific work is approximately vΔP."],
        ["Boiler process", "The boiler adds heat at approximately constant pressure, converting feedwater into saturated or superheated steam."],
        ["Turbine process", "Steam expands through the turbine and produces shaft work. Actual expansion is irreversible, so turbine outlet enthalpy is higher than the ideal isentropic outlet at the same pressure."],
        ["Condenser process", "The condenser rejects heat and converts exhaust steam back into liquid. Lower condenser pressure can improve ideal cycle efficiency but increases equipment and vacuum-system demands."]
      ],
      equation: "ηth = (Wt − Wp) / Qin",
      equationNote: "Thermal efficiency equals net cycle work divided by boiler heat input, using consistent specific-energy units.",
      marine: "Apply the cycle to auxiliary steam generation, exhaust-gas economisers, steam heating services and any shipboard steam-driven equipment."
    },
    {
      title: "Heat Transfer Fundamentals",
      kicker: "THERMAL SCIENCE / THREE MODES",
      intro: "Heat transfer describes energy movement caused by a temperature difference through conduction, convection and thermal radiation.",
      objectives: [
        "Differentiate conduction, convection and radiation.",
        "Apply Fourier's law to one-dimensional conduction.",
        "Estimate convective heat transfer.",
        "Recognise thermal resistance and fouling effects."
      ],
      focus: "A cooling system depends on several heat-transfer steps: heat moves from metal to coolant, is transported by fluid flow, passes through a cooler surface and is rejected to seawater.",
      lessons: [
        ["Conduction", "Conduction transfers thermal energy through a material due to a temperature gradient. Fourier's law relates heat-transfer rate to thermal conductivity, area and temperature gradient."],
        ["Convection", "Convection combines fluid motion and energy diffusion at a surface. Newton's cooling relation uses a convective coefficient h, surface area and temperature difference."],
        ["Radiation", "Thermal radiation is electromagnetic energy transfer and does not require a material medium. Net radiation exchange depends strongly on absolute temperature and surface emissivity."],
        ["Thermal resistance", "A layered wall or heat exchanger can be analysed as a network of thermal resistances. Fouling adds resistance and reduces the overall heat-transfer rate."]
      ],
      equation: "Q̇ = hA(Ts − T∞)",
      equationNote: "Convective heat-transfer rate Q̇ (W); h (W/m²·K); area A (m²); surface temperature Ts and bulk-fluid temperature T∞ (K or °C difference).",
      marine: "Use heat-transfer analysis for jacket-water coolers, lubricating-oil coolers, charge-air coolers, accommodation HVAC and exhaust-gas heat recovery."
    },
    {
      title: "Heat Exchangers",
      kicker: "THERMAL EQUIPMENT / PERFORMANCE",
      intro: "Heat exchangers transfer thermal energy between fluids while normally keeping the two streams physically separate.",
      objectives: [
        "Identify shell-and-tube and plate heat exchanger arrangements.",
        "Apply the heat-capacity-rate method.",
        "Understand LMTD and correction factors.",
        "Recognise fouling, leakage and flow maldistribution."
      ],
      focus: "The performance of a marine cooler depends on flow rate, inlet temperatures, surface condition, material compatibility and the pressure drop allowed on both sides.",
      lessons: [
        ["Heat balance", "For an insulated exchanger with negligible external losses, heat lost by the hot stream approximately equals heat gained by the cold stream."],
        ["Log mean temperature difference", "For a suitable counterflow or parallel-flow arrangement, LMTD represents the effective mean temperature difference driving heat transfer."],
        ["Overall heat-transfer coefficient", "The overall coefficient combines convection and conduction resistances. Fouling, deposits and poor flow distribution reduce effective performance."],
        ["Operating diagnosis", "A temperature approach change may indicate fouling, reduced flow, bypassing or sensor error. Pressure-drop trends help distinguish hydraulic restriction from purely thermal deterioration."]
      ],
      equation: "Q̇ = U A ΔTlm",
      equationNote: "U is overall heat-transfer coefficient (W/m²·K); A is heat-transfer area (m²); ΔTlm is log mean temperature difference (K).",
      marine: "Assess jacket-water, lube-oil and charge-air coolers. A high outlet temperature alone is not enough to diagnose the cause; compare both streams and pressure-drop data."
    },
    {
      title: "Fluid Statics",
      kicker: "PRESSURE / FLUIDS AT REST",
      intro: "Fluid statics describes pressure distribution and forces in fluids at rest, forming the basis of tank, ballast and hydraulic-system analysis.",
      objectives: [
        "Define pressure and distinguish absolute and gauge pressure.",
        "Calculate hydrostatic pressure variation.",
        "Understand Pascal's principle.",
        "Interpret pressure forces on submerged surfaces."
      ],
      focus: "Shipboard tanks, ballast systems, sounding arrangements and seawater systems are influenced by hydrostatic head. Elevation and fluid density must be included in pressure interpretation.",
      lessons: [
        ["Hydrostatic pressure", "For a static fluid of constant density, pressure increases with depth. The pressure difference between two elevations is determined by density, gravity and vertical depth difference."],
        ["Absolute and gauge pressure", "Absolute pressure is measured relative to a perfect vacuum. Gauge pressure is measured relative to local atmospheric pressure. Negative gauge pressure indicates pressure below atmosphere, not negative absolute pressure."],
        ["Pascal's principle", "A pressure change applied to a confined fluid is transmitted throughout the fluid. This principle underpins hydraulic actuators and lifting systems."],
        ["Pressure measurement", "Manometers and pressure transmitters measure pressure differences or pressure relative to a reference. Instrument range, density correction and installation elevation can matter."]
      ],
      equation: "P = P₀ + ρgh",
      equationNote: "P is absolute pressure at depth (Pa); P₀ is surface pressure (Pa); ρ is density (kg/m³); g (m/s²); h (m).",
      marine: "Apply hydrostatics to ballast tanks, fuel and fresh-water tanks, sea chests, sounding pipes, hydraulic circuits and submerged components."
    },
    {
      title: "Fluid Dynamics & Bernoulli",
      kicker: "FLOW ENERGY / CONSERVATION",
      intro: "Fluid dynamics analyses fluids in motion using conservation of mass, momentum and energy.",
      objectives: [
        "Apply continuity to steady flow.",
        "Explain the Bernoulli equation and its limitations.",
        "Distinguish static, dynamic and stagnation pressure.",
        "Understand pump head and system energy."
      ],
      focus: "Bernoulli's equation is not a universal pressure calculator. It applies along a streamline under defined assumptions; pumps, turbines, friction and other losses must be included when present.",
      lessons: [
        ["Continuity", "For steady incompressible flow, volumetric flow rate is conserved: Q = AV. If area decreases, mean velocity increases when the flow rate remains constant."],
        ["Bernoulli equation", "For ideal steady incompressible flow along a streamline, pressure head, velocity head and elevation head sum to a constant."],
        ["Extended energy equation", "Real systems include pump head added, turbine head extracted and head losses. These terms must be included between the selected inlet and outlet sections."],
        ["Momentum", "A change in fluid velocity or direction requires a force. Momentum analysis helps explain forces on bends, nozzles, propellers and fluid machinery."]
      ],
      equation: "P/ρg + V²/2g + z = constant",
      equationNote: "Pressure head + velocity head + elevation head. P (Pa), ρ (kg/m³), V (m/s), g (m/s²), z (m).",
      marine: "Use continuity and energy equations to analyse seawater intakes, cooling circuits, ballast lines, pump discharge systems and nozzle flows."
    },
    {
      title: "Pipe Flow & Pressure Losses",
      kicker: "HYDRAULICS / PIPE NETWORKS",
      intro: "Pipe-flow analysis predicts pressure losses caused by wall friction, fittings, valves, entrances, exits and changes in geometry.",
      objectives: [
        "Distinguish laminar, transitional and turbulent flow.",
        "Calculate Reynolds number.",
        "Use Darcy–Weisbach pressure-loss relations.",
        "Recognise major and minor losses."
      ],
      focus: "An undersized pipe, partially closed valve, fouled strainer or rough internal surface can increase system resistance and reduce the flow delivered by a pump.",
      lessons: [
        ["Reynolds number", "Re = ρVD/μ = VD/ν compares inertial and viscous effects. In circular pipe flow, low values are generally laminar, high values turbulent, with a transition region between."],
        ["Darcy–Weisbach", "Major head loss is proportional to friction factor, pipe length-to-diameter ratio and velocity head. The Darcy friction factor must not be confused with the Fanning friction factor."],
        ["Minor losses", "Fittings, bends, valves and entrances add local losses, commonly expressed as K V²/(2g). In complex systems these can be significant."],
        ["System curve", "A system curve represents required head as a function of flow. The actual operating point occurs where the pump curve intersects the system curve."]
      ],
      equation: "hf = f (L/D) (V²/2g)",
      equationNote: "Darcy–Weisbach head loss hf (m); Darcy friction factor f; pipe length L (m); diameter D (m); mean velocity V (m/s).",
      marine: "Investigate cooling-water flow reduction, clogged sea strainers, fouled pipework, valve restrictions and unexpected pressure differences across system components."
    },
    {
      title: "Pumps & Turbomachinery",
      kicker: "ROTATING MACHINERY / ENERGY TRANSFER",
      intro: "Pumps add mechanical energy to liquids. Turbomachinery transfers energy between a flowing fluid and a rotating machine.",
      objectives: [
        "Explain centrifugal-pump operation.",
        "Interpret pump curves and operating points.",
        "Understand pump head, efficiency and power.",
        "Explain NPSH and cavitation risk."
      ],
      focus: "A pump's rated flow is not guaranteed under every installation. Actual flow depends on the pump curve, system resistance, fluid properties and suction conditions.",
      lessons: [
        ["Centrifugal pump", "The impeller transfers energy to the liquid. The casing converts part of the velocity energy into pressure. The pump develops head; it does not create flow independently of the connected system."],
        ["Hydraulic power", "Hydraulic power is ρgQH. Required shaft input is greater because of pump losses, and electrical input may be greater again due to motor and drive losses."],
        ["Affinity laws", "For geometrically similar operation of the same pump, approximate relations are Q ∝ N, H ∝ N² and P ∝ N³, subject to limitations and comparable operating conditions."],
        ["Cavitation and NPSH", "Cavitation occurs when local pressure falls sufficiently for vapour cavities to form and subsequently collapse. Available NPSH must exceed the pump's required NPSH with an appropriate margin."]
      ],
      equation: "Pshaft = ρgQH / η",
      equationNote: "Shaft power (W); density ρ (kg/m³); g (m/s²); flow Q (m³/s); head H (m); pump efficiency η (decimal).",
      marine: "Apply pump theory to seawater cooling, ballast, bilge, fire main, fuel transfer and lubricating-oil systems. Check suction conditions before assuming the pump itself has failed."
    },
    {
      title: "Compressible Flow & Compressors",
      kicker: "GAS DYNAMICS / PRESSURE SYSTEMS",
      intro: "Compressible-flow analysis becomes important when density changes significantly, particularly in gas compression and high-speed flow.",
      objectives: [
        "Distinguish incompressible and compressible modelling.",
        "Understand pressure ratio and compression work.",
        "Explain compressor stages and intercooling.",
        "Recognise temperature rise during compression."
      ],
      focus: "Starting-air compressors and receivers store energy in compressed air. Safe operation depends on correct pressure control, cooling, drainage, relief protection and maintenance.",
      lessons: [
        ["Gas compression", "Compression raises gas pressure and normally increases temperature. Actual compressor work depends on the compression path, inlet condition, pressure ratio and efficiency."],
        ["Intercooling", "Cooling between compression stages reduces the specific volume entering the next stage and can reduce total compression work."],
        ["Isentropic efficiency", "Compressor isentropic efficiency compares ideal isentropic work input with actual work input for the same inlet and outlet pressure conditions."],
        ["Receiver safety", "Compressed-air receivers require suitable pressure protection, drains, inspection and compliance with applicable rules and manufacturer instructions."]
      ],
      equation: "PVⁿ = constant",
      equationNote: "Polytropic relation for an idealised process; P is absolute pressure, V volume and n the polytropic exponent. It is not a universal model for every compressor.",
      marine: "Apply gas compression principles to starting-air systems, control air, service air, refrigeration compressors and turbocharger operation."
    },
    {
      title: "Marine Engineering Applications",
      kicker: "SYSTEM INTEGRATION / SHIPBOARD PRACTICE",
      intro: "This module connects the scientific principles to real marine installations, operating measurements and engineering decisions.",
      objectives: [
        "Trace heat and fluid paths in shipboard systems.",
        "Interpret operating trends rather than isolated readings.",
        "Relate system performance to energy balances.",
        "Recognise safety and environmental constraints."
      ],
      focus: "A machinery system is interconnected. A change in one operating condition may affect flow, heat transfer, pressure, efficiency and equipment reliability elsewhere.",
      lessons: [
        ["Jacket-water cooling", "Engine heat is transferred to jacket water and then rejected through a cooler. Flow, temperature difference, fouling and control-valve behaviour influence thermal performance."],
        ["Lubricating-oil cooling", "Oil temperature and viscosity affect lubrication. Cooler performance must be assessed alongside oil flow, pressure, filter condition and engine operating requirements."],
        ["Exhaust-gas heat recovery", "Exhaust gas carries recoverable thermal energy. Economisers can use this energy to generate steam, but fouling, soot fires, corrosion and gas-side pressure loss require attention."],
        ["System-level diagnosis", "A useful diagnosis combines process measurements, equipment trends, physical inspection and a testable hypothesis. Do not replace components solely because one indicator appears abnormal."]
      ],
      equation: "Q̇ = ṁ cp (Tout − Tin)",
      equationNote: "Heat-transfer rate (W); mass flow rate ṁ (kg/s); specific heat cp (J/kg·K); temperature difference (K).",
      marine: "Integrate thermodynamic and fluid-mechanical reasoning when diagnosing engine cooling, fuel heating, steam, compressed air, refrigeration and pumping installations."
    },
    {
      title: "Engineering Failure Analysis",
      kicker: "TROUBLESHOOTING / CONDITION ASSESSMENT",
      intro: "Failure analysis uses measurements, physical evidence and engineering models to distinguish symptoms from root causes.",
      objectives: [
        "Build a structured troubleshooting sequence.",
        "Differentiate hydraulic and thermal symptoms.",
        "Identify common pump and heat-exchanger failure modes.",
        "Use evidence to test and revise a diagnosis."
      ],
      focus: "A high temperature, low pressure or reduced flow is a symptom, not a root cause. Multiple faults can produce similar symptoms, so diagnosis must be evidence-led.",
      lessons: [
        ["Pump underperformance", "Possible causes include air ingress, inadequate suction head, blocked strainers, incorrect rotation, impeller damage, excessive system resistance or instrument error."],
        ["Heat exchanger deterioration", "Fouling, scaling, corrosion, leakage, damaged plates or tubes and flow maldistribution can reduce heat-transfer performance or cause cross-contamination."],
        ["Cavitation damage", "Cavitation may produce noise, vibration, unstable delivery and surface pitting. Check suction pressure, liquid temperature, flow rate and installation conditions."],
        ["Root-cause method", "Record the symptom, validate instruments, compare trends, establish the system boundary, list plausible causes, perform safe checks and confirm the cause before corrective action."]
      ],
      equation: "ΔP = ρgΔz",
      equationNote: "Hydrostatic pressure difference for a static fluid of constant density. For flowing systems, include velocity, friction and equipment terms as appropriate.",
      marine: "Use approved vessel procedures, isolation and permit-to-work controls. Never defeat protective devices or alter operating limits to test a theory."
    }
  ];

  /* =========================================================
     02. MODULE NAVIGATION AND COMPLETION
  ========================================================= */

  const moduleNav = $("#module-navigation");
  const completedModules = new Set();
  let currentModule = 0;

  function renderModule(index) {
    currentModule = Math.max(0, Math.min(index, modules.length - 1));
    const item = modules[currentModule];

    $("#module-kicker").textContent = `MODULE ${String(currentModule + 1).padStart(2, "0")} / ${item.kicker}`;
    $("#module-title").textContent = item.title;
    $("#module-intro").textContent = item.intro;
    $("#module-focus").textContent = item.focus;
    $("#module-equation").textContent = item.equation;
    $("#module-equation-note").textContent = item.equationNote;
    $("#module-marine").textContent = item.marine;

    $("#module-objectives").innerHTML = item.objectives
      .map(text => `<li>${escapeHTML(text)}</li>`).join("");

    $("#module-lessons").innerHTML = item.lessons.map(([title, text]) => `
      <div class="lesson-card">
        <h5>${escapeHTML(title)}</h5>
        <p>${escapeHTML(text)}</p>
      </div>
    `).join("");

    $$(".module-nav-item").forEach((button, i) => {
      button.classList.toggle("active", i === currentModule);
      button.classList.toggle("done", completedModules.has(i));
      button.setAttribute("aria-current", i === currentModule ? "step" : "false");
    });

    $("#module-status").textContent = completedModules.has(currentModule) ? "STUDIED ✓" : "IN PROGRESS";
    $("#complete-module").textContent = completedModules.has(currentModule) ? "Studied ✓" : "Mark as studied ✓";
    $("#previous-module").disabled = currentModule === 0;
    $("#next-module").disabled = currentModule === modules.length - 1;
    updateModuleProgress();
  }

  function updateModuleProgress() {
    const total = modules.length;
    const done = completedModules.size;
    $("#progress-label").textContent = `${done} / ${total}`;
    $("#module-progress").style.width = `${(done / total) * 100}%`;
  }

  moduleNav.addEventListener("click", event => {
    const button = event.target.closest("[data-module]");
    if (button) renderModule(Number(button.dataset.module));
  });

  $("#previous-module").addEventListener("click", () => renderModule(currentModule - 1));
  $("#next-module").addEventListener("click", () => renderModule(currentModule + 1));
  $("#complete-module").addEventListener("click", () => {
    if (completedModules.has(currentModule)) completedModules.delete(currentModule);
    else completedModules.add(currentModule);
    renderModule(currentModule);
  });

  $("#module-count").textContent = String(modules.length);
  renderModule(0);

  /* =========================================================
     03. ENGINEERING VISUAL LAB
     Click each visual card to open component explanations.
  ========================================================= */

  const visualData = {
    rankine: {
      title: "Rankine Steam Power Cycle",
      intro: "The ideal Rankine cycle models a steam power plant using four principal processes. The diagram is simplified; actual installations contain valves, drains, controls, auxiliaries and protection systems.",
      diagram: "rankine",
      components: [
        ["Boiler / steam generator", "Adds heat to pressurised feedwater. The working fluid may leave as saturated or superheated steam depending on plant design."],
        ["Steam turbine", "Expands steam and converts part of its enthalpy drop into shaft work. Actual turbine performance is affected by aerodynamic and mechanical losses."],
        ["Condenser", "Rejects heat from exhaust steam and condenses it into liquid. Cooling-water performance and air removal affect condenser pressure."],
        ["Feed pump", "Raises condensate pressure to the boiler pressure. Pump work is usually smaller than turbine work but is not zero."]
      ],
      operation: "Water is pressurised by the feed pump, heated in the boiler, expanded through the turbine and condensed before returning to the pump. The net cycle work is turbine work minus pump work. Heat rejected at the condenser is essential to completing the cycle.",
      note: "Engineering check: a real cycle is not perfectly isentropic. Use actual component efficiencies and property data when calculating performance. Do not infer steam quality from pressure alone inside the saturation region."
    },
    centrifugal: {
      title: "Centrifugal Pump — Main Components",
      intro: "A centrifugal pump converts mechanical shaft input into hydraulic energy. Its performance depends on the impeller, casing, suction conditions and connected system.",
      diagram: "centrifugal",
      components: [
        ["Impeller", "The rotating impeller transfers energy to the liquid through its blades. Impeller geometry, speed and diameter influence the pump curve."],
        ["Pump casing / volute", "Collects flow leaving the impeller and converts part of its velocity into pressure. Wear or internal recirculation can reduce performance."],
        ["Suction nozzle", "Carries liquid into the pump. Excessive suction losses, air ingress or inadequate available NPSH can cause unstable operation."],
        ["Discharge nozzle", "Delivers pressurised liquid to the system. The delivered flow is determined by the intersection of pump and system curves."],
        ["Shaft seal and bearings", "The seal limits leakage around the shaft; bearings support rotation and alignment. Their condition influences reliability and vibration."]
      ],
      operation: "Liquid enters the impeller eye and receives energy as the impeller rotates. The casing collects the flow and converts velocity energy into pressure. The pump develops head; the system determines the operating flow.",
      note: "Cavitation is not simply 'air in the pump'. It involves vapour cavities forming when local pressure falls sufficiently, then collapsing in higher-pressure regions. Check suction conditions and NPSH margin."
    },
    exchanger: {
      title: "Shell-and-Tube Heat Exchanger",
      intro: "A heat exchanger transfers thermal energy between two streams. In this simplified illustration, one stream flows through tubes while the other flows around the tube bundle inside the shell.",
      diagram: "exchanger",
      components: [
        ["Tube bundle", "Provides the heat-transfer surface. Material selection, wall thickness, fouling and corrosion resistance influence performance."],
        ["Shell side", "Contains the second fluid and guides it around the tubes. Baffles may direct flow and improve heat transfer, while also adding pressure loss."],
        ["Tube-side inlet and outlet", "Carry one fluid through the tubes. Flow distribution, velocity and deposits influence heat-transfer performance and pressure drop."],
        ["Shell-side inlet and outlet", "Carry the other fluid through the shell. Poor distribution or bypassing can reduce effective heat-transfer area."],
        ["Tube sheets and seals", "Separate the two fluid circuits. Leakage can cause cross-contamination and requires appropriate investigation."]
      ],
      operation: "Heat passes from the hot fluid to the separating wall and then to the colder fluid. The overall rate depends on the temperature driving force, effective area and overall heat-transfer coefficient.",
      note: "A high outlet temperature does not uniquely prove exchanger fouling. Check inlet temperatures, both flow rates, pressure drops, bypass valves and measurement accuracy."
    },
    pipe: {
      title: "Pipe Flow and Pressure Loss",
      intro: "Flow through a pipe loses mechanical energy through friction and local disturbances. A restriction can increase resistance and change both pressure and flow.",
      diagram: "pipe",
      components: [
        ["Upstream section", "Provides the approach flow. Velocity profile and upstream disturbances can affect local measurements."],
        ["Restriction / fitting", "Changes flow area or direction, producing local acceleration, separation and irreversible pressure loss."],
        ["Downstream section", "Flow may require distance to recover after a disturbance. Pressure taps should be located appropriately for the measurement objective."],
        ["Pressure measurement points", "Comparing pressures helps identify system behaviour, but readings must be interpreted with elevation and velocity effects in mind."]
      ],
      operation: "As fluid moves through a pipe, wall shear and local disturbances dissipate mechanical energy. The resulting head loss depends on flow velocity, pipe dimensions, roughness, fittings and fluid properties.",
      note: "A pressure difference across a component is not automatically equal to friction loss unless elevation, velocity changes and any equipment energy transfer are accounted for."
    },
    engine: {
      title: "Piston–Cylinder Thermodynamic System",
      intro: "A piston-cylinder arrangement is a useful closed-system model for studying heat transfer, boundary work and changes in internal energy.",
      diagram: "engine",
      components: [
        ["Cylinder", "Contains the working gas and defines part of the system boundary. Heat transfer may occur through its walls."],
        ["Piston", "Moves under gas pressure and external loading. Its displacement changes the gas volume and creates boundary work."],
        ["Working gas", "Its pressure, temperature and volume define the thermodynamic state. Real engine gases also undergo combustion and composition changes."],
        ["Heat interaction", "Energy may enter or leave through the boundary. The direction depends on the temperature difference and process conditions."],
        ["Boundary work", "For a quasi-equilibrium process, boundary work is the integral of pressure with respect to volume change."]
      ],
      operation: "When the gas expands against an external load, it performs boundary work. When compressed, work is done on the gas. For a closed system, the first law connects heat transfer, work and changes in stored energy.",
      note: "Do not apply a constant-pressure or constant-temperature formula unless the process justifies it. In an actual diesel cylinder, pressure and temperature vary throughout the cycle."
    },
    compressor: {
      title: "Marine Air Compression System",
      intro: "A compressed-air installation raises air pressure and stores it in a receiver for starting, control or service duties, depending on the system design.",
      diagram: "compressor",
      components: [
        ["Compressor element", "Raises gas pressure by mechanical work. Compression increases air temperature and may be performed in multiple stages."],
        ["Intercooler / aftercooler", "Removes heat between stages or after final compression. Cooling reduces discharge temperature and can promote moisture condensation."],
        ["Moisture separator and drains", "Remove condensed water and contaminants. Drain arrangements must be maintained and operated according to approved procedures."],
        ["Air receiver", "Stores compressed air and smooths demand fluctuations. It requires pressure protection, inspection and correct isolation arrangements."],
        ["Pressure protection", "Relief devices and controls protect the installation from excessive pressure. Never isolate or defeat protective devices to test a system."]
      ],
      operation: "The compressor draws in air, compresses it and sends it through cooling and separation equipment to the receiver. Pressure controls manage loading and unloading, while safety devices protect against overpressure.",
      note: "Starting-air systems are safety-critical. Follow vessel procedures, maker instructions and applicable regulations. Never use oxygen in place of compressed air for starting or cleaning."
    }
  };

  const modal = $("#visual-modal");
  const closeModalButton = $("#modal-close");
  let lastFocusedElement = null;

  function diagramMarkup(type) {
    const diagrams = {
      rankine: `<svg viewBox="0 0 420 230" role="img" aria-label="Rankine cycle schematic">
        <rect x="35" y="78" width="90" height="72" rx="10" fill="#261b48" stroke="#c084fc" stroke-width="2"/>
        <rect x="165" y="25" width="95" height="60" rx="10" fill="#152a40" stroke="#38bdf8" stroke-width="2"/>
        <rect x="290" y="78" width="95" height="72" rx="10" fill="#34223d" stroke="#f0c46a" stroke-width="2"/>
        <rect x="165" y="160" width="95" height="48" rx="9" fill="#152c32" stroke="#5eead4" stroke-width="2"/>
        <g fill="#fff" font-size="11" text-anchor="middle"><text x="80" y="118">BOILER</text><text x="212" y="60">TURBINE</text><text x="337" y="118">CONDENSER</text><text x="212" y="190">PUMP</text></g>
        <g fill="none" stroke="#c084fc" stroke-width="3"><path d="M125 95 H165"/><path d="M260 55 H337 V78"/><path d="M337 150 V184 H260"/><path d="M165 184 H80 V150"/></g>
      </svg>`,
      centrifugal: `<svg viewBox="0 0 420 230" role="img" aria-label="Centrifugal pump cutaway">
        <circle cx="205" cy="115" r="77" fill="#181a3a" stroke="#a78bfa" stroke-width="3"/>
        <circle cx="205" cy="115" r="22" fill="#32204e" stroke="#e9d5ff" stroke-width="2"/>
        <g stroke="#38bdf8" stroke-width="8" stroke-linecap="round" fill="none"><path d="M205 93 Q240 68 260 91"/><path d="M227 115 Q254 135 236 155"/><path d="M205 137 Q180 164 154 143"/><path d="M183 115 Q157 91 176 72"/></g>
        <path d="M282 75 H370 V155 H282" fill="none" stroke="#f0c46a" stroke-width="3"/>
        <path d="M45 115 H183" stroke="#5eead4" stroke-width="12" stroke-linecap="round"/>
        <g fill="#fff" font-size="11"><text x="42" y="91">SUCTION</text><text x="305" y="62">DISCHARGE</text><text x="180" y="215">IMPELLER</text></g>
      </svg>`,
      exchanger: `<svg viewBox="0 0 420 230" role="img" aria-label="Heat exchanger schematic">
        <rect x="55" y="58" width="310" height="115" rx="48" fill="#121b35" stroke="#a78bfa" stroke-width="3"/>
        <g stroke="#38bdf8" stroke-width="5"><path d="M80 83 H340"/><path d="M80 103 H340"/><path d="M80 123 H340"/><path d="M80 143 H340"/></g>
        <g stroke="#f0b86a" stroke-width="4" fill="none"><path d="M55 115 H30 V45 H105"/><path d="M365 115 H390 V185 H315"/></g>
        <g fill="#fff" font-size="11"><text x="30" y="31">HOT SIDE</text><text x="300" y="207">COLD SIDE</text><text x="165" y="192">TUBE BUNDLE</text></g>
      </svg>`,
      pipe: `<svg viewBox="0 0 420 230" role="img" aria-label="Pipe restriction schematic">
        <path d="M30 75 H150 L180 105 H240 L270 75 H390 V155 H270 L240 125 H180 L150 155 H30 Z" fill="#171c3b" stroke="#a78bfa" stroke-width="3"/>
        <path d="M38 115 H380" stroke="#38bdf8" stroke-width="9" stroke-dasharray="14 8"/>
        <g fill="#fff" font-size="12"><text x="40" y="57">P₁</text><text x="350" y="57">P₂</text><text x="175" y="190">RESTRICTION</text></g>
      </svg>`,
      engine: `<svg viewBox="0 0 420 230" role="img" aria-label="Piston cylinder diagram">
        <rect x="135" y="35" width="150" height="145" rx="10" fill="#171b39" stroke="#a78bfa" stroke-width="3"/>
        <rect x="148" y="50" width="124" height="63" fill="#51264d"/>
        <rect x="148" y="113" width="124" height="18" fill="#c4b5fd" stroke="#fff" stroke-width="2"/>
        <path d="M210 131 V190" stroke="#38bdf8" stroke-width="12"/>
        <g fill="#fff" font-size="11"><text x="25" y="95">HEAT INPUT Q</text><text x="292" y="95">PISTON</text><text x="178" y="215">WORK OUTPUT</text></g>
      </svg>`,
      compressor: `<svg viewBox="0 0 420 230" role="img" aria-label="Air compressor system">
        <rect x="65" y="65" width="110" height="95" rx="14" fill="#202044" stroke="#a78bfa" stroke-width="3"/>
        <circle cx="120" cy="112" r="28" fill="none" stroke="#38bdf8" stroke-width="4"/>
        <path d="M120 84 Q145 105 120 112 Q100 130 120 140" stroke="#38bdf8" stroke-width="4" fill="none"/>
        <path d="M175 112 H230" stroke="#f0c46a" stroke-width="5"/>
        <rect x="230" y="52" width="105" height="125" rx="28" fill="#142b39" stroke="#5eead4" stroke-width="3"/>
        <g fill="#fff" font-size="11"><text x="80" y="48">COMPRESSOR</text><text x="245" y="198">AIR RECEIVER</text></g>
      </svg>`
    };
    return diagrams[type] || "";
  }

  function openVisual(key, trigger) {
    const data = visualData[key];
    if (!data) return;

    lastFocusedElement = trigger || document.activeElement;
    $("#visual-modal-title").textContent = data.title;
    $("#visual-modal-intro").textContent = data.intro;
    $("#visual-modal-diagram").innerHTML = diagramMarkup(data.diagram);
    $("#visual-modal-components").innerHTML = data.components.map(([name, description]) => `
      <div class="component-item">
        <strong>${escapeHTML(name)}</strong>
        <p>${escapeHTML(description)}</p>
      </div>
    `).join("");
    $("#visual-modal-operation").textContent = data.operation;
    $("#visual-modal-note").textContent = data.note;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModalButton.focus();
  }

  function closeVisual() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  $$(".visual-card[data-visual]").forEach(card => {
    card.addEventListener("click", () => openVisual(card.dataset.visual, card));
  });

  closeModalButton.addEventListener("click", closeVisual);
  $$("[data-close-modal]").forEach(element => element.addEventListener("click", closeVisual));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeVisual();

    if (event.key === "Tab" && modal.classList.contains("open")) {
      const focusable = $$("button, a, input, [tabindex]:not([tabindex='-1'])", modal)
        .filter(element => !element.disabled);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* =========================================================
     04. ENGINEERING CALCULATORS
  ========================================================= */

  function numberFrom(id) {
    const value = Number($(id).value);
    return Number.isFinite(value) ? value : NaN;
  }

  function showResult(id, message, isError = false) {
    const element = $(id);
    element.textContent = message;
    element.style.color = isError ? "#fb7185" : "";
    element.style.borderColor = isError ? "rgba(251,113,133,.4)" : "";
  }

  $("#calculate-energy").addEventListener("click", () => {
    const Q = numberFrom("#heat-input");
    const W = numberFrom("#work-output");

    if (!Number.isFinite(Q) || !Number.isFinite(W)) {
      showResult("#energy-result", "Enter valid numerical values.", true);
      return;
    }

    const deltaU = Q - W;
    showResult("#energy-result", `ΔU = ${formatNumber(deltaU)} kJ`);
  });

  $("#calculate-flow").addEventListener("click", () => {
    const Q = numberFrom("#flow-rate");
    const D = numberFrom("#pipe-diameter");

    if (!(Q > 0) || !(D > 0)) {
      showResult("#flow-result", "Flow rate and diameter must be greater than zero.", true);
      return;
    }

    const area = Math.PI * D ** 2 / 4;
    const velocity = Q / area;
    showResult("#flow-result", `A = ${formatNumber(area, 5)} m² · v = ${formatNumber(velocity, 3)} m/s`);
  });

  $("#calculate-heat").addEventListener("click", () => {
    const mass = numberFrom("#mass-flow");
    const cp = numberFrom("#specific-heat");
    const deltaT = numberFrom("#temperature-change");

    if (!(mass >= 0) || !(cp > 0) || !Number.isFinite(deltaT)) {
      showResult("#heat-result", "Enter valid mass, specific heat and temperature change.", true);
      return;
    }

    const heat = mass * cp * deltaT;
    showResult("#heat-result", `Q = ${formatNumber(heat, 2)} kJ`);
  });

  $("#calculate-reynolds").addEventListener("click", () => {
    const velocity = numberFrom("#reynolds-velocity");
    const diameter = numberFrom("#reynolds-diameter");
    const viscosity = numberFrom("#kinematic-viscosity");

    if (!(velocity > 0) || !(diameter > 0) || !(viscosity > 0)) {
      showResult("#reynolds-result", "Velocity, diameter and viscosity must be greater than zero.", true);
      return;
    }

    const Re = velocity * diameter / viscosity;
    let classification = "Transitional / context dependent";
    if (Re < 2300) classification = "Generally laminar";
    if (Re > 4000) classification = "Generally turbulent";

    showResult("#reynolds-result", `Re = ${formatNumber(Re, 0)} · ${classification}`);
  });

  /* =========================================================
     05. MARINE CASE STUDY
  ========================================================= */

  const caseOptions = $$("#case-options button");
  const caseFeedback = $("#case-feedback");

  caseOptions.forEach(button => {
    button.addEventListener("click", () => {
      caseOptions.forEach(option => {
        option.classList.remove("correct", "incorrect");
        option.disabled = true;
      });

      if (button.dataset.answer === "b") {
        button.classList.add("correct");
        caseFeedback.textContent = "Correct. Validate the instruments and establish the actual thermal and hydraulic conditions before deciding on corrective action. This avoids replacing a component based on an unverified assumption.";
      } else {
        button.classList.add("incorrect");
        $("#case-options [data-answer='b']").classList.add("correct");
        caseFeedback.textContent = "Not the best first step. A defensible diagnosis begins with safe verification of readings, trends, flow and heat-transfer conditions. Increasing load or replacing a component without evidence can worsen the situation or hide the actual fault.";
      }
    });
  });

  /* =========================================================
     06. FINAL ASSESSMENT — 20 QUESTIONS
  ========================================================= */

  const questions = [
    {
      topic: "THERMODYNAMICS",
      question: "Which statement best describes the first law of thermodynamics?",
      answers: [
        "Energy can be created if the process is sufficiently efficient.",
        "Energy is conserved; it can cross a boundary or change form.",
        "Heat always flows from a colder body to a hotter body.",
        "Entropy must remain constant in every process."
      ],
      correct: 1,
      explanation: "The first law is conservation of energy. Energy may be transferred as heat or work and may change form, but it is not created or destroyed."
    },
    {
      topic: "SYSTEMS & PROPERTIES",
      question: "Which is an intensive thermodynamic property?",
      answers: ["Total internal energy", "Total volume", "Temperature", "Total mass"],
      correct: 2,
      explanation: "Temperature does not depend on the quantity of matter. Total mass, volume and internal energy are extensive properties."
    },
    {
      topic: "PURE SUBSTANCES",
      question: "A saturated liquid-vapour mixture has a quality x of 0.25. What does this indicate?",
      answers: [
        "25% of the mixture mass is vapour.",
        "25% of the mixture volume is vapour.",
        "The pressure is 25% of critical pressure.",
        "The temperature is 25% of saturation temperature."
      ],
      correct: 0,
      explanation: "Quality is the vapour mass fraction, not the volume fraction. A small vapour mass fraction can occupy a large fraction of the total volume."
    },
    {
      topic: "FIRST LAW",
      question: "A closed system receives 500 kJ of heat and performs 180 kJ of work. Neglecting kinetic and potential energy changes, what is ΔU?",
      answers: ["680 kJ", "320 kJ", "−320 kJ", "−680 kJ"],
      correct: 1,
      explanation: "Using ΔU = Q − W, the internal-energy change is 500 − 180 = 320 kJ."
    },
    {
      topic: "SECOND LAW",
      question: "For a real irreversible process, entropy generation is:",
      answers: ["Always negative", "Always zero", "Positive", "Unrelated to the second law"],
      correct: 2,
      explanation: "Entropy generation is positive for irreversible processes and zero for an ideal reversible process."
    },
    {
      topic: "HEAT ENGINES",
      question: "In the Carnot efficiency equation, reservoir temperatures must be expressed in:",
      answers: ["Degrees Celsius", "Kelvin", "Fahrenheit", "Any temperature scale without conversion"],
      correct: 1,
      explanation: "The Carnot relation uses absolute temperature. Kelvin is the standard SI absolute temperature scale."
    },
    {
      topic: "POWER CYCLES",
      question: "Which process is part of the ideal Diesel cycle?",
      answers: [
        "Constant-pressure heat addition",
        "Constant-temperature compression",
        "Constant-volume heat addition only",
        "Constant-entropy heat rejection"
      ],
      correct: 0,
      explanation: "The ideal Diesel cycle includes isentropic compression, constant-pressure heat addition, isentropic expansion and constant-volume heat rejection."
    },
    {
      topic: "RANKINE CYCLE",
      question: "What is the primary function of the condenser in a Rankine cycle?",
      answers: [
        "Increase feedwater pressure",
        "Add heat to the working fluid",
        "Reject heat and condense exhaust vapour",
        "Convert shaft work into boiler heat"
      ],
      correct: 2,
      explanation: "The condenser rejects heat and returns the working fluid to the liquid state so it can be pumped back to boiler pressure."
    },
    {
      topic: "HEAT TRANSFER",
      question: "Which heat-transfer mode can occur through a vacuum?",
      answers: ["Conduction only", "Convection only", "Radiation", "None of them"],
      correct: 2,
      explanation: "Thermal radiation is electromagnetic energy transfer and does not require a material medium."
    },
    {
      topic: "CONVECTION",
      question: "In Newton's law of cooling, the convective heat-transfer rate is proportional to:",
      answers: [
        "Surface area and surface-to-fluid temperature difference",
        "Pipe length only",
        "Fluid pressure only",
        "Density divided by gravity"
      ],
      correct: 0,
      explanation: "Q̇ = hA(Ts − T∞). The heat-transfer coefficient, area and temperature difference determine the convective rate in this model."
    },
    {
      topic: "HEAT EXCHANGERS",
      question: "What is a likely consequence of significant fouling on a heat exchanger surface?",
      answers: [
        "An increase in effective thermal conductivity in every case",
        "Additional thermal resistance and reduced heat-transfer performance",
        "Automatic elimination of pressure drop",
        "A guaranteed increase in both streams' flow rates"
      ],
      correct: 1,
      explanation: "Fouling adds resistance to heat transfer and may also restrict flow, increasing pressure drop."
    },
    {
      topic: "FLUID STATICS",
      question: "In a static liquid of constant density, pressure increases with:",
      answers: ["Height above the free surface", "Depth below the free surface", "Pipe roughness only", "Fluid velocity"],
      correct: 1,
      explanation: "Hydrostatic pressure increases with depth according to P = P₀ + ρgh."
    },
    {
      topic: "CONTINUITY",
      question: "For steady incompressible flow in a pipe, if the cross-sectional area decreases while flow rate remains constant, mean velocity:",
      answers: ["Decreases", "Increases", "Becomes zero", "Must remain unchanged"],
      correct: 1,
      explanation: "Continuity gives Q = AV. If Q is constant and area decreases, mean velocity must increase."
    },
    {
      topic: "BERNOULLI",
      question: "Which condition is required for the simple Bernoulli equation in its usual form?",
      answers: [
        "Significant friction losses must be included implicitly",
        "Steady incompressible flow along a streamline with no shaft work or heat transfer in the ideal model",
        "The fluid must be stationary",
        "The pipe must be horizontal in every application"
      ],
      correct: 1,
      explanation: "The simple form assumes ideal conditions. Real systems need an extended energy equation that accounts for pumps, turbines and losses."
    },
    {
      topic: "PIPE FLOW",
      question: "The Reynolds number compares:",
      answers: [
        "Pressure and temperature",
        "Inertial and viscous effects",
        "Heat and shaft work",
        "Pipe length and surface area"
      ],
      correct: 1,
      explanation: "Reynolds number is the ratio of inertial to viscous effects and helps classify flow regimes."
    },
    {
      topic: "PRESSURE LOSSES",
      question: "Which equation is commonly used to estimate major friction head loss in a pipe?",
      answers: ["Darcy–Weisbach", "Carnot", "Fourier", "Stefan–Boltzmann"],
      correct: 0,
      explanation: "The Darcy–Weisbach equation relates head loss to friction factor, pipe length-to-diameter ratio and velocity head."
    },
    {
      topic: "PUMPS",
      question: "What is the hydraulic power delivered to a liquid by a pump?",
      answers: ["ρgQH", "Q/ρgH", "η/ρgQ", "ρ/QH"],
      correct: 0,
      explanation: "Hydraulic power is ρgQH. Shaft input power is higher when pump efficiency is below 100%."
    },
    {
      topic: "CAVITATION",
      question: "Cavitation risk increases when:",
      answers: [
        "Suction pressure margin is reduced and local pressure falls near vapour pressure",
        "Liquid pressure is always far above vapour pressure",
        "The pump is stopped and isolated",
        "The pipe diameter increases under every condition"
      ],
      correct: 0,
      explanation: "Cavitation occurs when local pressure becomes sufficiently low for vapour cavities to form. NPSH margin is a key consideration."
    },
    {
      topic: "COMPRESSORS",
      question: "Why is intercooling used in multistage compression?",
      answers: [
        "To increase the gas temperature before every stage",
        "To reduce the gas temperature and often reduce total compression work",
        "To eliminate all compressor losses",
        "To convert the compressor into a turbine"
      ],
      correct: 1,
      explanation: "Intercooling reduces the specific volume entering a subsequent stage and can lower total compression work."
    },
    {
      topic: "MARINE ENGINEERING",
      question: "A ship's jacket-water outlet temperature is rising. What is the most defensible initial diagnostic approach?",
      answers: [
        "Increase engine load immediately",
        "Replace the cooler without inspecting it",
        "Verify measurements and assess flow, temperatures and heat-transfer conditions",
        "Disable the temperature alarm"
      ],
      correct: 2,
      explanation: "A symptom does not identify a root cause. Validate instruments, compare trends and examine both thermal and hydraulic conditions using approved procedures."
    }
  ];

  let currentQuestion = 0;
  const userAnswers = new Array(questions.length).fill(null);
  let submitted = false;

  function renderQuestion() {
    const item = questions[currentQuestion];

    $("#quiz-counter").textContent = `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;
    $("#quiz-topic").textContent = item.topic;
    $("#quiz-question").textContent = item.question;
    $("#quiz-progress").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    $("#quiz-answers").innerHTML = item.answers.map((answer, index) => {
      const selected = userAnswers[currentQuestion] === index;
      let stateClass = selected ? "selected" : "";

      if (submitted && index === item.correct) stateClass = "correct-answer";
      else if (submitted && selected && index !== item.correct) stateClass = "wrong-answer";

      return `
        <button type="button" class="quiz-answer ${stateClass}" data-answer="${index}" ${submitted ? "disabled" : ""}>
          <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
          <span>${escapeHTML(answer)}</span>
        </button>
      `;
    }).join("");

    $("#quiz-feedback").textContent = submitted
      ? `${userAnswers[currentQuestion] === item.correct ? "Correct answer. " : "Your answer was not correct. "}${item.explanation}`
      : "";

    $("#quiz-previous").disabled = currentQuestion === 0 || submitted;
    $("#quiz-next").classList.toggle("hidden", currentQuestion === questions.length - 1 || submitted);
    $("#quiz-submit").classList.toggle("hidden", currentQuestion !== questions.length - 1 || submitted);
    $("#quiz-restart").classList.toggle("hidden", !submitted);
  }

  $("#quiz-answers").addEventListener("click", event => {
    const button = event.target.closest("[data-answer]");
    if (!button || submitted) return;

    userAnswers[currentQuestion] = Number(button.dataset.answer);
    renderQuestion();
  });

  $("#quiz-previous").addEventListener("click", () => {
    if (currentQuestion > 0 && !submitted) {
      currentQuestion--;
      renderQuestion();
    }
  });

  $("#quiz-next").addEventListener("click", () => {
    if (currentQuestion < questions.length - 1 && !submitted) {
      currentQuestion++;
      renderQuestion();
    }
  });

  $("#quiz-submit").addEventListener("click", () => {
    const unanswered = userAnswers.filter(answer => answer === null).length;

    if (unanswered > 0) {
      $("#quiz-feedback").textContent = `You still have ${unanswered} unanswered question(s). Review all questions before submitting.`;
      return;
    }

    submitted = true;
    const score = userAnswers.reduce((total, answer, index) => {
      return total + (answer === questions[index].correct ? 1 : 0);
    }, 0);

    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 70;

    $("#quiz-result").classList.remove("hidden");
    $("#quiz-result").innerHTML = `
      <strong>${percentage.toFixed(0)}%</strong>
      <p>${score} correct answers out of ${questions.length}.</p>
      <p>${passed
        ? "Assessment passed. You achieved the required 70% threshold."
        : "Assessment not passed yet. Review the explanations and restart the assessment to try again."}</p>
      <p>Use Previous and Next is replaced by the full answer review below.</p>
      <div class="review-list">
        ${questions.map((item, index) => `
          <div class="review-item">
            <b>${String(index + 1).padStart(2, "0")}. ${escapeHTML(item.topic)}</b>
            <p>${escapeHTML(item.question)}</p>
            <p class="${userAnswers[index] === item.correct ? "review-correct" : "review-wrong"}">
              Your answer: ${escapeHTML(item.answers[userAnswers[index]])}
            </p>
            <p class="review-correct">Correct answer: ${escapeHTML(item.answers[item.correct])}</p>
            <small>${escapeHTML(item.explanation)}</small>
          </div>
        `).join("")}
      </div>
    `;

    renderQuestion();
    $("#quiz-result").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#quiz-restart").addEventListener("click", () => {
    currentQuestion = 0;
    submitted = false;
    userAnswers.fill(null);
    $("#quiz-result").classList.add("hidden");
    $("#quiz-result").innerHTML = "";
    renderQuestion();
  });

  renderQuestion();

  /* =========================================================
     07. PAGE UTILITIES
  ========================================================= */

  const backToTop = $("#back-to-top");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function formatNumber(value, decimals = 2) {
    return new Intl.NumberFormat("en-US", {
      maximumFractionDigits: decimals
    }).format(value);
  }
});