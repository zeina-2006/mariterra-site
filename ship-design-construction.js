/* ============================================================
   MARITERRA — Card 16: Ship Design & Construction
   ship-design-construction.js

   Where to edit:
   1) UNITS  — the twelve units, their text, their chapters and their figures.
               Every figure name below is the file name expected inside the
               "images" folder next to these files.
   2) QUIZ   — the 40 assessment questions.
   3) CALCS  — the interactive calculators.
   Nothing else needs editing to re-theme or re-name the card.
   ============================================================ */
"use strict";

/* ---------- 1) Images ---------- */
/* The hero image keeps its own approved name. */
const HERO_IMAGE = "images/ship-design-hero.png";
const IMG_DIR = "images/";

/* A figure is { file, caption, alt }.
   "file" is the name this card looks for. "alt" is an optional second name that
   is tried if "file" is missing, used while the images on disk still carry their
   older names. A figure with neither present simply does not appear. */
const UNITS = [
  {
    id: 1, phase: 1,
    title: "Introduction to Ship Design",
    brief: "The entry point: what ship design is, who does it, and how the design spiral works.",
    def: "Unit 1 sets the foundation for the whole card. Ship design is the process of turning an owner's commercial or operational need into a ship that can be built, operated and approved. The unit defines the naval architect's role and introduces the design spiral as a model of iterative thinking.",
    why: "Every design decision changes the others: dimensions change displacement, displacement changes resistance and power, power changes weight and cost. Understanding that coupling is the base for everything that follows.",
    apps: [
      "Writing a design basis from the owner's requirements",
      "Running a complete preliminary design path with numbers that agree",
      "Producing first estimates of dimensions, displacement and power"
    ],
    mistakes: [
      "Treating the spiral as a project schedule instead of a conceptual model",
      "Treating a first block coefficient as an exact value",
      "Mixing up efficiency (a ratio of two powers) and margin (an addition after the chain)"
    ],
    rel: "The parent unit of the card. Everything learned here is reused in every unit that follows.",
    chapters: [
      ["1.1", "What Is Ship Design?"],
      ["1.2", "The Role of Naval Architecture"],
      ["1.3", "Ship Design Objectives"],
      ["1.4", "Ship Types and Their Missions"],
      ["1.5", "Design Requirements and Constraints"],
      ["1.6", "Design, Performance and Cost"],
      ["1.7", "Introduction to the Ship Design Spiral"]
    ],
    images: [
      { file: "ship-design-overview.png", caption: "Ship design overview: a cutaway of the whole ship with its main components and the location of propulsion, steering, cargo and navigation systems." },
      { file: "ship-main-components.png", caption: "Ship main components: a longitudinal section showing the structure, tanks, engine rooms and compartments." },
      { file: "ship-design-spiral.png", caption: "The ship design spiral: the repeating stages of ship design." },
      { file: "ship-types-comparison.png", caption: "Five ship types compared by form, mission and equipment." },
      { file: "naval-architect-workflow.png", caption: "The naval architect's workflow: design tools, modelling and analysis software, and drawings." },
      { file: "ship-design-requirements.png", caption: "Design requirements: the operational, economic, environmental and engineering requirements that shape a design." },
      { file: "ship-concept-to-final-design.png", caption: "From concept to final design: idea, technical design, construction, trials and delivery." },
      { file: "ship-design-objectives-tradeoffs.png", caption: "Design objectives and trade-offs: speed, capacity, safety, fuel and cost pulling against each other." },
      { file: "ship-design-methodology-workflow.png", caption: "Design methodology workflow: the steps from requirements to a documented design." },
      { file: "design-spiral-parameter-interactions.png", caption: "Parameter interactions in the spiral: how one changed value travels through the whole design." },
      { file: "multidisciplinary-design-coordination.png", caption: "Multidisciplinary coordination: hull, machinery, structure and outfit working from one model." },
      { file: "design-review-decision-gates.png", caption: "Design reviews and decision gates: the checkpoints where a design is accepted or sent back." },
      { file: "design-iteration-convergence.png", caption: "Iteration and convergence: successive loops settling inside the constraints." }
    ]
  },
  {
    id: 2, phase: 1,
    title: "Ship Design Spiral & Methodology",
    brief: "The spiral in detail, and the methods that keep the loop honest.",
    def: "Unit 2 takes the spiral apart: design methods and data quality, scaling from a reference ship, the iteration loop, refinement and convergence, coordination between disciplines, and the reviews where a design is accepted or sent back.",
    why: "Most design failures are methodology failures: bad input data, a scaling law used outside its range, a change made in one discipline without telling the others, or a loop declared converged when it is not.",
    apps: [
      "Choosing a method that fits the data actually available",
      "Running the loop and recording why each iteration changed",
      "Setting decision gates and the evidence needed to pass them"
    ],
    mistakes: [
      "Declaring convergence because displacement stopped moving",
      "Using length, area and volume scaling on thicknesses, stresses and machinery",
      "Changing a hull parameter after structure and machinery are fixed, without re-running the loop"
    ],
    rel: "Builds directly on Unit 1 and supplies the method used in every later unit.",
    chapters: [
      ["2.1", "Design Methods and Data Quality"],
      ["2.2", "Scaling from a Reference Ship"],
      ["2.3", "The Spiral in Practice"],
      ["2.4", "Iteration, Refinement and Convergence"],
      ["2.5", "Multidisciplinary Design Coordination"],
      ["2.6", "Design Reviews and Decision Gates"]
    ],
    images: [
      { file: "ship-design-methodology-workflow.png", caption: "Design methodology workflow: the steps from requirements to a documented design. Shared with Unit 1; it is one file, not two." },
      { file: "design-spiral-parameter-interactions.png", caption: "Parameter interactions: how one changed value travels through the design. Shared with Unit 1." },
      { file: "multidisciplinary-design-coordination.png", caption: "Multidisciplinary coordination: every discipline working from one model. Shared with Unit 1." },
      { file: "design-review-decision-gates.png", caption: "Design reviews and decision gates. Shared with Unit 1." },
      { file: "design-iteration-convergence.png", caption: "Iteration and convergence. Shared with Unit 1." }
    ]
  },
  {
    id: 3, phase: 1,
    title: "Ship Types, Mission & Owner Requirements",
    brief: "What the ship has to do decides what the ship becomes.",
    def: "Unit 3 covers ship types (commercial, service, passenger, specialised), the mission profile, the difference between an operational requirement and a contractual owner specification, and the preliminary design workflow that turns those into a first ship, including a general arrangement and the compartmentation that safety demands.",
    why: "Type and mission drive everything downstream: dimensions, propulsion, arrangement, regulation. A requirement captured badly is paid for through the whole project.",
    apps: [
      "Deriving design requirements from a mission statement",
      "Separating contractual requirements from operational ones",
      "Producing a first general arrangement and checking compartmentation"
    ],
    mistakes: [
      "Copying one ship type's specification onto another",
      "Treating an owner's wish as a substitute for mission analysis",
      "Accepting a general arrangement with no service or escape routes"
    ],
    rel: "Uses Units 1 and 2, and hands the preliminary ship to Unit 4 for hull geometry.",
    chapters: [
      ["3.1", "Classification of Ship Types"],
      ["3.2", "Mission Profile and Mission Requirements"],
      ["3.3", "Owner Requirements and Contract Specification"],
      ["3.4", "The Preliminary Design Workflow"],
      ["3.5", "General Arrangement Basics"],
      ["3.6", "Compartmentation and Safety"]
    ],
    images: [
      { file: "preliminary-ship-design-workflow.png", caption: "Preliminary ship design workflow: from the mission statement to a first design." },
      { file: "preliminary-estimates-and-evaluation.png", caption: "Preliminary estimates and evaluation: first dimensions, displacement and power, checked against the requirements." },
      { file: "general-arrangement-of-a-ship.png", caption: "General arrangement: spaces, tanks and equipment distributed through the hull." },
      { file: "compartmentation-and-safety.png", caption: "Compartmentation and safety: subdivision, watertight boundaries and escape routes." }
    ]
  },
  {
    id: 4, phase: 2,
    title: "Hull Geometry & Design",
    brief: "Dimensions, ratios, hull form coefficients and the lines plan.",
    def: "The principal dimensions and their ratios (length to breadth, breadth to draught, breadth to depth), hull form coefficients, and the lines plan as the complete engineering definition of the hull surface.",
    why: "Hull form sets displacement, resistance, stability and behaviour in waves, which is most of the ship's performance.",
    apps: [
      "Reading and drawing a lines plan",
      "Choosing a block coefficient and ratios for a ship type and speed",
      "Linking hull form back to the mission"
    ],
    mistakes: [
      "Choosing ratios without checking port and canal limits",
      "Confusing moulded dimensions with extreme dimensions"
    ],
    rel: "The geometric input to Unit 5 (hydrostatics) and Unit 6 (resistance).",
    chapters: [
      ["4.1", "Principal Dimensions and Ratios"],
      ["4.2", "Hull Form Coefficients and Geometrical Characteristics"],
      ["4.3", "The Lines Plan"],
      ["4.4", "Relating Hull Form to Mission"]
    ],
    images: [
      { file: "principal-dimensions-and-ratios.png", alt: "unit4_1-principal-dimensions-e5fe209d.png", caption: "Principal dimensions and ratios: length, breadth, draught and depth, and the ratios that constrain them." },
      { file: "hull-forms-and-geometrical-characteristics.png", alt: "unit4_2-hull-forms-f3fea980.png", caption: "Hull forms and geometrical characteristics: block, midship and waterplane coefficients." },
      { file: "ship-lines-plan-and-hull-geometry.png", alt: "unit4_3-lines-plan-final-d0e1d453.png", caption: "The lines plan: body plan, profile and half-breadth drawing that define the hull surface." }
    ]
  },
  {
    id: 5, phase: 2,
    title: "Hydrostatics, Displacement & Weight Control",
    brief: "Flotation, hydrostatic curves and the weight balance.",
    def: "Archimedes' principle, displacement, draft and trim, the hydrostatic reference points and curves, and the weight breakdown into lightship and deadweight with its estimation, margins and control.",
    why: "The weight balance is the most unforgiving check in preliminary design. If it does not close, the design goes back.",
    apps: [
      "Computing displacement and checking the weight balance",
      "Reading hydrostatic curves against draft",
      "Running a weight control system through a project"
    ],
    mistakes: [
      "Trusting an early weight estimate with no margin",
      "Checking the total weight and ignoring the centres"
    ],
    rel: "Full stability theory belongs to Card 14. Here the results are used as design inputs.",
    chapters: [
      ["5.1", "Archimedes' Principle and Displacement"],
      ["5.2", "Hydrostatic Reference Points"],
      ["5.3", "Draft, Trim and the Effect of Loading"],
      ["5.4", "Hydrostatic Curves against Draft"],
      ["5.5", "The Weight Breakdown"],
      ["5.6", "Weight Estimation, Margins and Control"]
    ],
    images: [
      { file: "archimedes-principle-and-displacement.png", alt: "unit5_1-1daac0ef.png", caption: "Archimedes' principle and displacement: the weight of water a hull pushes aside." },
      { file: "hydrostatic-reference-points.png", alt: "unit5_2-b1470729.png", caption: "Hydrostatic reference points: centre of buoyancy, longitudinal centre of buoyancy, centre of flotation and metacentre." },
      { file: "draft-trim-and-effect-of-loading.png", alt: "unit5_3-46c982cf.png", caption: "Draft, trim and the effect of loading: how moving a weight changes the waterline." },
      { file: "hydrostatic-curves-vs-draft.png", alt: "unit5_4-d45766cd.png", caption: "Hydrostatic curves plotted against draft." },
      { file: "ship-weight-breakdown.png", alt: "unit5_5-e66d2bcc.png", caption: "Weight breakdown: lightship and deadweight, group by group." },
      { file: "weight-estimation-margins-and-weight-control.png", alt: "unit5_6-8a0adea3.png", caption: "Weight estimation, margins and weight control through the project." }
    ]
  },
  {
    id: 6, phase: 3,
    title: "Resistance & Propulsion",
    brief: "Water resistance, propellers and the power chain to the engine.",
    def: "Resistance components, hydrodynamics fundamentals, towing tank testing, propeller types and geometry, and the power chain from effective power at the hull to the engine's maximum continuous rating, with efficiencies and margins.",
    why: "A correct power estimate fixes the engine, the fuel burn and the operating cost for the whole life of the ship.",
    apps: [
      "Estimating resistance with a method that fits the available data",
      "Building the full power chain, with margins in the right place",
      "Matching propeller, engine and hull"
    ],
    mistakes: [
      "Mixing speeds or conditions inside one calculation",
      "Putting the margin inside an efficiency, or applying a loss twice"
    ],
    rel: "Detailed propulsion theory is in Card 08. Here the focus is design estimation and the selection decision.",
    chapters: [
      ["6.1", "Resistance Components"],
      ["6.2", "Hydrodynamics Fundamentals"],
      ["6.3", "Towing Tank Testing and Resistance Prediction"],
      ["6.4", "Propeller Types and Geometry"],
      ["6.5", "The Propulsion Train and Powering"]
    ],
    images: [
      { file: "ship-resistance-components.png", alt: "card16-u6-1-resistance-components-5cb39e2f.png", caption: "Resistance components: friction, pressure, wave and air resistance." },
      { file: "ship-hydrodynamics-fundamentals.png", alt: "card16-u6-2-hydrodynamics-7f9929f5.png", caption: "Hydrodynamics fundamentals: boundary layer, pressure distribution and wave making." },
      { file: "towing-tank-model-testing-and-resistance-prediction.png", alt: "card16-u6-3-towing-tank-d759e88f.png", caption: "Towing tank testing and resistance prediction: from model scale to full scale." },
      { file: "marine-propellers-types-and-geometry.png", alt: "card16-u6-4-propellers-a73eeb65.png", caption: "Marine propellers: types and geometry, pitch, diameter and blade area." },
      { file: "propulsion-train-and-powering.png", alt: "card16-u6-5-propulsion-train-68f0470f.png", caption: "The propulsion train: from effective power at the hull to brake power at the engine." }
    ]
  },
  {
    id: 7, phase: 3,
    title: "Maneuvering & Seakeeping",
    brief: "How the ship turns, stops and behaves in a real sea.",
    def: "Maneuvering characteristics (turning, stopping, course changing) and the controls that produce them, plus ship motions in waves and the criteria used to judge seakeeping.",
    why: "A fast ship that cannot enter a port safely, or that slams in a seaway, is not a successful design.",
    apps: [
      "Setting maneuvering requirements from the route and the ports",
      "Assessing behaviour in waves early in the design",
      "Selecting steering and control devices"
    ],
    mistakes: [
      "Leaving the maneuvering check to the end of the design",
      "Judging seakeeping from a Froude number alone"
    ],
    rel: "Completes the performance picture from Unit 6. Detailed hydrodynamics is in Card 14.",
    chapters: [
      ["7.1", "Maneuvering Characteristics and Controls"],
      ["7.2", "Seakeeping and Ship Motions in Waves"]
    ],
    images: [
      { file: "ship-maneuvering.png", caption: "Ship maneuvering: turning circle, stopping distance and course changing, with the controls that produce them." },
      { file: "seakeeping-and-ship-motions-in-waves.png", caption: "Seakeeping: heave, pitch and roll in waves, and the criteria used to judge them." }
    ]
  },
  {
    id: 8, phase: 3,
    title: "Machinery & Ship Systems Integration",
    brief: "The engine is never alone: every system has to fit together.",
    def: "An overview of ship machinery: main propulsion and auxiliary machinery, the service systems (electricity, steam, compressed air, fuel, cooling, ballast) and the arrangement of the machinery spaces.",
    why: "Machinery takes space, weight and power, and where it sits drives the general arrangement, the stability and the maintenance of the ship.",
    apps: [
      "Estimating service and electrical loads",
      "Planning a machinery space that can be operated and maintained",
      "Coordinating system interfaces with the general design"
    ],
    mistakes: [
      "Designing each system in isolation",
      "Forgetting access for maintenance and for removing equipment"
    ],
    rel: "Connects Unit 6 (power selection) to the arrangement work of Unit 3.",
    chapters: [
      ["8.1", "Machinery Overview"],
      ["8.2", "Main Propulsion and Auxiliary Machinery"],
      ["8.3", "Ship Service Systems"],
      ["8.4", "Machinery Space Arrangement"]
    ],
    images: [
      { file: "ship-machinery-overview.png", alt: "unit8_1_machinery_overview-e121a7b2.png", caption: "Machinery overview: the propulsion and auxiliary machinery of a motor ship." },
      { file: "main-propulsion-and-auxiliary-machinery.png", alt: "unit8_2_propulsion_auxiliary-b6e9cf4c.png", caption: "Main propulsion and auxiliary machinery: engine, gearbox, shafting and generators." },
      { file: "ship-service-systems.png", alt: "unit8_3_ship_systems-546a0aba.png", caption: "Ship service systems: fuel, cooling, compressed air, steam, electricity and ballast." },
      { file: "machinery-space-arrangement.png", alt: "unit8_4_engine_room_arrangement-c01f0869.png", caption: "Machinery space arrangement: equipment laid out for operation, access and maintenance." }
    ]
  },
  {
    id: 9, phase: 4,
    title: "Digital Ship Design: CAD, 3D Modeling & CAE",
    brief: "From the drawing board to the screen: the modern design toolset.",
    def: "Computer-aided design: CAD drawings and their standards, three-dimensional modelling of hull and systems, and computer-aided engineering, including finite element analysis.",
    why: "A single digital model is now the centre of design: it cuts errors and lets every discipline work from the same version.",
    apps: [
      "Building a three-dimensional model of the hull",
      "Producing production drawings from the model",
      "Running a first stress check in finite element analysis"
    ],
    mistakes: [
      "Trusting software output without engineering review",
      "Ignoring naming conventions and layer discipline"
    ],
    rel: "The execution tool for every earlier unit, and the gateway to Unit 10.",
    chapters: [
      ["9.1", "CAD in Ship Design"],
      ["9.2", "CAD Drawings and Standards"],
      ["9.3", "3D Ship Modeling"],
      ["9.4", "CAE and Finite Element Analysis"],
      ["9.5", "The Digital Design Workflow"]
    ],
    images: [
      { file: "cad-in-ship-design.png", caption: "CAD in ship design: the digital model as the centre of the design." },
      { file: "cad-drawings-and-standards.png", caption: "CAD drawings and standards: layers, naming and production drawings." },
      { file: "3d-ship-modeling.png", caption: "3D ship modelling: hull surface, structure and systems in one model." },
      { file: "cae-and-finite-element-analysis.png", caption: "CAE and finite element analysis: stress and deformation checked in the model." },
      { file: "digital-design-workflow.png", caption: "The digital design workflow: from concept model to production data." }
    ]
  },
  {
    id: 10, phase: 4,
    title: "CFD & Design Optimization",
    brief: "Simulating the water, then optimizing against numbers and cost.",
    def: "CFD fundamentals: the governing equations, domain, mesh and boundary conditions, the solution, convergence and validation, and the use of the results to optimize the hull and to make economic decisions.",
    why: "CFD is now a cheap and fast partner to tank testing, and systematic optimization finds a better design inside the constraints.",
    apps: [
      "Setting up a CFD case with a defensible mesh and boundary conditions",
      "Validating results before using them",
      "Comparing alternatives on life-cycle cost"
    ],
    mistakes: [
      "Accepting a CFD result with no validation",
      "Optimizing one coefficient and ignoring the rest of the performance"
    ],
    rel: "Computes in detail what Unit 6 estimates quickly, and supports the decisions taken in Unit 3.",
    chapters: [
      ["10.1", "CFD for Ship Design"],
      ["10.2", "Governing Equations and Turbulence"],
      ["10.3", "Domain, Mesh and Boundary Conditions"],
      ["10.4", "Reading CFD Results for Ships"],
      ["10.5", "Solver Convergence and Validation"],
      ["10.6", "Design Optimization"],
      ["10.7", "Engineering Economics and Decisions"]
    ],
    images: [
      { file: "cfd-for-ship-design.png", caption: "CFD for ship design: where simulation replaces or supports tank testing." },
      { file: "governing-equations-and-turbulence.png", caption: "Governing equations and turbulence: what the solver actually computes." },
      { file: "cfd-domain-mesh-and-boundary-conditions.png", caption: "Domain, mesh and boundary conditions: the choices that decide whether a CFD answer means anything." },
      { file: "cfd-results-for-ships.png", caption: "Reading CFD results: pressure, streamlines, wave patterns and the resistance breakdown." },
      { file: "solver-convergence-and-validation.png", caption: "Solver convergence and validation: checking the answer before trusting it." },
      { file: "design-optimization.png", caption: "Design optimization: searching the design space inside the constraints." },
      { file: "engineering-economics-and-decisions.png", caption: "Engineering economics and decisions: comparing alternatives on life-cycle cost." }
    ]
  },
  {
    id: 11, phase: 5,
    title: "Ship Construction & Shipyard Production Engineering",
    brief: "From steel plate to a ship in the water: fabrication, welding, erection and launching.",
    def: "Construction materials and structural elements, the fabrication sequence from plate to block to hull, welding and surface protection, shipyard layout and material flow, production planning and control, and launching.",
    why: "A design that cannot be built efficiently is an incomplete design. Block division and erection sequence are decided early, not at the end.",
    apps: [
      "Dividing the ship into buildable blocks",
      "Planning the erection sequence in the yard",
      "Coordinating welding and quality requirements with the design"
    ],
    mistakes: [
      "Detailing something impossible or expensive to build",
      "Ignoring weld shrinkage and assembly tolerances"
    ],
    rel: "Turns the design output of the earlier units into a real build plan.",
    chapters: [
      ["11.1", "Materials and Structural Elements"],
      ["11.2", "Fabrication Sequence: Steel Plate to Hull"],
      ["11.3", "Welding, Surface Protection and Launching"],
      ["11.4", "Shipyard Layout and Material Flow"],
      ["11.5", "Production Planning and Control"]
    ],
    images: [
      { file: "ship-construction-materials-and-structural-elements.png", alt: "card16-unit11-1-materials-final-f994264a.png", caption: "Construction materials and structural elements: steel grades, plates, stiffeners and frames." },
      { file: "shipbuilding-fabrication-sequence-from-steel-plate-to-hull.png", alt: "card16-unit11-2-fabrication-sequence-b4834d12.png", caption: "Fabrication sequence: steel plate, sub-assembly, block, hull." },
      { file: "welding-surface-protection-and-launching.png", alt: "card16-unit11-3-welding-launching-e8965a46.png", caption: "Welding, surface protection and launching." },
      { file: "shipyard-layout-and-material-flow.png", alt: "card16-unit11-4-shipyard-layout-15982fb6.png", caption: "Shipyard layout and material flow: from stockyard to quay." },
      { file: "shipyard-production-planning-and-control.png", alt: "card16-unit11-5-production-management-9ed18ebd.png", caption: "Production planning and control: blocks, sequence, workload and progress." }
    ]
  },
  {
    id: 12, phase: 6,
    title: "Quality Control, Classification, Sea Trials & Integrated Projects",
    brief: "Proving the ship matches: inspection, class, trials, delivery.",
    def: "Quality assurance and quality control during construction, the role of classification societies and international regulation, non-destructive testing, sea trials and acceptance, and the integrated design project that closes the card.",
    why: "Quality and trials are what turn drawings and steel into a ship that is legally and commercially accepted.",
    apps: [
      "Building an inspection and test plan for a project",
      "Understanding class certificates and what they require",
      "Running an integrated design project from requirement to delivery"
    ],
    mistakes: [
      "Treating classification as a formality at the end",
      "Entering sea trials without agreed acceptance criteria"
    ],
    rel: "The closing unit: it brings every earlier unit into one project.",
    chapters: [
      ["12.1", "Quality Assurance and Quality Control in Shipbuilding"],
      ["12.2", "Inspection and Non-Destructive Testing"],
      ["12.3", "Classification Societies and Regulatory Compliance"],
      ["12.4", "Sea Trials: Harbor Tests to Open-Sea Validation"],
      ["12.5", "The Integrated Design Project"],
      ["12.6", "Integrated Design Projects and Case Studies"]
    ],
    images: [
      { file: "quality-assurance-vs-quality-control-in-shipbuilding.png", alt: "unit12_1-bd02f87d.png", caption: "Quality assurance and quality control in shipbuilding: the system and the inspection." },
      { file: "inspection-and-non-destructive-testing-ndt-in-shipbuilding.png", alt: "unit12_2-59a02c16.png", caption: "Inspection and non-destructive testing: radiography, ultrasonics, magnetic particle and dye penetrant." },
      { file: "classification-societies-and-regulatory-compliance.png", alt: "unit12_3-83cdff44.png", caption: "Classification societies and regulatory compliance: class rules, IMO instruments and flag state." },
      { file: "sea-trials-from-harbor-tests-to-open-sea-validation.png", alt: "unit12_4-32d7dbc6.png", caption: "Sea trials: harbor tests, speed and maneuvering trials, open-sea validation." },
      { file: "integrated-ship-design-project-full-workflow.png", alt: "unit12_5-cf225e53.png", caption: "The integrated design project: the full workflow from requirement to delivery." },
      { file: "integrated-ship-design-projects-case-studies.png", alt: "unit12_6-d9a88f82.png", caption: "Integrated design projects: case studies of real vessels." }
    ]
  }
];

