
"use strict";

/* =========================================================
   MARITERRA — AUXILIARY MACHINERY
   Discipline 10 / Engineering Division
   File: auxiliary-machinery.js
   ========================================================= */

(() => {
  const TOPIC = "auxiliary-machinery";
  const ROOT_ID = "main-content";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const root = document.getElementById(ROOT_ID);

  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const requestedTopic = params.get("topic");

  // This page is dedicated to Auxiliary Machinery.
  if (requestedTopic && requestedTopic !== TOPIC) return;

  /* =========================================================
     1. ENGINEERING VISUAL LAB — INTERACTIVE IMAGE EXPLANATIONS
     ========================================================= */

  const visualData = {
    "centrifugal-pump": {
      code: "FLUID MACHINERY / AM-01",
      title: "Centrifugal Pump",
      intro: "A centrifugal pump converts mechanical energy supplied by a rotating shaft into hydraulic energy. It is widely used aboard ships for sea-water cooling, fresh-water circulation, ballast transfer, bilge services and general liquid transfer. The pump must be considered together with its complete piping system and operating point.",
      image: "remote",
      details: [
        {
          heading: "1. Impeller",
          text: "The rotating impeller transfers energy to the liquid through its blades. Liquid entering near the impeller eye is accelerated radially outward. Impeller geometry, diameter, rotational speed and blade condition influence the developed head and flow."
        },
        {
          heading: "2. Casing / Volute",
          text: "The casing collects liquid leaving the impeller. In a volute casing, the flow passage area generally increases toward the discharge. Part of the liquid's velocity energy is converted into pressure energy."
        },
        {
          heading: "3. Suction Connection",
          text: "The suction line supplies liquid to the impeller eye. Excessive suction losses, blocked strainers, air ingress or inadequate liquid level can reduce available NPSH and cause unstable operation."
        },
        {
          heading: "4. Discharge Connection",
          text: "The discharge connection directs pressurized liquid into the system. The operating flow depends on the intersection of the pump characteristic curve and the system resistance curve."
        },
        {
          heading: "5. Shaft, Bearings and Seal",
          text: "The shaft transmits torque from the driver. Bearings support the rotating assembly, while the mechanical seal or packing arrangement limits leakage where the shaft passes through the casing."
        },
        {
          heading: "Operating principle",
          text: "When the impeller rotates, it imparts momentum to the liquid. The liquid moves toward the impeller periphery, and the casing guides it to the discharge. The pressure at the impeller eye is lower than the pressure developed toward the periphery, enabling continuous suction when the installation is correctly designed and primed."
        }
      ],
      note: "A centrifugal pump does not automatically deliver its rated flow in every installation. Actual flow is determined by the pump curve, system curve, fluid properties, speed and condition of the equipment. Never diagnose a pump from discharge pressure alone."
    },

    "engine-room": {
      code: "SHIPBOARD INSTALLATION / AM-02",
      title: "Engine Room Systems",
      intro: "The engine room is an integrated machinery environment. Auxiliary machinery is interconnected through piping, electrical distribution, control systems, ventilation, drains and safety arrangements. Equipment performance must therefore be assessed in the context of the complete installation.",
      image: "remote",
      details: [
        {
          heading: "1. Machinery foundations",
          text: "Foundations transfer equipment weight and dynamic loads into the ship's structure. Alignment, rigidity, vibration isolation and access for inspection are important installation considerations."
        },
        {
          heading: "2. Piping networks",
          text: "Piping distributes fuel, lubricating oil, cooling water, compressed air, steam and other services. Pipe material, pressure rating, routing, supports, expansion and isolation arrangements must match the system duty."
        },
        {
          heading: "3. Electrical and control equipment",
          text: "Motor starters, switchboards, sensors, control panels and protective devices support equipment operation. Electrical protection and automation must be coordinated with the machinery's operating limits."
        },
        {
          heading: "4. Ventilation and access",
          text: "Ventilation removes heat and supports safe machinery-space conditions. Access routes, lifting arrangements and working clearances influence maintainability and emergency response."
        },
        {
          heading: "5. Bilge and drainage",
          text: "Drainage arrangements collect leakage and water accumulation. Bilge systems require appropriate monitoring and discharge arrangements, including pollution-prevention controls."
        },
        {
          heading: "System integration",
          text: "A failure in one auxiliary service may affect several other systems. For example, loss of cooling-water circulation can increase machinery temperatures, activate alarms and require load reduction or shutdown."
        }
      ],
      note: "The supplied engine-room image is a visual atmosphere reference, not a verified drawing of a particular vessel. Real layouts and equipment positions vary by ship type and design."
    },

    "compressor": {
      code: "COMPRESSED AIR / AM-03",
      title: "Starting Air Compressor",
      intro: "Marine starting-air compressors supply compressed air to starting-air receivers. In a typical large two-stroke diesel installation, stored compressed air is used to turn the engine during the starting sequence. Control air and service air may be supplied by separate or shared arrangements depending on the vessel design.",
      image: "illustration",
      details: [
        {
          heading: "1. Compression cylinder",
          text: "The piston moves inside the cylinder and reduces the trapped air volume. Pressure rises during the compression stroke. Cylinder cooling is important because compression increases air temperature."
        },
        {
          heading: "2. Suction and delivery valves",
          text: "Automatic non-return valves control air entry and discharge. Their condition affects volumetric efficiency, discharge temperature and compressor performance."
        },
        {
          heading: "3. Intercooler and aftercooler",
          text: "Cooling between compression stages reduces air temperature and compression work in multistage arrangements. Final cooling also helps remove moisture through condensate separation."
        },
        {
          heading: "4. Moisture separator",
          text: "Condensed water is separated from compressed air before it reaches downstream equipment. Effective drainage reduces corrosion and damage to receivers, valves and pneumatic components."
        },
        {
          heading: "5. Starting-air receiver",
          text: "The receiver stores compressed air for engine starting demand. It requires suitable pressure indication, safety protection, drainage and periodic inspection in accordance with applicable requirements."
        },
        {
          heading: "Thermodynamic principle",
          text: "For an ideal-gas model, compression changes pressure, volume and temperature. In a simplified isentropic model, pVᵏ = constant. Actual compressor performance differs because of heat transfer, pressure losses, clearance volume and mechanical inefficiencies."
        }
      ],
      note: "Starting-air systems contain stored energy and can present serious hazards. Receiver isolation, depressurization, drainage and maintenance must follow approved procedures and maker instructions."
    },

    "separator": {
      code: "OIL TREATMENT / AM-04",
      title: "Centrifugal Oil Purifier / Separator",
      intro: "A centrifugal separator removes water and solid contaminants from fuel or lubricating oil by using the density difference between separated phases under a strong centrifugal field. Separation quality depends on bowl speed, temperature, viscosity, throughput and correct interface adjustment.",
      image: "illustration",
      details: [
        {
          heading: "1. Rotating bowl",
          text: "The bowl rotates at high speed and produces a centrifugal field. Dense water and solids move toward the outer region, while the lighter oil phase moves closer to the axis."
        },
        {
          heading: "2. Disc stack",
          text: "A series of conical discs provides large separation area and short settling distances. The narrow spaces between discs improve separation compared with a simple open bowl."
        },
        {
          heading: "3. Feed distributor",
          text: "The distributor introduces the incoming liquid into the rotating bowl under controlled conditions. Incorrect feed conditions can disturb the separation process."
        },
        {
          heading: "4. Water and oil interface",
          text: "The interface position is important in purifier operation. Incorrect gravity-disc selection or interface settings can cause water carryover or oil loss."
        },
        {
          heading: "5. Sludge space and discharge",
          text: "Separated solids accumulate in the sludge region. Self-cleaning separators periodically discharge accumulated sludge according to their operating design."
        },
        {
          heading: "Separation principle",
          text: "The centrifugal acceleration is a = ω²r. Increasing angular speed greatly increases the acceleration field, while the separation behavior also depends on particle size, density difference and liquid viscosity."
        }
      ],
      note: "Do not confuse a purifier with a clarifier. Their separation objectives and operating arrangements differ. Follow the separator maker's instructions for temperature, throughput, gravity-disc selection and discharge intervals."
    },

    "heat-exchanger": {
      code: "THERMAL SYSTEMS / AM-05",
      title: "Marine Heat Exchanger",
      intro: "A heat exchanger transfers thermal energy between fluids at different temperatures, normally without allowing them to mix. Marine installations use shell-and-tube and plate heat exchangers in cooling, heating, oil conditioning and other thermal services.",
      image: "illustration",
      details: [
        {
          heading: "1. Heat-transfer plates or tubes",
          text: "These provide the heat-transfer surface. Their material, thickness, geometry and surface condition influence thermal performance, corrosion resistance and pressure capability."
        },
        {
          heading: "2. Hot and cold fluid passages",
          text: "Separate flow passages guide the two fluids. Counter-current flow often provides a higher mean temperature difference than parallel flow for comparable inlet conditions."
        },
        {
          heading: "3. Inlet and outlet connections",
          text: "Connections direct each fluid through its assigned passage. Flow distribution and pressure losses must be considered when evaluating exchanger performance."
        },
        {
          heading: "4. Gaskets and sealing",
          text: "In gasketed plate exchangers, gaskets separate adjacent fluid channels and prevent external leakage. Compatibility with temperature, pressure and fluid chemistry is essential."
        },
        {
          heading: "5. Fouling and corrosion",
          text: "Deposits reduce heat transfer and increase pressure drop. Marine growth, scale, oil contamination and corrosion products can affect cooling performance."
        },
        {
          heading: "Thermal relationship",
          text: "The basic heat-transfer rate is Q̇ = U × A × ΔTₘ. Overall heat-transfer coefficient U, surface area A and logarithmic mean temperature difference ΔTₘ govern the simplified exchanger duty."
        }
      ],
      note: "A high outlet temperature may result from inadequate flow, fouling, air locking, incorrect valve alignment or excessive thermal load. Compare both fluid-side temperatures and pressure drops before drawing conclusions."
    },

    "boiler": {
      code: "STEAM GENERATION / AM-06",
      title: "Marine Boiler",
      intro: "A marine boiler generates steam or hot water for shipboard services. Depending on vessel type and plant arrangement, steam may be used for fuel heating, tank heating, heating services, cargo operations and other auxiliary duties.",
      image: "illustration",
      details: [
        {
          heading: "1. Furnace and burner",
          text: "The burner prepares and combusts fuel with air. Correct atomization, air supply, ignition and flame monitoring are essential for stable and safe combustion."
        },
        {
          heading: "2. Heating surfaces",
          text: "Heat is transferred from combustion gases to the water or steam circuit through heating surfaces. Deposits and poor combustion can reduce heat-transfer efficiency."
        },
        {
          heading: "3. Steam and water spaces",
          text: "The boiler contains water and steam regions according to its design. Maintaining correct water level and water chemistry is essential for reliable operation."
        },
        {
          heading: "4. Feed-water system",
          text: "Feed pumps and control valves maintain the required water supply. Feed-water treatment helps control scale, corrosion and dissolved-gas effects."
        },
        {
          heading: "5. Safety and combustion controls",
          text: "Safety valves, pressure controls, low-water protection, flame safeguards and alarm systems protect the boiler from hazardous conditions."
        },
        {
          heading: "Thermodynamic concept",
          text: "Boiler duty is associated with the mass flow of steam and the enthalpy rise of the working fluid: Q̇ ≈ ṁ(h₂ − h₁). The actual energy balance must also account for boiler losses and auxiliary consumption."
        }
      ],
      note: "Boiler operation involves combustion, high temperature and pressurized fluids. Never bypass burner safeguards, low-water protection, safety valves or approved operating procedures."
    },

    "steering-gear": {
      code: "SHIP CONTROL / AM-07",
      title: "Electro-Hydraulic Steering Gear",
      intro: "Steering gear converts control commands into mechanical movement of the rudder. Modern installations commonly use electro-hydraulic power units, actuators and control arrangements designed to meet the vessel's steering performance and redundancy requirements.",
      image: "illustration",
      details: [
        {
          heading: "1. Hydraulic power unit",
          text: "Electric motors drive hydraulic pumps that supply pressurized oil to the steering circuit. Many installations use more than one power unit to provide redundancy and operational flexibility."
        },
        {
          heading: "2. Control valves",
          text: "Directional and flow-control valves route hydraulic oil to the appropriate actuator chambers in response to steering commands."
        },
        {
          heading: "3. Rams or rotary actuators",
          text: "Hydraulic pressure produces force or torque that moves the steering mechanism. Ram arrangements act on a tiller or equivalent mechanical linkage."
        },
        {
          heading: "4. Tiller and rudder stock",
          text: "The tiller transfers actuator force to the rudder stock, which rotates the rudder. Structural loads, mechanical clearances and alignment are important."
        },
        {
          heading: "5. Feedback and protection",
          text: "Position feedback, alarms, pressure monitoring and control circuits help detect faults and support reliable steering response."
        },
        {
          heading: "Hydraulic principle",
          text: "Pressure is force divided by area: p = F/A. For an ideal hydraulic actuator, increasing piston area increases available force for a given pressure, while displacement and flow determine actuator speed."
        }
      ],
      note: "Steering gear is safety-critical. Testing, emergency steering arrangements, isolation and maintenance must follow the ship's approved procedures and applicable requirements."
    },

    "bilge-ballast": {
      code: "SHIP SERVICES / AM-08",
      title: "Bilge and Ballast Systems",
      intro: "Bilge and ballast arrangements perform different but interconnected ship services. Bilge systems collect and manage unwanted water in machinery and other spaces, while ballast systems manage water in designated tanks to control draft, trim, stability and structural loading.",
      image: "illustration",
      details: [
        {
          heading: "1. Bilge wells and suction lines",
          text: "Bilge wells collect water from designated spaces. Suction arrangements allow collected liquid to be transferred through approved bilge systems."
        },
        {
          heading: "2. Bilge pumps and manifolds",
          text: "Pumps and distribution manifolds provide drainage capability. Correct valve alignment and system identification are essential to prevent unintended transfers."
        },
        {
          heading: "3. Ballast tanks",
          text: "Ballast tanks contain seawater or other approved ballast media. Their loading condition affects displacement, trim, draft, stability and hull-girder loading."
        },
        {
          heading: "4. Ballast pumps and valves",
          text: "Ballast pumps transfer water between tanks and sea connections. Valves, remote controls and level indicators support controlled tank operations."
        },
        {
          heading: "5. Monitoring and environmental safeguards",
          text: "Tank levels, valve positions and discharge conditions must be monitored. Ballast water management and bilge discharge are subject to applicable environmental requirements."
        },
        {
          heading: "Engineering distinction",
          text: "Bilge water is not equivalent to clean ballast water. The systems have different purposes, arrangements and discharge controls. Cross-connections must be carefully controlled and operated only as designed."
        }
      ],
      note: "Never treat an overboard discharge as a routine solution to an unknown liquid. Identify the liquid, verify the approved route and comply with the vessel's pollution-prevention procedures."
    }
  };

  const modal = $("#visual-modal");
  const modalTitle = $("#modal-title");
  const modalKicker = $("#modal-kicker");
  const modalIntro = $("#modal-intro");
  const modalDetails = $("#modal-details");
  const modalNote = $("#modal-note");
  const modalVisualContent = $("#modal-visual-content");
  const modalClose = $("#modal-close");

  let lastFocusedElement = null;

  function openVisualExplanation(key, trigger) {
    const item = visualData[key];
    if (!item || !modal) return;

    lastFocusedElement = trigger || document.activeElement;

    modalKicker.textContent = item.code;
    modalTitle.textContent = item.title;
    modalIntro.textContent = item.intro;
    modalNote.textContent = item.note;

    modalDetails.replaceChildren();

    item.details.forEach(detail => {
      const article = document.createElement("article");
      article.className = "modal-detail";

      const heading = document.createElement("h3");
      heading.textContent = detail.heading;

      const paragraph = document.createElement("p");
      paragraph.textContent = detail.text;

      article.append(heading, paragraph);
      modalDetails.appendChild(article);
    });

    const card = trigger?.closest(".visual-card");
    const sourceImage = card?.querySelector("img");
    const sourceSvg = card?.querySelector("svg");

    modalVisualContent.replaceChildren();

    if (sourceImage) {
      const image = document.createElement("img");
      image.src = sourceImage.src;
      image.alt = sourceImage.alt;
      modalVisualContent.appendChild(image);
    } else if (sourceSvg) {
      const clone = sourceSvg.cloneNode(true);
      clone.removeAttribute("aria-label");
      modalVisualContent.appendChild(clone);
    } else {
      const symbol = document.createElement("div");
      symbol.className = "modal-fallback-symbol";
      symbol.textContent = "⚙";
      symbol.style.fontSize = "100px";
      symbol.style.textShadow = "0 0 30px #a76aff";
      modalVisualContent.appendChild(symbol);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalClose?.focus();
  }

  function closeVisualExplanation() {
    if (!modal?.classList.contains("open")) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  $$(".visual-card[data-visual]").forEach(card => {
    card.addEventListener("click", () => {
      openVisualExplanation(card.dataset.visual, card);
    });
  });

  modalClose?.addEventListener("click", closeVisualExplanation);

  $$("[data-modal-close]").forEach(element => {
    element.addEventListener("click", closeVisualExplanation);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeVisualExplanation();
  });

  /* =========================================================
     2. STAR FIELD
     ========================================================= */

  const starField = $("#star-field");

  if (starField) {
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 55; i++) {
      const star = document.createElement("span");
      star.className = "star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.animationDuration = `${9 + Math.random() * 17}s`;
      star.style.animationDelay = `${-Math.random() * 20}s`;
      star.style.opacity = `${0.2 + Math.random() * 0.65}`;
      star.style.width = `${1 + Math.random() * 2}px`;
      star.style.height = star.style.width;
      fragment.appendChild(star);
    }

    starField.appendChild(fragment);
  }

  /* =========================================================
     3. ACADEMIC MODULE DATABASE
     ========================================================= */

  const modules = [
    {
      id: "foundations",
      title: "Foundations of Auxiliary Machinery",
      category: "ENGINEERING FUNDAMENTALS",
      lead: "Understand the role, classification and engineering relationships of auxiliary machinery in a modern ship.",
      sections: [
        {
          heading: "1. What is auxiliary machinery?",
          paragraphs: [
            "Auxiliary machinery comprises equipment that supports the ship's propulsion plant, electrical generation, navigation, safety, cargo operations and habitability. It includes pumps, compressors, heat exchangers, boilers, separators, fans, steering gear and many other systems.",
            "The distinction between main propulsion machinery and auxiliary machinery is functional rather than a simple distinction between large and small equipment. An auxiliary system can be essential to propulsion even though it does not directly produce propulsive thrust."
          ]
        },
        {
          heading: "2. Functional classification",
          bullets: [
            "Fluid handling: pumps, piping, valves and filters.",
            "Thermal services: boilers, heaters, coolers and condensers.",
            "Compressed air: compressors, receivers, dryers and distribution.",
            "Fluid conditioning: fuel and lubricating-oil separators.",
            "Ship services: bilge, ballast, fresh water, sewage and ventilation.",
            "Control and actuation: hydraulic power packs and steering gear."
          ]
        },
        {
          heading: "3. Energy conversion chain",
          paragraphs: [
            "A typical auxiliary installation converts electrical or mechanical input into a useful service. An electric motor drives a pump; the pump transfers energy to a liquid; piping and valves deliver the liquid to a consumer. Every stage introduces losses and operating constraints."
          ],
          equation: "Pₛ = Pₕ / ηₚ",
          equationNote: "Pump shaft input power = hydraulic output power ÷ pump efficiency."
        },
        {
          heading: "4. Reliability and system availability",
          paragraphs: [
            "The operational value of auxiliary machinery depends on availability, maintainability, redundancy, spare-parts strategy, monitoring and crew competence. A single failure can affect several consumers if they depend on the same service system."
          ]
        }
      ],
      callout: "Engineering perspective: do not study each machine as an isolated object. Trace its energy source, working fluid, control signals, protection devices, connected consumers and failure consequences."
    },

    {
      id: "pumping",
      title: "Marine Pumping Systems",
      category: "FLUID MACHINERY",
      lead: "Study pump duties, hydraulic head, system resistance, performance curves and shipboard pump selection.",
      sections: [
        {
          heading: "1. Pump duties aboard ships",
          paragraphs: [
            "Marine pumps transfer liquids through systems such as seawater cooling, freshwater cooling, ballast, bilge, fuel transfer, lubricating oil, fire main and general service. Each duty has a required flow rate, pressure, fluid compatibility and operating pattern.",
            "Pump selection must be based on the system duty rather than simply choosing the largest available pump."
          ]
        },
        {
          heading: "2. Total dynamic head",
          paragraphs: [
            "The pump must provide sufficient energy per unit weight of fluid to overcome static elevation differences, pressure differences and hydraulic losses through pipes, fittings, valves and equipment."
          ],
          equation: "Hₜ = Hₛ + H𝒇 + Hₚ",
          equationNote: "Simplified representation: static head + friction and minor-loss head + pressure head."
        },
        {
          heading: "3. Darcy–Weisbach equation",
          paragraphs: [
            "The frictional head loss in a straight pipe can be estimated using the Darcy–Weisbach relationship. It depends on pipe length, internal diameter, mean velocity, gravitational acceleration and friction factor."
          ],
          equation: "h𝒇 = f (L/D) (V²/2g)",
          equationNote: "f = Darcy friction factor; L = pipe length; D = internal diameter; V = mean velocity."
        },
        {
          heading: "4. System curve and pump curve",
          paragraphs: [
            "The pump curve describes the head-flow behavior of the pump at a specified speed and impeller configuration. The system curve describes the head required by the installation at different flow rates. Their intersection defines the operating point.",
            "A change in valve position, fouling, tank level or pipe configuration changes system resistance and can move the operating point."
          ]
        },
        {
          heading: "5. Hydraulic power",
          equation: "Pₕ = ρgQH",
          equationNote: "ρ = density (kg/m³); g = 9.81 m/s²; Q = flow (m³/s); H = head (m).",
          paragraphs: [
            "The pump input power is greater than hydraulic output power because of hydraulic, volumetric and mechanical losses. The required motor input is higher still when motor and drive efficiencies are included."
          ]
        },
        {
          heading: "6. Pump-system troubleshooting",
          bullets: [
            "Low flow: inspect suction conditions, air ingress, restrictions and impeller condition.",
            "High vibration: inspect alignment, bearings, cavitation and mechanical looseness.",
            "High motor current: assess flow, fluid density, mechanical friction and electrical supply.",
            "Repeated seal leakage: investigate alignment, dry running, seal condition and operating limits."
          ]
        }
      ],
      callout: "A pump's rated flow is not a guaranteed flow in every installation. The actual operating point depends on the interaction between the pump and the complete hydraulic system."
    },

    {
      id: "centrifugal",
      title: "Centrifugal Pumps",
      category: "ROTODYNAMIC MACHINES",
      lead: "Explore impeller geometry, energy transfer, pump characteristics, affinity laws and cavitation limits.",
      sections: [
        {
          heading: "1. Construction and flow path",
          paragraphs: [
            "A centrifugal pump generally includes an impeller, casing, shaft, bearings, shaft sealing arrangement, suction connection and discharge connection. The impeller is the primary energy-transfer component.",
            "Liquid enters near the impeller eye and receives energy from the rotating blades. The casing collects the outgoing flow and converts part of its kinetic energy into pressure."
          ]
        },
        {
          heading: "2. Pump characteristic curves",
          paragraphs: [
            "Typical performance curves relate flow to developed head, efficiency and absorbed power. The best efficiency point (BEP) is the region where the pump operates most efficiently for its tested configuration.",
            "Sustained operation far from BEP may increase hydraulic instability, vibration, recirculation, temperature rise and mechanical loading."
          ]
        },
        {
          heading: "3. Affinity laws",
          equation: "Q₂/Q₁ = N₂/N₁",
          equationNote: "For geometrically similar operation, flow is approximately proportional to rotational speed.",
          paragraphs: [
            "For the same impeller diameter, head varies approximately with the square of speed and power with the cube of speed."
          ],
          equation2: "H₂/H₁ = (N₂/N₁)²",
          equation3: "P₂/P₁ = (N₂/N₁)³"
        },
        {
          heading: "4. Cavitation and NPSH",
          paragraphs: [
            "Cavitation occurs when local pressure falls sufficiently for vapor cavities to form. Their subsequent collapse can produce noise, vibration, surface damage and loss of performance.",
            "Net Positive Suction Head Available (NPSHₐ) is determined by the suction system and liquid conditions. NPSH Required (NPSHᵣ) is established by pump testing. A suitable margin is needed."
          ],
          equation: "NPSHₐ > NPSHᵣ",
          equationNote: "The required margin depends on the pump, application and engineering standard."
        },
        {
          heading: "5. Common operational faults",
          bullets: [
            "Air binding and loss of prime.",
            "Blocked suction strainer.",
            "Worn impeller or excessive internal clearances.",
            "Incorrect rotation direction.",
            "Cavitation and inadequate suction pressure.",
            "Mechanical seal damage or bearing deterioration."
          ]
        }
      ],
      callout: "Do not confuse cavitation with air entrainment. Both may produce noise and unstable performance, but their causes and corrective actions are not identical."
    },

    {
      id: "positive-displacement",
      title: "Positive Displacement Pumps",
      category: "FLUID MACHINERY",
      lead: "Understand reciprocating and rotary pumps, displacement, pressure protection and fluid behavior.",
      sections: [
        {
          heading: "1. Working principle",
          paragraphs: [
            "A positive displacement pump traps a quantity of liquid and moves it from suction to discharge by reducing or transporting a defined chamber volume. Unlike a centrifugal pump, its displacement is directly related to the pump's geometry and speed."
          ]
        },
        {
          heading: "2. Reciprocating pumps",
          paragraphs: [
            "Piston and plunger pumps use reciprocating motion. Suction and delivery valves control flow direction. These pumps can produce high pressures and are suitable for duties requiring controlled displacement."
          ]
        },
        {
          heading: "3. Rotary pumps",
          bullets: [
            "Gear pumps move liquid in spaces between gear teeth and casing.",
            "Screw pumps transport liquid along the axial direction through rotating screw geometry.",
            "Vane pumps use sliding vanes to create changing chamber volumes.",
            "Lobe pumps use rotating lobes to transport liquid through the casing."
          ]
        },
        {
          heading: "4. Flow and displacement",
          equation: "Qₜ = Vd × N",
          equationNote: "Theoretical flow = displacement per revolution × revolutions per second.",
          paragraphs: [
            "Actual flow is lower than theoretical flow because of internal leakage and volumetric losses. Fluid viscosity, pressure differential, wear and speed affect volumetric efficiency."
          ]
        },
        {
          heading: "5. Pressure protection",
          paragraphs: [
            "A positive displacement pump can continue to displace liquid when a discharge valve is closed, causing dangerous pressure rise. A properly designed relief arrangement is therefore essential and must return fluid through an approved safe path."
          ]
        },
        {
          heading: "6. Marine applications",
          bullets: [
            "Fuel oil transfer and booster services.",
            "Lubricating oil circulation.",
            "Hydraulic power systems.",
            "Sludge and viscous-liquid transfer.",
            "Metering and chemical dosing applications."
          ]
        }
      ],
      callout: "A relief valve is a protective device, not a normal flow-control method. Never isolate or obstruct the designed pressure-relief path."
    },

    {
      id: "compressed-air",
      title: "Air Compressors & Starting Air Systems",
      category: "COMPRESSED AIR",
      lead: "Examine compression thermodynamics, multistage arrangements, cooling, moisture removal and receiver safety.",
      sections: [
        {
          heading: "1. Compressor types",
          bullets: [
            "Reciprocating piston compressors.",
            "Rotary screw compressors.",
            "Rotary vane compressors.",
            "Centrifugal compressors for suitable high-volume duties."
          ]
        },
        {
          heading: "2. Compression work",
          paragraphs: [
            "Compression raises air pressure and temperature. In an idealized isentropic model, the process is reversible and adiabatic. Real machines experience heat transfer, leakage, friction and pressure losses."
          ],
          equation: "pVᵏ = constant",
          equationNote: "For an ideal gas under isentropic conditions, k is the ratio of specific heats."
        },
        {
          heading: "3. Multistage compression",
          paragraphs: [
            "Multistage compression divides the total pressure increase between stages. Intercooling reduces the temperature between stages and can reduce the total compression work compared with a single-stage process for the same final pressure."
          ]
        },
        {
          heading: "4. Starting-air arrangement",
          paragraphs: [
            "A typical system includes a compressor, aftercooler, moisture separator, non-return valves, receiver, pressure indication, safety devices and distribution piping. The starting-air distributor and engine starting valves control air admission according to the engine's starting sequence."
          ]
        },
        {
          heading: "5. Receiver safety",
          bullets: [
            "Maintain approved pressure protection and inspection arrangements.",
            "Drain accumulated condensate using the approved procedure.",
            "Prevent oil carryover and investigate abnormal deposits.",
            "Never exceed the approved working pressure.",
            "Isolate and depressurize equipment before authorized maintenance."
          ]
        },
        {
          heading: "6. Operational diagnosis",
          paragraphs: [
            "High discharge temperature may indicate inadequate cooling, valve leakage, incorrect operation or excessive pressure ratio. Slow receiver charging may result from leakage, reduced compressor capacity, restricted suction or valve deterioration."
          ]
        }
      ],
      callout: "Starting air is stored energy. A receiver can remain hazardous even after the compressor has stopped. Isolation and verification of zero pressure are essential before maintenance."
    },

    {
      id: "boilers",
      title: "Marine Boilers & Steam Systems",
      category: "THERMAL ENGINEERING",
      lead: "Study combustion, boiler heat transfer, feed-water control, steam distribution and protective systems.",
      sections: [
        {
          heading: "1. Boiler functions aboard ship",
          paragraphs: [
            "Marine boilers provide steam or hot water for auxiliary services. The exact duty depends on ship type, cargo requirements, fuel system design and the overall machinery arrangement.",
            "Boilers may be oil-fired auxiliary boilers, exhaust-gas economizers or composite arrangements combining more than one heat source."
          ]
        },
        {
          heading: "2. Combustion system",
          paragraphs: [
            "The burner mixes fuel and combustion air to produce a controlled flame. Atomization, air-fuel ratio, ignition, flame stability and furnace draft affect combustion quality and efficiency."
          ]
        },
        {
          heading: "3. Heat transfer",
          paragraphs: [
            "Thermal energy passes from combustion gases to boiler water through radiation and convection. Deposits on heating surfaces increase thermal resistance and can raise exhaust-gas temperature."
          ],
          equation: "Q̇ = ṁ(h₂ − h₁)",
          equationNote: "Simplified heat input to a flowing fluid based on mass flow and enthalpy rise."
        },
        {
          heading: "4. Feed-water management",
          bullets: [
            "Maintain correct water level and feed control.",
            "Monitor water chemistry and dissolved solids.",
            "Control oxygen and corrosion-related contaminants.",
            "Use approved blowdown procedures.",
            "Monitor conductivity and treatment parameters as specified."
          ]
        },
        {
          heading: "5. Safety and protection",
          paragraphs: [
            "Boiler safeguards may include safety valves, low-water cut-outs, high-pressure controls, flame-failure protection, purge sequences and alarms. Their exact design and testing requirements depend on the boiler and applicable rules."
          ]
        },
        {
          heading: "6. Common boiler problems",
          bullets: [
            "Scale and deposits reduce heat transfer.",
            "Poor combustion increases fuel consumption and emissions.",
            "Water carryover contaminates downstream steam systems.",
            "Corrosion damages pressure parts.",
            "Incorrect water level can create serious operational hazards."
          ]
        }
      ],
      callout: "Never defeat boiler safety interlocks or operate outside the manufacturer's approved limits. Boiler maintenance requires competent personnel and authorized procedures."
    },

    {
      id: "heat-exchangers",
      title: "Heat Exchangers & Cooling Systems",
      category: "THERMAL SYSTEMS",
      lead: "Understand shell-and-tube and plate exchangers, thermal performance, fouling and cooling-water arrangements.",
      sections: [
        {
          heading: "1. Heat exchanger types",
          bullets: [
            "Shell-and-tube heat exchangers.",
            "Gasketed plate heat exchangers.",
            "Brazed and welded plate arrangements.",
            "Air coolers and specialized compact exchangers."
          ]
        },
        {
          heading: "2. Heat-transfer modes",
          paragraphs: [
            "Heat exchangers involve convection on both fluid sides and conduction through the separating wall. Fouling adds further thermal resistance."
          ],
          equation: "Q̇ = U A ΔTₘ",
          equationNote: "U = overall heat-transfer coefficient; A = heat-transfer area; ΔTₘ = logarithmic mean temperature difference."
        },
        {
          heading: "3. Counter-current and parallel flow",
          paragraphs: [
            "In counter-current flow, the fluids travel in opposite directions. This arrangement can maintain a more favorable temperature difference over the exchanger length and is commonly used in efficient thermal designs."
          ]
        },
        {
          heading: "4. Cooling-water circuits",
          paragraphs: [
            "Ships may use seawater and freshwater cooling circuits. A central cooling system commonly uses seawater to cool central freshwater, which then supplies machinery coolers. This can reduce direct seawater exposure of multiple consumers."
          ]
        },
        {
          heading: "5. Fouling and maintenance",
          bullets: [
            "Marine growth and deposits obstruct flow passages.",
            "Scale and corrosion products reduce heat transfer.",
            "Oil contamination can create persistent surface deposits.",
            "Differential pressure and temperature trends help identify deterioration.",
            "Cleaning methods must be compatible with materials and maker guidance."
          ]
        },
        {
          heading: "6. Performance monitoring",
          paragraphs: [
            "A meaningful assessment considers inlet and outlet temperatures, flow rate, pressure drop and thermal duty. One temperature reading alone is not enough to establish exchanger performance."
          ]
        }
      ],
      callout: "Do not assume that a hotter outlet always means better heat transfer. The direction and magnitude of temperature changes must be interpreted using both fluid circuits and their flow rates."
    },

    {
      id: "separators",
      title: "Fuel & Lubricating Oil Treatment",
      category: "FLUID CONDITIONING",
      lead: "Study centrifugal separation, density difference, viscosity, water removal and contamination control.",
      sections: [
        {
          heading: "1. Why oil treatment matters",
          paragraphs: [
            "Fuel and lubricating oils may contain water, catalytic fines, rust, wear particles, sludge and other contaminants. If these reach engines and machinery, they can cause abrasive wear, corrosion, blocked filters and combustion problems."
          ]
        },
        {
          heading: "2. Centrifugal separation",
          paragraphs: [
            "A separator creates a high centrifugal acceleration. Denser particles and water tend to move outward, while the lighter oil phase moves inward. Disc-stack arrangements increase the effective separation area."
          ],
          equation: "a = ω²r",
          equationNote: "Centrifugal acceleration; ω = angular velocity (rad/s), r = radius (m)."
        },
        {
          heading: "3. Temperature and viscosity",
          paragraphs: [
            "Heating reduces oil viscosity and can improve separation by allowing droplets and particles to move more readily. The correct treatment temperature depends on oil characteristics and separator maker instructions."
          ]
        },
        {
          heading: "4. Purifier and clarifier",
          paragraphs: [
            "A purifier is configured to separate two liquid phases and solids, typically oil, water and sludge. A clarifier primarily removes solids from a liquid. Their configuration and interface management differ."
          ]
        },
        {
          heading: "5. Fuel treatment sequence",
          bullets: [
            "Storage and settling.",
            "Controlled heating where required.",
            "Centrifugal separation.",
            "Filtration and final conditioning.",
            "Supply to the engine within its specified limits."
          ]
        },
        {
          heading: "6. Lubricating oil condition",
          paragraphs: [
            "Lubricating oil must maintain suitable viscosity, cleanliness, additive performance and water content. Oil analysis, filter condition and machinery inspection provide complementary information about system health."
          ]
        }
      ],
      callout: "Incorrect separator settings may cause valuable oil to be discharged with water or allow water to enter the clean-oil outlet. Confirm operating configuration against the specific machine manual."
    },

    {
      id: "hydraulic",
      title: "Hydraulic Power & Steering Gear",
      category: "HYDRAULIC SYSTEMS",
      lead: "Explore hydraulic pressure, actuators, steering control, redundancy and safe fault investigation.",
      sections: [
        {
          heading: "1. Hydraulic power transmission",
          paragraphs: [
            "Hydraulic systems transmit power through pressurized liquid. Pumps provide flow, while system resistance and actuator load determine pressure. Valves regulate direction, pressure and flow."
          ],
          equation: "P = F / A",
          equationNote: "Pressure = force divided by effective area."
        },
        {
          heading: "2. Hydraulic power",
          equation: "Pₕ = p × Q",
          equationNote: "Hydraulic power in watts when pressure is in pascals and flow is in m³/s.",
          paragraphs: [
            "A hydraulic power pack normally includes a reservoir, pump, motor, filters, valves, piping, pressure indication and protective devices."
          ]
        },
        {
          heading: "3. Steering gear operation",
          paragraphs: [
            "A steering command produces a control response. The hydraulic system supplies force to a ram or rotary actuator, which moves the tiller and rudder stock. Feedback indicates the rudder position."
          ]
        },
        {
          heading: "4. Redundancy and emergency arrangements",
          paragraphs: [
            "Steering installations are designed with performance, control and redundancy requirements appropriate to the vessel and applicable regulations. Emergency steering arrangements and communication procedures must be understood by the responsible crew."
          ]
        },
        {
          heading: "5. Hydraulic faults",
          bullets: [
            "Low pressure: leakage, pump deterioration, relief-valve problems or inadequate oil supply.",
            "Slow actuator response: restricted flow, air in the circuit or pump capacity loss.",
            "Excessive temperature: continuous relief flow, internal leakage or inadequate cooling.",
            "Unstable movement: air entrainment, contamination or control-system faults."
          ]
        },
        {
          heading: "6. Fluid condition",
          paragraphs: [
            "Hydraulic oil cleanliness, viscosity, water content and temperature influence component life. Contamination can damage pumps, servo valves and precision control components."
          ]
        }
      ],
      callout: "Steering gear is safety-critical equipment. Any test or maintenance intervention must follow the vessel's approved steering-gear procedures."
    },

    {
      id: "bilge-ballast",
      title: "Bilge, Ballast & Ship Service Systems",
      category: "SHIPBOARD SERVICES",
      lead: "Understand drainage, ballast transfer, tank management and environmental responsibilities.",
      sections: [
        {
          heading: "1. Bilge system",
          paragraphs: [
            "Bilge systems collect water and leakage from designated ship spaces. The system may include bilge wells, suction piping, strainers, pumps, valves, manifolds and monitoring arrangements."
          ]
        },
        {
          heading: "2. Ballast system",
          paragraphs: [
            "Ballast water is carried in designated tanks to control draft, trim, stability and structural loading. Ballast operations must be planned against the ship's loading condition and approved stability information."
          ]
        },
        {
          heading: "3. Ballast calculations",
          equation: "Δ = ρ × V",
          equationNote: "Simplified mass relation for a fluid volume; actual ship displacement analysis includes the complete loading condition.",
          paragraphs: [
            "Changing ballast distribution alters the vessel's displacement and may influence longitudinal strength, trim and stability. Tank free-surface effects must also be considered."
          ]
        },
        {
          heading: "4. Tank and piping management",
          bullets: [
            "Verify tank identity and valve line-up.",
            "Monitor tank level and transfer rate.",
            "Avoid unintended cross-connections.",
            "Consider structural loading and stability.",
            "Inspect pumps, strainers and remote valve indicators."
          ]
        },
        {
          heading: "5. Environmental control",
          paragraphs: [
            "Bilge discharge and ballast-water operations are governed by environmental requirements. The vessel must follow its approved pollution-prevention and ballast-water management arrangements."
          ]
        },
        {
          heading: "6. Freshwater and sanitary services",
          paragraphs: [
            "Freshwater generation, storage, distribution, sewage treatment and associated pumps are additional auxiliary services. Their safe operation depends on water quality, hygiene, maintenance and correct system separation."
          ]
        }
      ],
      callout: "Bilge and ballast systems have different purposes. Do not assume that water collected in a bilge space can be handled like clean ballast water."
    },

    {
      id: "maintenance",
      title: "Machinery Maintenance & Condition Monitoring",
      category: "RELIABILITY ENGINEERING",
      lead: "Develop a systematic approach to inspection, lubrication, vibration monitoring and failure analysis.",
      sections: [
        {
          heading: "1. Maintenance strategies",
          bullets: [
            "Corrective maintenance after a failure.",
            "Preventive maintenance at planned intervals.",
            "Condition-based maintenance using monitored condition.",
            "Predictive maintenance using trends and diagnostic models."
          ]
        },
        {
          heading: "2. Vibration monitoring",
          paragraphs: [
            "Vibration measurements can reveal imbalance, misalignment, looseness, bearing defects and hydraulic instability. Interpretation requires suitable measurement locations, machine operating conditions and trend comparison."
          ]
        },
        {
          heading: "3. Lubrication and bearings",
          paragraphs: [
            "Bearings require suitable lubricant type, viscosity, cleanliness and supply. Incorrect lubrication can cause overheating, wear, corrosion and premature failure."
          ]
        },
        {
          heading: "4. Failure analysis",
          bullets: [
            "Define the observed symptom accurately.",
            "Collect operating data and alarm history.",
            "Compare with normal baseline behavior.",
            "Identify possible failure mechanisms.",
            "Test hypotheses safely and systematically.",
            "Document root cause and corrective action."
          ]
        },
        {
          heading: "5. Reliability indicators",
          paragraphs: [
            "Mean Time Between Failures (MTBF), Mean Time To Repair (MTTR), availability and failure rates can support maintenance planning. These indicators must be interpreted with the operating context and data quality in mind."
          ],
          equation: "Availability ≈ MTBF / (MTBF + MTTR)",
          equationNote: "A simplified inherent-availability expression under stated assumptions."
        },
        {
          heading: "6. Maintenance records",
          paragraphs: [
            "Accurate maintenance records support trend analysis, spare-parts planning, defect reporting, compliance and knowledge transfer between engineering teams."
          ]
        }
      ],
      callout: "A maintenance interval is not a substitute for condition awareness. A machine can deteriorate between planned inspections, so operating trends and alarms remain important."
    },

    {
      id: "automation",
      title: "Instrumentation, Automation & Machinery Protection",
      category: "CONTROL ENGINEERING",
      lead: "Understand sensors, control loops, alarms, trips, interlocks and the human role in machinery automation.",
      sections: [
        {
          heading: "1. Measurement and sensors",
          paragraphs: [
            "Auxiliary machinery uses pressure, temperature, flow, level, speed and vibration measurements. Sensor selection depends on range, accuracy, response, environment and process compatibility."
          ]
        },
        {
          heading: "2. Open-loop and closed-loop control",
          paragraphs: [
            "An open-loop system acts without measuring the controlled output. A closed-loop system uses feedback to compare the measured value with a set point and adjust the control action."
          ]
        },
        {
          heading: "3. Control loop elements",
          bullets: [
            "Process sensor or transmitter.",
            "Controller and set point.",
            "Control signal and final control element.",
            "Process response and feedback.",
            "Operator interface and alarm handling."
          ]
        },
        {
          heading: "4. Alarms, trips and interlocks",
          paragraphs: [
            "An alarm informs the operator of an abnormal or approaching condition. A trip automatically places equipment into a defined protective state. An interlock prevents an action unless specified conditions are satisfied."
          ]
        },
        {
          heading: "5. Fail-safe behavior",
          paragraphs: [
            "The safe response to loss of power, instrument air or signal depends on the process and equipment design. A valve may fail open, fail closed or remain in position depending on the hazard analysis and intended function."
          ]
        },
        {
          heading: "6. Human and automation interface",
          paragraphs: [
            "Automation supports monitoring and repeatability, but operators remain responsible for interpreting system behavior, responding to alarms and following approved operating procedures."
          ]
        }
      ],
      callout: "Never assume that an alarm has automatically corrected the underlying fault. Identify whether the indication is an alarm, a trip or a protective interlock."
    }
  ];

  /* =========================================================
     4. MODULE NAVIGATION AND LESSON RENDERING
     ========================================================= */

  const moduleNavigation = $("#module-navigation");
  const moduleDisplay = $("#module-display");
  const moduleNumber = $("#module-number");

  const progressPercent = $("#progress-percent");
  const progressBar = $("#progress-bar");
  const progressCount = $("#progress-count");

  const completedModules = new Set();
  let activeModuleIndex = 0;

  function renderModuleNavigation() {
    if (!moduleNavigation) return;

    moduleNavigation.replaceChildren();

    modules.forEach((module, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "module-nav-button";
      button.dataset.moduleIndex = String(index);

      if (index === activeModuleIndex) button.classList.add("active");

      const number = document.createElement("span");
      number.className = "module-nav-number";
      number.textContent = String(index + 1).padStart(2, "0");

      const title = document.createElement("span");
      title.className = "module-nav-text";
      title.textContent = module.title;

      button.append(number, title);

      if (completedModules.has(module.id)) {
        const done = document.createElement("span");
        done.className = "module-nav-done";
        done.textContent = "✓";
        done.setAttribute("aria-label", "Completed");
        button.appendChild(done);
      }

      button.addEventListener("click", () => {
        showModule(index);
      });

      moduleNavigation.appendChild(button);
    });
  }

  function makeLessonSection(section) {
    const article = document.createElement("article");
    article.className = "lesson-section";

    const heading = document.createElement("h3");
    heading.textContent = section.heading;
    article.appendChild(heading);

    if (section.paragraphs) {
      section.paragraphs.forEach(text => {
        const p = document.createElement("p");
        p.textContent = text;
        article.appendChild(p);
      });
    }

    if (section.bullets) {
      const list = document.createElement("ul");

      section.bullets.forEach(text => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
      });

      article.appendChild(list);
    }

    [section.equation, section.equation2, section.equation3]
      .filter(Boolean)
      .forEach((equation, index) => {
        const equationBox = document.createElement("div");
        equationBox.className = "lesson-equation";
        equationBox.textContent = equation;

        const note = document.createElement("small");

        if (index === 0) {
          note.textContent = section.equationNote || "Engineering relationship.";
        } else {
          note.textContent = "Related engineering relationship.";
        }

        equationBox.appendChild(note);
        article.appendChild(equationBox);
      });

    return article;
  }

  function updateLearningProgress() {
    const total = modules.length;
    const done = completedModules.size;
    const percentage = Math.round((done / total) * 100);

    if (progressPercent) progressPercent.textContent = `${percentage}%`;
    if (progressBar) progressBar.style.width = `${percentage}%`;
    if (progressCount) {
      progressCount.textContent = `${done} of ${total} modules completed`;
    }
  }

  function showModule(index) {
    if (index < 0 || index >= modules.length || !moduleDisplay) return;

    activeModuleIndex = index;
    const module = modules[index];

    moduleNumber.textContent = `MODULE ${String(index + 1).padStart(2, "0")}`;

    moduleDisplay.replaceChildren();

    const category = document.createElement("span");
    category.className = "section-index";
    category.textContent = module.category;

    const title = document.createElement("h2");
    title.className = "lesson-title";
    title.textContent = module.title;

    const lead = document.createElement("p");
    lead.className = "lesson-lead";
    lead.textContent = module.lead;

    moduleDisplay.append(category, title, lead);

    module.sections.forEach(section => {
      moduleDisplay.appendChild(makeLessonSection(section));
    });

    const callout = document.createElement("div");
    callout.className = "lesson-callout";
    callout.textContent = module.callout;
    moduleDisplay.appendChild(callout);

    const completeButton = document.createElement("button");
    completeButton.type = "button";
    completeButton.className = "lesson-complete-button";

    const alreadyCompleted = completedModules.has(module.id);
    completeButton.textContent = alreadyCompleted
      ? "✓ Module Completed"
      : "Mark This Module as Completed";

    completeButton.addEventListener("click", () => {
      if (completedModules.has(module.id)) {
        completedModules.delete(module.id);
      } else {
        completedModules.add(module.id);
      }

      renderModuleNavigation();
      updateLearningProgress();
      showModule(index);
    });

    moduleDisplay.appendChild(completeButton);

    $$(".module-nav-button", moduleNavigation).forEach(button => {
      button.classList.toggle(
        "active",
        Number(button.dataset.moduleIndex) === index
      );
    });

    if (window.innerWidth < 760) {
      moduleDisplay.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  renderModuleNavigation();
  updateLearningProgress();
  showModule(0);

  /* =========================================================
     5. HYDRAULIC POWER CALCULATOR
     ========================================================= */

  const densityInput = $("#calc-density");
  const flowInput = $("#calc-flow");
  const headInput = $("#calc-head");
  const efficiencyInput = $("#calc-efficiency");

  const calculateButton = $("#calculate-pump");
  const calculatorResult = $("#calculator-result");

  function calculateHydraulicPower() {
    const density = Number(densityInput?.value);
    const flow = Number(flowInput?.value);
    const head = Number(headInput?.value);
    const efficiencyPercent = Number(efficiencyInput?.value);

    if (
      !Number.isFinite(density) ||
      !Number.isFinite(flow) ||
      !Number.isFinite(head) ||
      !Number.isFinite(efficiencyPercent) ||
      density <= 0 ||
      flow < 0 ||
      head < 0 ||
      efficiencyPercent <= 0 ||
      efficiencyPercent > 100
    ) {
      calculatorResult.innerHTML = `
        <span>INPUT ERROR</span>
        <strong>Invalid values</strong>
        <small>Density must be positive, flow and head cannot be negative, and efficiency must be between 1% and 100%.</small>
      `;
      return;
    }

    const gravity = 9.81;
    const efficiency = efficiencyPercent / 100;

    const hydraulicPower = density * gravity * flow * head;
    const estimatedShaftPower = hydraulicPower / efficiency;

    const hydraulicKW = hydraulicPower / 1000;
    const shaftKW = estimatedShaftPower / 1000;

    calculatorResult.replaceChildren();

    const label = document.createElement("span");
    label.textContent = "CALCULATED POWER";

    const result = document.createElement("strong");
    result.textContent = `${hydraulicKW.toFixed(3)} kW`;

    const details = document.createElement("small");
    details.textContent =
      `Estimated pump shaft input: ${shaftKW.toFixed(3)} kW · ` +
      `Hydraulic output: ${hydraulicKW.toFixed(3)} kW`;

    calculatorResult.append(label, result, details);
  }

  calculateButton?.addEventListener("click", calculateHydraulicPower);

  [densityInput, flowInput, headInput, efficiencyInput].forEach(input => {
    input?.addEventListener("keydown", event => {
      if (event.key === "Enter") calculateHydraulicPower();
    });
  });

  /* =========================================================
     6. FINAL ASSESSMENT — 20 QUESTIONS
     ========================================================= */

  const quizQuestions = [
    {
      question: "What is the primary function of auxiliary machinery aboard a ship?",
      options: [
        "To replace every function of the main engine",
        "To support shipboard services and machinery operation",
        "To generate propeller thrust only",
        "To control navigation charts only"
      ],
      answer: 1,
      explanation: "Auxiliary machinery supports cooling, lubrication, fluid transfer, compressed air, heating, steering and many other shipboard services. It is not limited to propulsion."
    },
    {
      question: "Which component of a centrifugal pump transfers energy directly to the liquid?",
      options: ["Mechanical seal", "Bearing housing", "Impeller", "Foundation"],
      answer: 2,
      explanation: "The impeller transfers mechanical energy to the liquid through its rotating blades."
    },
    {
      question: "What mainly determines the actual operating flow of a centrifugal pump?",
      options: [
        "The nameplate alone",
        "The pump curve and system curve intersection",
        "The discharge pipe color",
        "The motor frame size only"
      ],
      answer: 1,
      explanation: "The operating point is determined by the intersection of pump performance and system resistance characteristics."
    },
    {
      question: "Which relationship represents simplified hydraulic pump output power?",
      options: [
        "P = ρgQH",
        "P = mgh only",
        "P = V/I",
        "P = F/A"
      ],
      answer: 0,
      explanation: "Hydraulic power is the product of density, gravitational acceleration, volumetric flow rate and head."
    },
    {
      question: "What is cavitation?",
      options: [
        "The formation and collapse of vapor cavities in a liquid",
        "The normal heating of pump bearings",
        "The complete removal of air from a pipe",
        "The increase of motor voltage"
      ],
      answer: 0,
      explanation: "Cavitation occurs when local pressure becomes sufficiently low for vapor cavities to form and later collapse."
    },
    {
      question: "What does NPSH Available describe?",
      options: [
        "The pump motor power",
        "The suction-side pressure-energy margin available in the installation",
        "The discharge pipe diameter",
        "The maximum bearing temperature"
      ],
      answer: 1,
      explanation: "NPSH Available is a characteristic of the suction system and liquid conditions. It must be compared with the pump's NPSH Required."
    },
    {
      question: "Which pump type requires special protection against a closed discharge valve?",
      options: [
        "Positive displacement pump",
        "Open centrifugal fan",
        "Gravity drain",
        "Atmospheric tank"
      ],
      answer: 0,
      explanation: "A positive displacement pump continues to displace liquid, so pressure can rise rapidly if the discharge path is blocked."
    },
    {
      question: "What is the main purpose of an intercooler in a multistage compressor?",
      options: [
        "To increase air contamination",
        "To reduce air temperature between compression stages",
        "To eliminate the need for valves",
        "To increase receiver corrosion"
      ],
      answer: 1,
      explanation: "Intercooling reduces air temperature between stages and can reduce compression work."
    },
    {
      question: "Why is condensate removed from compressed air?",
      options: [
        "To increase liquid carryover",
        "To reduce moisture-related corrosion and equipment damage",
        "To increase air density indefinitely",
        "To lubricate all pneumatic valves"
      ],
      answer: 1,
      explanation: "Water accumulation can cause corrosion and damage downstream equipment. Moisture separators and drains help manage condensate."
    },
    {
      question: "What is the purpose of a starting-air receiver?",
      options: [
        "To store compressed air for engine starting",
        "To store fuel oil",
        "To cool lubricating oil",
        "To collect bilge water"
      ],
      answer: 0,
      explanation: "The receiver stores compressed air so the engine can receive the required air supply during the starting sequence."
    },
    {
      question: "How does a centrifugal oil separator separate water from oil?",
      options: [
        "By magnetic attraction only",
        "By centrifugal action and density difference",
        "By electrical resistance only",
        "By increasing atmospheric pressure"
      ],
      answer: 1,
      explanation: "The centrifugal field moves denser phases outward and lighter oil inward, allowing separation under suitable conditions."
    },
    {
      question: "What is the purpose of the disc stack in a centrifugal separator?",
      options: [
        "To increase the effective separation area",
        "To store compressed air",
        "To generate combustion",
        "To control rudder angle"
      ],
      answer: 0,
      explanation: "The disc stack provides a large effective separation area and reduces the settling distance."
    },
    {
      question: "Which relationship is used for a simplified heat exchanger duty calculation?",
      options: [
        "Q̇ = U A ΔTₘ",
        "F = ma",
        "pV = constant only",
        "P = VI"
      ],
      answer: 0,
      explanation: "The overall heat-transfer coefficient, surface area and logarithmic mean temperature difference determine the simplified heat-transfer rate."
    },
    {
      question: "What is a common consequence of fouling in a heat exchanger?",
      options: [
        "Improved heat transfer in all cases",
        "Reduced heat-transfer performance and increased pressure drop",
        "Automatic elimination of corrosion",
        "Unlimited flow capacity"
      ],
      answer: 1,
      explanation: "Fouling adds thermal resistance and may obstruct passages, reducing heat-transfer performance and increasing pressure losses."
    },
    {
      question: "What is a major function of a marine boiler?",
      options: [
        "To generate steam for shipboard services",
        "To directly steer the rudder",
        "To separate ballast from bilge",
        "To produce compressed starting air"
      ],
      answer: 0,
      explanation: "Marine boilers generate steam or hot water for services such as heating and other vessel-specific duties."
    },
    {
      question: "Which device protects a pressurized boiler against excessive pressure?",
      options: [
        "Pressure gauge alone",
        "Safety valve",
        "Sight glass alone",
        "Feed-water strainer"
      ],
      answer: 1,
      explanation: "The safety valve provides pressure protection by discharging fluid when its set conditions are reached."
    },
    {
      question: "What is the basic function of a ship's steering gear?",
      options: [
        "To transfer fuel to storage tanks",
        "To convert steering commands into rudder movement",
        "To control boiler combustion only",
        "To generate electrical power"
      ],
      answer: 1,
      explanation: "Steering gear uses mechanical or hydraulic arrangements to move the rudder in response to steering commands."
    },
    {
      question: "Which statement correctly distinguishes bilge from ballast systems?",
      options: [
        "They always handle identical liquids",
        "Bilge manages collected unwanted water; ballast manages designated tank loading",
        "Ballast systems are only used for engine lubrication",
        "Bilge systems are used only for steam generation"
      ],
      answer: 1,
      explanation: "Bilge and ballast have different functions, system arrangements and environmental controls."
    },
    {
      question: "Which maintenance approach uses measured equipment condition to decide maintenance timing?",
      options: [
        "Condition-based maintenance",
        "Unplanned operation",
        "Random maintenance",
        "No-maintenance operation"
      ],
      answer: 0,
      explanation: "Condition-based maintenance uses measurements and equipment condition to inform maintenance decisions."
    },
    {
      question: "What is the primary difference between an alarm and a trip?",
      options: [
        "They always perform the same function",
        "An alarm alerts the operator; a trip initiates a protective action",
        "A trip is only a visual decoration",
        "An alarm always shuts down the complete vessel"
      ],
      answer: 1,
      explanation: "An alarm provides information to the operator, while a trip automatically places equipment into a protective state according to its design."
    }
  ];

  const quizCounter = $("#quiz-counter");
  const quizScoreLive = $("#quiz-score-live");
  const quizProgress = $("#quiz-progress");
  const quizQuestion = $("#quiz-question");
  const quizOptions = $("#quiz-options");

  const previousButton = $("#quiz-prev");
  const nextButton = $("#quiz-next");
  const submitButton = $("#amx-submit");
  const restartButton = $("#amx-restart");

  const quizResult = $("#quiz-result");
  const quizReview = $("#quiz-review");

  let currentQuestion = 0;
  let selectedAnswers = new Array(quizQuestions.length).fill(null);
  let quizSubmitted = false;

  function renderQuizQuestion() {
    if (!quizQuestion || quizSubmitted) return;

    const item = quizQuestions[currentQuestion];

    quizCounter.textContent =
      `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${quizQuestions.length}`;

    quizProgress.style.width =
      `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    quizQuestion.textContent = item.question;
    quizOptions.replaceChildren();

    item.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";

      if (selectedAnswers[currentQuestion] === index) {
        button.classList.add("selected");
      }

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = String.fromCharCode(65 + index);

      const text = document.createElement("span");
      text.textContent = option;

      button.append(letter, text);

      button.addEventListener("click", () => {
        if (quizSubmitted) return;

        selectedAnswers[currentQuestion] = index;
        renderQuizQuestion();
        updateLiveScore();
      });

      quizOptions.appendChild(button);
    });

    previousButton.disabled = currentQuestion === 0;
    nextButton.hidden = currentQuestion === quizQuestions.length - 1;
    submitButton.hidden = currentQuestion !== quizQuestions.length - 1;

    restartButton.hidden = true;
  }

  function calculateQuizScore() {
    return quizQuestions.reduce((score, question, index) => {
      return score + (selectedAnswers[index] === question.answer ? 1 : 0);
    }, 0);
  }

  function updateLiveScore() {
    if (quizScoreLive) {
      quizScoreLive.textContent = `SCORE: ${calculateQuizScore()}`;
    }
  }

  function submitQuiz() {
    if (quizSubmitted) return;

    const unanswered = selectedAnswers.filter(answer => answer === null).length;

    if (unanswered > 0) {
      quizResult.textContent =
        `Please answer all questions before submitting. ${unanswered} question(s) remain unanswered.`;

      quizResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    quizSubmitted = true;

    const score = calculateQuizScore();
    const percentage = Math.round((score / quizQuestions.length) * 100);
    const passed = percentage >= 70;

    const resultCard = document.createElement("div");
    resultCard.className = "quiz-result-card";

    const title = document.createElement("h3");
    title.textContent = passed
      ? "Assessment Passed"
      : "Assessment Not Passed";

    const summary = document.createElement("p");
    summary.textContent =
      `Your result: ${score} / ${quizQuestions.length} (${percentage}%). ` +
      `The required pass mark is 70%.`;

    const guidance = document.createElement("p");
    guidance.textContent = passed
      ? "Good work. Review the explanations to strengthen your engineering understanding."
      : "Review the explanations, revisit the relevant modules and try the assessment again.";

    resultCard.append(title, summary, guidance);
    quizResult.replaceChildren(resultCard);

    quizReview.replaceChildren();

    quizQuestions.forEach((question, index) => {
      const userAnswer = selectedAnswers[index];
      const isCorrect = userAnswer === question.answer;

      const review = document.createElement("article");
      review.className = "review-item";

      const heading = document.createElement("h4");
      heading.textContent = `${index + 1}. ${question.question}`;

      const userResponse = document.createElement("p");
      userResponse.className = isCorrect ? "review-correct" : "review-wrong";

      userResponse.textContent =
        `Your answer: ${question.options[userAnswer]} — ` +
        (isCorrect ? "Correct" : "Incorrect");

      const correctResponse = document.createElement("p");
      correctResponse.className = "review-correct";
      correctResponse.textContent =
        `Correct answer: ${question.options[question.answer]}`;

      const explanation = document.createElement("p");
      explanation.textContent = `Explanation: ${question.explanation}`;

      review.append(
        heading,
        userResponse,
        correctResponse,
        explanation
      );

      quizReview.appendChild(review);
    });

    quizQuestion.textContent = "Assessment completed.";
    quizOptions.replaceChildren();

    previousButton.hidden = true;
    nextButton.hidden = true;
    submitButton.hidden = true;
    restartButton.hidden = false;

    quizScoreLive.textContent = `FINAL SCORE: ${score}/${quizQuestions.length}`;

    quizResult.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function restartQuiz() {
    currentQuestion = 0;
    selectedAnswers = new Array(quizQuestions.length).fill(null);
    quizSubmitted = false;

    quizResult.replaceChildren();
    quizReview.replaceChildren();

    previousButton.hidden = false;
    nextButton.hidden = false;
    previousButton.disabled = true;

    renderQuizQuestion();
    updateLiveScore();

    $("#knowledge-check")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  previousButton?.addEventListener("click", () => {
    if (currentQuestion > 0 && !quizSubmitted) {
      currentQuestion--;
      renderQuizQuestion();
    }
  });

  nextButton?.addEventListener("click", () => {
    if (
      currentQuestion < quizQuestions.length - 1 &&
      !quizSubmitted
    ) {
      currentQuestion++;
      renderQuizQuestion();
    }
  });

  submitButton?.addEventListener("click", submitQuiz);
  restartButton?.addEventListener("click", restartQuiz);

  renderQuizQuestion();
  updateLiveScore();

  /* =========================================================
     7. BACK TO TOP AND FOOTER YEAR
     ========================================================= */

  const backToTop = $("#back-to-top");

  window.addEventListener("scroll", () => {
    backToTop?.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const year = $("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* =========================================================
     8. IMAGE FALLBACK
     ========================================================= */

  $$("img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.display = "none";

      const parent = img.closest(".visual-card-image");
      if (parent) {
        parent.classList.add("image-unavailable");

        const fallback = document.createElement("div");
        fallback.className = "image-fallback";
        fallback.textContent = "ENGINEERING VISUAL / IMAGE UNAVAILABLE";
        fallback.style.cssText =
          "position:absolute;inset:0;display:grid;place-items:center;" +
          "padding:20px;text-align:center;color:#c4b5fd;" +
          "font:10px Orbitron,sans-serif;letter-spacing:1px;" +
          "background:radial-gradient(circle,#30204a,#080b1c 75%);";

        parent.appendChild(fallback);
      }
    }, { once: true });
  });

  console.info("MARITERRA Auxiliary Machinery initialized.");
  console.info(`Academic modules: ${modules.length}`);
  console.info(`Assessment questions: ${quizQuestions.length}`);
  console.info(`Interactive equipment explanations: ${Object.keys(visualData).length}`);

})();