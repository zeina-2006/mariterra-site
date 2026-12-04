
"use strict";

(() => {
  const ROOT = "ship-structures-materials";
  const STORAGE_KEY = `mariterra-${ROOT}-progress`;

  const $ = (selector, parent = document) => parent.querySelector(selector);

  const modules = [
    {
      title: "Ship Structural Arrangement & Load Paths",
      category: "STRUCTURAL FUNDAMENTALS",
      image: "images/ship-hull-structural-cutaway.png",
      subtitle: "How a ship's structural system is arranged and how loads travel through it.",
      sections: [
        {
          heading: "1. The ship as a load-bearing system",
          paragraphs: [
            "A ship's hull is a three-dimensional structural system formed by plating, stiffeners, frames, girders, bulkheads, decks and supporting connections. These elements work together to resist external and internal loads while preserving the vessel's watertight integrity.",
            "The structural arrangement is not simply a collection of plates. It is a connected load path. Loads must be transferred from the point of application through supporting members and into the wider hull structure without creating unacceptable local stresses or instability."
          ]
        },
        {
          heading: "2. Primary and secondary structural members",
          bullets: [
            "Keel and bottom structure: central and bottom longitudinal strength members.",
            "Side shell and deck plating: contribute to hull-girder strength and local resistance.",
            "Longitudinal stiffeners: support plating and contribute to longitudinal strength.",
            "Transverse frames and web frames: support transverse loads and maintain hull shape.",
            "Deck and bottom girders: transfer concentrated and distributed loads.",
            "Watertight bulkheads: divide the hull into compartments and support damage containment."
          ]
        },
        {
          heading: "3. Understanding load paths",
          paragraphs: [
            "A distributed pressure acting on a plate is transferred to its stiffeners. Stiffeners transfer reactions to supporting frames or girders, which eventually distribute the load into major structural members. The actual load path depends on the geometry, boundary conditions, continuity and stiffness of the structure."
          ]
        }
      ],
      equation: "Load → Plate → Stiffener → Girder → Hull Structure",
      equationNote: "Conceptual load-transfer sequence; the actual path depends on structural arrangement and support conditions.",
      takeaway: "A structural member cannot be assessed in isolation when its boundary conditions and load-transfer connections are unknown."
    },
    {
      title: "Hull Girder Strength",
      category: "GLOBAL STRUCTURAL STRENGTH",
      image: "images/ship-structures-hero.png",
      sections: [
        {
          heading: "1. Global hull response",
          paragraphs: [
            "A ship behaves approximately as a longitudinal beam when subjected to wave-induced and weight-distribution loads. The resulting global response is commonly described through vertical bending, horizontal bending and torsion.",
            "Still-water bending arises from the difference between weight and buoyancy distributions in calm-water loading conditions. Wave-induced bending adds a dynamic component associated with the vessel's position relative to the wave profile."
          ]
        },
        {
          heading: "2. Sagging and hogging",
          paragraphs: [
            "Hogging and sagging describe opposite global bending conditions. Their structural consequences depend on the sign convention and the distribution of longitudinal stress across the hull section. In a simplified beam model, one side of the section is in tension while the opposite side is in compression."
          ]
        },
        {
          heading: "3. Section modulus and stress",
          paragraphs: [
            "The vertical bending stress in a simplified beam model is related to the bending moment and the section modulus. Real ship calculations require appropriate hull-girder section properties, material properties, load combinations and applicable rule requirements."
          ]
        }
      ],
      equation: "σ = M / Z",
      equationNote: "σ = bending stress (Pa), M = bending moment (N·m), Z = section modulus (m³).",
      takeaway: "Hull-girder strength is a global assessment; local plate strength alone cannot establish overall hull integrity."
    },
    {
      title: "Longitudinal & Transverse Strength",
      category: "STRUCTURAL STRENGTH",
      sections: [
        {
          heading: "1. Longitudinal strength",
          paragraphs: [
            "Longitudinal strength concerns the ability of the hull to resist loads acting along its length, including global bending and shear. Decks, bottom structure and continuous longitudinal members contribute to the effective hull-girder section."
          ]
        },
        {
          heading: "2. Transverse strength",
          paragraphs: [
            "Transverse strength concerns resistance to loads acting across the ship's breadth. Transverse frames, web frames, floors, beams and bulkheads help maintain the transverse shape and transfer loads between supporting structures."
          ]
        },
        {
          heading: "3. Interaction between structural directions",
          paragraphs: [
            "Longitudinal and transverse systems interact. A structural panel may experience pressure, in-plane forces and bending simultaneously. Local structural assessment must consider support spacing, panel aspect ratio, stiffener arrangement and load direction."
          ]
        }
      ],
      equation: "σ = N / A",
      equationNote: "Simplified uniform axial stress: N = axial force (N), A = cross-sectional area (m²).",
      takeaway: "Longitudinal and transverse strength are complementary; neither can be treated as a substitute for the other."
    },
    {
      title: "Stress, Strain & Elasticity",
      category: "MECHANICS OF MATERIALS",
      sections: [
        {
          heading: "1. Normal stress",
          paragraphs: [
            "Stress describes the internal force intensity transmitted across an imagined plane within a material. Normal stress acts perpendicular to the area and may be tensile or compressive. Shear stress acts tangentially to the area."
          ]
        },
        {
          heading: "2. Strain",
          paragraphs: [
            "Strain measures relative deformation. Engineering normal strain is the change in length divided by the original length. It is dimensionless and may be expressed as a decimal or microstrain."
          ]
        },
        {
          heading: "3. Hooke's law",
          paragraphs: [
            "For a linearly elastic material under uniaxial loading, stress is proportional to strain. This relationship applies only within the relevant linear elastic range and does not describe plastic deformation, fracture or all complex multiaxial states."
          ]
        }
      ],
      equation: "σ = E ε",
      equationNote: "σ = normal stress (Pa), E = Young's modulus (Pa), ε = engineering strain (dimensionless).",
      takeaway: "The linear elastic model is useful, but it must not be extrapolated beyond its valid material and loading range."
    },
    {
      title: "Bending, Shear & Torsion",
      category: "STRUCTURAL MECHANICS",
      image: "images/ship-structural-stress-analysis.png",
      sections: [
        {
          heading: "1. Bending",
          paragraphs: [
            "Bending produces a variation of longitudinal normal stress across a beam section. In elementary elastic beam theory, stress varies linearly with distance from the neutral axis when the assumptions of the model are satisfied."
          ]
        },
        {
          heading: "2. Shear",
          paragraphs: [
            "Shear forces act parallel to a cross-section and create internal shear stress. Their distribution depends on cross-sectional geometry and the location within the section."
          ]
        },
        {
          heading: "3. Torsion",
          paragraphs: [
            "Torsion occurs when a structural member is subjected to a twisting moment. Thin-walled ship structures may exhibit complex torsional and warping responses, particularly when the hull is not closed or is asymmetrically loaded."
          ]
        }
      ],
      equation: "σ = My / I",
      equationNote: "Elastic beam bending: M = bending moment, y = distance from neutral axis, I = second moment of area.",
      takeaway: "The simple beam equations are idealized models; hull structures may require more advanced analysis."
    },
    {
      title: "Buckling & Ultimate Strength",
      category: "STRUCTURAL STABILITY",
      sections: [
        {
          heading: "1. Structural instability",
          paragraphs: [
            "Buckling is a loss of stability that may occur when a structural element is subjected to compression. A plate panel or stiffener may buckle before the material reaches its tensile yield strength."
          ]
        },
        {
          heading: "2. Idealized Euler column",
          paragraphs: [
            "Euler's elastic buckling model describes the critical load of a slender, ideal column. Its result depends strongly on effective length, end restraint and flexural stiffness."
          ]
        },
        {
          heading: "3. Plate and stiffened-panel buckling",
          paragraphs: [
            "Ship plating is often supported by stiffeners and boundaries. Its buckling response depends on panel dimensions, thickness, material properties, imperfections, residual stresses and boundary conditions."
          ]
        },
        {
          heading: "4. Ultimate strength",
          paragraphs: [
            "Ultimate strength concerns the maximum load-carrying capacity of a structure, considering nonlinear material response, geometric effects, local buckling and interaction between structural components."
          ]
        }
      ],
      equation: "Pcr = π²EI / (KL)²",
      equationNote: "Euler ideal column: E = Young's modulus, I = second moment of area, K = effective length factor, L = unsupported length.",
      takeaway: "Euler's equation is not a direct ship-plate design formula; real panels require appropriate plate and stiffened-panel methods."
    },
    {
      title: "Marine Steels & Aluminium Alloys",
      category: "MARINE MATERIAL SCIENCE",
      image: "images/marine-materials-welding.png",
      sections: [
        {
          heading: "1. Marine structural steels",
          paragraphs: [
            "Marine structural steels are selected according to strength, toughness, weldability, thickness, temperature requirements and applicable approval standards. Shipbuilding grades are subject to material certification and traceability requirements."
          ]
        },
        {
          heading: "2. Aluminium alloys",
          paragraphs: [
            "Aluminium alloys are used in selected marine structures where low density is valuable. Their use requires attention to alloy and temper, fatigue performance, welding effects, corrosion behaviour and dissimilar-metal connections."
          ]
        },
        {
          heading: "3. Material selection",
          bullets: [
            "Yield strength and tensile strength.",
            "Fracture toughness and impact properties.",
            "Weldability and heat-affected-zone behaviour.",
            "Fatigue resistance and corrosion performance.",
            "Availability, fabrication requirements and life-cycle cost."
          ]
        }
      ],
      equation: "ρ = m / V",
      equationNote: "Density: ρ = density (kg/m³), m = mass (kg), V = volume (m³).",
      takeaway: "A material with a higher nominal strength is not automatically the best material for every ship structure."
    },
    {
      title: "Composite Materials",
      category: "ADVANCED MARINE MATERIALS",
      sections: [
        {
          heading: "1. Composite architecture",
          paragraphs: [
            "A composite combines two or more distinct constituents to obtain properties that cannot be achieved as effectively by the individual constituents alone. Fibre-reinforced polymers typically combine reinforcing fibres with a polymer matrix."
          ]
        },
        {
          heading: "2. Fibre orientation and anisotropy",
          paragraphs: [
            "Composite properties depend on fibre type, orientation, volume fraction, matrix, stacking sequence and manufacturing quality. Unlike many conventional metals, composites are strongly direction-dependent."
          ]
        },
        {
          heading: "3. Marine degradation and inspection",
          paragraphs: [
            "Moisture ingress, delamination, impact damage, matrix cracking and fibre damage may reduce structural performance. Inspection methods must be suitable for the material and damage mechanism."
          ]
        }
      ],
      equation: "E₁ ≠ E₂",
      equationNote: "Illustrative notation for direction-dependent elastic properties in an anisotropic composite.",
      takeaway: "Composite design requires directional material data and laminate-level analysis, not a single generic strength value."
    },
    {
      title: "Welding & Fabrication",
      category: "SHIP CONSTRUCTION",
      image: "images/marine-materials-welding.png",
      sections: [
        {
          heading: "1. Welding in ship construction",
          paragraphs: [
            "Welding joins structural components and creates continuous load paths. Joint geometry, penetration, weld size, preparation, sequence and workmanship influence the performance of the finished structure."
          ]
        },
        {
          heading: "2. Heat-affected zone",
          paragraphs: [
            "The welding thermal cycle can change the microstructure and mechanical properties adjacent to the weld. The magnitude and nature of these changes depend on material chemistry, thickness, heat input and procedure."
          ]
        },
        {
          heading: "3. Quality assurance",
          bullets: [
            "Approved welding procedures and qualified personnel.",
            "Material identification and traceability.",
            "Dimensional and visual inspection.",
            "Appropriate non-destructive testing.",
            "Control of distortion and residual stresses."
          ]
        }
      ],
      equation: "Heat input ∝ (V × I) / v",
      equationNote: "Simplified relationship: V = voltage, I = current, v = travel speed. Efficiency and unit conversions must be included for a proper heat-input calculation.",
      takeaway: "A weld is a structural detail whose quality, geometry and fatigue behaviour must be evaluated together."
    },
    {
      title: "Fatigue & Fracture Mechanics",
      category: "STRUCTURAL DEGRADATION",
      image: "images/ship-structural-fatigue-corrosion.png",
      sections: [
        {
          heading: "1. Fatigue under cyclic loading",
          paragraphs: [
            "Fatigue is progressive damage caused by repeated or fluctuating loading. A structure may develop fatigue cracks even when nominal stress remains below the material's static yield strength."
          ]
        },
        {
          heading: "2. Crack initiation and propagation",
          paragraphs: [
            "Fatigue cracks often initiate at stress concentrations such as weld toes, notches, abrupt geometric transitions and local defects. Once initiated, cracks may propagate under repeated loading."
          ]
        },
        {
          heading: "3. Fracture mechanics",
          paragraphs: [
            "Linear elastic fracture mechanics uses stress intensity factors to describe the crack-tip loading under specified assumptions. The Mode I stress intensity factor is commonly represented by K."
          ]
        },
        {
          heading: "4. Cumulative fatigue damage",
          paragraphs: [
            "Miner's linear damage rule estimates cumulative fatigue damage by summing the fraction of life consumed at each stress range. It is a simplified model and does not capture all load-sequence effects or crack-growth behaviour."
          ]
        }
      ],
      equation: "D = Σ (nᵢ / Nᵢ)",
      equationNote: "Miner's rule: nᵢ = applied cycles at a stress range; Nᵢ = estimated cycles to failure at that range.",
      takeaway: "Fatigue assessment depends on the stress spectrum, structural detail, environment and the selected fatigue methodology."
    },
    {
      title: "Corrosion & Coating Systems",
      category: "MARINE DURABILITY",
      image: "images/ship-structural-fatigue-corrosion.png",
      sections: [
        {
          heading: "1. Marine corrosion mechanisms",
          paragraphs: [
            "Marine structures experience general corrosion, pitting, crevice corrosion, galvanic corrosion and other localized degradation mechanisms. The mechanism depends on material, electrolyte, oxygen availability, geometry and environmental conditions."
          ]
        },
        {
          heading: "2. Protective systems",
          paragraphs: [
            "Protective coatings and cathodic protection systems are used to reduce corrosion. Their performance depends on correct specification, surface preparation, application, inspection and maintenance."
          ]
        },
        {
          heading: "3. Corrosion allowance and wastage",
          paragraphs: [
            "Structural design and survey procedures may account for corrosion through specified allowances, renewal criteria and thickness measurements. The applicable values are not universal; they depend on the vessel, structural location and governing rules."
          ]
        }
      ],
      equation: "CR = Δt / T",
      equationNote: "Simplified thickness-loss rate: Δt = measured thickness loss (mm), T = elapsed time (years).",
      takeaway: "A measured corrosion rate is not by itself a structural acceptance criterion; remaining thickness and applicable renewal limits matter."
    },
    {
      title: "Structural Inspection & Survey",
      category: "INTEGRITY MANAGEMENT",
      sections: [
        {
          heading: "1. Purpose of structural surveys",
          paragraphs: [
            "Structural surveys assess the condition of hull structures, identify deterioration and verify that the structure remains within applicable acceptance and maintenance criteria."
          ]
        },
        {
          heading: "2. Inspection methods",
          bullets: [
            "Visual examination and close-up surveys.",
            "Ultrasonic thickness measurement.",
            "Magnetic particle testing where applicable.",
            "Liquid penetrant testing where applicable.",
            "Radiographic and ultrasonic weld examination.",
            "Monitoring of cracks, deformation and coating breakdown."
          ]
        },
        {
          heading: "3. Evidence-based condition assessment",
          paragraphs: [
            "A survey finding should record location, extent, measurement method, uncertainty and supporting evidence. A repair or renewal decision must follow the applicable rules and the responsible technical authority's requirements."
          ]
        }
      ],
      equation: "Remaining thickness = Measured thickness",
      equationNote: "Interpretation requires comparison with original thickness, corrosion allowance and applicable minimum/renewal criteria.",
      takeaway: "Inspection is a structured evidence-gathering process, not simply a visual judgement."
    },
    {
      title: "Finite Element Analysis (FEA)",
      category: "COMPUTATIONAL STRUCTURAL ANALYSIS",
      image: "images/ship-structural-stress-analysis.png",
      sections: [
        {
          heading: "1. Finite element method",
          paragraphs: [
            "Finite Element Analysis divides a complex structure into smaller elements connected at nodes. The method approximates the structural response by solving a system of equations derived from the element formulation and boundary conditions."
          ]
        },
        {
          heading: "2. Model preparation",
          bullets: [
            "Define geometry and idealizations.",
            "Select element types and mesh density.",
            "Assign material properties and constitutive behaviour.",
            "Apply loads and boundary conditions.",
            "Solve and review convergence and numerical behaviour."
          ]
        },
        {
          heading: "3. Interpretation and validation",
          paragraphs: [
            "A colourful stress contour is not proof of a valid result. The analyst must evaluate mesh sensitivity, boundary conditions, load realism, singularities, material assumptions and equilibrium. Results should be checked against suitable analytical solutions, measurements or independent calculations."
          ]
        }
      ],
      equation: "[K]{u} = {F}",
      equationNote: "Linear static finite element form: K = global stiffness matrix, u = nodal displacement vector, F = applied load vector.",
      takeaway: "FEA is a modelling method; the quality of its results depends on the model assumptions and validation."
    },
    {
      title: "Damage Assessment & Structural Repairs",
      category: "STRUCTURAL LIFE-CYCLE ENGINEERING",
      image: "images/ship-hull-structural-cutaway.png",
      sections: [
        {
          heading: "1. Structural damage assessment",
          paragraphs: [
            "Damage may result from collision, grounding, fatigue, corrosion, fire, excessive loading or construction defects. Assessment begins by identifying the damage mechanism, location, dimensions and affected structural members."
          ]
        },
        {
          heading: "2. Load redistribution",
          paragraphs: [
            "When a structural member loses stiffness or continuity, loads may redistribute into neighbouring components. This redistribution can create new stress concentrations and may reduce the safety margin of the surrounding structure."
          ]
        },
        {
          heading: "3. Repair engineering",
          bullets: [
            "Establish the damage extent and immediate safety risks.",
            "Determine temporary operational restrictions where necessary.",
            "Prepare a technically justified repair proposal.",
            "Verify materials, welding procedures and workmanship.",
            "Inspect and document the completed repair.",
            "Obtain required class and statutory acceptance."
          ]
        }
      ],
      equation: "Structural capacity ≥ Design demand",
      equationNote: "Conceptual limit-state statement; actual verification requires applicable design criteria, load combinations and safety factors.",
      takeaway: "A repair must restore an acceptable structural load path, not merely cover the visible damage."
    }
  ];

  const references = [
    {
      type: "INTERNATIONAL CLASSIFICATION RULES",
      title: "IACS — Common Structural Rules",
      description: "Technical structural requirements for applicable bulk carriers and double-hull oil tankers. Covers hull structure, strength, fatigue and related design provisions. Applicability is vessel-specific.",
      url: "https://iacs.org.uk/resolutions/common-structural-rules/",
      label: "Open IACS official source ↗"
    },
    {
      type: "INTERNATIONAL MARITIME REGULATION",
      title: "IMO — Ship Design and Stability",
      description: "Official IMO overview of the instruments governing safe ship design, including SOLAS Chapter II-1, structural requirements, subdivision and stability.",
      url: "https://www.imo.org/en/ourwork/safety/pages/shipdesignandstability-default.aspx",
      label: "Open IMO source ↗"
    },
    {
      type: "INTERNATIONAL CONVENTION",
      title: "IMO — International Convention on Load Lines, 1966",
      description: "Official convention overview addressing freeboard assignment, reserve buoyancy, weathertight and watertight integrity, and related safety measures.",
      url: "https://www.imo.org/en/ourwork/safety/pages/loadlines.aspx",
      label: "Open IMO source ↗"
    },
    {
      type: "CLASSIFICATION FRAMEWORK",
      title: "IACS — Unified Requirements and Interpretations",
      description: "IACS explains the role of Unified Requirements as minimum technical requirements to be incorporated into member societies' rules, subject to their ratification processes.",
      url: "https://iacs.org.uk/about-us/faq",
      label: "Open IACS explanation ↗"
    },
    {
      type: "CLASSIFICATION RULES — EXAMPLE",
      title: "Lloyd's Register — Common Structural Rules",
      description: "Classification society information about CSR requirements and their relationship to hull structure, fatigue, corrosion protection and structural analysis.",
      url: "https://www.lr.org/en/knowledge/lloyds-register-rules/common-structural-rules-for-bulk-carriers-and-oil-tankers/",
      label: "Open LR information ↗"
    }
  ];

  const questions = [
    {
      q: "Which statement best describes a ship's structural load path?",
      options: [
        "Loads disappear after reaching the plating",
        "Loads transfer through connected structural members toward supporting structure",
        "Only the keel carries all structural loads",
        "Bulkheads carry every load independently"
      ],
      answer: 1,
      why: "Structural loads are transferred through connected plates, stiffeners, frames, girders and supporting members."
    },
    {
      q: "What is the primary role of longitudinal stiffeners?",
      options: [
        "Support plating and contribute to longitudinal structural behaviour",
        "Replace all transverse frames",
        "Prevent every form of corrosion",
        "Control the vessel's propulsion"
      ],
      answer: 0,
      why: "Longitudinal stiffeners support plating and can contribute to the longitudinal strength system."
    },
    {
      q: "What is still-water bending primarily associated with?",
      options: [
        "Only propeller vibration",
        "The difference between weight and buoyancy distributions in calm water",
        "Only wind pressure",
        "The temperature of the engine room"
      ],
      answer: 1,
      why: "Still-water bending results from the longitudinal distribution of weight and buoyancy."
    },
    {
      q: "In the simplified elastic beam equation σ = M/Z, what does Z represent?",
      options: [
        "Young's modulus",
        "Section modulus",
        "Shear force",
        "Material density"
      ],
      answer: 1,
      why: "Z is the section modulus, a geometric property used in the simplified bending-stress equation."
    },
    {
      q: "Engineering normal strain is defined as:",
      options: [
        "Force divided by volume",
        "Change in length divided by original length",
        "Mass divided by density",
        "Moment divided by area"
      ],
      answer: 1,
      why: "Engineering strain is the relative change in length and is dimensionless."
    },
    {
      q: "Hooke's law in uniaxial linear elasticity is:",
      options: [
        "σ = Eε",
        "σ = ρgh",
        "P = IV",
        "M = ρV"
      ],
      answer: 0,
      why: "Within the linear elastic range, stress is proportional to strain through Young's modulus."
    },
    {
      q: "Which loading action is associated with torsion?",
      options: [
        "Twisting moment",
        "Uniform temperature only",
        "Pure hydrostatic pressure only",
        "Axial extension only"
      ],
      answer: 0,
      why: "Torsion is the twisting response of a structural member under an applied torque."
    },
    {
      q: "What can happen to a compressed slender structural member?",
      options: [
        "It can buckle before material tensile failure",
        "It always melts",
        "Its density becomes zero",
        "It becomes immune to fatigue"
      ],
      answer: 0,
      why: "Instability may cause buckling before the material reaches its static strength limit."
    },
    {
      q: "Euler's ideal column formula depends on:",
      options: [
        "Only the ship's speed",
        "Elastic modulus, section inertia and effective length",
        "Only coating thickness",
        "Only seawater salinity"
      ],
      answer: 1,
      why: "Euler critical load depends on EI and effective column length squared."
    },
    {
      q: "Why is material toughness important in marine structures?",
      options: [
        "It describes resistance to fracture and crack propagation under relevant conditions",
        "It measures only paint thickness",
        "It determines engine power",
        "It eliminates all corrosion"
      ],
      answer: 0,
      why: "Toughness is related to a material's ability to absorb energy and resist fracture."
    },
    {
      q: "What is a key consideration when selecting aluminium alloys for marine structures?",
      options: [
        "Only colour",
        "Weldability, corrosion, fatigue and strength properties",
        "Only magnetic response",
        "Only electrical conductivity"
      ],
      answer: 1,
      why: "Marine alloy selection requires evaluating mechanical properties, fabrication and environmental performance."
    },
    {
      q: "Why are many fibre-reinforced composites anisotropic?",
      options: [
        "Their properties can vary with fibre direction",
        "They contain no reinforcement",
        "They are always liquid",
        "They have identical properties in every direction"
      ],
      answer: 0,
      why: "Fibre orientation and laminate architecture create direction-dependent mechanical behaviour."
    },
    {
      q: "What is the heat-affected zone in welding?",
      options: [
        "The region whose microstructure or properties change due to the welding thermal cycle",
        "The entire ship's cargo",
        "A type of corrosion coating",
        "The weld inspection certificate"
      ],
      answer: 0,
      why: "The heat-affected zone is adjacent to the weld and experiences thermal changes without being melted."
    },
    {
      q: "Fatigue damage is commonly associated with:",
      options: [
        "Repeated or fluctuating loading",
        "One static measurement only",
        "Only material density",
        "Only uniform temperature"
      ],
      answer: 0,
      why: "Fatigue develops under cyclic or fluctuating stress and may initiate cracks."
    },
    {
      q: "What does Miner's linear damage rule estimate?",
      options: [
        "Cumulative fatigue damage",
        "Ship displacement",
        "Paint colour",
        "Propeller efficiency"
      ],
      answer: 0,
      why: "Miner's rule sums the fractions of fatigue life consumed at different stress ranges."
    },
    {
      q: "Which mechanism can cause localized deep corrosion pits?",
      options: [
        "Pitting corrosion",
        "Elastic strain",
        "Pure bending",
        "Thermal expansion only"
      ],
      answer: 0,
      why: "Pitting corrosion creates localized cavities and may be particularly important for remaining thickness."
    },
    {
      q: "What does ultrasonic thickness measurement commonly help establish?",
      options: [
        "Remaining plate thickness",
        "The ship's speed",
        "The cargo temperature",
        "The weld electrode brand"
      ],
      answer: 0,
      why: "Ultrasonic thickness measurement is used to assess plate thickness and material wastage."
    },
    {
      q: "What is an essential requirement for credible FEA results?",
      options: [
        "A colourful contour plot",
        "Appropriate modelling assumptions, boundary conditions and validation",
        "The largest possible mesh regardless of quality",
        "Ignoring convergence"
      ],
      answer: 1,
      why: "FEA requires sound modelling, suitable loads and constraints, convergence checks and result validation."
    },
    {
      q: "After collision damage, why should adjacent structure be examined?",
      options: [
        "Loads may redistribute and create additional local demands",
        "Adjacent structure is never affected",
        "Only paint colour changes",
        "The ship automatically regains its original strength"
      ],
      answer: 0,
      why: "Damage may alter stiffness and load paths, increasing demands on neighbouring members."
    },
    {
      q: "Which statement about classification rules is correct?",
      options: [
        "Every rule applies identically to every ship",
        "Applicability depends on vessel type, rule scope and other defined conditions",
        "Rules never change",
        "A simplified classroom calculator replaces class approval"
      ],
      answer: 1,
      why: "Classification rules have specific scopes and applicability conditions; current applicable requirements must be checked."
    }
  ];

  let currentModule = 0;
  let completed = new Set();
  let calcType = "stress";
  let quizIndex = 0;
  let quizScore = 0;
  let selectedAnswer = null;
  let quizLocked = false;
  let quizActive = false;
  let quizAnswers = [];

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
      // Progress remains available for the current session.
    }
  }

  function updateProgress() {
    const count = completed.size;
    const percent = Math.round((count / modules.length) * 100);
    const percentEl = $("#progress-percent");
    const fillEl = $("#progress-fill");
    const countEl = $("#progress-count");

    if (percentEl) percentEl.textContent = `${percent}%`;
    if (fillEl) fillEl.style.width = `${percent}%`;
    if (countEl) countEl.textContent = `${count} of ${modules.length} modules completed`;

    document.querySelectorAll(".module-link").forEach((button, index) => {
      const done = completed.has(index);
      button.classList.toggle("completed", done);
      const marker = button.querySelector(".module-status");
      if (marker) marker.textContent = done ? "✓" : "";
    });
  }

  function renderNavigation() {
    const nav = $("#module-navigation");
    if (!nav) return;

    nav.innerHTML = modules.map((module, index) => `
      <button type="button" class="module-link ${index === currentModule ? "active" : ""}" data-module="${index}">
        <span class="module-index">${String(index + 1).padStart(2, "0")}</span>
        <span>${module.title}</span>
        <span class="module-status">${completed.has(index) ? "✓" : ""}</span>
      </button>
    `).join("");

    nav.querySelectorAll("[data-module]").forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.module);
        if (!Number.isInteger(index) || !modules[index]) return;
        currentModule = index;
        renderLesson();
      });
    });
  }

  function renderLesson() {
    const container = $("#lesson-content");
    if (!container) return;

    const module = modules[currentModule];
    if (!module) return;

    const imageMarkup = module.image
      ? `<img class="lesson-image" src="${module.image}" alt="${module.title}" loading="lazy" onerror="this.style.display='none'">`
      : "";

    const sectionsMarkup = (module.sections || []).map(section => `
      <h3>${section.heading}</h3>
      ${(section.paragraphs || []).map(p => `<p>${p}</p>`).join("")}
      ${section.bullets ? `<ul>${section.bullets.map(item => `<li>${item}</li>`).join("")}</ul>` : ""}
    `).join("");

    container.innerHTML = `
      <div class="lesson-topline">
        <span>${module.category}</span>
        <span>MODULE ${String(currentModule + 1).padStart(2, "0")} / ${modules.length}</span>
      </div>
      <h2>${module.title}</h2>
      ${module.subtitle ? `<p>${module.subtitle}</p>` : ""}
      ${imageMarkup}
      ${sectionsMarkup}
      <div class="equation-box">
        <div class="equation">${module.equation || "Engineering principle"}</div>
        <small>${module.equationNote || ""}</small>
      </div>
      <div class="concept-note">
        <strong>ENGINEERING INSIGHT</strong>
        <p>${module.takeaway || ""}</p>
      </div>
    `;

    renderNavigation();
    updateProgress();

    const completeButton = $("#complete-module");
    if (completeButton) {
      const isDone = completed.has(currentModule);
      completeButton.textContent = isDone ? "Completed ✓" : "Mark as completed ✓";
      completeButton.classList.toggle("done", isDone);
    }

    const previous = $("#previous-module");
    const next = $("#next-module");
    if (previous) previous.disabled = currentModule === 0;
    if (next) next.disabled = currentModule === modules.length - 1;
  }

  function markCompleted() {
    if (completed.has(currentModule)) {
      completed.delete(currentModule);
    } else {
      completed.add(currentModule);
    }
    saveProgress();
    renderLesson();
  }

  const calcDefinitions = {
    stress: {
      title: "Normal Stress",
      fields: [
        { id: "force", label: "Axial force", unit: "N", min: 0.000001 },
        { id: "area", label: "Cross-sectional area", unit: "m²", min: 0.000000001 }
      ],
      calculate: values => ({
        value: values.force / values.area,
        unit: "Pa",
        equation: "σ = F / A",
        explanation: "Average normal stress under an idealized uniform axial force."
      })
    },
    bending: {
      title: "Elastic Bending Stress",
      fields: [
        { id: "moment", label: "Bending moment", unit: "N·m", min: 0 },
        { id: "distance", label: "Distance from neutral axis", unit: "m", min: 0 },
        { id: "inertia", label: "Second moment of area", unit: "m⁴", min: 0.000000000001 }
      ],
      calculate: values => ({
        value: (values.moment * values.distance) / values.inertia,
        unit: "Pa",
        equation: "σ = My / I",
        explanation: "Elastic beam bending stress at the specified distance from the neutral axis."
      })
    },
    strain: {
      title: "Engineering Strain",
      fields: [
        { id: "change", label: "Change in length", unit: "m", min: 0 },
        { id: "original", label: "Original length", unit: "m", min: 0.000000001 }
      ],
      calculate: values => ({
        value: values.change / values.original,
        unit: "dimensionless",
        equation: "ε = ΔL / L₀",
        explanation: "Relative change in length under the supplied measurement values."
      })
    },
    fatigue: {
      title: "Miner's Cumulative Damage",
      fields: [
        { id: "cycles", label: "Applied cycles (n)", unit: "cycles", min: 0 },
        { id: "life", label: "Estimated cycles to failure (N)", unit: "cycles", min: 0.000001 }
      ],
      calculate: values => ({
        value: values.cycles / values.life,
        unit: "damage fraction",
        equation: "D = n / N",
        explanation: "Single stress-range contribution to Miner's linear cumulative damage sum. Multiple ranges must be added for a complete spectrum."
      })
    }
  };

  function renderCalculatorFields() {
    const container = $("#calculator-fields");
    if (!container) return;

    const definition = calcDefinitions[calcType];
    if (!definition) return;

    container.innerHTML = `
      <h3>${definition.title}</h3>
      ${definition.fields.map(field => `
        <div class="calc-field">
          <label for="calc-${field.id}">${field.label} (${field.unit})</label>
          <input
            id="calc-${field.id}"
            name="${field.id}"
            type="number"
            min="${field.min}"
            step="any"
            required
            placeholder="Enter ${field.unit}"
          >
        </div>
      `).join("")}
    `;

    const output = $("#calculation-result");
    if (output) {
      output.innerHTML = `
        <span class="result-symbol">∑</span>
        <h3>Awaiting input</h3>
        <p>Enter values to calculate ${definition.title.toLowerCase()}.</p>
      `;
    }
  }

  function formatEngineering(value) {
    if (!Number.isFinite(value)) return "Invalid result";
    return value.toExponential(4);
  }

  function runCalculation(event) {
    event.preventDefault();

    const definition = calcDefinitions[calcType];
    const form = $("#engineering-calculator");
    const output = $("#calculation-result");
    if (!definition || !form || !output) return;

    const values = {};
    for (const field of definition.fields) {
      const input = $(`#calc-${field.id}`, form);
      if (!input || input.value.trim() === "") {
        output.innerHTML = "<h3>Missing input</h3><p>Please complete every required field.</p>";
        return;
      }

      const value = Number(input.value);
      if (!Number.isFinite(value) || value < field.min) {
        output.innerHTML = `<h3>Invalid input</h3><p>${field.label} must be a valid value greater than or equal to ${field.min}.</p>`;
        return;
      }
      values[field.id] = value;
    }

    const result = definition.calculate(values);
    if (!result || !Number.isFinite(result.value)) {
      output.innerHTML = "<h3>Calculation error</h3><p>Check the entered values and try again.</p>";
      return;
    }

    let displayValue = formatEngineering(result.value);
    let displayUnit = result.unit;

    if (calcType === "stress" || calcType === "bending") {
      displayValue = formatEngineering(result.value / 1e6);
      displayUnit = "MPa";
    }

    if (calcType === "strain") {
      displayValue = formatEngineering(result.value);
    }

    output.innerHTML = `
      <span class="result-kicker">${result.equation}</span>
      <div class="result-value">${displayValue} <small>${displayUnit}</small></div>
      <p>${result.explanation}</p>
    `;
  }

  function renderReferences() {
    const container = $("#references-container");
    if (!container) return;

    container.innerHTML = references.map(reference => `
      <article class="reference-card">
        <span class="reference-type">${reference.type}</span>
        <h3>${reference.title}</h3>
        <p>${reference.description}</p>
        <a href="${reference.url}" target="_blank" rel="noopener noreferrer">${reference.label}</a>
      </article>
    `).join("");
  }

  function startQuiz() {
    quizIndex = 0;
    quizScore = 0;
    selectedAnswer = null;
    quizLocked = false;
    quizActive = true;
    quizAnswers = [];
    renderQuestion();
  }

  function renderQuestion() {
    const container = $("#quiz-container");
    if (!container) return;

    if (quizIndex >= questions.length) {
      renderQuizResult();
      return;
    }

    const question = questions[quizIndex];

    container.innerHTML = `
      <div class="quiz-progress">
        <span>QUESTION ${quizIndex + 1} / ${questions.length}</span>
        <span>SCORE: ${quizScore}</span>
      </div>
      <div class="progress-track"><span style="width:${(quizIndex / questions.length) * 100}%"></span></div>
      <h3 class="quiz-question">${question.q}</h3>
      <div class="quiz-options">
        ${question.options.map((option, index) => `
          <button type="button" class="quiz-option" data-answer="${index}">
            <strong>${String.fromCharCode(65 + index)}.</strong> ${option}
          </button>
        `).join("")}
      </div>
      <div id="quiz-feedback"></div>
      <div class="quiz-actions">
        <span></span>
        <button type="button" id="quiz-next" class="primary-btn" disabled>Next question →</button>
      </div>
    `;

    container.querySelectorAll("[data-answer]").forEach(button => {
      button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer)));
    });

    const next = $("#quiz-next", container);
    if (next) {
      next.addEventListener("click", () => {
        if (!quizLocked) return;
        quizIndex += 1;
        selectedAnswer = null;
        quizLocked = false;
        renderQuestion();
      });
    }
  }

  function chooseAnswer(index) {
    if (quizLocked) return;

    const question = questions[quizIndex];
    if (!question || !Number.isInteger(index) || index < 0 || index >= question.options.length) return;

    selectedAnswer = index;
    quizLocked = true;

    const correct = index === question.answer;
    if (correct) quizScore += 1;

    quizAnswers.push({ selected: index, correct: question.answer });

    const container = $("#quiz-container");
    if (!container) return;

    container.querySelectorAll("[data-answer]").forEach(button => {
      const optionIndex = Number(button.dataset.answer);
      button.disabled = true;
      if (optionIndex === question.answer) button.classList.add("selected");
      if (optionIndex === index && !correct) button.classList.add("incorrect");
    });

    const feedback = $("#quiz-feedback", container);
    if (feedback) {
      feedback.className = `quiz-feedback ${correct ? "correct" : "incorrect"}`;
      feedback.innerHTML = `
        <strong>${correct ? "Correct answer ✓" : "Not quite — review the explanation"}</strong>
        <p>${question.why}</p>
        ${correct ? "" : `<p><strong>Your selection:</strong> ${question.options[index]}</p>`}
        <p><strong>Correct answer:</strong> ${question.options[question.answer]}</p>
      `;
    }

    const next = $("#quiz-next", container);
    if (next) {
      next.disabled = false;
      next.textContent = quizIndex === questions.length - 1 ? "View results →" : "Next question →";
    }
  }

  function renderQuizResult() {
    const container = $("#quiz-container");
    if (!container) return;

    const percentage = Math.round((quizScore / questions.length) * 100);
    const passed = percentage >= 70;

    container.innerHTML = `
      <div class="quiz-start">
        <span class="quiz-symbol">${passed ? "✧" : "↻"}</span>
        <h3>${passed ? "Assessment completed" : "Keep developing your understanding"}</h3>
        <div class="result-value">${percentage}%</div>
        <p>You answered ${quizScore} out of ${questions.length} questions correctly.</p>
        <p>${passed ? "You achieved the 70% learning benchmark." : "The benchmark is 70%. Review the modules and try again."}</p>
        <button type="button" id="restart-quiz" class="primary-btn">Restart assessment ↻</button>
      </div>
    `;

    const restart = $("#restart-quiz");
    if (restart) restart.addEventListener("click", startQuiz);
  }

  function bindEvents() {
    const previous = $("#previous-module");
    const next = $("#next-module");
    const complete = $("#complete-module");
    const calculator = $("#engineering-calculator");
    const start = $("#start-quiz");

    if (previous) {
      previous.addEventListener("click", () => {
        if (currentModule > 0) {
          currentModule--;
          renderLesson();
        }
      });
    }

    if (next) {
      next.addEventListener("click", () => {
        if (currentModule < modules.length - 1) {
          currentModule++;
          renderLesson();
        }
      });
    }

    if (complete) complete.addEventListener("click", markCompleted);
    if (calculator) calculator.addEventListener("submit", runCalculation);
    if (start) start.addEventListener("click", startQuiz);

    document.querySelectorAll(".calc-tab").forEach(button => {
      button.addEventListener("click", () => {
        const requested = button.dataset.calc;
        if (!calcDefinitions[requested]) return;
        calcType = requested;

        document.querySelectorAll(".calc-tab").forEach(tab => {
          tab.classList.toggle("active", tab === button);
        });

        renderCalculatorFields();
      });
    });
  }

  function init() {
    if (!$("#lesson-content") || !$("#module-navigation")) return;

    loadProgress();
    bindEvents();
    renderLesson();
    renderCalculatorFields();
    renderReferences();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();