const PHASES = [
  { id: 1, name: "Design Foundations" },
  { id: 2, name: "Hull Design & Naval Architecture" },
  { id: 3, name: "Performance Engineering" },
  { id: 4, name: "Advanced Design Technologies" },
  { id: 5, name: "Shipbuilding & Production" },
  { id: 6, name: "Quality & Applied Engineering" }
];

/* ---------- 2) Build the unit grid ---------- */
const phasesContainer = document.getElementById("phasesContainer");
const modal = document.getElementById("unitModal");
const modalContent = document.getElementById("modalContent");
const figurePanel = document.getElementById("figurePanel");
const figureImg = document.getElementById("figureImg");
const figureTitle = document.getElementById("figureTitle");
const figureCaption = document.getElementById("figureCaption");
const figureDetail = document.getElementById("figureDetail");
const figureFile = document.getElementById("figureFile");

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
function listItems(arr) { return "<ul>" + arr.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>"; }

/* Images are optional. Each one hides itself when its file is not in the images folder. */
function wireImages(root) {
  const gallery = root.querySelector(".unit-gallery");
  root.querySelectorAll("img[data-optional]").forEach(img => {
    const figure = img.closest(".unit-fig");
    const onLoad = () => {
      if (figure) figure.hidden = false;
      if (gallery) gallery.hidden = false;
    };
    const onError = () => {
      const alt = img.dataset.alt;
      if (alt) { img.dataset.alt = ""; img.src = alt; return; }
      if (figure) figure.remove();
      if (gallery && !gallery.querySelector("figure")) gallery.hidden = true;
    };
    img.addEventListener("load", onLoad);
    img.addEventListener("error", onError);
    if (img.complete) { img.naturalWidth > 0 ? onLoad() : onError(); }
  });
}

PHASES.forEach(ph => {
  const units = UNITS.filter(u => u.phase === ph.id);
  if (!units.length) return;
  const wrap = document.createElement("div");
  wrap.className = "phase";
  wrap.innerHTML = '<div class="phase-title">Phase ' + ph.id + " — " + esc(ph.name) + "</div>";
  const grid = document.createElement("div");
  grid.className = "units-grid";
  units.forEach(u => {
    const card = document.createElement("div");
    card.className = "unit-card";
    card.dataset.unit = u.id;
    const first = u.images && u.images[0];
    card.innerHTML =
      (first ? '<img class="unit-thumb" src="' + IMG_DIR + esc(first.file) + '" data-alt="' + (first.alt ? IMG_DIR + esc(first.alt) : "") + '" data-optional alt="" hidden>' : "") +
      '<span class="unit-num">Unit ' + u.id + "</span>" +
      "<h3>" + esc(u.title) + "</h3><p>" + esc(u.brief) + "</p>" +
      '<span class="done-flag" hidden>✓ done</span>';
    card.addEventListener("click", () => openUnit(u.id));
    grid.appendChild(card);
  });
  wrap.appendChild(grid);
  phasesContainer.appendChild(wrap);
});
wireImages(phasesContainer);

/* ---------- 3) Unit window ---------- */
function openUnit(id) {
  const u = UNITS.find(x => x.id === id);
  if (!u) return;
  let html =
    "<h3>Unit " + u.id + " — " + esc(u.title) + "</h3>" +
    "<h4>Definition</h4><p>" + esc(u.def) + "</p>" +
    "<h4>Why it matters</h4><p>" + esc(u.why) + "</p>" +
    "<h4>Applications</h4>" + listItems(u.apps) +
    "<h4>Common mistakes</h4>" + listItems(u.mistakes) +
    "<h4>Links to other units</h4><p>" + esc(u.rel) + "</p>" +
    "<h4>Chapters</h4><ul class='chapters-list'>" +
    u.chapters.map(c => "<li><strong>" + esc(c[0]) + "</strong> " + esc(c[1]) + "</li>").join("") + "</ul>" +
    unitRefsHtml(u.id);

  if (u.images && u.images.length) {
    html += "<h4>Figures</h4><div class='unit-gallery' hidden>" +
      u.images.map(im =>
        '<figure class="unit-fig" hidden><img src="' + IMG_DIR + esc(im.file) + '" data-alt="' + (im.alt ? IMG_DIR + esc(im.alt) : "") +
        '" data-file="' + esc(im.file) + '" data-caption="' + esc(im.caption) + '" data-optional alt="' + esc(im.caption) +
        '"><figcaption>' + esc(im.caption) + "</figcaption></figure>"
      ).join("") + "</div>";
  }

  modalContent.innerHTML = html;
  wireImages(modalContent);
  modalContent.querySelectorAll(".unit-fig img").forEach(img => {
    img.addEventListener("click", () => openFigure(img.dataset.file, img.dataset.caption, img.currentSrc || img.src));
  });
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }

/* A figure opens with its own explanation: what it shows, and what to read in it. */
function figureTitleFrom(file) {
  const fix = { "3d": "3D", cad: "CAD", cae: "CAE", cfd: "CFD", ndt: "NDT", qa: "QA", qc: "QC", mcr: "MCR", lwt: "LWT", dwt: "DWT" };
  return String(file || "")
    .replace(/\.png$/i, "")
    .replace(/[_-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map(w => fix[w.toLowerCase()] || (w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

function openFigure(file, caption, src) {
  if (!figurePanel) return;
  const detail = FIGURE_DETAILS[file] || "";
  figureImg.src = src || (IMG_DIR + file);
  figureImg.alt = caption || figureTitleFrom(file);
  figureTitle.textContent = figureTitleFrom(file);
  figureCaption.textContent = caption || "";
  figureDetail.innerHTML = detail
    ? detail.split("\n\n").map(t => "<p>" + esc(t) + "</p>").join("")
    : "<p>Explanation for this figure is still being written.</p>";
  figureFile.textContent = "images/" + file;
  figurePanel.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeFigure() { figurePanel.hidden = true; document.body.style.overflow = ""; }

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
if (figurePanel) {
  document.getElementById("figureClose").addEventListener("click", closeFigure);
  figurePanel.addEventListener("click", e => { if (e.target === figurePanel) closeFigure(); });
}
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (figurePanel && !figurePanel.hidden) { closeFigure(); return; }
  if (!modal.hidden) closeModal();
});

/* ---------- 4) Unit search ---------- */
document.getElementById("unitSearch").addEventListener("input", e => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll(".unit-card").forEach(c => {
    const u = UNITS.find(x => x.id === +c.dataset.unit);
    const hay = (u.title + " " + u.brief + " " + u.def + " " + u.chapters.map(ch => ch[1]).join(" ")).toLowerCase();
    c.style.display = !q || hay.includes(q) ? "" : "none";
  });
  document.querySelectorAll(".phase").forEach(p => {
    const anyVisible = [...p.querySelectorAll(".unit-card")].some(c => c.style.display !== "none");
    p.style.display = anyVisible ? "" : "none";
  });
});

/* ---------- 5) Calculators ---------- */
const CALCS = [
  {
    id: "disp", name: "Displacement",
    fields: [["L", "Length L (m)", 150], ["B", "Breadth B (m)", 25], ["T", "Draught T (m)", 9.5], ["Cb", "Block coefficient Cb", 0.6404], ["rho", "Water density ρ (t/m³)", 1.025]],
    note: "Assumes a box-shaped hull corrected by Cb, with no appendages and a level keel. Real displacement needs the hydrostatic table for the actual hull form.",
    run(v) {
      const vol = v.L * v.B * v.T * v.Cb, d = v.rho * vol;
      return {
        main: "∇ = " + vol.toFixed(1) + " m³ — Δ = " + d.toFixed(1) + " t",
        steps: "∇ = L × B × T × Cb = " + v.L + " × " + v.B + " × " + v.T + " × " + v.Cb +
          "\nΔ = ρ × ∇ = " + v.rho + " × " + vol.toFixed(1)
      };
    }
  },
  {
    id: "cb", name: "Block coefficient",
    fields: [["D", "Displacement Δ (t)", 23386], ["L", "Length L (m)", 150], ["B", "Breadth B (m)", 25], ["T", "Draught T (m)", 9.5], ["rho", "Water density ρ (t/m³)", 1.025]],
    note: "Cb is a first estimate tied to the assumed dimensions. It is not a measured value of a real hull.",
    run(v) {
      const cb = v.D / (v.rho * v.L * v.B * v.T);
      return {
        main: "Cb = " + cb.toFixed(4),
        steps: "Cb = Δ / (ρ × L × B × T)\n= " + v.D + " / (" + v.rho + " × " + v.L + " × " + v.B + " × " + v.T + ")"
      };
    }
  },
  {
    id: "dims", name: "Principal dimensions",
    fields: [["D", "Displacement Δ (t)", 23386], ["LB", "Ratio L/B", 6], ["BT", "Ratio B/T", 2.63], ["Cb", "Block coefficient Cb", 0.64], ["rho", "Water density ρ (t/m³)", 1.025]],
    note: "Solves for L, B and T from a chosen displacement and chosen ratios. The ratios themselves must come from a reference ship or from the ship type.",
    run(v) {
      const vol = v.D / v.rho;
      const L = Math.cbrt(vol * v.LB * v.LB * v.BT / v.Cb);
      const B = L / v.LB, T = B / v.BT;
      return {
        main: "L ≈ " + L.toFixed(1) + " m — B ≈ " + B.toFixed(1) + " m — T ≈ " + T.toFixed(1) + " m",
        steps: "∇ = Δ/ρ = " + vol.toFixed(1) + " m³\nL = (∇ × (L/B)² × (B/T) / Cb)^(1/3)\nB = L/(L/B), T = B/(B/T)"
      };
    }
  },
  {
    id: "fn", name: "Froude number",
    fields: [["V", "Speed V (knots)", 14], ["L", "Length L (m)", 150]],
    note: "Fn compares speed with the wave speed for that length. It is a similarity number, not a resistance calculation.",
    run(v) {
      const ms = v.V * 0.514444, fn = ms / Math.sqrt(9.81 * v.L);
      return {
        main: "Fn = " + fn.toFixed(3),
        steps: "V = " + v.V + " × 0.514444 = " + ms.toFixed(3) + " m/s\nFn = V / √(g × L) = " + ms.toFixed(3) + " / √(9.81 × " + v.L + ")"
      };
    }
  },
  {
    id: "power", name: "Resistance and power",
    fields: [["RT", "Resistance RT (kN)", 300], ["V", "Speed V (knots)", 14], ["etaD", "Propulsive efficiency ηD", 0.65], ["etaS", "Shaft efficiency ηS", 0.98], ["etaG", "Gearbox efficiency ηG", 1.0], ["SM", "Sea margin SM", 0.15], ["load", "Engine load factor", 0.85]],
    note: "A design estimate, not an engine selection. It assumes calm-water resistance from one speed, constant efficiencies and a margin applied once, after the chain.",
    run(v) {
      const ms = v.V * 0.514444;
      const PE = v.RT * ms, PD = PE / v.etaD, PS = PD / v.etaS, PB = PS / v.etaG;
      const Psv = PB * (1 + v.SM), MCR = Psv / v.load;
      return {
        main: "MCR ≈ " + MCR.toFixed(1) + " kW",
        steps: "PE = RT × V = " + v.RT + " × " + ms.toFixed(4) + " = " + PE.toFixed(1) + " kW" +
          "\nPD = PE/ηD = " + PD.toFixed(1) + " — PS = PD/ηS = " + PS.toFixed(1) + " — PB = PS/ηG = " + PB.toFixed(1) +
          "\nPservice = PB × (1+SM) = " + Psv.toFixed(1) + " — MCR = Pservice / load factor = " + MCR.toFixed(1) + " kW" +
          "\nNote: the margin is added after the efficiency chain, not inside it."
      };
    }
  },
  {
    id: "weight", name: "Weight balance",
    fields: [["LWT", "Lightship weight LWT (t)", 5500], ["payload", "Payload (t)", 17000], ["fuel", "Fuel (t)", 650], ["fw", "Fresh water (t)", 120], ["stores", "Stores and crew (t)", 116], ["Dav", "Available displacement (t)", 23386]],
    note: "Checks the total only. A real weight check also verifies the longitudinal and vertical centres of each item.",
    run(v) {
      const DWT = v.payload + v.fuel + v.fw + v.stores;
      const req = v.LWT + DWT, diff = v.Dav - req;
      return {
        main: "Required Δ = " + req.toFixed(0) + " t — difference = " + diff.toFixed(1) + " t " + (diff >= 0 ? "(positive ✓)" : "(short ✗ — the design has to go back)"),
        steps: "DWT = " + v.payload + " + " + v.fuel + " + " + v.fw + " + " + v.stores + " = " + DWT + " t\nΔrequired = LWT + DWT = " + v.LWT + " + " + DWT + " = " + req + " t"
      };
    }
  }
];

const calcTabs = document.getElementById("calcTabs");
const calcPanel = document.getElementById("calcPanel");

CALCS.forEach((c, i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = c.name;
  b.addEventListener("click", () => showCalc(c.id));
  calcTabs.appendChild(b);
  if (i === 0) showCalc(c.id);
});

function showCalc(id) {
  const c = CALCS.find(x => x.id === id);
  [...calcTabs.children].forEach((b, i) => b.classList.toggle("active", CALCS[i].id === id));
  calcPanel.innerHTML =
    "<h3>" + esc(c.name) + "</h3>" +
    '<div class="calc-grid">' +
    c.fields.map(f =>
      '<div class="calc-field"><label for="cf_' + f[0] + '">' + esc(f[1]) + '</label><input type="number" step="any" id="cf_' + f[0] + '" value="' + f[2] + '"></div>'
    ).join("") + "</div>" +
    '<button class="btn" type="button" id="calcRun">Calculate</button>' +
    '<div class="calc-result" id="calcResult" hidden></div>' +
    '<p class="calc-limit">' + esc(c.note) + "</p>";

  document.getElementById("calcRun").addEventListener("click", () => {
    const vals = {};
    let ok = true;
    c.fields.forEach(f => {
      const n = parseFloat(document.getElementById("cf_" + f[0]).value);
      if (isNaN(n)) ok = false;
      vals[f[0]] = n;
    });
    const res = document.getElementById("calcResult");
    res.hidden = false;
    if (!ok) { res.innerHTML = "Check the inputs: one field is empty or not a number."; return; }
    const out = c.run(vals);
    res.innerHTML = "<strong>" + esc(out.main) + '</strong><div class="calc-steps">' + esc(out.steps) + "</div>";
  });
}

/* ---------- 6) Design project checklist ---------- */
const DYS_KEY = "card16_dys_v1";
const dysItems = document.querySelectorAll("#dysList li");
let dysState = [];
try { dysState = JSON.parse(localStorage.getItem(DYS_KEY) || "[]") || []; } catch (e) { dysState = []; }

function dysRender() { dysItems.forEach((li, i) => li.classList.toggle("checked", !!dysState[i])); }
dysItems.forEach((li, i) => {
  li.addEventListener("click", () => {
    dysState[i] = !dysState[i];
    try { localStorage.setItem(DYS_KEY, JSON.stringify(dysState)); } catch (e) {}
    dysRender();
  });
});
dysRender();

/* ---------- 7) Assessment: 40 questions, pass mark 70% ---------- */
const QUIZ = [
  /* multiple choice (8) */
  { t: "mcq", q: "The correct relation between displacement mass and displaced volume is:", o: ["Δ = ρ × ∇", "Δ = ∇ / ρ", "Δ = ρ / ∇", "Δ = ∇ × g ÷ ρ"], a: 0 },
  { t: "mcq", q: "The block coefficient Cb equals:", o: ["∇ / (L × B × T)", "L × B × T / ∇", "Δ / (L × B)", "(L × T) / ∇"], a: 0 },
  { t: "mcq", q: "The Froude number Fn equals:", o: ["V / √(gL)", "√(gL) / V", "V² / gL", "gL / V²"], a: 0 },
  { t: "mcq", q: "The first conceptual step in the design spiral is:", o: ["Requirements", "Structure", "Cost", "Propulsion"], a: 0 },
  { t: "mcq", q: "The sea margin is applied:", o: ["After the efficiency chain, on brake power", "Inside the propulsive efficiency", "To resistance, before effective power", "To the engine twice, for safety"], a: 0 },
  { t: "mcq", q: "Effective power PE is calculated from:", o: ["RT × V", "RT / V", "MCR × ηD", "Δ × V³"], a: 0 },
  { t: "mcq", q: "Which of these is not a principal dimension of a ship?", o: ["GM", "L", "B", "T"], a: 0 },
  { t: "mcq", q: "At the same loading condition, Δ equals:", o: ["LWT + DWT", "LWT − DWT", "DWT − payload", "LWT × Cb"], a: 0 },

  /* true / false (8) */
  { t: "tf", q: "An approximate block coefficient is an approximate value and must not be treated as exact.", a: true },
  { t: "tf", q: "The margin is placed inside one of the efficiencies of the power chain.", a: false },
  { t: "tf", q: "A passing volume check proves that the general arrangement is workable and buildable.", a: false },
  { t: "tf", q: "A single GM value is enough to judge the complete stability of a ship.", a: false },
  { t: "tf", q: "The design spiral is a conceptual model of iteration, not a project schedule.", a: true },
  { t: "tf", q: "Equal Froude numbers for model and ship mean dynamic similarity for wave resistance.", a: true },
  { t: "tf", q: "A displacement value that stops changing between two iterations proves the design has converged.", a: false },
  { t: "tf", q: "Geometric scaling (λ, λ², λ³) applies to every component of a ship in the same way.", a: false },

  /* matching (10) */
  { t: "match", term: "Displacement (Δ)", o: ["The mass of water the ship displaces", "The variable loads above the lightship weight", "The weight of the ship ready to sail, empty", "The ratio of the immersed volume to its bounding box"], a: 0 },
  { t: "match", term: "Deadweight (DWT)", o: ["Variable loads: cargo, fuel, water and stores", "The mass of water displaced", "The power at the propeller", "The fullness of the hull"], a: 0 },
  { t: "match", term: "Lightship (LWT)", o: ["The weight of the empty ship, without variable loads", "The payload only", "The fuel weight", "The bollard pull"], a: 0 },
  { t: "match", term: "Block coefficient (Cb)", o: ["The ratio of ∇ to L × B × T", "The ratio of power to displacement", "A stability coefficient", "The ratio of breadth to draught"], a: 0 },
  { t: "match", term: "Froude number", o: ["A similarity number linking speed to length and to wave making", "The hull friction coefficient", "The propeller efficiency", "The ratio of draught to length"], a: 0 },
  { t: "match", term: "Sea margin", o: ["A power addition for sea conditions, applied after the efficiency chain", "The shaft efficiency", "A weight reserve", "A fuel stock"], a: 0 },
  { t: "match", term: "MCR", o: ["The maximum continuous rating required from the engine", "The effective power at the hull", "The maximum shaft speed", "The generator capacity"], a: 0 },
  { t: "match", term: "Design spiral", o: ["A conceptual model of repeated design loops between disciplines", "The lines plan of the hull", "The production schedule", "The resistance curve"], a: 0 },
  { t: "match", term: "General arrangement", o: ["The distribution of spaces and equipment through the ship", "The welding plan", "The maintenance schedule", "The hydrostatic curve"], a: 0 },
  { t: "match", term: "Convergence", o: ["Iterations settling while every constraint and requirement is met within tolerance", "A stable displacement figure only", "Finishing the drawings", "The owner's first approval"], a: 0 },

  /* written answers (8) — self review against a model answer */
  { t: "essay", q: "Explain why ship design is an iterative process.", a: "Because many of the quantities needed for a decision are not known when the decision is first taken: dimensions affect displacement, displacement affects resistance and power, machinery and fuel affect weight and arrangement, and every change can move stability, cost and the requirements. So the designer makes a defensible first estimate, checks the consequences, updates the inputs and repeats." },
  { t: "essay", q: "Explain the power chain from effective power to MCR.", a: "PE = RT × V at the hull. Then PD = PE/ηD at the propeller, PS = PD/ηS after the shaft, PB = PS/ηG at the engine (ηG = 1 for direct drive). The sea margin is then added: Pservice = PB × (1 + SM), and finally MCR = Pservice / engine load factor. An efficiency is a ratio between two powers; a margin is an addition after the chain." },
  { t: "essay", q: "Explain the difference between an efficiency and a margin.", a: "An efficiency is a ratio between two powers in the chain (for example ηD = PE/PD). A margin is an addition applied after the chain is complete, to cover harsher operating conditions (for example SM). Putting the margin inside an efficiency, or applying it twice, is a common arithmetic error." },
  { t: "essay", q: "Why is a passing volume check not enough to prove the design works?", a: "It only shows that the approximate total volume is theoretically sufficient. It does not show that the spaces can be used, reached or subdivided properly, and it says nothing about trim, stability or how the cargo is actually arranged. Feasibility needs a real general arrangement and further checks." },
  { t: "essay", q: "What happens when the weight balance fails, and what options are there?", a: "If the required displacement exceeds the available displacement, the weights and their centres are reviewed, then the dimensions or the hull form are adjusted: raise Cb (a fuller hull), increase length or breadth. Each option has consequences for resistance, stability, structure, cost and constraints, so it needs a fresh pass through the spiral." },
  { t: "essay", q: "What does convergence mean at the end of a design?", a: "That successive iterations are stable within acceptable tolerances and that every governing constraint and requirement is met, with model credibility adequate for the decision and the remaining risks understood and accepted. It is not simply a stable displacement figure." },
  { t: "essay", q: "Explain the relationship between design, performance and cost.", a: "Every design decision changes performance (speed, consumption, capacity) and cost (build and operation) at the same time. Real optimization compares alternatives on life-cycle cost and performance together, not on one isolated number." },
  { t: "essay", q: "What are the limits of scaling from a reference ship?", a: "Scaling by λ, λ² and λ³ works as a first estimate for simple geometric quantities, but thickness, buckling, stress, machinery, outfit, production constraints and minimum regulatory limits do not scale that simply. Each item has to be reviewed in its own way." },

  /* calculations (6) — numeric answers, ±1% unless stated */
  { t: "num", q: "L = 150 m, B = 25 m, T = 9.5 m, Cb = 0.6404, ρ = 1.025 t/m³. Calculate Δ in tonnes.", a: 23384.6, tol: 0.01 },
  { t: "num", q: "A ship of 150 m at 14 knots. Calculate the Froude number (3 decimal places).", a: 0.188, tol: 0.02 },
  { t: "num", q: "RT = 300 kN at 14 knots. Calculate PE in kW.", a: 2160.7, tol: 0.01 },
  { t: "num", q: "PE = 2160.7 kW and ηD = 0.65. Calculate PD.", a: 3324.1, tol: 0.01 },
  { t: "num", q: "PB = 3391.9 kW with a 15% sea margin. Calculate Pservice.", a: 3900.7, tol: 0.01 },
  { t: "num", q: "Pservice = 3900.7 kW at an engine load factor of 0.85. Calculate MCR.", a: 4589.1, tol: 0.01 }
];
const QUIZ_PASS = 0.70;

/* ---------- 8) Assessment: rendering and marking ---------- */
const quizBox = document.getElementById("quizBox");
document.getElementById("startQuiz").addEventListener("click", () => {
  quizBox.hidden = false;
  renderQuiz();
  quizBox.scrollIntoView({ behavior: "smooth" });
});

function renderQuiz() {
  const typeNames = { mcq: "multiple choice", tf: "true / false", match: "matching", essay: "written answer", num: "calculation" };
  let html = "";
  QUIZ.forEach((q, i) => {
    html += '<div class="quiz-q" data-i="' + i + '">';
    if (q.t !== "num") html += refSketch(q.t);
    if (q.t === "match") {
      html += '<div class="q-head">' + (i + 1) + '. <span class="q-type">' + typeNames[q.t] + "</span></div>" +
        '<div class="match-row"><span class="term">' + esc(q.term) + "</span>" +
        "<select data-i='" + i + "'><option value=''>— choose the definition —</option>" +
        q.o.map((o, j) => "<option value='" + j + "'>" + esc(o) + "</option>").join("") + "</select></div>";
    } else if (q.t === "essay") {
      html += '<div class="q-head">' + (i + 1) + ". " + esc(q.q) + ' <span class="q-type">' + typeNames[q.t] + "</span></div>" +
        "<textarea data-i='" + i + "' placeholder='Write your answer here…'></textarea>" +
        '<div class="model-answer" id="ma_' + i + '"><strong>Model answer:</strong> ' + esc(q.a) + "</div>";
    } else if (q.t === "num") {
      html += '<div class="q-head">' + (i + 1) + ". " + esc(q.q) + ' <span class="q-type">' + typeNames[q.t] + "</span></div>" +
        '<div class="quiz-sketch" id="sk' + i + '">' + liveSketchSVG(i) + "</div>" +
        "<input type='number' step='any' data-i='" + i + "' placeholder='Your result'>";
    } else if (q.t === "mcq") {
      html += '<div class="q-head">' + (i + 1) + ". " + esc(q.q) + ' <span class="q-type">' + typeNames[q.t] + "</span></div>" +
        q.o.map((o, j) => '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '"> ' + esc(o) + "</label>").join("");
    } else {
      html += '<div class="q-head">' + (i + 1) + ". " + esc(q.q) + ' <span class="q-type">' + typeNames[q.t] + "</span></div>" +
        '<label class="opt"><input type="radio" name="q' + i + '" value="1"> True</label>' +
        '<label class="opt"><input type="radio" name="q' + i + '" value="0"> False</label>';
    }
    html += "</div>";
  });
  html += '<button class="btn" type="button" id="submitQuiz">Submit</button><div id="quizScore"></div>';
  quizBox.innerHTML = html;
  document.getElementById("submitQuiz").addEventListener("click", gradeQuiz);
  quizBox.querySelectorAll("input[type=number][data-i]").forEach(inp => {
    inp.addEventListener("input", () => updateSketch(+inp.dataset.i, parseFloat(inp.value)));
  });
}

function gradeQuiz() {
  let scored = 0, total = 0;
  const given = {}, correct = {};

  QUIZ.forEach((q, i) => {
    if (q.t === "essay") {
      document.getElementById("ma_" + i).classList.add("show");
      return;
    }
    total++;
    let ok = false;
    if (q.t === "mcq" || q.t === "tf") {
      const sel = quizBox.querySelector('input[name="q' + i + '"]:checked');
      if (sel) {
        ok = (q.t === "mcq" ? +sel.value === q.a : (+sel.value === 1) === q.a);
        given[i] = q.t === "mcq" ? q.o[+sel.value] : (+sel.value === 1 ? "True" : "False");
      }
    } else if (q.t === "match") {
      const sel = quizBox.querySelector('select[data-i="' + i + '"]');
      if (sel && sel.value !== "") {
        ok = +sel.value === q.a;
        given[i] = q.o[+sel.value];
      }
    } else if (q.t === "num") {
      const inp = quizBox.querySelector('input[data-i="' + i + '"]');
      const n = parseFloat(inp.value);
      if (!isNaN(n)) {
        ok = Math.abs(n - q.a) <= Math.abs(q.a) * (q.tol || 0.01);
        given[i] = String(n);
      }
    }
    correct[i] = ok;
    if (ok) scored++;
  });

  const pct = total ? scored / total : 0;
  const pass = pct >= QUIZ_PASS;

  /* Correction for every objective question: right or wrong, and why. */
  let correction = '<div class="quiz-correction"><h4>Correction — every question, and why</h4>' +
    '<p class="note">The objective questions are marked automatically and explained below. The written answers are not auto-marked: the model answer is shown under each written question so you can compare your wording with it.</p>';
  QUIZ.forEach((q, i) => {
    if (q.t === "essay") return;
    const ok = !!correct[i];
    const ans = given[i];
    const truth = q.t === "mcq" ? q.o[q.a] : q.t === "tf" ? (q.a ? "True" : "False") : q.t === "match" ? q.o[q.a] : q.a;
    correction += '<div class="q-result ' + (ok ? "ok" : "bad") + '">' +
      '<div class="q-result-head"><strong>Q' + (i + 1) + " — " + (ok ? "correct" : "incorrect") + "</strong>" +
      '<span class="q-answer">' + (ans ? "your answer: " + esc(ans) : "no answer given") +
      (ok ? "" : " · correct answer: " + esc(String(truth))) + "</span></div>" +
      '<p class="q-why">' + esc(QUIZ_WHY[i] || "") + "</p></div>";
  });
  correction += '<p class="note">The eight written answers are above, each with its model answer. Compare your wording with the model and look for what you left out; that is the part to revise.</p></div>';

  document.getElementById("quizScore").innerHTML =
    '<div class="quiz-score ' + (pass ? "pass" : "fail") + '">' +
    "Score: " + scored + " / " + total + " marked questions (" + Math.round(pct * 100) + "%) — " +
    (pass ? "pass ✓ (pass mark 70%)" : "not yet — the pass mark is 70%, review the corrections below and try again") +
    '<br><small style="font-size:.65em;color:var(--muted)">The eight written answers are for self review against the model answers, and are not counted in the score.</small></div>' +
    correction;
  document.getElementById("quizScore").scrollIntoView({ behavior: "smooth" });
}

/* ---------- 9) Progress tracker ---------- */
const PROG_KEY = "card16_progress_v1";
let prog = {};
try { prog = JSON.parse(localStorage.getItem(PROG_KEY) || "{}") || {}; } catch (e) { prog = {}; }
const progWrap = document.getElementById("progressUnits");

UNITS.forEach(u => {
  const lb = document.createElement("label");
  lb.innerHTML = '<input type="checkbox" data-u="' + u.id + '"' + (prog[u.id] ? " checked" : "") + "> Unit " + u.id + " — " + esc(u.title);
  progWrap.appendChild(lb);
});

function progRender() {
  const done = UNITS.filter(u => prog[u.id]).length;
  const pct = Math.round(done / UNITS.length * 100);
  document.getElementById("progressFill").style.width = pct + "%";
  document.getElementById("progressText").textContent = done + " of " + UNITS.length + " units done (" + pct + "%)";
  document.querySelectorAll(".unit-card").forEach(c => {
    const d = !!prog[c.dataset.unit];
    c.classList.toggle("done", d);
    const flag = c.querySelector(".done-flag");
    if (flag) flag.hidden = !d;
  });
}
progWrap.addEventListener("change", e => {
  const id = e.target.dataset.u;
  prog[id] = e.target.checked;
  try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)); } catch (err) {}
  progRender();
});
document.getElementById("resetProgress").addEventListener("click", () => {
  prog = {};
  try { localStorage.removeItem(PROG_KEY); } catch (e) {}
  progWrap.querySelectorAll("input").forEach(i => i.checked = false);
  progRender();
});
progRender();

/* ---------- 10) Dark / light mode ---------- */
const THEME_KEY = "card16_theme";
const themeBtn = document.getElementById("themeToggle");
function themeRender() {
  let light = false;
  try { light = localStorage.getItem(THEME_KEY) === "light"; } catch (e) {}
  document.body.classList.toggle("light", light);
  themeBtn.textContent = light ? "☀️" : "🌙";
  if (window.OCEAN_SET_THEME) window.OCEAN_SET_THEME(light);
}
themeBtn.addEventListener("click", () => {
  const light = !document.body.classList.contains("light");
  try { localStorage.setItem(THEME_KEY, light ? "light" : "dark"); } catch (e) {}
  themeRender();
});
themeRender();

/* ---------- 11) Contents bar: highlight the current section ---------- */
const tocLinks = document.querySelectorAll(".toc a");
const sections = [...tocLinks].map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
window.addEventListener("scroll", () => {
  if (!sections.length) return;
  let current = sections[0];
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = s; });
  tocLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current.id));
}, { passive: true });

/* ============================================================
   12) The ocean: one wave crosses the screen when the card opens,
       then it settles and stays as the background of the card.
   ============================================================ */
const OCEAN = (() => {
  const canvas = document.getElementById("oceanBg");
  if (!canvas) return { start() {} };
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SWEEP_MS = 2800;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, t = 0, sweep = 0, running = false, light = false;

  const DARK = ["rgba(23, 107, 135, .30)", "rgba(40, 120, 184, .24)", "rgba(139, 92, 246, .16)"];
  const LIGHT = ["rgba(40, 120, 184, .16)", "rgba(95, 168, 224, .14)", "rgba(139, 92, 246, .10)"];

  const layers = [
    { amp: 11, len: 0.0075, speed: 0.35, offset: 0.055 },
    { amp: 15, len: 0.0052, speed: 0.55, offset: 0.015 },
    { amp: 19, len: 0.0036, speed: 0.85, offset: 0 }
  ];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = Math.round(window.innerWidth * dpr);
    H = canvas.height = Math.round(window.innerHeight * dpr);
  }

  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }

  function waveY(layer, xPx, baseLevel, crest) {
    const amp = layer.amp * crest * dpr;
    return (baseLevel + layer.offset) * H
      + Math.sin(xPx * layer.len + t * layer.speed) * amp
      + Math.sin(xPx * layer.len * 0.37 + t * layer.speed * 0.63 + 2) * amp * 0.45;
  }

  function draw() {
    const p = Math.min(1, sweep / SWEEP_MS);
    const e = easeOutCubic(p);
    const baseLevel = 1.16 - 0.38 * e;      /* surface rises from below the screen to the lower third */
    const crest = 1 + 3.4 * (1 - e);        /* the leading crest is large, then it calms down */
    const palette = light ? LIGHT : DARK;

    ctx.clearRect(0, 0, W, H);
    layers.forEach((layer, i) => {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 5 * dpr) ctx.lineTo(x, waveY(layer, x / dpr, baseLevel, crest));
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = palette[i];
      ctx.fill();
    });

    if (p < 1) {
      const layer = layers[2];
      ctx.beginPath();
      for (let x = 0; x <= W; x += 5 * dpr) {
        const y = waveY(layer, x / dpr, baseLevel, crest);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(226, 238, 255, " + (0.6 * (1 - p)).toFixed(3) + ")";
      ctx.lineWidth = 2.2 * dpr;
      ctx.stroke();
    }
  }

  function frame() {
    const p = Math.min(1, sweep / SWEEP_MS);
    t += 0.012 + 0.055 * (1 - p);   /* the water moves fast while the wave is crossing */
    sweep += 16;
    draw();
    if (running) requestAnimationFrame(frame);
  }

  function start() {
    resize();
    if (reduced) { sweep = SWEEP_MS; t = 6; draw(); return; }
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  }

  window.addEventListener("resize", () => { resize(); if (!running) draw(); });

  return {
    start,
    setTheme(isLight) { light = isLight; if (!running) draw(); }
  };
})();
window.OCEAN_SET_THEME = isLight => OCEAN.setTheme(isLight);


/* ============================================================
   13) Loading scene: a container ship built block by block
   ============================================================ */
const SHIP_BLOCKS = (() => {
  const blocks = [];
  /* hull, five slices plus the raked bow, lit up as the bar fills */
  blocks.push({ tag: "path", cls: "hull", x: 150, y: 225, w: 110, attrs: { d: "M150 225 H260 V300 H180 Z" } });
  blocks.push({ tag: "path", cls: "hull", x: 260, y: 225, w: 110, attrs: { d: "M260 225 H370 V300 H260 Z" } });
  blocks.push({ tag: "path", cls: "hull", x: 370, y: 225, w: 110, attrs: { d: "M370 225 H480 V300 H370 Z" } });
  blocks.push({ tag: "path", cls: "hull", x: 480, y: 225, w: 110, attrs: { d: "M480 225 H590 V300 H480 Z" } });
  blocks.push({ tag: "path", cls: "hull", x: 590, y: 225, w: 100, attrs: { d: "M590 225 H690 V300 H590 Z" } });
  blocks.push({ tag: "path", cls: "hull", x: 690, y: 225, w: 40, attrs: { d: "M690 225 H730 L690 300 Z" } });
  /* deck line */
  blocks.push({ tag: "path", cls: "deck", x: 150, y: 225, w: 580, attrs: { d: "M150 225 H730" } });
  /* deckhouse and bridge wings */
  blocks.push({ tag: "rect", cls: "tower", x: 600, y: 150, w: 90, attrs: { x: 600, y: 150, width: 90, height: 75 } });
  blocks.push({ tag: "path", cls: "tower", x: 592, y: 166, w: 108, attrs: { d: "M592 166 H700" } });
  /* container stacks, bottom row first */
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      blocks.push({ tag: "rect", cls: "container", x: 200 + c * 62, y: 196 - r * 30, w: 56,
        attrs: { x: 200 + c * 62, y: 196 - r * 30, width: 56, height: 26 } });
    }
  }
  return blocks;
})();

const shipGroup = document.getElementById("shipBlocks");
const loader = document.getElementById("loader");
const loaderFill = document.getElementById("loaderFill");
const craneHook = document.getElementById("craneHook");
const craneCable = document.getElementById("craneCable");

SHIP_BLOCKS.forEach(b => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", b.tag);
  if (b.cls) el.setAttribute("class", b.cls);
  Object.entries(b.attrs).forEach(([k, v]) => el.setAttribute(k, v));
  shipGroup.appendChild(el);
});
const blockEls = [...shipGroup.children];

let loadPct = 0;
let pageLoaded = false;
window.addEventListener("load", () => { pageLoaded = true; });

function loaderTick() {
  const target = pageLoaded ? 100 : 90;
  loadPct = Math.min(target, loadPct + Math.random() * 2.6 + 1.1);
  const shown = Math.floor(loadPct);
  loaderFill.style.width = shown + "%";

  const builtCount = Math.min(blockEls.length, Math.floor(shown / 100 * blockEls.length));
  blockEls.forEach((el, i) => el.classList.toggle("built", i < builtCount));

  /* the gantry crane follows the block being placed */
  const b = SHIP_BLOCKS[Math.min(builtCount, SHIP_BLOCKS.length - 1)];
  if (b && builtCount < SHIP_BLOCKS.length) {
    const cx = b.x + (b.w || 0) / 2;
    const hy = Math.max(96, b.y - 34);
    craneCable.setAttribute("x1", cx);
    craneCable.setAttribute("x2", cx);
    craneCable.setAttribute("y2", hy);
    craneHook.setAttribute("x", cx - 8);
    craneHook.setAttribute("y", hy);
  }

  if (loadPct < 100) {
    setTimeout(loaderTick, 60);
  } else {
    setTimeout(() => {
      loader.classList.add("done");
      OCEAN.start();          /* the wave crosses the screen, then stays behind the card */
      startHeroWaves();
      setTimeout(() => loader.remove(), 1000);
    }, 550);
  }
}
loaderTick();
setTimeout(() => { pageLoaded = true; }, 8000);   /* never hold the page hostage */

/* ============================================================
   15) Figure explanations
   One entry per figure file name. Each figure opens with this text:
   what the drawing shows, what to read in it, and where it is used.
   ============================================================ */
const FIGURE_DETAILS = {

  /* ---- Unit 1 ---- */
  "ship-design-overview.png":
    "This is the whole ship in one cutaway: the hull as a shell, the spaces inside it, and where each system sits. Read it from the bow to the stern and you can follow the logic of a design: cargo or working space in the middle, machinery near the stern for a short shaft line, the bridge forward of the machinery for visibility, tanks in the double bottom and the wings.\n\n" +
    "Use it as the map for the rest of the card. Every later unit zooms into one region of this drawing: Unit 4 into the hull surface, Unit 5 into the volumes and weights, Unit 6 into the propeller and the flow into it, Unit 8 into the machinery space, Unit 11 into how the shell itself is built.",
  "ship-main-components.png":
    "A longitudinal section cuts the ship down its centreline, so you see the internal arrangement rather than the outside. The structural members (keel, floors, frames, decks, bulkheads), the tanks, the engine room and the cargo compartments are all visible at once, and the connections between them become obvious: a tank sits between two bulkheads, an engine room sits between the collision bulkhead and the cargo space.\n\n" +
    "Read it as an argument about access. Every compartment needs a way in for people, for cargo and for maintenance, and those routes are as much a part of the design as the steel around them.",
  "ship-design-spiral.png":
    "The spiral is the central idea of the card. Each turn of the spiral is a complete pass through the same disciplines: requirements, dimensions, hull form, hydrostatics, resistance and power, arrangement, structure, cost. The ship gets more defined on every pass, and no single pass is ever finished before the next begins.\n\n" +
    "The important thing to read here is that the spiral converges. It is not a loop that repeats forever: each turn narrows the range of open decisions until the design satisfies every constraint at once.",
  "ship-types-comparison.png":
    "Five ship types side by side make the point that form follows mission. A container ship is a long box with a high deck load and a fine bow; a tanker is a floating arrangement of tanks with a bulky hull; a bulk carrier puts its machinery aft and its holds under large hatches; a ferry is wide and shallow with drive-through ends; an offshore vessel is a workboat with a large open deck aft.\n\n" +
    "When you can explain why each silhouette looks the way it does, you have understood the link between mission and hull form that Unit 3 sets up and Unit 4 turns into geometry.",
  "naval-architect-workflow.png":
    "This figure shows the working method of the naval architect rather than the ship. Requirements and statistics feed first estimates; the estimates feed a hull form and a general arrangement; the geometry feeds hydrostatics, resistance and structure; the results feed back into the estimates. The tools change (spreadsheets, CAD, CFD, FEA) but the loop does not.\n\n" +
    "Read it as a warning against tool worship: the software is inside the loop, not above it. A CFD result that contradicts the requirements is a design problem, not a software problem.",
  "ship-design-requirements.png":
    "Requirements arrive in four families. Operational requirements say what the ship must do (cargo, route, speed, endurance, crew). Economic requirements say what it may cost to build and run. Environmental and regulatory requirements say what it may emit, discharge and risk. Engineering requirements say what must physically fit and hold together.\n\n" +
    "The figure is the reason a design brief is never a single number. When two requirements conflict, the design is the record of how the conflict was resolved and who accepted the consequence.",
  "ship-concept-to-final-design.png":
    "The same ship is shown at four stages: concept sketch, technical design, construction, and trials. What changes between stages is the level of definition, not the intent. A concept fixes the mission and the approximate size; the technical design fixes dimensions, structure, systems and rules compliance; construction turns drawings into blocks; trials prove the promises.\n\n" +
    "Read it to understand why late changes are expensive. A change at concept stage costs a redraw; the same change after the blocks are cut costs steel, time and money.",
  "ship-design-objectives-tradeoffs.png":
    "Design objectives pull against each other: more speed needs more power and fuel; more capacity needs more volume and weight; more stability usually means more beam or more ballast; lower cost usually means less margin. The figure puts those arrows in one place so that the trade is visible.\n\n" +
    "There is no design that wins on every axis. A good design states which objectives it chose to favour, what it gave up, and why that was the right trade for this mission.",
  "ship-design-methodology-workflow.png":
    "A method is a sequence with decision points. Requirements are frozen first, then a concept is chosen, then dimensions, hull form, powering and arrangement are developed, then the design is checked against rules and cost before it is released to production. Each stage has an output document that the next stage consumes.\n\n" +
    "Read the decision points carefully: they are the places where a design can still be changed cheaply. After the last gate, changes cost real steel.",
  "design-spiral-parameter-interactions.png":
    "This figure shows what one change does to everything else. Increase the payload and the displacement rises; raise the displacement and the draught rises, which may break a port limit; raise the draught and resistance rises, which raises power, which raises fuel weight, which raises displacement again.\n\n" +
    "That circular dependency is why the design is iterated rather than solved. The figure is also the reason a single changed number must be traced all the way round before it is accepted.",
  "multidisciplinary-design-coordination.png":
    "Hull, structure, machinery, outfit and electrical are drawn around one model, because they share the same geometry. A pipe route is also a structural penetration; a machinery space is also a stability item; an equipment weight is also a structural load.\n\n" +
    "Coordination is a design function, not a meeting. The figure shows the interfaces that must be agreed early: foundations, penetrations, access routes, cable paths, lifting points.",
  "design-review-decision-gates.png":
    "A design review is a checkpoint with defined evidence. The gate asks: are the requirements still the right ones, is the design consistent with them, are the risks known, and is the next stage authorised? Passing a gate freezes a baseline that later changes must be argued against.\n\n" +
    "Read it as protection. A gate that is passed without evidence does not protect anything; it only moves the failure downstream, where it is more expensive.",
  "design-iteration-convergence.png":
    "Iterations are shown converging: the first loops move the design a long way, later loops make smaller corrections, and the last loops only confirm that the constraints are still satisfied. Convergence is declared when every governing constraint is met within an accepted tolerance, not when one number stops moving.\n\n" +
    "The figure also shows the opposite case: a loop that keeps oscillating between two solutions means a constraint or a model is wrong, and no amount of extra iterations will fix it.",

  /* ---- Unit 2 (shared figures, explained for the methodology) ---- */
  "preliminary-ship-design-workflow.png":
    "The preliminary design workflow is the practical form of the spiral. It starts from a mission statement, sets a first size from statistics and a reference ship, builds a hull form and an arrangement, runs the hydrostatic, powering and weight checks, and ends with a preliminary design file that states its assumptions.\n\n" +
    "Read the outputs: dimensions, displacement, power, capacity, cost order of magnitude. Those five numbers are what the next stage is built on, and each of them carries the uncertainty of the method that produced it.",
  "preliminary-estimates-and-evaluation.png":
    "Estimates are only useful if they are evaluated against something. The figure shows the check that matters: does the estimated ship meet the required capacity, speed, range and draught, and does it close on weight and volume? A design that fails one check is not a smaller version of a good design; it is a different problem.\n\n" +
    "This is also where a reference ship earns its place: comparing your estimate with a real ship of the same type tells you whether an error is in the method or in the input.",
  "general-arrangement-of-a-ship.png":
    "A general arrangement is a set of views: profile, decks and sections, with every space named and every access route drawn. It is where the ship stops being a set of numbers and becomes a place that people and cargo have to move through.\n\n" +
    "Read it for the things that are easy to forget on paper: escape routes, lifting paths, maintenance access, tank inspection openings, and the fact that a space with no access is not a space.",
  "compartmentation-and-safety.png":
    "Compartmentation divides the hull into watertight and fire-resisting zones. The figure shows the logic: subdivision limits how much water or fire can spread, so damage does not become loss of the ship. The boundaries are bulkheads and decks, and the openings in them (doors, hatches, penetrations) are the weak points that must be designed too.\n\n" +
    "Read it together with the regulatory requirements in Unit 12: subdivision is not a preference, it is a rule with a calculation behind it.",

  /* ---- Unit 4 ---- */
  "principal-dimensions-and-ratios.png":
    "Length, breadth, draught and depth are the four numbers that describe a hull before any curve is drawn. Their ratios are not arbitrary: length to breadth controls resistance and rolling, breadth to draught controls stability and shallow-water behaviour, and depth sets the volume available inside the hull.\n\n" +
    "Read the ratio boxes as design constraints. A ship with too fine a length-to-breadth ratio may be fast but tender; a very full one may be stable but slow and expensive to push.",
  "hull-forms-and-geometrical-characteristics.png":
    "The block, midship and waterplane coefficients describe how full a hull is at three different slices. The block coefficient compares the immersed volume with its bounding box; the midship coefficient does the same at the midship section; the waterplane coefficient describes the shape of the waterplane, which drives stability and pitching.\n\n" +
    "Read them together: a hull can be full in volume and fine at the waterplane, which is exactly what many cargo ships want.",
  "ship-lines-plan-and-hull-geometry.png":
    "The lines plan is the hull defined completely: the profile with buttock lines, the half-breadth with waterlines, and the body plan with sections. Every point on the hull surface appears in two of the three views, which is how the drawing is checked for fairness.\n\n" +
    "Read it as the source of everything numerical in Unit 5: waterplane areas, section areas and volumes are all measured off these curves.",

  /* ---- Unit 3 ---- */
  "archimedes-principle-and-displacement.png":
    "A floating ship displaces its own weight in water. The figure shows the balance: the weight of the ship acting down through the centre of gravity, and the buoyancy of the displaced water acting up through the centre of buoyancy. When those two are equal and in line, the ship floats level.\n\n" +
    "Read the consequences: any added weight changes the displaced volume, which changes the draught, which changes resistance and freeboard. That chain is the reason weight control is treated as a design discipline rather than bookkeeping.",
  "hydrostatic-reference-points.png":
    "Four points organise the hydrostatic argument: the centre of buoyancy (where the displaced volume acts), its longitudinal position, the centre of flotation (about which the ship trims), and the metacentre (which sets the initial stability).\n\n" +
    "Read them as the vocabulary of the next calculations. Stability, trim and loading all reduce to where these points are and how they move as the draught changes.",
  "draft-trim-and-effect-of-loading.png":
    "Loading a ship changes more than its total weight. Put a weight forward and the bow goes down; put it high and stability falls; put it to one side and the ship lists. The figure shows the same hull at three loading conditions so the effect of position is visible.\n\n" +
    "Read it with the weight breakdown: a correct total with the wrong distribution is still a wrong design.",
  "hydrostatic-curves-vs-draft.png":
    "Hydrostatic curves give the properties of the hull at every draught: displaced volume, displacement, waterplane area, longitudinal centre of buoyancy, centre of flotation, tonnes per centimetre immersion and the metacentric height above the keel.\n\n" +
    "Read them as a lookup table for loading conditions. If the design has to work at more than one draught, these curves are how each condition is checked without recalculating the hull.",
  "ship-weight-breakdown.png":
    "The weight breakdown splits the ship into lightship (steel, outfit, machinery, fixed equipment) and deadweight (cargo, fuel, water, stores, crew and their effects). Each group is estimated by a different method, and each carries a different uncertainty.\n\n" +
    "Read it as the budget that has to balance. The lightship estimate is the one that most often grows quietly during detailed design, which is why it is tracked with a margin.",
  "weight-estimation-margins-and-weight-control.png":
    "Weight control is a process, not a calculation: estimate, record the basis, compare with the actual as the design matures, and carry an explicit margin for what is still unknown. The margin shrinks as knowledge grows, and it is never quietly spent to make a number fit.\n\n" +
    "Read the figure as a schedule. A design that consumes its margin early has no protection left when the outfit and the systems grow.",

  /* ---- Unit 6 ---- */
  "ship-resistance-components.png":
    "Resistance is split into friction along the wetted surface, pressure resistance from the form, wave resistance from the free surface, and air resistance above it. Each component responds differently to speed and to hull shape, which is why the split matters and not just the total.\n\n" +
    "Read it with speed in mind: at low speed friction dominates; as the Froude number rises, wave resistance grows quickly and hull form becomes the lever.",
  "ship-hydrodynamics-fundamentals.png":
    "The flow around a hull is described by the boundary layer, the pressure distribution and the free-surface waves it creates. The figure shows how the flow slows and thickens along the hull, where pressure recovers, and where the wave system begins.\n\n" +
    "Read it as the reason appendages, openings and a poor stern shape cost power: they disturb a flow that the hull form was designed to keep attached.",
  "towing-tank-model-testing-and-resistance-prediction.png":
    "A model is tested at a smaller scale and the results are scaled to the ship. Froude scaling keeps the wave pattern similar, which is right for wave resistance, but friction does not scale the same way, so it is handled by a friction line and a form factor.\n\n" +
    "Read the procedure, not just the result: a resistance prediction is only as good as the ITTC procedure behind it and the correlation allowance applied to it.",
  "marine-propellers-types-and-geometry.png":
    "Fixed pitch, controllable pitch, ducted, azimuth and cycloidal propellers are different answers to different operating profiles. Geometry is described by diameter, pitch, blade area ratio and number of blades, and each of those trades efficiency against cavitation and vibration.\n\n" +
    "Read the comparison as a selection problem: a ferry that maneuvers constantly needs a different propeller from a ship that runs at one speed for weeks.",
  "propulsion-train-and-powering.png":
    "The train runs from the hull to the engine: effective power at the hull, divided by propulsive efficiency at the propeller, by shaft efficiency along the shaft, by gearbox efficiency if there is a gearbox, then increased by the sea margin and divided by the engine load factor.\n\n" +
    "Read the order of operations: efficiencies divide, margins multiply, and the result is the maximum continuous rating the engine must be able to deliver.",
  "ship-maneuvering.png":
    "Maneuvering is described by standard tests: turning circle, zig-zag, stopping distance and course keeping. The figure shows the forces involved (rudder or vectored thrust, hull side force, propeller race) and the path the ship actually takes.\n\n" +
    "Read it as a port requirement: the turning circle has to fit the harbour, and the stopping distance has to fit the approach.",
  "seakeeping-and-ship-motions-in-waves.png":
    "In a seaway the ship moves in six degrees of freedom, and the ones that matter for design are usually heave, pitch and roll. The figure shows how the hull responds to wave direction and period, and where the resonant region lies.\n\n" +
    "Read it as a comfort and safety problem: a ship can be structurally sound and still unusable if the motions are violent enough to injure the crew or damage the cargo.",
  "ship-machinery-overview.png":
    "The machinery installation is a system of systems: main engine, gearbox or direct drive, shafting, propeller, generators, boilers, pumps, coolers, purifiers and the control system. The figure shows how they are arranged relative to each other.\n\n" +
    "Read it as a space and weight problem. Every item has a footprint, a maintenance envelope and a heat load, and the machinery space has to accommodate all three.",
  "main-propulsion-and-auxiliary-machinery.png":
    "Main propulsion provides thrust; auxiliary machinery provides everything else the ship needs to operate: electrical power, steam, compressed air, cooling and fuel treatment. The figure separates the two so their loads can be estimated independently.\n\n" +
    "Read it as the source of the ship's electrical load list, which is a design document in its own right and often decides the generator size.",
  "ship-service-systems.png":
    "Service systems are the networks that keep the ship alive: fuel transfer and treatment, cooling water, compressed air, steam, ballast, bilge and fire main. Each has a source, a distribution route and consumers.\n\n" +
    "Read the routes: a system is only as good as the path it takes through the ship, and those paths compete with structure, cargo and accommodation for space.",
  "machinery-space-arrangement.png":
    "The machinery space arrangement places equipment so that it can be operated, maintained and replaced. That means access aisles, lifting beams, removal routes through hatches, and enough clearance for tools.\n\n" +
    "Read it as a design constraint on the hull: the engine room size and position feed back into the general arrangement, the trim and the structural layout.",

  /* ---- Unit 11 ---- */
  "ship-construction-materials-and-structural-elements.png":
    "The hull is built from plates and profiles in ordinary and higher-strength steel, joined into a structure of keel, floors, frames, longitudinals, decks and bulkheads. The figure names the elements and shows where each is used.\n\n" +
    "Read it as the vocabulary of the midship section drawing: once you can name the members, you can read a structural drawing and understand what each line is for.",
  "shipbuilding-fabrication-sequence-from-steel-plate-to-hull.png":
    "Fabrication runs from plate to hull in steps: cutting and forming, sub-assembly of panels and units, assembly into blocks, and erection of blocks into the hull. Each step adds stiffness and weight, so each step has to be planned for lifting and access.\n\n" +
    "Read the sequence as a production constraint on the design: a detail that cannot be welded in the block must be welded at height, which is slower, more expensive and harder to inspect.",
  "welding-surface-protection-and-launching.png":
    "Welding joins the structure and also distorts it, so sequence and tolerances are part of the design. Surface protection (blasting, priming, coating) decides the ship's life in a corrosive environment. Launching transfers the ship from the land to the water and loads the hull differently from any condition at sea.\n\n" +
    "Read the three together: they are the point where design decisions about material, detail and access become visible in the yard.",
  "shipyard-layout-and-material-flow.png":
    "A shipyard is a flow: stockyard, cutting shop, panel line, block assembly, painting, dock, quay and outfitting. The figure shows how material moves through it and where the bottlenecks form.\n\n" +
    "Read it as the reason block size is negotiated with the yard: the block has to fit the crane, the shop and the transport route before it fits the ship.",
  "shipyard-production-planning-and-control.png":
    "Production planning turns the design into a schedule: which blocks, in what order, with what manpower and what yard space. Control compares planned against actual and re-plans when something slips.\n\n" +
    "Read it as the interface between design and build: a design change after the plan is frozen is not just a drawing change, it is a schedule change.",

  /* ---- Unit 12 ---- */
  "quality-assurance-vs-quality-control-in-shipbuilding.png":
    "Quality assurance is the system that makes quality possible: procedures, qualifications, traceability and documentation. Quality control is the inspection that checks the product against the requirement. The figure separates the two because they fail differently.\n\n" +
    "Read it as a warning: more inspection cannot fix a process that is not capable, and a good process still needs inspection to prove it.",
  "inspection-and-non-destructive-testing-ndt-in-shipbuilding.png":
    "Non-destructive testing finds defects without cutting the steel open: radiography for internal flaws, ultrasonics for thickness and internal defects, magnetic particle for surface cracks in ferromagnetic steel, and dye penetrant for surface-breaking defects in any material.\n\n" +
    "Read the coverage: the inspection plan says which welds are tested and to what extent, and that plan is agreed with the class society.",
  "classification-societies-and-regulatory-compliance.png":
    "Classification societies set technical rules for structure, machinery and safety systems and issue the certificates that let a ship trade. IMO instruments such as SOLAS and MARPOL set the international baseline; the flag state enforces it; class verifies it.\n\n" +
    "Read it as a design constraint, not a formality: scantlings, subdivision, escape routes and tank arrangement all come from these rules.",
  "sea-trials-from-harbor-tests-to-open-sea-validation.png":
    "Trials run in stages: dock trials prove systems alongside, harbor trials prove maneuvering and control, and sea trials measure speed and power on a measured course, fuel consumption, and the behaviour of the ship and its systems in open water.\n\n" +
    "Read the acceptance criteria: they are agreed before the trial. Without agreed criteria, a trial produces data but not a decision.",
  "integrated-ship-design-project-full-workflow.png":
    "The integrated project is the card in one page: requirement, concept, dimensions, hull form, hydrostatics, powering, arrangement, structure, rules, production and trials, with the feedback loops drawn in.\n\n" +
    "Read it as a checklist for your own design project: each box is a document you produce, and each arrow is a dependency you have to justify.",
  "integrated-ship-design-projects-case-studies.png":
    "Case studies show the whole chain in a real ship: what the owner asked for, what was chosen, what it cost, and what the consequences were. The figure groups them so that the same decisions can be compared across ship types.\n\n" +
    "Read them for the trade-offs, not the specifications. The numbers change from ship to ship; the reasoning repeats.",
/* ---- Unit 9 ---- */
  "cad-in-ship-design.png":
    "CAD moved ship design from the drawing board to a model. The figure shows the model at the centre, with the hull surface, the structure and the systems held in one consistent geometry, and drawings generated from it rather than drawn separately.\n\n" +
    "Read it as a change in what a drawing is: a drawing becomes a view of the model, so a change made once appears everywhere, and a mistake made once also appears everywhere.",
  "cad-drawings-and-standards.png":
    "Production drawings carry the information the yard needs: dimensions, weld symbols, material, tolerances and references to standards. Layer discipline and naming conventions are what make a model usable by somebody other than the person who built it.\n\n" +
    "Read it as the interface with production: a drawing that cannot be read in the shop is a design error, however correct the geometry is.",
  "3d-ship-modeling.png":
    "A three-dimensional model holds the hull surface, the structural members and the routed systems in one space. That is what makes clash detection possible: a pipe and a frame can be found to occupy the same place before anything is cut.\n\n" +
    "Read it as the modern form of the general arrangement: the arrangement is now checked in three dimensions instead of argued over on a flat drawing.",
  "cae-and-finite-element-analysis.png":
    "Finite element analysis divides a structure into small elements and solves for stress and deformation under load. The figure shows a typical load case and the resulting stress pattern, with the high-stress regions that a designer looks for.\n\n" +
    "Read it with a critical eye: the answer depends entirely on the mesh, the boundary conditions and the loads chosen, so an FEA result without those stated is not evidence.",
  "digital-design-workflow.png":
    "The digital workflow runs from concept model to production data: concept geometry, class approval model, detailed structural model, system routing, production information and as-built records. Each stage consumes the previous one.\n\n" +
    "Read it as a chain of custody for geometry. When the chain is broken, the yard builds from one version while the designer checks another, and that is how expensive rework happens.",

  /* ---- Unit 10 ---- */
  "cfd-for-ship-design.png":
    "CFD solves the flow around the hull numerically instead of towing a model. The figure shows where it earns its place: comparing hull form variants, checking flow into the propeller, and investigating problems that are expensive to test at model scale.\n\n" +
    "Read it as a tool with a domain of validity. CFD is strongest at comparing alternatives under the same setup, and weakest at predicting an absolute number without validation.",
  "governing-equations-and-turbulence.png":
    "The solver works on the Navier-Stokes equations, with a turbulence model standing in for the scales of motion that the mesh cannot resolve. The figure shows the terms of the equations and where the turbulence model enters.\n\n" +
    "Read it to understand the limits: different turbulence models give different answers near the hull and in the wake, which is why the model choice must be stated with the result.",
  "cfd-domain-mesh-and-boundary-conditions.png":
    "A CFD case is defined by its domain, its mesh and its boundary conditions: how far the water extends, how fine the cells are near the hull, where the inlet, outlet, walls and free surface are, and how the propeller is represented.\n\n" +
    "Read it as the source of most CFD errors. A coarse mesh or a boundary too close to the hull produces a confident answer that is simply wrong.",
  "cfd-results-for-ships.png":
    "Results are read as pressure on the hull, streamlines, the wave pattern at the free surface, and a breakdown of resistance into components. The figure shows each of those views and what each is used for.\n\n" +
    "Read the wave pattern with the Froude number in mind: the number and position of the wave crests along the hull tells you which resistance component is growing.",
  "solver-convergence-and-validation.png":
    "Convergence is the solver settling on an answer; validation is checking that the answer matches reality. The figure separates the two: residuals and mesh independence show convergence, comparison with model tests shows validation.\n\n" +
    "Read it as the difference between a plausible number and a usable one. A converged solution to the wrong problem is still wrong.",
  "design-optimization.png":
    "Optimization searches the design space inside the constraints: variables such as length, block coefficient and bulb shape, objectives such as resistance or required power, and constraints such as displacement, stability and draught.\n\n" +
    "Read the constraints as carefully as the objective. An optimization that improves resistance by breaking a port draught limit has produced a worse ship.",
  "engineering-economics-and-decisions.png":
    "Engineering economics compares alternatives over the life of the ship: build cost, fuel cost, maintenance, downtime and residual value, discounted to a comparable figure. The figure shows how a design choice moves those components.\n\n" +
    "Read it as the reason a slightly more expensive hull can be the cheaper ship: the decision is made on the whole life, not on the invoice."
};

/* The four ferry illustrations in case study A. */
Object.assign(FIGURE_DETAILS, {
  "ferry-port-said-hero.png":
    "The crossing at Port Said. The Suez Canal separates the city of Port Said on the Mediterranean side from Port Fouad on the Sinai bank, and at this point there is no bridge, so the ferry is the road link between the two banks.\n\n" +
    "Read the figure for the brief it implies: a very short crossing, made many times a day, in a working waterway that also carries large ships. That is why the vessels are double-ended, why they carry both cars and passengers, and why they need precise manoeuvring rather than speed.\n\n" +
    "Illustration drawn for this card, not a photograph of the real vessel.",
  "ferry-old-generation.png":
    "Generation 1: the older ferry on the Port Said to Port Fouad crossing. A straightforward double-ended vehicle and passenger ferry, sized to the traffic of its period, with simpler propulsion and control than the Tahia Misr class.\n\n" +
    "Read it as the baseline the new class is compared against: smaller vehicle capacity, longer loading and unloading cycle, and passenger space secondary to the vehicle deck.\n\n" +
    "Illustration drawn for this card, not a photograph of the real vessel.",
  "ferry-old-vs-new.png":
    "The older ferry against the Tahia Misr class, side by side. The old design is a straightforward double-ended vehicle and passenger ferry sized to the traffic of its period; the new class is sized to a much larger vehicle fleet and to a passenger requirement that is treated as part of the design.\n\n" +
    "Read the differences in this order: ramp and vehicle deck layout, passenger accommodation, propulsion and control, and cycle time. Every difference traces back to the mission, not to fashion.\n\n" +
    "Illustration drawn for this card, not a photograph of the real vessel.",
  "ferry-tahia-misr-general-arrangement.png":
    "A general arrangement of a double-ended vehicle ferry of the Tahia Misr type: vehicle deck running the length of the ship with a ramp at each end, passenger accommodation above and at the ends, a bridge at both ends because the ship never turns round, and machinery arranged so that the two propulsion units are close to the ends that need them.\n\n" +
    "Read it as the answer to the brief: drive-through loading, no turning time, and a layout that keeps cars and passengers apart.\n\n" +
    "Illustration drawn for this card, not a photograph of the real vessel.",
  "ferry-voith-schneider-propulsion.png":
    "Voith Schneider cycloidal propulsion. Vertical blades rotate about a vertical axis and each blade is pitched as it turns, so the resultant thrust can be pointed in any direction, instantly, without changing the engine's speed or direction.\n\n" +
    "Read the consequence for a canal ferry: the ship can hold position against a cross-current, come alongside without a tug, and move sideways. Two units give full control in any direction.\n\n" +
    "Illustration drawn for this card, not a photograph of the real vessel."
});


/* ============================================================
   Per-unit references: what each unit is written against
   ============================================================ */
const UNIT_REFS = {
  1: [
    { t: "Watson, D.G.M. — Practical Ship Design, Elsevier Ocean Engineering Series, 1998", u: "Chapters on the design process and the design spiral: the source of the iterative model used in this unit.", h: "https://shop.elsevier.com/books/practical-ship-design/watson/978-0-08-042999-1" },
    { t: "Lamb, T. (ed.) — Ship Design and Construction, SNAME, 2003", u: "The opening chapters on the naval architect's role and the stages a design passes through.", h: "https://sname.org/ship-design-and-construction" },
    { t: "Papanikolaou, A. — Ship Design Methodologies of Preliminary Design, Springer, 2014", u: "A modern treatment of preliminary design as a staged, documented process." }
  ],
  2: [
    { t: "Watson, D.G.M. — Practical Ship Design, 1998", u: "The design spiral, the sequence of estimates and the order in which the disciplines are revisited.", h: "https://shop.elsevier.com/books/practical-ship-design/watson/978-0-08-042999-1" },
    { t: "Schneekluth, H. & Bertram, V. — Ship Design for Efficiency and Economy, 2nd ed., 1998", u: "How each pass through the spiral is judged against cost and efficiency, not only against feasibility." },
    { t: "Papanikolaou, A. — Ship Design Methodologies of Preliminary Design, Springer, 2014", u: "Design methodology, decision gates and the documentation of assumptions." }
  ],
  3: [
    { t: "Lamb, T. (ed.) — Ship Design and Construction, SNAME, 2003", u: "Requirements, ship types and the way a mission statement becomes a technical specification.", h: "https://sname.org/ship-design-and-construction" },
    { t: "Watson, D.G.M. — Practical Ship Design, 1998", u: "Design data and the constraints that enter the spiral as fixed limits.", h: "https://shop.elsevier.com/books/practical-ship-design/watson/978-0-08-042999-1" },
    { t: "IMO — SOLAS, 1974, as amended", u: "The safety requirements that become constraints on subdivision, escape and fire protection.", h: "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas),-1974.aspx" }
  ],
  4: [
    { t: "Watson, D.G.M. — Practical Ship Design, 1998", u: "Principal dimensions, the dimensional ratios and the design data used to choose them.", h: "https://shop.elsevier.com/books/practical-ship-design/watson/978-0-08-042999-1" },
    { t: "Rawson, K.J. & Tupper, E.C. — Basic Ship Theory, 5th ed., 2001", u: "Definitions of length, breadth, depth, draught and the coefficients derived from them.", h: "https://shop.elsevier.com/books/basic-ship-theory-combined-volume/tupper/978-0-7506-5398-5" },
    { t: "Schneekluth, H. & Bertram, V. — Ship Design for Efficiency and Economy, 2nd ed., 1998", u: "How the ratios trade resistance against capacity and stability." }
  ],
  5: [
    { t: "Rawson, K.J. & Tupper, E.C. — Basic Ship Theory, 5th ed., 2001", u: "Hydrostatics, displacement, trim, stability and the curves that describe a floating body.", h: "https://shop.elsevier.com/books/basic-ship-theory-combined-volume/tupper/978-0-7506-5398-5" },
    { t: "Biran, A. & López-Pulido, R. — Ship Hydrostatics and Stability, 2nd ed., Butterworth-Heinemann, 2014", u: "A worked treatment of the hydrostatic curves, the stability book and the loading conditions." },
    { t: "IMO — International Code on Intact Stability (IS Code), 2008", u: "The intact stability criteria a design is checked against." }
  ],
  6: [
    { t: "Molland, A.F., Turnock, S.R. & Hudson, D.A. — Ship Resistance and Propulsion, 2nd ed., Cambridge University Press, 2017", u: "Resistance components, the estimation methods and the power chain used in this unit and the calculators.", h: "https://www.cambridge.org/core/books/ship-resistance-and-propulsion/567A08976F5A1B4C6D1CC7E9100092F3" },
    { t: "Carlton, J.S. — Marine Propellers and Propulsion, 4th ed., 2018", u: "Propeller geometry, cavitation and the hull-propeller interaction behind the propulsive efficiency.", h: "https://shop.elsevier.com/books/marine-propellers-and-propulsion/carlton/978-0-08-100366-4" },
    { t: "ITTC — Recommended Procedures 7.5-02-03-01.1, Resistance Test", u: "The test procedure behind the resistance and power estimates.", h: "https://www.ittc.info/media/9607/75-02-03-011.pdf" }
  ],
  7: [
    { t: "Bertram, V. — Practical Ship Hydrodynamics, 2nd ed., Butterworth-Heinemann, 2012", u: "Manoeuvring, seakeeping and the hydrodynamic behaviour of the hull in a seaway." },
    { t: "IMO — MSC.137(76), Standards for Ship Manoeuvrability", u: "The turning and course-keeping criteria a design must demonstrate." },
    { t: "ITTC — Recommended Procedures 7.5-02-06-01, Manoeuvrability", u: "Model test procedures for the manoeuvring characteristics." }
  ],
  8: [
    { t: "Lamb, T. (ed.) — Ship Design and Construction, SNAME, 2003", u: "Machinery arrangements, auxiliary systems and the space they need.", h: "https://sname.org/ship-design-and-construction" },
    { t: "Carlton, J.S. — Marine Propellers and Propulsion, 4th ed., 2018", u: "The transmission and propulsion machinery that delivers the power at the propeller.", h: "https://shop.elsevier.com/books/marine-propellers-and-propulsion/carlton/978-0-08-100366-4" },
    { t: "DNV — Rules and standards for classification of ships", u: "Machinery, piping and electrical requirements in a class rule set.", h: "https://www.dnv.com/rules-standards/" }
  ],
  9: [
    { t: "ITTC — Recommended Procedures 7.5-03-02-03, CFD, Resistance and Flow", u: "How a CFD case is set up, meshed, solved and validated." },
    { t: "Bertram, V. — Practical Ship Hydrodynamics, 2nd ed., 2012", u: "The numerical methods behind the digital models used in design." },
    { t: "DNV — Rules and standards for classification of ships", u: "Where class rules accept direct calculation and what documentation they require.", h: "https://www.dnv.com/rules-standards/" }
  ],
  10: [
    { t: "Schneekluth, H. & Bertram, V. — Ship Design for Efficiency and Economy, 2nd ed., 1998", u: "Optimisation against cost and efficiency, and the economics of a design choice." },
    { t: "Watson, D.G.M. — Practical Ship Design, 1998", u: "Cost estimation and the comparison of alternatives in preliminary design.", h: "https://shop.elsevier.com/books/practical-ship-design/watson/978-0-08-042999-1" },
    { t: "Papanikolaou, A. — Ship Design Methodologies of Preliminary Design, Springer, 2014", u: "Optimisation methods and how alternatives are documented and compared." }
  ],
  11: [
    { t: "Eyres, D.J. & Bruce, G.J. — Ship Construction, 7th ed., 2012", u: "Materials, structural elements, fabrication, welding and launching.", h: "https://shop.elsevier.com/books/ship-construction/bruce/978-0-08-097239-8" },
    { t: "Lloyd's Register — Rules and Regulations for the Classification of Ships", u: "The scanning and workmanship requirements that the construction plan must satisfy.", h: "https://www.lr.org/en/knowledge/lloyds-register-rules/rules-and-regulations-for-the-classification-of-ships/" },
    { t: "Bureau Veritas — NR467, Rules for the Classification of Steel Ships", u: "A second rule set for comparing welding, tolerances and survey requirements.", h: "https://marine-offshore.bureauveritas.com/nr467-rules-classification-steel-ships" }
  ],
  12: [
    { t: "IMO — SOLAS, 1974, as amended", u: "Subdivision, stability, fire safety and life-saving: the approval route a design must pass.", h: "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas),-1974.aspx" },
    { t: "IMO — MARPOL 73/78", u: "Pollution prevention requirements that shape tanks, fuel systems and operations.", h: "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx" },
    { t: "DNV — Rules and standards for classification of ships", u: "Class rules, surveys and the certificates that follow delivery.", h: "https://www.dnv.com/rules-standards/" },
    { t: "Lloyd's Register — Rules and Regulations for the Classification of Ships", u: "A second class rule set, useful for comparing requirements.", h: "https://www.lr.org/en/knowledge/lloyds-register-rules/rules-and-regulations-for-the-classification-of-ships/" }
  ]
};

function unitRefsHtml(id) {
  const list = UNIT_REFS[id];
  if (!list || !list.length) return "";
  return "<h4>References for this unit</h4><ul class='unit-refs'>" + list.map(r =>
    "<li><span class='ref-name'>" + esc(r.t) + "</span>" +
    "<span class='ref-use'>" + esc(r.u) + "</span>" +
    (r.h ? "<a href='" + esc(r.h) + "' target='_blank' rel='noopener'>Open the source</a>" : "") +
    "</li>").join("") + "</ul>";
}

/* ============================================================
   16) Reference and case data (used by Marina and by the search)
   ============================================================ */
const REFERENCES = [
  { title: "Rawson & Tupper — Basic Ship Theory, 5th ed., Butterworth-Heinemann, 2001", meta: "Geometry, hydrostatics, stability and resistance. Used by Units 4, 5 and 6.", tags: "geometry hydrostatics stability resistance textbook", href: "https://shop.elsevier.com/books/basic-ship-theory-combined-volume/tupper/978-0-7506-5398-5" },
  { title: "Watson — Practical Ship Design, Elsevier Ocean Engineering Series, 1998", meta: "Preliminary design, design data and the spiral in practice. Used by Units 1, 2 and 3.", tags: "preliminary design data spiral method", href: "https://shop.elsevier.com/books/practical-ship-design/watson/978-0-08-042999-1" },
  { title: "Schneekluth & Bertram — Ship Design for Efficiency and Economy, 2nd ed., 1998", meta: "Optimisation against cost and efficiency. Used by Units 2 and 10.", tags: "optimization economy efficiency cost", href: "" },
  { title: "Lamb (ed.) — Ship Design and Construction, SNAME, 2003", meta: "Design practice and ship types. Used by Units 1 to 3 and 12.", tags: "ship types design practice construction", href: "https://sname.org/ship-design-and-construction" },
  { title: "Molland, Turnock & Hudson — Ship Resistance and Propulsion, 2nd ed., Cambridge University Press, 2017", meta: "Resistance and propulsive power estimation. Basis for Unit 6 and the calculators.", tags: "resistance propulsion power estimation propeller", href: "https://www.cambridge.org/core/books/ship-resistance-and-propulsion/567A08976F5A1B4C6D1CC7E9100092F3" },
  { title: "Carlton — Marine Propellers and Propulsion, 4th ed., Butterworth-Heinemann, 2018", meta: "Propeller geometry, cavitation and hull interaction. Used by Unit 6.", tags: "propeller cavitation geometry propulsion", href: "https://shop.elsevier.com/books/marine-propellers-and-propulsion/carlton/978-0-08-100366-4" },
  { title: "ITTC — Recommended Procedures and Guidelines 7.5-02-03-01.1, Resistance Test", meta: "The procedure behind model resistance tests and full-scale prediction. Used by Units 6 and 10.", tags: "towing tank model test ittc resistance procedure validation", href: "https://www.ittc.info/media/9607/75-02-03-011.pdf" },
  { title: "Eyres & Bruce — Ship Construction, 7th ed., Butterworth-Heinemann, 2012", meta: "Materials, structure, fabrication, welding and launching. Used by Unit 11.", tags: "construction steel welding fabrication launching", href: "https://shop.elsevier.com/books/ship-construction/bruce/978-0-08-097239-8" },
  { title: "IMO — SOLAS, International Convention for the Safety of Life at Sea, 1974", meta: "Subdivision, stability, fire safety and life saving. Used by Units 3 and 12.", tags: "solas safety subdivision fire evacuation regulation", href: "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas),-1974.aspx" },
  { title: "IMO — MARPOL, International Convention for the Prevention of Pollution from Ships", meta: "Pollution prevention requirements. Used by Unit 12 and case study C.", tags: "marpol pollution environment tanker emissions regulation", href: "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx" },
  { title: "DNV — Rules and standards for classification of ships", meta: "An example classification rule set. Used by Unit 12.", tags: "class rules dnv classification certificate", href: "https://www.dnv.com/rules-standards/" },
  { title: "Lloyd's Register — Rules and Regulations for the Classification of Ships", meta: "Class rules from the oldest classification society. Used by Unit 12.", tags: "class rules lloyd classification certificate", href: "https://www.lr.org/en/knowledge/lloyds-register-rules/rules-and-regulations-for-the-classification-of-ships/" },
  { title: "Bureau Veritas — NR467, Rules for the Classification of Steel Ships", meta: "A second class rule set for comparison. Used by Unit 12.", tags: "class rules bureau veritas steel ships", href: "https://marine-offshore.bureauveritas.com/nr467-rules-classification-steel-ships" },
  { title: "Suez Canal Authority — Shipyards: Port Said and Port Tawfiq", meta: "Owner of the Port Said shipyard where the Tahia Misr ferries were built.", tags: "suez canal port said shipyard ferry case study", href: "https://www.suezcanal.gov.eg/English/Shipyards/Pages/About.aspx" },
  { title: "Elwatan News, 8 July 2015 — trials of the Tahia Misr ferry (Arabic)", meta: "Capacity, vehicle numbers, propeller type and engine power for the class.", tags: "tahia misr ferry port said port fouad case study suez", href: "https://www.elwatannews.com/news/details/766245" },
  { title: "MarineLink, 7 July 2006 — Suez Canal orders ferries, tractors", meta: "The Voith Schneider propeller order for Suez Canal ferries built at Port Said.", tags: "voith schneider ferry suez canal propeller case study", href: "https://www.marinelink.com/news/tractors-ferries-orders310544" },
];

const CASE_NOTES = [
  { title: "Case study A — Port Said and Port Fouad ferries, Suez Canal", text: "The Port Said and Port Fouad ferries cross the Suez Canal, so the link is short, frequent and carries passengers, cars and light trucks. The Tahia Misr class entered service in 2015, was built at the Port Said shipyard of the Suez Canal Authority, and uses two Voith Schneider cycloidal propellers so thrust can be directed instantly: no turning, no tugs, precise coming alongside in current. Published figures differ between sources, so the case gives preliminary data and says so." },
  { title: "Case study B — Container ship", text: "A container ship is driven by TEU capacity and service speed. The cargo requirement sets dimensions and stack height, speed sets installed power, the cellular layout and lashing set the deck arrangement, and stability with high deck cargo becomes a limiting constraint. Fuel efficiency is both a commercial and a regulatory variable." },
  { title: "Case study C — Oil tanker", text: "An oil tanker is an arrangement of tanks whose design is dominated by what happens when something goes wrong: double hull, segregated ballast, inert gas, size classes from Aframax to VLCC, and MARPOL requirements that shape the tank plan rather than being added at the end." },
  { title: "Case study D — Passenger ship", text: "A passenger ship has two designs in one hull: the ship that moves and the building people live in. SOLAS, evacuation analysis and subdivision set the arrangement, comfort is a product requirement, a tall superstructure raises stability problems, and hotel load can dominate machinery selection." }
];

/* ============================================================
   17) Marina — the MARITERRA assistant for this card
   Answers come from the card's own content. No network, no API key.
   ============================================================ */
const MARINA_STOP = new Set(("the a an and or of to in on for with about what how why does do is are was were can could you me my i we it its this that these those explain tell show give find please from at by as be been being there their then than into over under more most less least which who whom whose when where").split(" "));

function marinaTokens(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(w => w.length > 2 && !MARINA_STOP.has(w));
}

const MARINA_INDEX = (() => {
  const items = [];
  UNITS.forEach(u => {
    items.push({
      kind: "unit", label: "Unit " + u.id + " — " + u.title,
      text: [u.title, u.brief, u.def, u.why, u.apps.join(" "), u.mistakes.join(" "), u.rel, u.chapters.map(c => c[0] + " " + c[1]).join(" ")].join(" "),
      answer: u.def + "\n\nWhy it matters: " + u.why,
      action: "unit", unit: u.id
    });
    (u.chapters || []).forEach(c => {
      items.push({
        kind: "chapter", label: "Unit " + u.id + ", chapter " + c[0] + " — " + c[1],
        text: c[1] + " " + c[1] + " " + u.title + " " + u.brief,
        answer: "Chapter " + c[0] + " of Unit " + u.id + " (" + u.title + ") is " + c[1] + ".",
        action: "unit", unit: u.id
      });
    });
    (u.images || []).forEach(im => {
      const d = FIGURE_DETAILS[im.file];
      if (!d) return;
      items.push({
        kind: "figure", label: "Figure: " + im.caption,
        text: im.caption + " " + d,
        answer: d,
        action: "figure", file: im.file, caption: im.caption
      });
    });
  });
  Object.keys(UNIT_REFS).forEach(k => {
    const u = UNITS.find(x => String(x.id) === k);
    (UNIT_REFS[k] || []).forEach(r => items.push({
      kind: "unit-reference", label: r.t + " (Unit " + k + ")",
      text: r.t + " " + r.u + " unit " + k + " " + (u ? u.title : ""),
      answer: r.t + ". " + r.u + " This is the source listed for Unit " + k + (u ? " (" + u.title + ")" : "") + ".",
      action: r.h ? "link" : "none", href: r.h
    }));
  });
  REFERENCES.forEach(r => items.push({
    kind: "reference", label: r.title, text: r.title + " " + r.meta + " " + r.tags,
    answer: r.title + ". " + r.meta, action: "link", href: r.href
  }));
  CASE_NOTES.forEach(c => items.push({
    kind: "case", label: c.title, text: c.title + " " + c.text, answer: c.text, action: "none"
  }));
  return items;
})();

function marinaScore(queryTokens, item) {
  const hay = " " + item.text.toLowerCase() + " ";
  const label = " " + item.label.toLowerCase() + " ";
  let score = 0;
  queryTokens.forEach(t => {
    if (label.includes(t)) score += 4;
    const hits = hay.split(t).length - 1;
    if (hits) score += Math.min(3, hits);
  });
  return score;
}

function localAnswer(question) {
  const qTokens = marinaTokens(question);
  if (!qTokens.length) {
    return { text: "Ask me about any unit, chapter, figure, case study or reference in this card. For example: what is the block coefficient, how does the power chain work, what does the design spiral mean, or what does the Suez Canal ferry case show.", links: [] };
  }
  const ranked = MARINA_INDEX
    .map(item => ({ item, score: marinaScore(qTokens, item) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);

  if (!ranked.length) {
    return {
      text: "I could not find that in this card yet. I answer from Card 16 only: the twelve units, their chapters, the figures, the four case studies and the reference list. Try naming a topic (hull form, weight, propeller, welding, sea trials) or a unit number.",
      links: []
    };
  }

  const top = ranked[0].item;
  let text = top.answer;
  if (top.kind === "unit") text += "\n\nOpen the unit to see its applications, common mistakes, chapters and figures.";
  if (top.kind === "figure") text += "\n\nOpen the figure to see it with its caption.";
  if (top.kind === "reference") text += "\n\nThe reference list at the end of the card has the full entry and the link.";

  const links = ranked.slice(1).map(r => ({ label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, caption: r.item.caption, href: r.item.href }));
  return { text, links };
}

const MARINA = {
  name: "Marina",
  async ask(question) {
    /* ---- Plug-in point for a real model ----
       The card is static, so this version answers from its own content and needs
       no key. To use a real model, send the question to your own backend and
       return { text, links } from there. Never place an API key in this file.

       const res = await fetch("/api/marina", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ question, card: "16" })
       });
       const data = await res.json();
       return { text: data.answer, links: [] };
    */
    return localAnswer(question);
  }
};

/* ---------- Marina chat interface ---------- */
(function initMarina() {

/* Case study A: the four ferry illustrations behave like every other figure. */
(function () {
  const wrap = document.getElementById("ferryFigures");
  if (!wrap) return;
  wireImages(wrap);
  wrap.querySelectorAll(".unit-fig img").forEach(img => {
    img.addEventListener("click", () => openFigure(img.dataset.file, img.dataset.caption, img.currentSrc || img.src));
  });
})();
const btn = document.getElementById("marinaBtn");
  const panel = document.getElementById("marinaPanel");
  const log = document.getElementById("marinaLog");
  const form = document.getElementById("marinaForm");
  const input = document.getElementById("marinaInput");
  const closeBtn = document.getElementById("marinaClose");
  if (!btn || !panel || !log || !form || !input) return;

  function add(role, text) {
    const row = document.createElement("div");
    row.className = "msg " + role;
    row.textContent = text;
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    return row;
  }

  function addLinks(links) {
    if (!links || !links.length) return;
    const wrap = document.createElement("div");
    wrap.className = "msg links";
    links.forEach(l => {
      if (l.action === "link" && l.href) {
        const a = document.createElement("a");
        a.href = l.href;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = l.label;
        wrap.appendChild(a);
      } else if (l.action === "unit") {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = l.label;
        b.addEventListener("click", () => { panel.hidden = true; openUnit(l.unit); });
        wrap.appendChild(b);
      } else if (l.action === "figure") {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = l.label;
        b.addEventListener("click", () => openFigure(l.file, l.caption, IMG_DIR + l.file));
        wrap.appendChild(b);
      }
    });
    if (wrap.children.length) { log.appendChild(wrap); log.scrollTop = log.scrollHeight; }
  }

  btn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      if (!log.dataset.greeted) {
        log.dataset.greeted = "1";
        add("marina", "I am Marina, the assistant for Card 16. Ask me about any unit, chapter, figure, case study or reference in this card: what the design spiral is, how the power chain works, what the Suez Canal ferry case shows, or where to read more about welding.");
      }
      input.focus();
    }
  });
  if (closeBtn) closeBtn.addEventListener("click", () => { panel.hidden = true; });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    add("user", q);
    input.value = "";
    const placeholder = add("marina", "…");
    try {
      const res = await MARINA.ask(q);
      placeholder.textContent = res.text;
      addLinks(res.links);
    } catch (err) {
      placeholder.textContent = "Something went wrong while answering. Try again, or open the units directly.";
    }
    log.scrollTop = log.scrollHeight;
  });
})();

/* ---------- Quiz sketches: a ship drawing that follows the answer ---------- */
function wavePathD(baseY, amp) {
  return "M8 " + baseY + " Q 58 " + (baseY - amp) + " 108 " + baseY +
    " T 208 " + baseY + " T 308 " + baseY + " T 352 " + baseY;
}

function liveSketchSVG(i) {
  return '<svg viewBox="0 0 360 150" role="img" aria-label="Ship sketch that responds to your answer">' +
    '<path class="sk-water" id="skwl' + i + '" d="' + wavePathD(104, 5) + '"/>' +
    '<path class="sk-hull" d="M58 104 L84 62 H286 L312 104 Z"/>' +
    '<path class="sk-line" d="M84 62 H286 M150 62 V104 M220 62 V104"/>' +
    '<g id="skprop' + i + '"><circle class="sk-prop" cx="318" cy="88" r="9"/><path class="sk-prop" d="M318 79 V97 M309 88 H327"/></g>' +
    '<text x="12" y="20" class="sk-lbl">your value</text>' +
    '<text x="12" y="36" class="sk-val" id="skval' + i + '">—</text>' +
    "</svg>";
}

function refSketch(kind) {
  if (kind === "match") {
    return '<div class="quiz-sketch"><svg viewBox="0 0 360 110" role="img" aria-label="Power chain reference drawing">' +
      '<rect class="sk-hull" x="14" y="34" width="58" height="40" fill="none"/><text x="43" y="59" class="sk-lbl" text-anchor="middle">PE</text>' +
      '<path class="sk-line" d="M72 54 H102"/><text x="87" y="46" class="sk-lbl" text-anchor="middle">ηD</text>' +
      '<rect class="sk-hull" x="102" y="34" width="58" height="40" fill="none"/><text x="131" y="59" class="sk-lbl" text-anchor="middle">PD</text>' +
      '<path class="sk-line" d="M160 54 H190"/><text x="175" y="46" class="sk-lbl" text-anchor="middle">ηS</text>' +
      '<rect class="sk-hull" x="190" y="34" width="58" height="40" fill="none"/><text x="219" y="59" class="sk-lbl" text-anchor="middle">PS</text>' +
      '<path class="sk-line" d="M248 54 H278"/><text x="263" y="46" class="sk-lbl" text-anchor="middle">ηG</text>' +
      '<rect class="sk-hull" x="278" y="34" width="64" height="40" fill="none"/><text x="310" y="59" class="sk-lbl" text-anchor="middle">PB</text>' +
      '<text x="14" y="98" class="sk-lbl">efficiencies divide · margin added after the chain</text>' +
      "</svg></div>";
  }
  if (kind === "essay") {
    return '<div class="quiz-sketch"><svg viewBox="0 0 360 120" role="img" aria-label="Design spiral reference drawing">' +
      '<path class="sk-line" d="M40 100 Q 70 20 120 60 Q 170 100 200 50 Q 230 10 270 46 Q 310 82 330 30"/>' +
      '<circle class="sk-hull" cx="40" cy="100" r="3"/><circle class="sk-hull" cx="200" cy="50" r="3"/><circle class="sk-hull" cx="330" cy="30" r="3"/>' +
      '<text x="30" y="114" class="sk-lbl">requirements</text>' +
      '<text x="180" y="114" class="sk-lbl">iteration</text>' +
      '<text x="300" y="114" class="sk-lbl">convergence</text>' +
      "</svg></div>";
  }
  return '<div class="quiz-sketch"><svg viewBox="0 0 360 130" role="img" aria-label="Principal dimensions reference drawing">' +
    '<path class="sk-water" d="' + wavePathD(96, 4) + '"/>' +
    '<path class="sk-hull" d="M50 96 L74 58 H286 L310 96 Z"/>' +
    '<path class="sk-line" d="M74 58 H286 M150 58 V96"/>' +
    '<path class="sk-line" d="M50 40 H310" stroke-dasharray="4 4"/>' +
    '<text x="180" y="34" class="sk-lbl" text-anchor="middle">L</text>' +
    '<text x="180" y="112" class="sk-lbl" text-anchor="middle">B (into the page)</text>' +
    '<text x="322" y="84" class="sk-lbl">T</text>' +
    '<path class="sk-line" d="M318 58 V96"/>' +
    "</svg></div>";
}

function updateSketch(i, value) {
  const q = QUIZ[i];
  if (!q || !q.a) return;
  const ratio = isNaN(value) ? 1 : value / q.a;
  const r = Math.max(0.15, Math.min(2.4, ratio));
  const water = document.getElementById("skwl" + i);
  if (water) water.setAttribute("d", wavePathD(104 - (r - 1) * 26, 4 + Math.abs(r - 1) * 9));
  const val = document.getElementById("skval" + i);
  if (val) val.textContent = isNaN(value) ? "—" : String(value);
  const prop = document.getElementById("skprop" + i);
  if (prop) prop.setAttribute("transform", "rotate(" + Math.round(Math.min(360, r * 140)) + " 318 88)");
}

/* ============================================================
   18) Why each objective answer is right or wrong
   Used by the correction list at the end of the assessment.
   ============================================================ */
const QUIZ_WHY = {
  0: "Displacement mass equals density times displaced volume, Δ = ρ∇. The other forms invert the relationship or bring gravity in where it cancels, which is the classic slip when mass and weight are confused.",
  1: "Cb compares the immersed volume with the box L × B × T, so Cb = ∇ / (L × B × T). A value above 1 is impossible, which is a quick way to catch an inverted formula.",
  2: "The Froude number is speed divided by the square root of g times length, Fn = V / √(gL). It compares the ship speed with the speed of the waves the hull creates.",
  3: "The spiral starts from requirements, because everything after it exists to satisfy them. Starting from structure, cost or propulsion means designing something before knowing what it is for.",
  4: "The sea margin is added once, after the efficiency chain, to the brake power, giving service power. Putting it inside an efficiency double-counts it and hides it from the engine selection.",
  5: "Effective power is resistance times speed, PE = RT × V, with RT in kN and V in m/s to get kW. Dividing instead of multiplying gives a number with no physical meaning.",
  6: "GM is a stability quantity, not a principal dimension. The principal dimensions are length, breadth, draught and depth; GM is derived from the hull form and the loading.",
  7: "At any loading condition the displacement equals lightship plus deadweight, Δ = LWT + DWT. Deadweight already contains the payload, so subtracting it double-counts.",
  8: "True. A block coefficient taken from statistics or a reference ship is an approximation, and treating it as exact makes every downstream number look more certain than it is.",
  9: "False. An efficiency is a ratio between two powers in the chain; a margin is an addition after the chain. Placing the margin inside an efficiency applies it to one link only and understates the engine rating.",
  10: "False. A volume check only shows that the approximate volume is sufficient. It says nothing about usable space, access, subdivision, trim or the actual arrangement of cargo.",
  11: "False. GM describes initial transverse stability only. Righting-arm curves, free surface, loading condition and damage cases are all needed before a stability judgement can be made.",
  12: "True. The spiral is a model of how design converges through repeated passes; the project schedule is a different document with dates and deliverables.",
  13: "True. Equal Froude numbers give similar wave patterns, which is exactly the similarity that wave resistance scaling relies on. Friction is handled separately because it does not follow the same law.",
  14: "False. A stable displacement can coexist with violated constraints: the weight may balance while the arrangement, stability or power no longer work. Convergence means every governing constraint is met.",
  15: "False. Length, area and volume scale as λ, λ² and λ³, but thicknesses, stresses, machinery and outfit do not, and minimum rule scantlings do not scale at all.",
  16: "Displacement is the mass of water the hull pushes aside, equal to the ship's mass when floating. The other definitions describe deadweight, lightship or a coefficient.",
  17: "Deadweight is everything the ship can carry: cargo, fuel, fresh water, stores, crew and their effects. It is the variable part of the displacement, not the whole of it.",
  18: "Lightship is the empty ship: steel, outfit, machinery and fixed equipment, with no variable loads. It is the base that deadweight is added to.",
  19: "The block coefficient is the ratio of the immersed volume to the bounding box L × B × T. It measures how full the underwater body is.",
  20: "The Froude number links speed to length and therefore to wave making. It is a similarity number used for scaling and for judging which resistance regime a ship is in.",
  21: "The sea margin is a power addition applied after the efficiency chain, to cover weather, fouling and added resistance in service.",
  22: "MCR is the maximum continuous rating the engine must be able to deliver in service, obtained from the service power divided by the engine load factor.",
  23: "The design spiral is a conceptual model of repeated passes through the disciplines until the design converges. It is not a lines plan, a schedule or a curve.",
  24: "The general arrangement is the distribution of spaces, tanks and equipment through the ship, with the access routes between them.",
  25: "Convergence means the iterations are stable and every constraint and requirement is satisfied within tolerance, not merely that one number stopped changing.",
  26: "PE = 300 kN × (14 × 0.514444) m/s ≈ 2160.7 kW. The common error is using knots directly with kN, which mixes units and gives a meaningless result.",
  27: "Fn = (14 × 0.514444) / √(9.81 × 150) ≈ 0.188. Using knots without converting to m/s inflates the answer by about a factor of two.",
  28: "∇ = 150 × 25 × 9.5 × 0.6404 ≈ 22 814 m³ and Δ = 1.025 × 22 814 ≈ 23 385 t. Forgetting the density gives the volume instead of the mass.",
  29: "PD = PE / ηD = 2160.7 / 0.65 ≈ 3324 kW. Multiplying by the efficiency instead of dividing is the usual error, and it makes the propeller look more efficient than it is.",
  30: "Pservice = PB × (1 + 0.15) = 3391.9 × 1.15 ≈ 3900.7 kW. Subtracting the margin, or applying it to PE, gives a power that will be short at sea.",
  31: "MCR = Pservice / 0.85 ≈ 4589 kW. Dividing by the load factor is right because the engine must be able to deliver the service power while loaded to only 85% of its rating."
};

/* ============================================================
   14) Waves along the bottom of the hero
   ============================================================ */
let heroWavesStarted = false;
function startHeroWaves() {
  if (heroWavesStarted) return;
  heroWavesStarted = true;
  const canvas = document.getElementById("waves");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    canvas.width = canvas.clientWidth * (window.devicePixelRatio || 1);
    canvas.height = 180 * (window.devicePixelRatio || 1);
  }
  resize();
  window.addEventListener("resize", resize);

  const dpr = window.devicePixelRatio || 1;
  const layers = [
    { amp: 14, len: 0.008, speed: 0.35, color: "rgba(40, 120, 184, 0.28)", y: 0.45 },
    { amp: 18, len: 0.005, speed: 0.55, color: "rgba(139, 92, 246, 0.22)", y: 0.6 },
    { amp: 22, len: 0.0035, speed: 0.8, color: "rgba(10, 17, 32, 0.85)", y: 0.78 }
  ];

  let t = 0;
  function frame() {
    t += reduced ? 0 : 0.016;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    layers.forEach(L => {
      ctx.beginPath();
      const baseY = canvas.height * L.y;
      for (let x = 0; x <= canvas.width; x += 4) {
        const y = baseY + Math.sin(x * L.len / dpr + t * L.speed * 2) * L.amp * dpr
          + Math.sin(x * L.len * 0.5 / dpr + t * L.speed) * L.amp * 0.4 * dpr;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.lineTo(canvas.width, canvas.height);
      ctx.lineTo(0, canvas.height);
      ctx.closePath();
      ctx.fillStyle = L.color;
      ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  frame();
}