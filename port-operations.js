/* =====================================================================
   MARITERRA | FIELD 19 | Port Operations | port-operations.js
   Sections: NAV, INTRO (swappable), RAIN, UNITS data, ICONS, page logic, EXAM, MARINA (any language)
   ===================================================================== */

// ===== NAV (same shape as Card 17/18 CARD_NAV) =====
const CARD_NAV = {
  home: { label: "Home", href: "index.html" },
  sections: [{ label: "Academics", href: "academics.html" }],
  prev: { label: "Card 18", href: "cargo-handling-stowage.html" },
  next: null // TBD: set { label: "Card 20", href: "..." } when the next card exists
};
const HERO_IMAGE = "images/c19_hero.png";
const IMG_DIR = "images/";

// ===== INTRO (swappable: only touches #intro; replace the INTRO BLOCK in the html and keep this function) =====
document.querySelectorAll("#introSvg .draw path").forEach(p => p.setAttribute("pathLength", "1"));
function endIntro() {
  const el = document.getElementById("intro");
  if (!el || el.classList.contains("done")) return;
  el.classList.add("done");
  document.getElementById("app").hidden = false;
  document.body.classList.add("ready");
  setTimeout(() => el.remove(), 900);
}
document.getElementById("skipIntro").addEventListener("click", endIntro);
if (!location.search.includes("hold")) setTimeout(endIntro, 6600);

// ===== RAIN over the ocean (canvas; still image only if the visitor prefers reduced motion) =====
(function () {
  const cv = document.getElementById("rain");
  if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d");
  let w = 0, h = 0, drops = [];
  function size() {
    w = cv.width = window.innerWidth; h = cv.height = window.innerHeight;
    const n = Math.min(260, Math.round(w * h / 9000));
    drops = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, l: 10 + Math.random() * 16, v: 9 + Math.random() * 9 }));
  }
  size(); window.addEventListener("resize", size);
  function frame() {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(190,225,255,.38)"; ctx.lineWidth = 1; ctx.beginPath();
    drops.forEach(d => {
      ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * 0.18, d.y + d.l);
      d.y += d.v; d.x -= d.v * 0.18;
      if (d.y > h) { d.y = -20; d.x = Math.random() * (w + 80); }
    });
    ctx.stroke();
    requestAnimationFrame(frame);
  }
  frame();
})();

// ===== NAV render =====
(function () {
  const n = document.getElementById("cardNav");
  const add = (o) => { if (!o) return; const a = document.createElement("a"); a.href = o.href; a.textContent = o.label; n.appendChild(a); };
  add(CARD_NAV.home); CARD_NAV.sections.forEach(add);
  if (CARD_NAV.prev) add({ label: "\u2190 " + CARD_NAV.prev.label, href: CARD_NAV.prev.href });
  if (CARD_NAV.next) add({ label: CARD_NAV.next.label + " \u2192", href: CARD_NAV.next.href });
})();

// ===== UNITS (14 units, sourced; each has a detailed explanation, sections, mistakes, images and sources) =====
const UNITS = [
{
  id: 1, t: "Ports and Their Role", ico: "anchor",
  brief: "What a port is, the sea-land interface, and the main types of port.",
  def: "A port is the place where sea transport meets land transport. Ships arrive, cargo and passengers change mode, and goods move on by road, rail, pipeline or barge. A port is both a transport node and a business and logistics centre for its region.",
  explain: "Think of a port as an interface with two sides. The sea side is the approach channel, anchorage, turning basin and berths where ships are handled. The land side is the quay apron, storage areas, gates and the road, rail and pipeline links that carry cargo inland. Almost everything a port does is about making the change from one mode to the other fast, safe and cheap. Ports differ by what they handle: container ports, bulk ports, oil and gas ports, ro-ro and passenger ports, fishing ports, naval ports and multipurpose ports. They also differ by function: a gateway port serves its own hinterland, a transhipment hub moves boxes between ships, and a feeder port connects smaller routes to a hub. The size of a port is not only its water depth: what counts is how well the whole chain from berth to hinterland flows.",
  sections: [
    { h: "The sea-land interface", items: [
      "Sea side: approach channel, pilot boarding area, anchorage, turning basin, breakwaters and berths.",
      "Land side: quay apron, yards and warehouses, gates, and road, rail, pipeline and inland waterway connections.",
      "The port is the point where cargo changes mode, so delays here slow the whole supply chain." ] },
    { h: "Types of port by cargo", items: [
      "Container ports, dry bulk ports, liquid bulk (oil, chemical, gas) ports, general cargo and ro-ro ports, passenger and cruise ports.",
      "Multipurpose ports handle several cargo types on flexible berths.",
      "Each type needs its own equipment, storage and safety rules." ] },
    { h: "Types of port by function", items: [
      "Gateway ports serve cargo to and from their own hinterland.",
      "Transhipment hubs move cargo from one ship to another and depend on connectivity more than on local cargo.",
      "Feeder and regional ports link smaller routes to the hubs." ] }
  ],
  mistakes: [
    "Thinking of a port only as a quay with cranes, and forgetting the channel, anchorage and hinterland links.",
    "Judging a port by water depth alone and ignoring its yard, gate and inland connections.",
    "Mixing up the type of port (by cargo) with its function (gateway or hub)."
  ],
  images: [
    { f: "c19_u1_1-port-sea-land-interface", cap: "The port as the sea-land interface", d: "This figure shows the port as the meeting point of two systems. On the sea side are the approach channel, anchorage and berth. On the land side are the yard, gate and the road, rail and pipeline links. Cargo and passengers change mode in the middle. The point is that port performance depends on both sides working together." },
    { f: "c19_u1_2-port-types", cap: "Main types of port", d: "This figure compares the main kinds of port by the cargo they handle: container, dry bulk, liquid bulk, general cargo and ro-ro, and passenger. Each type needs its own berth design, equipment and safety rules, which the next units explain one by one." }
  ],
  src: [
    ["World Bank: Port Reform Toolkit", "https://www.worldbank.org/en/topic/transport/publication/port-reform-toolkit"],
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"]
  ]
},
{
  id: 2, t: "Port Governance and Management Models", ico: "scales",
  brief: "Who owns and runs a port: service, tool, landlord and private models.",
  def: "Port governance describes who owns the land and infrastructure, who owns the equipment, who employs the labour and who runs the operations. The World Bank Port Reform Toolkit groups the main answers into four models: service port, tool port, landlord port and private port.",
  explain: "In a service port the public port authority owns the land, the quay and the equipment, employs the dock labour and provides every service itself. In a tool port the authority still owns the infrastructure and the equipment (the tools), but private operators use them and the labour is private. In a landlord port, which is the most common model in large ports, the public authority owns the land and quay and leases them to private terminal operators, who bring their own equipment (superstructure) and labour. In a private port, land and operations are both private. The landlord authority normally keeps the regulatory role, the nautical services (pilotage, VTS), planning and the safety and environmental duties, while terminals compete on service. Concession agreements set out the term, fees and performance duties. The best model depends on the country, the market and the law, and no model is correct for every port.",
  sections: [
    { h: "The four models", items: [
      "Service port: public infrastructure, public superstructure, public labour, public operation.",
      "Tool port: public infrastructure and equipment, private labour and operators.",
      "Landlord port: public land and quay, private superstructure and labour through leases or concessions.",
      "Private port: land, equipment, labour and operation are all private." ] },
    { h: "What the port authority does", items: [
      "Landlord role: owns and leases land, plans the port and sets the long-term development.",
      "Regulator role: safety, security, environmental rules and fair access for operators.",
      "Operator role: only where it runs services itself, as in service and tool ports." ] },
    { h: "Concessions", items: [
      "A concession gives a private operator the right to run a terminal for a fixed term under fixed conditions.",
      "Typical terms cover rent, performance targets, investment duties and what happens at the end of the term.",
      "Competition between terminals in the same port is usually the aim of the landlord model." ] }
  ],
  mistakes: [
    "Calling every port with private companies a private port. A landlord port still has a public owner.",
    "Forgetting that the authority keeps the regulatory and nautical duties even when terminals are private.",
    "Treating one model as always better. The result depends on the market, the contracts and the rules."
  ],
  images: [
    { f: "c19_u2_1-port-ownership-models", cap: "Port ownership and management models", d: "This table figure compares the four models (service, tool, landlord, private) by who owns the infrastructure, who owns the equipment, who provides the labour and who runs the operations. It follows the World Bank Port Reform Toolkit classification." },
    { f: "c19_u2_2-port-authority-roles", cap: "Roles of a port authority", d: "This figure shows the main roles of a port authority: landlord, regulator and, in some models, operator. It also links them to the nautical services and planning duties that stay with the authority." }
  ],
  src: [
    ["World Bank: Port Reform Toolkit", "https://www.worldbank.org/en/topic/transport/publication/port-reform-toolkit"],
    ["World Bank Port Reform Toolkit, Module 3: Port Administration Models (PDF)", "https://ppiaf.org/sites/ppiaf.org/files/documents/toolkits/Portoolkit/Toolkit/pdf/modules/03_TOOLKIT_Module3.pdf"]
  ]
},
{
  id: 3, t: "Port Layout, Berths and Quay Structures", ico: "quay",
  brief: "Channel, basin, berth and quay: how the water and land areas are laid out.",
  def: "A port layout joins the water areas (approach channel, anchorage, turning basin, berth pockets) to the land areas (apron, yard, storage, gate). A berth is the place where a ship lies alongside, and the quay is the structure that supports it.",
  explain: "A ship first meets the entrance and breakwaters, which give shelter from waves. Inside, the approach channel and turning basin give room to manoeuvre. The channel depth must suit the deepest ship using the port, including the tide, and the bottom has to be kept clear by dredging. Alongside, the berth has a quay wall, a front apron where cranes and vehicles work, and a back area for storage. Quays come in several structural types. A gravity quay (block or caisson) holds the soil back with its own weight. A sheet-pile quay uses steel piles, often anchored back. A piled deck (open piled jetty) lets water flow under a deck carried on piles, which suits deep water and soft soil. A dolphin berth uses isolated structures for mooring and berthing, often for tankers and bulk. The quay needs fenders and bollards, and its design load must match the cranes and cargo it will carry.",
  sections: [
    { h: "Water areas", items: [
      "Entrance and breakwater: shelter from waves and swell.",
      "Approach channel and turning basin: depth and width for the largest design ship; maintained by dredging.",
      "Anchorage: waiting area for ships before a berth is free." ] },
    { h: "Land areas", items: [
      "Apron: the working strip behind the quay edge for cranes, rails and vehicles.",
      "Yard and storage: containers, open storage, sheds and tanks.",
      "Gate and inland links: where cargo enters or leaves the port." ] },
    { h: "Quay types", items: [
      "Gravity wall (blocks or caissons): resists the soil by its own weight.",
      "Sheet-pile wall: steel piles, usually with an anchor or tie rod.",
      "Piled deck or jetty: deck on piles, open below. Dolphins are isolated structures for berthing and mooring." ] }
  ],
  mistakes: [
    "Confusing the berth (the place) with the quay (the structure).",
    "Sizing the channel only for today's ships and ignoring tide, siltation and future ship sizes.",
    "Forgetting that the quay deck load must fit the cranes and cargo it will carry."
  ],
  images: [
    { f: "c19_u3_1-port-layout-plan", cap: "Port layout plan", d: "This plan view shows the water side and the land side of a port: entrance and breakwater, approach channel, turning basin, berths, apron, yard and gate. It helps you follow the route of a ship from the sea to the berth, and of cargo from the berth to the gate." },
    { f: "c19_u3_2-quay-structures", cap: "Quay structures", d: "This figure compares the main quay structures in cross-section: gravity wall, sheet-pile wall and piled deck. Each carries the soil and the crane loads in a different way, and each suits different ground and water depth." }
  ],
  src: [
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"],
    ["PIANC: Fender Guidelines 2024 (marine structure interface)", "https://www.pianc.org/publication/pianc-fender-guidelines-2024/"]
  ]
},
{
  id: 4, t: "Vessel Arrival: VTS, Pilotage and Towage", ico: "radar",
  brief: "From the first call to the berth: traffic service, pilot and tugs.",
  def: "A ship arriving in port is guided in stages. A vessel traffic service (VTS) monitors and advises traffic, a pilot with local knowledge conducts the ship in the channel and to the berth, and tugs give the extra force needed to turn, stop and push the ship alongside.",
  explain: "Before arrival the ship sends its notice of arrival through the agent, and the port plans a berth and a time. As the ship reaches the VTS area it reports by radio. VTS is a shore-side service that ranges from information messages to full management of traffic. Under SOLAS regulation V/12, governments may establish VTS where the traffic or the risk justifies it, and the IMO Guidelines for VTS (resolution A.1158(32)) set out the services. The pilot boards from a pilot boat or helicopter using a pilot ladder or transfer arrangement, which SOLAS regulation V/23 regulates. The pilot advises the master and conducts the manoeuvre, but the master stays in command and responsible for the ship. The pilot and the master exchange information on draft, speed, engine and steering. Tugs then join, using lines or push-pull on the hull. The number and power of the tugs depend on ship size, wind, current and berth. Pilotage standards are set by national authorities, with IMO resolution A.960(23) giving recommendations on training and operating procedures.",
  sections: [
    { h: "Arrival sequence", items: [
      "Notice of arrival and berth planning, then the VTS report on entering the area.",
      "Pilot boards, master and pilot exchange information, ship proceeds through the channel.",
      "Tugs connect, the ship turns and berths, lines go ashore, and the gangway or cargo gear is rigged." ] },
    { h: "VTS", items: [
      "SOLAS V/12: governments may establish VTS where traffic volume or risk justifies it.",
      "Services range from information to traffic organisation and navigational assistance.",
      "The ship keeps watch on the VTS channel and follows VTS instructions or advice as the local rules require." ] },
    { h: "Pilotage and towage", items: [
      "The pilot gives local knowledge and communicates with shore and tugs. The master keeps command.",
      "Pilot transfer arrangements must be safe: see SOLAS V/23.",
      "Tug choice depends on ship size, wind, current and berth. Bollard pull and manoeuvring mode are key figures." ] }
  ],
  mistakes: [
    "Believing the pilot takes over the master's responsibility. The master stays in command.",
    "Skipping the master-pilot information exchange before the manoeuvre starts.",
    "Choosing tugs by ship length only and ignoring wind, current and berth limits."
  ],
  images: [
    { f: "c19_u4_1-vessel-arrival-sequence", cap: "Vessel arrival sequence", d: "This figure shows the steps of an arrival in order: notice of arrival, VTS report, pilot boarding, the channel passage, tug connection and berthing. It shows that each step hands the ship to the next service in a planned order." },
    { f: "c19_u4_2-tug-assistance", cap: "Tug assistance", d: "This figure shows tugs helping a ship to turn, stop and push alongside. Tug force, positioning and the communication between pilot, master and tug masters are what keep the manoeuvre under control." }
  ],
  src: [
    ["IMO: Vessel Traffic Services", "https://www.imo.org/en/ourwork/safety/pages/vesseltrafficservices.aspx"],
    ["IMO Resolution A.1158(32): Guidelines for Vessel Traffic Services", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1158%2832%29.pdf"],
    ["IMO: Pilotage", "https://www.imo.org/en/ourwork/safety/pages/pilotage.aspx"],
    ["IMO Resolution A.960(23) (IMPA copy)", "https://www.impahq.org/sites/default/files/2021-04/A960%20English%20version.pdf"]
  ]
},
{
  id: 5, t: "Mooring, Berthing and Fenders", ico: "rope",
  brief: "Holding the ship at the berth: lines, bollards, fenders and safe working.",
  def: "Berthing is bringing the ship alongside, and mooring is holding her there with lines. The mooring pattern, the fenders and the fittings together must keep the ship in place against wind, current, passing ships and cargo work.",
  explain: "A ship lies alongside with several types of line, each with its own job. Head lines and stern lines lead far out from the ship and stop her moving astern and ahead. Forward and aft springs run nearly parallel to the hull. The forward spring stops the ship moving ahead and the aft spring stops her moving astern along the quay. Breast lines lead nearly at right angles and hold the bow and stern to the quay. The lines should be balanced, of the same type and condition, and share the load. Fenders sit between the hull and the quay and absorb the berthing energy, spreading it into a force the hull and the structure can take. Fender choice depends on ship size, the berthing speed and the quay. OCIMF's Mooring Equipment Guidelines (MEG4) look at the mooring system as a whole, from the ship's fittings and lines to the lines' strength and care. Mooring is one of the most dangerous jobs on deck: lines under tension can snap back, so crews must stay out of the snap-back zone.",
  sections: [
    { h: "Mooring lines", items: [
      "Head and stern lines: long lines at the ends of the ship, which resist movement along the quay.",
      "Springs: run roughly parallel to the hull, forward and aft, and stop the ship moving ahead and astern.",
      "Breast lines: lead nearly at right angles to the quay and hold the bow and stern in." ] },
    { h: "Fenders and fittings", items: [
      "Fenders absorb the berthing energy and keep the hull away from the quay.",
      "Bollards, bitts, fairleads and winches must be of the right strength and condition.",
      "Lines of different type and stretch should not be mixed in the same direction." ] },
    { h: "Safe mooring", items: [
      "Keep people out of the snap-back zone, and never stand in a bight of the line.",
      "Check and tend lines as tide, draught and wind change.",
      "Follow the ship's mooring plan and the manufacturer's care guidance, and replace worn lines." ] }
  ],
  mistakes: [
    "Mixing steel wires and synthetic lines in the same service so that they do not share the load.",
    "Forgetting to tend the lines when the tide or draught changes.",
    "Standing in the line's bight or snap-back zone."
  ],
  images: [
    { f: "c19_u5_1-mooring-layout", cap: "Mooring layout", d: "This plan shows the mooring lines of a ship alongside. Head lines stop movement astern, stern lines stop movement ahead, the forward spring stops ahead movement, the aft spring stops astern movement, and breast lines hold the bow and stern to the quay." },
    { f: "c19_u5_2-fenders-and-fittings", cap: "Fenders and fittings", d: "This figure shows a fender between hull and quay, with the bollard and fairlead used for mooring. The fender absorbs the berthing energy, and the fittings carry the line loads into the structure." }
  ],
  src: [
    ["OCIMF: Mooring Equipment Guidelines (MEG4)", "https://www.ocimf.org/publications/books/mooring-equipment-guidelines-meg4"],
    ["PIANC: Fender Guidelines 2024", "https://www.pianc.org/publication/pianc-fender-guidelines-2024/"]
  ]
},
{
  id: 6, t: "Container Terminal Operations", ico: "boxes",
  brief: "Quay cranes, yard blocks, horizontal transport and the flow of a box.",
  def: "A container terminal receives, stores and moves containers between ships and the land side. Quay cranes load and discharge the ship, the yard stores the boxes in stacks, and transfer vehicles link them. Each box has a plan, a place and a record.",
  explain: "At the quay, ship-to-shore (STS) cranes lift containers between the ship and the apron. Horizontal transport vehicles (terminal tractors with trailers, straddle carriers or automated vehicles) carry the boxes between the quay and the yard. In the yard, boxes are stacked in blocks of bays, rows and tiers, and stack cranes (rubber-tyred or rail-mounted) place and recover them. The terminal operating system (TOS) plans the work: it decides where each box goes in the yard, in which order the cranes work, and how the ship's stowage plan is met. Export boxes arrive at the gate, are checked, and wait in the yard until the ship is ready. Import boxes are discharged, stacked, and leave by truck, rail or barge after customs and release. Transhipment boxes go from ship to ship through the yard. Reefer and dangerous goods boxes use special yard areas. The system works only when the quay, yard and gate are balanced: a fast crane is wasted if the yard is full.",
  sections: [
    { h: "Container flow", items: [
      "Import: ship, quay crane, horizontal transport, yard stack, gate out by truck, rail or barge.",
      "Export: gate in, yard stack, horizontal transport, quay crane, ship.",
      "Transhipment: ship to yard to ship, with no gate involved." ] },
    { h: "Yard layout", items: [
      "Containers are stacked in blocks addressed by bay, row and tier (and stack).",
      "Separate areas for reefers (with power points), dangerous goods and empties.",
      "Yard planning aims to cut the number of unproductive re-handling moves." ] },
    { h: "The planning systems", items: [
      "The terminal operating system plans the berth, the yard and the equipment.",
      "The stowage plan comes from the ship's planner. The terminal and ship must agree on it.",
      "Accurate data on weight, type and dangerous goods is needed before the box is planned." ] }
  ],
  mistakes: [
    "Focusing on crane speed and forgetting that yard and gate capacity limit the whole flow.",
    "Stacking boxes without planning, which creates re-handling moves later.",
    "Planning a box without checking its weight and type."
  ],
  images: [
    { f: "c19_u6_1-container-terminal-flow", cap: "Container terminal flow", d: "This figure follows a container through the terminal: ship, quay crane, horizontal transport, yard and gate. It also shows the transhipment path that stays inside the terminal. Each handover is a place where time can be lost." },
    { f: "c19_u6_2-yard-block-layout", cap: "Yard block layout", d: "This figure shows how a yard block is addressed: bay, row, tier and stack. A box location is written with these coordinates so the system and the crane driver can find it again." }
  ],
  src: [
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"],
    ["World Bank: Port Reform Toolkit", "https://www.worldbank.org/en/topic/transport/publication/port-reform-toolkit"]
  ]
},
{
  id: 7, t: "Bulk and Liquid Terminals", ico: "tank",
  brief: "Dry bulk and liquid terminals: loaders, unloaders, pipelines, tanks and safety.",
  def: "Bulk terminals handle cargo that is loose and unpacked. Dry bulk (grain, coal, ore) moves by conveyors, grabs, loaders and unloaders. Liquid bulk (oil, chemicals, gas) moves through loading arms or hoses and pipelines to shore tanks.",
  explain: "A dry bulk terminal stores cargo in open stockpiles or silos. Ship loaders (often on a conveyor) fill the holds, and grab cranes or continuous unloaders discharge them. Dust control, spillage control and protection of cargo from rain are key tasks. A liquid terminal connects the ship's manifold to shore tanks by loading arms or hoses and pipelines. Pumping rates, tank levels and valve line-ups are controlled and monitored, and the ship and the terminal agree on the plan before transfer starts. Typical safety measures are emergency shutdown, fire protection, earthing, and gas detection. Ship-shore safety is organised through a safety checklist and agreed communications. Terminals for liquefied gas add cryogenic or pressure systems. Environmental protection is important: oil spill response gear, drip trays and reception facilities must be ready. Cargo measurement at the terminal, such as shore tank gauging, forms the basis of the cargo quantity records.",
  sections: [
    { h: "Dry bulk terminals", items: [
      "Stockpiles or silos, conveyors, ship loaders, grabs and continuous unloaders.",
      "Dust, spillage and moisture are the main handling problems.",
      "Different cargoes are kept apart to avoid contamination." ] },
    { h: "Liquid bulk terminals", items: [
      "Ship manifold connected to shore tanks by loading arms or hoses and pipelines.",
      "Valve line-ups, pumping rates and tank levels are monitored throughout.",
      "Emergency shutdown and fire protection are standard." ] },
    { h: "Safe transfer", items: [
      "Ship and shore agree on the transfer plan and the communications before starting.",
      "Earthing, gas detection and a ship-shore safety checklist are standard practice.",
      "Spill response equipment and reception facilities must be ready." ] }
  ],
  mistakes: [
    "Starting a liquid transfer before ship and shore have agreed on the plan and the stop signal.",
    "Ignoring dust and spillage controls at dry bulk terminals.",
    "Mixing cargoes or leaving residues that contaminate the next cargo."
  ],
  images: [
    { f: "c19_u7_1-dry-bulk-terminal", cap: "Dry bulk terminal", d: "This figure shows a dry bulk terminal: stockpile, conveyor, ship loader and grab unloader. Cargo moves from the stockpile by conveyor to the loader and into the hold, and discharge works in reverse." },
    { f: "c19_u7_2-liquid-bulk-terminal", cap: "Liquid bulk terminal", d: "This figure shows the path of liquid cargo from the ship manifold through the loading arm and pipeline to the shore tank, with the safety systems such as emergency shutdown and fire protection." }
  ],
  src: [
    ["IMO: MARPOL Annex V and port reception facilities", "https://www.imo.org/en/ourwork/environment/pages/port-reception-facilities.aspx"],
    ["OCIMF: Mooring Equipment Guidelines (MEG4)", "https://www.ocimf.org/publications/books/mooring-equipment-guidelines-meg4"]
  ]
},
{
  id: 8, t: "General Cargo, Ro-Ro and Multipurpose Berths", ico: "ramp",
  brief: "Breakbulk, wheeled cargo and flexible berths: layout and handling.",
  def: "General cargo (breakbulk) is cargo in bags, pallets, steel, timber or project units. Ro-ro cargo rolls on and off on wheels. Multipurpose berths are designed to handle several of these cargoes with flexible equipment and open storage.",
  explain: "At a general cargo berth, mobile cranes or the ship's own gear lift the cargo, which is then moved by forklift or trailer to sheds or open storage. Heavy and project cargo need lift planning, a check of the quay load and special rigging. A ro-ro terminal has a ramp or linkspan at the berth, and ships use a bow, stern or side ramp. Cars, trucks and trailers drive on and off, and the yard is organised in lanes for staging. Ro-ro needs a large flat parking area, good traffic flow, and rules for fire safety and the lashing of vehicles. A multipurpose berth can switch between containers, breakbulk and project cargo, and so needs a strong deck, flexible cranes and a large open yard. Its weakness is that a general-purpose berth is rarely as productive as a specialised one, so the port balances flexibility with throughput.",
  sections: [
    { h: "General cargo", items: [
      "Bags, pallets, steel, timber and project cargo, lifted by ship's gear or mobile cranes.",
      "Sheds and open storage, with forklifts and trailers for transport.",
      "Heavy lifts need a lift plan, a quay load check and the right rigging." ] },
    { h: "Ro-ro", items: [
      "Ramp or linkspan at the berth, and bow, stern or side ramps on the ship.",
      "Vehicles are driven on and off, using lanes and staging areas.",
      "Needs large flat areas, controlled traffic flow and fire safety measures." ] },
    { h: "Multipurpose berths", items: [
      "Flexible cranes, strong deck and large open yard.",
      "Can serve containers, breakbulk and project cargo.",
      "Flexibility often means lower productivity than a specialised terminal." ] }
  ],
  mistakes: [
    "Lifting heavy cargo without checking the quay load and the crane capacity.",
    "Planning a ro-ro yard without space for staging and traffic flow.",
    "Expecting a multipurpose berth to match the output of a specialised terminal."
  ],
  images: [
    { f: "c19_u8_1-roro-terminal-layout", cap: "Ro-ro terminal layout", d: "This figure shows a ro-ro terminal: ship ramp, linkspan, marshalling lanes, parking area and gate. Vehicles follow a one-way flow so loading and discharge do not block each other." },
    { f: "c19_u8_2-multipurpose-berth", cap: "Multipurpose berth", d: "This figure shows a multipurpose berth with a mobile crane, containers, breakbulk cargo and open storage. It shows how one quay can serve several cargo types using flexible equipment." }
  ],
  src: [
    ["World Bank: Port Reform Toolkit", "https://www.worldbank.org/en/topic/transport/publication/port-reform-toolkit"],
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"]
  ]
},
{
  id: 9, t: "Terminal Equipment and Automation", ico: "crane",
  brief: "Cranes, yard machines and the levels of terminal automation.",
  def: "Terminal equipment is the machinery that moves cargo: quay cranes, mobile harbour cranes, yard cranes, straddle carriers, reach stackers, forklifts and terminal tractors. Automation adds software and sensors so that some or all of these machines run with little human control.",
  explain: "Quay cranes (STS) work from the apron and reach across the ship. Mobile harbour cranes are flexible and used for mixed cargo. In the yard, rubber-tyred gantry (RTG) and rail-mounted gantry (RMG) cranes stack containers, while straddle carriers carry and stack, and reach stackers and forklifts serve smaller yards. Terminal tractors pull trailers. Automation can be introduced in steps. Remote-controlled cranes move the operator to a control room. Automated stacking cranes run the yard blocks automatically. Automated guided vehicles (AGVs) carry boxes without drivers. Software ties these layers together: the terminal operating system plans, and the equipment control system executes. Automation needs a stable network, accurate positioning, strong cyber security and good maintenance. Its advantages are more consistent work and safer operation in the yard, but it needs a high investment and a clear plan for the workforce and for system failure.",
  sections: [
    { h: "Main equipment", items: [
      "Quay side: ship-to-shore cranes and mobile harbour cranes.",
      "Yard: RTG and RMG cranes, straddle carriers, reach stackers and forklifts.",
      "Transport: terminal tractors and trailers, or automated vehicles." ] },
    { h: "Automation levels", items: [
      "Remote control of cranes from an operations room.",
      "Automated stacking cranes in the yard blocks.",
      "Automated vehicles between quay and yard, all planned by the TOS." ] },
    { h: "Requirements", items: [
      "Reliable data network, accurate positioning, and cyber security.",
      "Planned maintenance and a fallback plan for system failure.",
      "Training and workforce planning for the change." ] }
  ],
  mistakes: [
    "Treating automation as only buying machines and forgetting software, data and maintenance.",
    "Ignoring cyber security on terminal networks.",
    "Automating the quay without balancing the yard and gate."
  ],
  images: [
    { f: "c19_u9_1-terminal-equipment", cap: "Terminal equipment", d: "This figure shows the main terminal machines in one picture: quay crane, mobile harbour crane, yard gantry crane, straddle carrier, reach stacker and terminal tractor, each placed where it works." },
    { f: "c19_u9_2-automation-layers", cap: "Layers of automation", d: "This figure shows automation as layers: the terminal operating system on top, the equipment control system below, and the machines and sensors at the bottom. Data flows up, and instructions flow down." }
  ],
  src: [
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"],
    ["World Bank: Port Reform Toolkit", "https://www.worldbank.org/en/topic/transport/publication/port-reform-toolkit"]
  ]
},
{
  id: 10, t: "Gate, Yard and Hinterland Connections", ico: "gate",
  brief: "How cargo enters and leaves the port: gate, yard, road, rail and barge.",
  def: "The gate controls who and what enters or leaves the port, and the hinterland connections (road, rail, inland waterway and pipeline) carry cargo to and from its final destination. They are often the limit on port capacity.",
  explain: "At the gate, a truck is identified, its booking and documents are checked, the container or cargo is inspected, and it is directed to a yard position. Pre-booking and appointment systems spread the arrivals through the day, so queues at the gate are shorter. Optical character recognition and electronic documents speed up the process. Behind the gate, the yard stores cargo until the next transport is ready. Rail brings large volumes on a fixed schedule with a low unit cost and low emissions for long distances, and needs on-dock or near-dock rail yards. Inland waterways (barges) are used where rivers and canals exist. Roads offer door-to-door flexibility but create congestion and emissions at the port and in the city. A port that grows its quay but not its gate and inland links will simply move its queue from the sea to the road.",
  sections: [
    { h: "The gate process", items: [
      "Identification of the truck and driver, check of booking and documents.",
      "Inspection and weighing of the cargo, then direction to the yard position.",
      "Appointment systems and electronic documents shorten queues." ] },
    { h: "Hinterland modes", items: [
      "Road: flexible, door to door, but causes congestion.",
      "Rail: large volumes on a schedule, best for long distances, needs rail access at the port.",
      "Barge and pipeline: low cost per tonne where the waterway or pipeline exists." ] },
    { h: "Balance of the chain", items: [
      "A port is only as fast as its slowest link: quay, yard, gate or inland connection.",
      "Truck appointment and rail slots help to plan peaks.",
      "Planning the port and the hinterland together avoids moving the queue from sea to road." ] }
  ],
  mistakes: [
    "Expanding the quay without expanding gate and inland capacity.",
    "Running the gate without appointments, so trucks arrive in peaks.",
    "Ignoring rail and barge options where they exist."
  ],
  images: [
    { f: "c19_u10_1-gate-process", cap: "Gate process", d: "This figure shows the steps at a gate: arrival and identification, document check, inspection and weighing, then entry or exit. Each check can be done faster with a booking and electronic documents." },
    { f: "c19_u10_2-hinterland-modes", cap: "Hinterland connections", d: "This figure shows the port linked to its hinterland by road, rail, inland waterway and pipeline. It shows that cargo leaves the port by several modes, and that each has its own strengths." }
  ],
  src: [
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"],
    ["IPCSA: Port Community Systems", "https://ipcsa.international/pcs/pcs-general/"]
  ]
},
{
  id: 11, t: "Port Performance and Productivity", ico: "gauge",
  brief: "Ship turnaround, berth occupancy, moves per hour and how to read them.",
  def: "Port performance is measured with indicators. They show how fast ships and cargo pass through the port and how well the berths and equipment are used. Common ones are ship turnaround time, berth occupancy, berth productivity and cargo dwell time.",
  explain: "UNCTAD defines ship turnaround time as the total time a ship spends in port. It has three components: waiting time (before a berth is free), berthing and unberthing time, and berth time (the service time alongside, while the ship is loaded and discharged). Berth time is the part that can be cut most, because it depends on the cargo quantity, the ship type and the equipment and resources at the berth. Berth occupancy is the share of the available berth time during which berths are in use: occupied berth hours divided by available berth hours, as a percentage. A very low value means idle assets, but a very high one means ships queue, so a balance is needed. Berth productivity is the amount of cargo handled per hour at berth, for containers usually in moves per hour: number of moves divided by the hours the ship was at berth working. Dwell time is how long cargo stays in the terminal. Exact definitions differ between ports and studies, so any comparison must use the same definition. UNCTAD's Port Management Volume 11 explains the indicator framework in detail.",
  sections: [
    { h: "Ship turnaround time", items: [
      "Turnaround time = waiting time + berthing and unberthing time + berth time.",
      "Berth time is the largest controllable part. It depends on the cargo quantity, the ship type and the equipment.",
      "Waiting time shows whether berth capacity is enough." ] },
    { h: "Utilisation and productivity", items: [
      "Berth occupancy (%) = occupied berth hours / available berth hours x 100.",
      "Berth productivity (moves per hour) = number of moves / hours worked at berth.",
      "Dwell time: how long cargo or a container stays in the terminal." ] },
    { h: "Reading indicators", items: [
      "Use the same definition when comparing ports or periods.",
      "High occupancy with long waiting time means the berths are congested.",
      "One indicator is not enough: read waiting time, productivity and dwell time together." ] }
  ],
  mistakes: [
    "Comparing indicators from different ports without checking that they are defined the same way.",
    "Aiming at 100% berth occupancy. Queues build up as occupancy rises.",
    "Adding waiting time and berth time but forgetting berthing and unberthing time."
  ],
  images: [
    { f: "c19_u11_1-ship-time-in-port", cap: "Ship time in port", d: "This figure shows a ship's total time in port divided into waiting time, berthing and unberthing time, and berth time. It shows that the berth time is the working part, and the other two are time when no cargo is moving." },
    { f: "c19_u11_2-port-kpi-cards", cap: "Port performance indicators", d: "This figure shows indicator cards: turnaround time, berth occupancy, moves per hour and dwell time. Each card has a short definition so that the indicator is read in the same way each time." }
  ],
  src: [
    ["UNCTAD: Maritime, vessel turnaround time (Sustainable Freight Transport Framework)", "https://sft-framework.unctad.org/key-performance-indicator/maritime-vessel-turnaround-time"],
    ["UNCTAD: Port Management Volume 11, Port Performance Indicators", "https://unctad.org/system/files/official-document/dtltlb2023d2_en.pdf"]
  ]
},
{
  id: 12, t: "Port Security (ISPS) and Safety", ico: "shield",
  brief: "The ISPS Code, security levels, the PFSO and the port facility security plan.",
  def: "The International Ship and Port Facility Security (ISPS) Code is the mandatory security regime for ships and port facilities. It forms part of SOLAS chapter XI-2 and entered into force on 1 July 2004. It sets out roles, assessments, plans and three security levels.",
  explain: "The ISPS Code has two parts. Part A is mandatory and Part B gives recommended guidance on how to meet Part A. The Code asks each port facility to carry out a port facility security assessment (PFSA), and to develop and keep a port facility security plan (PFSP) based on it. The plan must make provisions for the three security levels and must be approved by the Contracting Government where the facility is located. Each port facility has a port facility security officer (PFSO). The security level is set by the Contracting Government: level 1 is normal, level 2 is heightened (a higher risk of a security incident) and level 3 is exceptional (an incident is probable or imminent). At each level the facility applies more measures, for example access control, restricted areas, monitoring, and control of cargo and stores. When a ship and a port facility work at different security levels, they may agree a Declaration of Security. Security works together with safety in the port: access control, permits to work, trained personnel and emergency plans protect people and cargo.",
  sections: [
    { h: "The ISPS Code", items: [
      "Part of SOLAS chapter XI-2. In force since 1 July 2004.",
      "Part A is mandatory and Part B is recommended guidance.",
      "Covers ships, shipping companies and port facilities." ] },
    { h: "Roles and documents", items: [
      "Port facility security assessment (PFSA) is the basis for the plan.",
      "Port facility security plan (PFSP): covers all three levels and is approved by the Contracting Government.",
      "Port facility security officer (PFSO) is responsible for the plan in the facility." ] },
    { h: "Security levels", items: [
      "Level 1 (normal): minimum protective measures at all times.",
      "Level 2 (heightened): extra measures for a higher risk of an incident.",
      "Level 3 (exceptional): further specific measures when an incident is probable or imminent. Levels are set by the Contracting Government." ] }
  ],
  mistakes: [
    "Thinking the port or the ship can set the national security level on its own. The Contracting Government sets it.",
    "Treating the PFSP as a document only. It must be implemented, drilled and kept current.",
    "Forgetting that access control also covers visitors, vehicles and service providers."
  ],
  images: [
    { f: "c19_u12_1-isps-security", cap: "ISPS security structure", d: "This figure shows the ISPS structure: the three security levels (1 normal, 2 heightened, 3 exceptional) and the roles of the PFSO and the PFSP. It shows how a higher level adds more measures to the same plan." },
    { f: "c19_u12_2-port-safety-zones", cap: "Port safety and restricted zones", d: "This figure shows a port divided into zones: public area, controlled gate, and restricted operational areas. Access is controlled more strictly as you move closer to the ship and the cargo." }
  ],
  src: [
    ["IMO: SOLAS XI-2 and the ISPS Code", "https://www.imo.org/en/ourwork/security/pages/solas-xi-2%20isps%20code.aspx"],
    ["ISPS Code Part A, section 16: Port facility security plan (IMO Rules)", "https://www.imorules.com/GUID-40FF2EB8-A291-462D-9AFE-9D8B211FA8E7.html"],
    ["IMO MSC/Circ.1132: Guidance relating to SOLAS chapter XI-2 and the ISPS Code", "https://wwwcdn.imo.org/localresources/en/OurWork/Security/Documents/MSC.Circ.1132.pdf"],
    ["ILO: Port Safety and Health Audit Manual", "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@ed_dialogue/@sector/documents/publication/wcms_161214.pdf"]
  ]
},
{
  id: 13, t: "Port Environment and Green Ports", ico: "leaf",
  brief: "Shore power, waste reception facilities and cutting emissions in port.",
  def: "A green port reduces its impact on air, water, land and noise. Typical tools are shore power for ships at berth, adequate port reception facilities for ship waste, cleaner equipment, and monitoring and response plans.",
  explain: "Ships at berth normally run their auxiliary engines to make electricity, which causes air emissions and noise in the port. Shore power (also called cold ironing or onshore power supply) lets a ship plug in to the shore grid. For high-voltage shore connection, the standard IEC/IEEE 80005-1 covers the shore and ship systems: shore distribution, the connection and interface equipment, transformers, convertors and control and interlocking. The standard states that practical use is expected for ships requiring 1 MVA or more or ships with a high-voltage main supply. Waste is the other main topic. MARPOL requires port States to provide adequate reception facilities for waste from ships, and IMO stresses that the policy of zero tolerance of illegal discharges can only be enforced when adequate facilities exist. MARPOL Annex V deals with garbage from ships. Ships give advance notice of waste delivery to the port, using the form in MEPC.1/Circ.834/Rev.1, which is also listed with the FAL documents. Ports also manage dust, noise, ballast and spill risk, and keep response equipment ready.",
  sections: [
    { h: "Shore power", items: [
      "Ship connects to the shore grid and shuts down auxiliary engines at berth.",
      "IEC/IEEE 80005-1 covers high-voltage shore connection systems on the shore and on the ship.",
      "It is expected to be used for ships of 1 MVA or more, or with a high-voltage main supply." ] },
    { h: "Waste reception", items: [
      "MARPOL requires adequate port reception facilities for ship waste.",
      "Adequate means they meet the needs of ships without causing undue delay.",
      "Ships give advance notification of waste delivery to the port." ] },
    { h: "Other green measures", items: [
      "Cleaner or electric cargo-handling equipment and efficient yard planning.",
      "Dust, noise and water quality monitoring.",
      "Spill and emergency response plans with equipment ready." ] }
  ],
  mistakes: [
    "Assuming every ship can use shore power. The ship must have the right connection equipment.",
    "Forgetting that adequacy of reception facilities is about meeting ship needs without undue delay.",
    "Treating environmental duties as separate from daily operations."
  ],
  images: [
    { f: "c19_u13_1-shore-power", cap: "Shore power connection", d: "This figure shows a ship connected to the shore electricity supply at the berth, through a transformer and a cable connection. The ship's auxiliary engines can be stopped while the ship is alongside." },
    { f: "c19_u13_2-port-waste-reception", cap: "Port waste reception", d: "This figure shows ship waste landed to the port reception facility, with waste sorted by type. The ship gives advance notice, and the port collects and treats the waste ashore." }
  ],
  src: [
    ["IEEE SA: IEC/IEEE 80005-1:2019, High voltage shore connection (HVSC) systems", "https://standards.ieee.org/ieee/80005-1/5835/"],
    ["IMO: Port reception facilities", "https://www.imo.org/en/ourwork/environment/pages/port-reception-facilities.aspx"],
    ["IMO: Prevention of pollution by garbage from ships (MARPOL Annex V)", "https://www.imo.org/en/ourwork/environment/pages/garbage-default.aspx"],
    ["IMO MEPC.1/Circ.834/Rev.1: Consolidated guidance for port reception facility providers and users", "https://imocompendium.imo.org/public/IMO-Compendium/Current/DS/files/MEPC.1-Circ.834-Rev.1.pdf"]
  ]
},
{
  id: 14, t: "Port Call Documents, Customs and Port Community Systems", ico: "doc",
  brief: "FAL forms, customs and health documents, and the single electronic window.",
  def: "The IMO Convention on Facilitation of International Maritime Traffic (FAL) aims to prevent unnecessary delays in maritime traffic and to keep formalities as uniform as practicable. It standardises the information that public authorities may ask of a ship on arrival and departure.",
  explain: "The IMO lists the declarations for ship arrival and departure. Seven have standard FAL forms: FAL 1 General Declaration, FAL 2 Cargo Declaration, FAL 3 Ship's Stores Declaration, FAL 4 Crew's Effects Declaration, FAL 5 Crew List, FAL 6 Passenger List and FAL 7 Dangerous Goods Manifest. Other documents on the IMO list include the delivery bill for mail consignments, the Maritime Declaration of Health, the ship sanitation certificates under the International Health Regulations, security information under SOLAS regulation XI-2/9.2.2, advance electronic cargo information for customs risk assessment, and the advance notification of waste delivery to port reception facilities. Under the FAL Convention, public authorities shall introduce arrangements to allow the submission of declarations in electronic format, and paper forms may be required only in exceptional circumstances. The latest amendments to the FAL annex entered into force on 1 January 2024. The port call usually runs through the shipping agent. Customs check the cargo declaration and decide release, immigration and health authorities check crew, passengers and health. A port community system (PCS) is a shared electronic platform that connects the systems of the many organisations of a port community, so data is entered once and reused by all. Single window systems let the ship send its information once to one point.",
  sections: [
    { h: "FAL declarations", items: [
      "FAL 1 General Declaration, FAL 2 Cargo Declaration, FAL 3 Ship's Stores Declaration.",
      "FAL 4 Crew's Effects Declaration, FAL 5 Crew List, FAL 6 Passenger List, FAL 7 Dangerous Goods Manifest.",
      "Also listed by IMO: Maritime Declaration of Health, sanitation certificates, security information, advance cargo information and waste delivery notification." ] },
    { h: "Authorities and customs", items: [
      "Customs check cargo and stores declarations and release cargo.",
      "Immigration and health authorities check crew, passengers and health documents.",
      "The agent normally files the documents for the ship." ] },
    { h: "Electronic exchange", items: [
      "FAL requires public authorities to allow electronic submission. Paper forms are for exceptional cases.",
      "A port community system links the many organisations of a port so that data is entered once.",
      "Single window: one submission point for all the authorities." ] }
  ],
  mistakes: [
    "Mixing up the form numbers, for example FAL 3 (stores) and FAL 4 (crew's effects).",
    "Filing the same data several times by hand instead of using the single window or the PCS.",
    "Forgetting that dangerous goods need their own manifest (FAL 7) and correct data."
  ],
  images: [
    { f: "c19_u14_1-port-call-documents", cap: "Port call documents", d: "This figure lists the main documents a ship gives on arrival: General declaration, Cargo declaration, Ship's stores declaration, Crew list, Passenger list and Dangerous goods manifest, with the IMO FAL forms behind them." },
    { f: "c19_u14_2-port-community-system", cap: "Port community system", d: "This figure shows the port community system as a shared platform linking the ship's agent, terminal, customs, port authority, carriers and inland transport. Data goes in once and each party sees what it needs." }
  ],
  src: [
    ["IMO: FAL declarations and certificates", "https://www.imo.org/en/ourwork/facilitation/pages/declarationscertificates-default.aspx"],
    ["IMO: Convention on Facilitation of International Maritime Traffic (FAL)", "https://www.imo.org/en/about/conventions/pages/convention-on-facilitation-of-international-maritime-traffic-%28fal%29.aspx"],
    ["IMO FAL.3/Circ.220: Explanatory Manual to the FAL Convention", "https://wwwcdn.imo.org/localresources/en/OurWork/Facilitation/FAL%20related%20nonmandatory%20documents/FAL.3-Circ.220.pdf"],
    ["IPCSA: Port Community Systems", "https://ipcsa.international/pcs/pcs-general/"]
  ]
}
];

// ===== ICONS (glowing, animated line icons, one per unit) =====
const ICONS = {
  anchor: '<circle cx="24" cy="10" r="4"/><path d="M24 14v28M16 22h16M8 30c0 8 7 12 16 12s16-4 16-12M8 30l-3 4M40 30l3 4"/>',
  scales: '<path d="M24 6v34M12 40h24M8 14h32"/><path d="M8 14l-5 12a6 6 0 0 0 10 0zM40 14l-5 12a6 6 0 0 0 10 0z"/>',
  quay: '<path d="M4 18h40v6H4zM8 24v16M20 24v16M32 24v16M44 24v16"/><path d="M4 34c4-3 8 3 12 0s8 3 12 0 8 3 12 0"/>',
  radar: '<circle cx="24" cy="24" r="18"/><circle cx="24" cy="24" r="10"/><path d="M24 24L38 12"/><circle cx="32" cy="30" r="1.6" fill="currentColor"/>',
  rope: '<path d="M10 6c10 4-10 10 0 14s-10 10 0 14 10 6 14 10"/><path d="M30 40h14M37 34v12"/>',
  boxes: '<rect x="6" y="28" width="16" height="12"/><rect x="26" y="28" width="16" height="12"/><rect x="16" y="14" width="16" height="12"/><path d="M12 28v12M32 28v12M24 14v12"/>',
  tank: '<ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v24c0 3 6 5 14 5s14-2 14-5V12"/><path d="M10 24c0 3 6 5 14 5s14-2 14-5"/>',
  ramp: '<path d="M4 38h40M4 38l22-14h18v14"/><circle cx="32" cy="38" r="3"/><circle cx="40" cy="38" r="3"/>',
  crane: '<path d="M10 42V8h6v34M10 14l30 6M16 8l24 12"/><path d="M36 20v14"/><path d="M36 34a3 3 0 1 1-3 3"/>',
  gate: '<path d="M6 42V14l18-8 18 8v28"/><path d="M6 26h36M14 42V26M34 42V26M24 42V26"/>',
  gauge: '<path d="M6 34a18 18 0 1 1 36 0"/><path d="M24 34l9-12"/><circle cx="24" cy="34" r="2.2" fill="currentColor"/><path d="M10 34h4M34 34h4M24 16v4"/>',
  shield: '<path d="M24 4l16 6v12c0 10-7 17-16 22C15 39 8 32 8 22V10z"/><path d="M17 24l5 5 9-10"/>',
  leaf: '<path d="M8 40C8 18 22 8 42 8c0 20-10 32-30 32"/><path d="M8 40L28 20"/>',
  doc: '<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8M18 22h14M18 28h14M18 34h10"/>'
};
const ICON_ANIM = { anchor: "swing", scales: "rock", quay: "bob", radar: "sweep", rope: "sway", boxes: "bob", tank: "pulse", ramp: "sway", crane: "swing", gate: "pulse", gauge: "rock", shield: "pulse", leaf: "sway", doc: "bob" };

function iconSvg(name, cls) {
  return '<svg class="ico a-' + (ICON_ANIM[name] || "bob") + (cls ? " " + cls : "") + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}

// ===== helpers =====
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
const unitsEl = document.getElementById("units");
const detailEl = document.getElementById("detail");
const figurePanel = document.getElementById("figurePanel");

/* Glowing split text: half violet, half white, with a soft pulsing glow (reduced-motion safe). */
function glowSplit(root) {
  (root || document).querySelectorAll(".gsplit").forEach(el => { el.dataset.t = el.textContent; });
}

// ===== progress (saved in the browser) =====
const PROG_KEY = "card19_progress_v1";
let prog = {};
try { prog = JSON.parse(localStorage.getItem(PROG_KEY) || "{}"); } catch (e) { prog = {}; }
function progSave() { try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)); } catch (e) {} }
function progRender() {
  const done = UNITS.filter(u => prog[u.id]).length;
  const pct = Math.round(done / UNITS.length * 100);
  document.getElementById("progText").textContent = done + " of " + UNITS.length + " units completed (" + pct + "%)";
  document.getElementById("progFill").style.width = pct + "%";
  document.querySelectorAll(".unit").forEach(c => c.classList.toggle("done", !!prog[+c.dataset.id]));
}

// ===== unit cards =====
UNITS.forEach(u => {
  const c = document.createElement("div");
  c.className = "unit"; c.dataset.id = u.id; c.tabIndex = 0; c.setAttribute("role", "button");
  c.innerHTML = iconSvg(u.ico) + '<div class="n">UNIT ' + String(u.id).padStart(2, "0") + '</div><h3>' + esc(u.t) + "</h3><p>" + esc(u.brief) + '</p><span class="tick" aria-hidden="true">\u2713</span>';
  const go = () => openUnit(u.id);
  c.addEventListener("click", go);
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  unitsEl.appendChild(c);
});

// ===== unit view =====
function openUnit(id) {
  const u = UNITS.find(x => x.id === id);
  if (!u) return;
  let h = '<div class="dhead">' + iconSvg(u.ico, "big") + '<div><div class="n">UNIT ' + String(u.id).padStart(2, "0") + ' OF ' + UNITS.length + '</div><h3 class="gsplit">' + esc(u.t) + "</h3></div></div>";
  h += '<p class="lead">' + esc(u.def) + "</p>";
  h += '<div class="explain"><strong>Detailed explanation</strong><p>' + esc(u.explain) + "</p></div>";
  if (u.images && u.images.length) {
    h += '<div class="figs">' + u.images.map(im => '<figure data-f="' + im.f + '" tabindex="0"><img src="' + IMG_DIR + im.f + '.png" alt="' + esc(im.cap) + '" loading="lazy"><figcaption>' + esc(im.cap) + "</figcaption></figure>").join("") + "</div>";
  }
  u.sections.forEach(s => {
    h += '<h4>' + esc(s.h) + "</h4><ul>" + s.items.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>";
  });
  h += '<h4>Common mistakes</h4><ul class="mist">' + u.mistakes.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>";
  h += '<h4>Sources</h4><ul class="srcs">' + u.src.map(s => '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a></li>").join("") + "</ul>";
  h += '<div class="dfoot"><button type="button" class="btn ghost" id="bBack">Back to units</button>' +
    (u.id > 1 ? '<button type="button" class="btn ghost" id="bPrev">\u2190 Unit ' + (u.id - 1) + "</button>" : "") +
    (u.id < UNITS.length ? '<button type="button" class="btn ghost" id="bNext">Unit ' + (u.id + 1) + " \u2192</button>" : "") +
    '<label class="chk"><input type="checkbox" id="bDone"' + (prog[u.id] ? " checked" : "") + "> Mark unit as completed</label></div>";
  detailEl.innerHTML = h;
  glowSplit(detailEl);
  document.getElementById("bBack").onclick = closeUnit;
  const p = document.getElementById("bPrev"), n = document.getElementById("bNext");
  if (p) p.onclick = () => openUnit(u.id - 1);
  if (n) n.onclick = () => openUnit(u.id + 1);
  document.getElementById("bDone").onchange = e => { prog[u.id] = e.target.checked; progSave(); progRender(); };
  detailEl.querySelectorAll("figure").forEach(f => {
    const open = () => openFigure(f.dataset.f);
    f.addEventListener("click", open);
    f.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
  });
  document.getElementById("catalogue").hidden = true;
  document.getElementById("heroBg").hidden = true;
  detailEl.hidden = false;
  window.scrollTo(0, 0);
}
function closeUnit() {
  detailEl.hidden = true;
  document.getElementById("catalogue").hidden = false;
  document.getElementById("heroBg").hidden = false;
  window.scrollTo(0, 0);
}
function findFigure(file) {
  for (const u of UNITS) for (const im of (u.images || [])) if (im.f === file) return im;
  return null;
}
function openFigure(file) {
  const im = findFigure(file);
  if (!im) return;
  figurePanel.innerHTML = '<div class="fbox"><button type="button" class="fclose" aria-label="Close">\u00d7</button><img src="' + IMG_DIR + file + '.png" alt="' + esc(im.cap) + '"><div class="fcap"><strong>' + esc(im.cap) + "</strong><p>" + esc(im.d) + '</p><code>' + esc(file) + ".png</code></div></div>";
  figurePanel.hidden = false; document.body.style.overflow = "hidden";
  figurePanel.querySelector(".fclose").onclick = closeFigure;
}
function closeFigure() { figurePanel.hidden = true; document.body.style.overflow = ""; }
figurePanel.addEventListener("click", e => { if (e.target === figurePanel) closeFigure(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeFigure(); });

// ===== hero image =====
(function () { const h = document.getElementById("heroImg"); if (h) h.src = HERO_IMAGE; })();


// =====================================================================
// EXAM: 20 questions, pass mark 70% (14 of 20)
// =====================================================================
const QUIZ_PASS = 0.70;
/* mcq: o = options, a = correct index. tf: a = true/false. num: a = number, tol = relative tolerance. why = reason shown in the correction. */
const QUIZ = [
  { t: "mcq", q: "In the World Bank classification, which model has a public authority that owns the land and quay and leases them to private terminal operators who bring their own equipment and labour?", o: ["Service port", "Tool port", "Landlord port", "Private port"], a: 2, why: "In the landlord model the public authority owns the land and infrastructure and leases it to private operators, who supply the superstructure (equipment) and labour. In a service port the public authority does everything itself." },
  { t: "mcq", q: "Which port model has public infrastructure and equipment but private labour and operators?", o: ["Service port", "Tool port", "Landlord port", "Private port"], a: 1, why: "In a tool port the public authority owns the infrastructure and the equipment (the tools), while private operators and labour use them." },
  { t: "mcq", q: "What is the sea-land interface of a port?", o: ["The breakwater only", "The place where cargo and passengers change between sea transport and land transport", "The customs office", "The pilot boarding area"], a: 1, why: "A port is where sea transport meets land transport. Cargo changes mode there, so both the sea side and the land side affect performance." },
  { t: "mcq", q: "Which quay structure holds the soil back mainly by its own weight?", o: ["Gravity wall (blocks or caissons)", "Open piled deck", "Dolphin", "Floating pontoon"], a: 0, why: "A gravity wall resists the soil by its own weight. A sheet-pile wall relies on steel piles, often with anchors, and a piled deck carries a deck on piles." },
  { t: "mcq", q: "Under SOLAS regulation V/12, vessel traffic services:", o: ["Must be set up in every port", "May be established by governments where the volume of traffic or the degree of risk justifies it", "Replace the pilot", "Are only for tankers"], a: 1, why: "SOLAS regulation V/12 says that governments may establish VTS where, in their opinion, the volume of traffic or the degree of risk justifies such services." },
  { t: "tf", q: "When a pilot is on board, the pilot takes over command and the master is no longer responsible for the ship.", a: false, why: "The pilot gives local knowledge and advises on and conducts the manoeuvre, but the master stays in command and remains responsible for the ship (see IMO A.960(23) and the IMO pilotage page)." },
  { t: "mcq", q: "Which lines mainly stop a ship moving ahead or astern along the quay?", o: ["Breast lines", "Springs", "Fender lines", "Messenger lines only"], a: 1, why: "Springs lead roughly parallel to the hull, forward and aft, and stop the ship moving ahead and astern. Breast lines lead nearly at right angles and hold the bow and stern to the quay." },
  { t: "mcq", q: "What is the main job of a fender?", o: ["To hold the ship with tension", "To absorb the berthing energy and keep the hull away from the quay", "To measure the draught", "To guide the pilot"], a: 1, why: "A fender sits between hull and quay. It absorbs the vessel's berthing energy and spreads it into a force the hull and the structure can take." },
  { t: "mcq", q: "In a container yard block, a box location is given by:", o: ["Bay, row, tier (and stack)", "Only the container number", "Only the ship name", "The truck plate"], a: 0, why: "Yard blocks are addressed by bay, row and tier, so the system and the crane driver can find a box again." },
  { t: "tf", q: "A container that is discharged and loaded again onto another ship through the yard (transhipment) passes through the terminal gate.", a: false, why: "Transhipment boxes go from ship to yard to ship inside the terminal and do not use the gate." },
  { t: "mcq", q: "Which equipment is a typical quay-side crane for container ships?", o: ["Reach stacker", "Ship-to-shore (STS) crane", "Terminal tractor", "Straddle carrier"], a: 1, why: "STS cranes work from the apron and lift containers between the ship and the quay. The others work in the yard or on transport." },
  { t: "mcq", q: "According to UNCTAD, which of these is a component of ship turnaround time?", o: ["Dwell time of the container in the yard", "Berth time (service time alongside)", "Truck turnaround time", "Customs inspection time"], a: 1, why: "UNCTAD gives the components of ship turnaround time as waiting time, berthing and unberthing time, and berth time. Dwell time and truck time are cargo and truck indicators." },
  { t: "num", q: "A ship waits 6 hours for a berth, 3 hours for berthing and unberthing, and spends 27 hours at the berth. What is its turnaround time in hours?", a: 36, tol: 0.001, why: "Turnaround time = waiting time + berthing and unberthing time + berth time = 6 + 3 + 27 = 36 hours." },
  { t: "num", q: "Berths were occupied by ships for 5,400 hours out of 7,200 available berth hours. What is the berth occupancy in percent?", a: 75, tol: 0.001, why: "Berth occupancy = occupied berth hours / available berth hours x 100 = 5,400 / 7,200 x 100 = 75%." },
  { t: "num", q: "A crew works a ship for 15 hours at berth and makes 900 container moves. What is the berth productivity in moves per hour?", a: 60, tol: 0.001, why: "Moves per hour = moves / hours worked at berth = 900 / 15 = 60 moves per hour." },
  { t: "mcq", q: "Which ISPS security level means that further specific protective measures are applied because a security incident is probable or imminent?", o: ["Level 1", "Level 2", "Level 3", "Level 0"], a: 2, why: "Level 1 is normal, level 2 is heightened and level 3 is exceptional, used when an incident is probable or imminent. Security levels are set by the Contracting Government." },
  { t: "mcq", q: "Who approves the port facility security plan (PFSP)?", o: ["The port facility security officer", "The Contracting Government in whose territory the facility is located", "The shipping line", "The pilot association"], a: 1, why: "ISPS Code Part A section 16.2 says the port facility security plan shall be approved by the Contracting Government in whose territory the port facility is located." },
  { t: "mcq", q: "IEC/IEEE 80005-1 covers:", o: ["Ballast water treatment", "High-voltage shore connection (shore power) systems", "Container lashing", "Pilot ladders"], a: 1, why: "IEC/IEEE 80005-1 describes high-voltage shore connection (HVSC) systems on the ship and on shore, which supply the ship with electrical power from shore." },
  { t: "mcq", q: "Which FAL form is the Dangerous Goods Manifest?", o: ["FAL 2", "FAL 4", "FAL 6", "FAL 7"], a: 3, why: "IMO list: FAL 1 General Declaration, FAL 2 Cargo Declaration, FAL 3 Ship's Stores Declaration, FAL 4 Crew's Effects Declaration, FAL 5 Crew List, FAL 6 Passenger List, FAL 7 Dangerous Goods Manifest." },
  { t: "tf", q: "A port community system is a shared electronic platform that connects the systems of the different organisations in a port community.", a: true, why: "IPCSA describes a PCS as an electronic platform that connects the multiple systems operated by the organisations that make up a port or airport community." }
];

const quizBox = document.getElementById("quizBox");
document.getElementById("startQuiz").addEventListener("click", () => { quizBox.hidden = false; renderQuiz(); quizBox.scrollIntoView({ behavior: "smooth" }); });
function renderQuiz() {
  const typeNames = { mcq: "multiple choice", tf: "true / false", num: "calculation" };
  let html = '<p class="note">' + QUIZ.length + " questions. Pass mark " + Math.round(QUIZ_PASS * 100) + "% (" + Math.round(QUIZ.length * QUIZ_PASS) + " correct). Calculation answers can be entered as decimals.</p>";
  QUIZ.forEach((q, i) => {
    html += '<div class="quiz-q"><div class="q-head">' + (i + 1) + ". " + esc(q.q) + ' <span class="q-type">' + typeNames[q.t] + "</span></div>";
    if (q.t === "mcq") html += q.o.map((o, j) => '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '"> ' + esc(o) + "</label>").join("");
    else if (q.t === "tf") html += '<label class="opt"><input type="radio" name="q' + i + '" value="1"> True</label><label class="opt"><input type="radio" name="q' + i + '" value="0"> False</label>';
    else html += '<input type="number" step="any" data-i="' + i + '" placeholder="Your result">';
    html += "</div>";
  });
  html += '<button class="btn" type="button" id="submitQuiz">Submit</button><div id="quizScore"></div>';
  quizBox.innerHTML = html;
  document.getElementById("submitQuiz").addEventListener("click", gradeQuiz);
}
function gradeQuiz() {
  let scored = 0; const res = [];
  QUIZ.forEach((q, i) => {
    let ok = false, given = "";
    if (q.t === "mcq" || q.t === "tf") {
      const sel = quizBox.querySelector('input[name="q' + i + '"]:checked');
      if (sel) { ok = q.t === "mcq" ? +sel.value === q.a : (+sel.value === 1) === q.a; given = q.t === "mcq" ? q.o[+sel.value] : (+sel.value === 1 ? "True" : "False"); }
    } else {
      const v = parseFloat(quizBox.querySelector('input[data-i="' + i + '"]').value);
      if (!isNaN(v)) { ok = Math.abs(v - q.a) <= Math.abs(q.a) * (q.tol || 0.01); given = String(v); }
    }
    if (ok) scored++;
    res.push({ ok, given });
  });
  const total = QUIZ.length, pct = scored / total, pass = scored >= Math.round(total * QUIZ_PASS);
  let corr = '<div class="quiz-correction"><h4>Correction: every question, and why</h4>';
  QUIZ.forEach((q, i) => {
    const truth = q.t === "mcq" ? q.o[q.a] : q.t === "tf" ? (q.a ? "True" : "False") : q.a;
    corr += '<div class="q-result ' + (res[i].ok ? "ok" : "bad") + '"><div class="q-result-head"><strong>Q' + (i + 1) + ": " + (res[i].ok ? "correct" : "incorrect") + "</strong><span class=\"q-answer\">" +
      (res[i].given ? "your answer: " + esc(res[i].given) : "no answer given") + (res[i].ok ? "" : " | correct answer: " + esc(String(truth))) + '</span></div><p class="q-why">' + esc(q.why) + "</p></div>";
  });
  corr += "</div>";
  const box = document.getElementById("quizScore");
  box.innerHTML = '<div class="quiz-score ' + (pass ? "pass" : "fail") + '">Score: ' + scored + " / " + total + " (" + Math.round(pct * 100) + "%): " +
    (pass ? "pass \u2713 (pass mark 70%)" : "not yet. The pass mark is 70%. Review the corrections below and try again.") + "</div>" + corr;
  box.scrollIntoView({ behavior: "smooth" });
}

// =====================================================================
// MARINA: the card assistant. Understands and answers in any language.
// =====================================================================
const MARINA_CREATOR = "This website was made by Eng. Zeinab Mohamed, Software Engineering & Social Work (future job title: Social Specialist).";
const MARINA_STOP = new Set(("the a an and or of to in on for with about what how why does do is are was were can could you me my i we it its this that these those explain tell show give find please from at by as be been being there their then than into over under more most less least which who whom whose when where").split(" "));
function marinaTokens(text) { return String(text || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(w => w.length > 2 && !MARINA_STOP.has(w)); }
function marinaNorm(s) {
  return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[\u0625\u0623\u0622]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064a").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064a");
}
const MARINA_FAQ = [
  { k: "dwell dwelling cargo container storage terminal stay", a: "Dwell time is how long cargo or a container stays in the terminal, from discharge to leaving the port (or from gate-in to loading). It is a cargo indicator and is different from ship turnaround time. Definitions vary between ports, so compare only like with like." },
  { k: "fender fenders berthing energy absorb", a: "A fender sits between the ship hull and the quay. It absorbs the berthing energy and spreads it into a force that the hull and the structure can take. Fender choice depends on ship size, berthing speed and the quay. See PIANC Fender Guidelines 2024." },
  { k: "exam pass mark questions quiz score passing", a: "The final exam has 20 questions on all 14 units. The pass mark is 70%, which is 14 correct answers out of 20. After you submit, every question is corrected and explained." },
  { k: "port definition sea land interface what is a port", a: "A port is the place where sea transport meets land transport. Ships arrive, cargo and passengers change mode, and goods move on by road, rail, pipeline or barge. Both the sea side (channel, anchorage, berth) and the land side (yard, gate, inland links) decide how well it works." },
  { k: "landlord port service tool private model governance ownership", a: "The World Bank groups port management into four models. Service port: public owner and public operation of everything. Tool port: public infrastructure and equipment, private labour and operators. Landlord port: the public authority owns the land and quay and leases them to private terminal operators who bring equipment and labour. Private port: land, equipment and operation are all private." },
  { k: "gravity wall sheet pile piled deck dolphin quay structure types", a: "A gravity wall (blocks or caissons) holds the soil by its own weight. A sheet-pile wall uses steel piles, often with an anchor. A piled deck or jetty carries a deck on piles with open water below. A dolphin is an isolated structure used for berthing or mooring." },
  { k: "vts vessel traffic service solas v/12 regulation", a: "Vessel traffic services (VTS) are shore-side systems that range from information messages to full management of traffic. SOLAS regulation V/12 says governments may establish VTS where, in their opinion, the volume of traffic or the degree of risk justifies it. The IMO Guidelines for VTS are in resolution A.1158(32)." },
  { k: "pilot pilotage master command responsibility", a: "The pilot gives local knowledge and advises on and conducts the manoeuvre, but the master stays in command and remains responsible for the ship. Pilot transfer arrangements are covered by SOLAS regulation V/23, and IMO resolution A.960(23) gives recommendations on pilot training and operating procedures." },
  { k: "tug tugs towage bollard pull", a: "Tugs give the extra force needed to turn, stop and push a ship alongside. The number and power of tugs depend on the ship's size, the wind and current, and the berth. Bollard pull and manoeuvring mode are the key tug figures." },
  { k: "mooring lines head stern spring breast fenders", a: "Head and stern lines lead far out from the ship. Springs run roughly parallel to the hull and stop the ship moving ahead and astern. Breast lines lead nearly at right angles and hold the bow and stern to the quay. Fenders sit between hull and quay and absorb the berthing energy. OCIMF MEG4 is the main guideline for mooring equipment." },
  { k: "turnaround time waiting berth time ship in port", a: "Ship turnaround time is the total time a ship spends in port. UNCTAD gives its components as waiting time, berthing and unberthing time, and berth time. Turnaround = waiting + berthing/unberthing + berth time." },
  { k: "berth occupancy productivity moves per hour dwell kpi indicator", a: "Berth occupancy (%) = occupied berth hours / available berth hours x 100. Berth productivity for containers is moves per hour = moves / hours worked at berth. Dwell time is how long cargo stays in the terminal. Always compare indicators that use the same definition." },
  { k: "isps security level pfso pfsp port facility code", a: "The ISPS Code is part of SOLAS chapter XI-2 and has been in force since 1 July 2004. Part A is mandatory and Part B is guidance. Each port facility has a security assessment, a security plan (PFSP, approved by the Contracting Government) and a security officer (PFSO). Level 1 is normal, level 2 heightened and level 3 exceptional." },
  { k: "shore power cold ironing 80005 onshore electricity emissions", a: "Shore power lets a ship connect to the shore grid so that it can stop its auxiliary engines at berth. IEC/IEEE 80005-1 covers high-voltage shore connection systems and is expected to be used for ships of 1 MVA or more or with a high-voltage main supply." },
  { k: "waste reception marpol annex garbage facilities", a: "MARPOL requires port States to provide adequate reception facilities for ship waste. Adequate means the facilities meet the needs of ships without causing undue delay. MARPOL Annex V covers garbage from ships, and ships give advance notification of waste delivery to the port." },
  { k: "fal forms declaration general cargo stores crew passenger dangerous manifest", a: "The IMO FAL forms are: FAL 1 General Declaration, FAL 2 Cargo Declaration, FAL 3 Ship's Stores Declaration, FAL 4 Crew's Effects Declaration, FAL 5 Crew List, FAL 6 Passenger List, FAL 7 Dangerous Goods Manifest. Public authorities shall allow electronic submission." },
  { k: "port community system pcs single window ipcsa", a: "A port community system (PCS) is an electronic platform that connects the systems of the many organisations of a port community, so that data is entered once and reused. A single window lets the ship send its information once to one point for all authorities." },
  { k: "automation straddle carrier rtg rmg agv terminal operating system tos", a: "Terminal equipment includes ship-to-shore cranes, yard gantry cranes (RTG, RMG), straddle carriers, reach stackers and terminal tractors. Automation comes in layers: remote-controlled cranes, automated stacking cranes and automated vehicles, all planned by the terminal operating system (TOS)." }
];
const MARINA_AR = [
  [/ميناء|موانء|موانئ|مرفا/, "port"],
  [/رصيف|حوض|ارصفه/, "berth quay structures"],
  [/ارشاد|مرشد|بايلوت/, "pilot pilotage"],
  [/قاطره|سحب|قاطرات/, "tug towage"],
  [/ترسيه|حبال|رباط|مرسا|دعامه|دعامات/, "mooring lines fenders"],
  [/حاويه|حاويات|كونتينر/, "container terminal yard"],
  [/سائب|حبوب|فحم|ناقله/, "dry bulk liquid bulk tank"],
  [/رورو|سيارات|متعدد/, "ro-ro multipurpose general cargo"],
  [/رافعه|اوتوماتيك|اتمته|معدات/, "crane automation equipment"],
  [/بوابه|ظهير|سكه|قطار/, "gate hinterland rail"],
  [/اداء|انتاجيه|اشغال|زمن/, "performance turnaround occupancy productivity"],
  [/امن|ايسبس|حمايه/, "security isps pfso"],
  [/بيئه|طاقه|نفايات|انبعاث|كهرباء/, "environment shore power waste emissions"],
  [/جمارك|مستندات|اقرار|وثائق|اوراق/, "customs documents fal forms"],
  [/ملكيه|ادارة|اداره|هيئه|لاندلورد/, "governance landlord authority model"]
];
const MARINA_FR = [
  [/\b(mina|meena|mawani)\b/, "port"],
  [/\b(raseef|rasif|ras?eef)\b/, "berth quay"],
  [/\b(morshed|mourshed|pilot)\b/, "pilot pilotage"],
  [/\b(7awiya|hawiya|7awyat|container)\b/, "container terminal yard"],
  [/\b(amn|aman|security|isps)\b/, "security isps"],
  [/\b(gomrok|gamarek|customs)\b/, "customs documents fal"]
];
function marinaBoost(q) {
  const n = marinaNorm(q), s = String(q).toLowerCase(), out = [];
  MARINA_AR.forEach(([re, en]) => { if (re.test(n)) out.push(en); });
  MARINA_FR.forEach(([re, en]) => { if (re.test(s)) out.push(en); });
  return out.join(" ");
}
function marinaHasArabic(q) { return /[\u0600-\u06FF]/.test(q); }

function marinaScore(tokens, item) {
  const hay = " " + item.text.toLowerCase() + " ", label = " " + item.label.toLowerCase() + " ";
  let score = 0;
  tokens.forEach(t => { if (label.includes(t)) score += 4; const hits = hay.split(t).length - 1; if (hits) score += Math.min(3, hits); });
  return score;
}
function marinaFaqRank(tokens) {
  return MARINA_FAQ.map(f => {
    const kw = f.k.split(" "); let score = 0;
    tokens.forEach(t => { if (kw.includes(t)) score += 2; else if (kw.some(w => t.length > 3 && w.length > 3 && (w.startsWith(t) || t.startsWith(w)))) score += 0.5; });
    return { f, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}

const MARINA_INDEX = (() => {
  const items = [];
  UNITS.forEach(u => {
    const secText = u.sections.map(s => s.h + " " + s.items.join(" ")).join(" ");
    items.push({ kind: "unit", label: "Unit " + u.id + ": " + u.t, text: u.t + " " + u.t + " " + u.brief + " " + u.def + " " + u.explain + " " + secText + " " + u.mistakes.join(" "), answer: u.def + " " + u.explain, action: "unit", unit: u.id });
    u.sections.forEach(s => items.push({ kind: "section", label: "Unit " + u.id + ", " + s.h, text: s.h + " " + s.h + " " + s.items.join(" "), answer: s.h + ". " + s.items.join(" "), action: "unit", unit: u.id }));
    (u.images || []).forEach(im => items.push({ kind: "figure", label: "Figure: " + im.cap, text: im.cap + " " + im.d, answer: im.d, action: "figure", file: im.f }));
    u.src.forEach(r => items.push({ kind: "source", label: r[0], text: r[0] + " unit " + u.id + " " + u.t, answer: r[0] + ". Listed as a source for Unit " + u.id + " (" + u.t + ").", action: "link", href: r[1] }));
  });
  return items;
})();
function marinaSmallEn(q) {
  const s = q.toLowerCase(), n = marinaNorm(q);
  const enMade = /(who|which).*(made|built|created|designed|developed|programmed|owns?|behind|founder).*(site|website|web|card|page|platform|mariterra|you)|(creator|developer|founder|author|your maker|website owner|site owner)|(made|built|created|designed|developed) (by|this)/.test(s);
  const arMade = /(ميين|مين|من|منو).*(عمل|صنع|بني|برمج|صمم|انشا|طور|اسس|صاحب).*(موقع|ويب|سايت|صفحه|كارت|بطاقه|منصه)|صاحب (الموقع|الويب|السايت|المنصه|الكارت)|(مطور|مبرمج|مصمم|مؤسس|منشئ|منشي) (الموقع|السايت|الويب|المنصه|الكارت)/.test(n);
  const frMade = /(meen|min|men|mn).*(3amal|3aml|3mal|amal|sana3|sama2|samam|bana|barmag|7ata|ensha2).*(site|website|web|mawqe3|mawqa3|card|platform)|(sa7eb|saheb|sahib).*(el |al )?(site|website|mawqe3|mawqa3|platform)/.test(s);
  if (enMade || arMade || frMade) return { text: MARINA_CREATOR, links: [] };
  if (/(who are you|what are you|your name)/.test(s) || /(انتي|انت|حضرتك) (مين|ايه)|مين (انتي|انت)|ايه اسمك|اسمك ايه/.test(n) || /\b(enti meen|enta meen|meen enti|meen enta|esmek eh|esmek ay)\b/.test(s))
    return { text: "I am Marina, the assistant for Card 19. I can help with any topic in port operations: port models, layout and quays, vessel arrival, mooring, terminals, equipment, the gate, performance, security, environment and port call documents. Write to me in any language and I will answer in the same language.", links: [] };
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening)|salam|salaam|ahlan|ahlen|marhaba|peace|ezayak|ezzayak|izayak|sabah el|3amel eh|a3mel eh|how are you)\b/.test(s) || /^(مرحبا|اهلا|اهلين|السلام|سلام|هاي|هلا|صباح|مساء|ازيك|ازيكم|عامل ايه|اخبارك|كيفك|كيف حالك)/.test(n))
    return { text: "Hello. I am Marina. Ask me anything about port operations. You can write in any language and I will answer in the same language.", links: [] };
  if (/^(thanks|thank you|thx|great|ok|okay|cool|shokran|shukran)\b/.test(s) || /^(شكرا|تسلم|متشكر|ميرسي|مرسي|جميل|تمام|حلو|ماشي|اوكي)/.test(n))
    return { text: "You are welcome. Ask me anything else you want to know.", links: [] };
  if (/(help|what can you do|how do you work)/.test(s) || /ساعد|مساعده|بتعمل ايه|تقدر تعمل ايه/.test(n))
    return { text: "I can explain any unit, figure or source in this card, and answer questions on port operations: port models, layout and quays, VTS and pilotage, mooring and fenders, container, bulk and ro-ro terminals, equipment and automation, the gate and hinterland, performance indicators, ISPS security, environment and shore power, and port call documents. I answer in the language you write in.", links: [] };
  return null;
}
function linkOf(r) { return { label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, href: r.item.href }; }
/* Local answering works on English text (Arabic and Franco are also understood directly). */
function localAnswer(question) {
  const small = marinaSmallEn(question);
  if (small) return small;
  const arabic = marinaHasArabic(question);
  const qTokens = [...new Set(marinaTokens(question + " " + marinaBoost(question)))];
  if (!qTokens.length) return { text: "Ask me about port operations. For example: what is a landlord port, what are the ISPS security levels, or how is berth occupancy calculated.", links: [] };
  const faq = marinaFaqRank(qTokens);
  const ranked = MARINA_INDEX.map(item => ({ item, score: marinaScore(qTokens, item) })).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
  if (faq.length) return { text: faq[0].f.a, links: ranked.slice(0, 3).map(linkOf) };
  const whole = ranked.length && qTokens.some(t => new RegExp("\\b" + t + "\\b", "i").test(ranked[0].item.text));
  if (!ranked.length || !whole) {
    return { text: "I could not match that to a topic yet. I can help with port operations. Try rewording it with a topic word, for example port model, berth, pilot, mooring, terminal, crane, gate, ISPS, shore power or FAL form. These units may help:", links: [1, 4, 6, 11, 14].map(n => UNITS.find(u => u.id === n)).map(u => ({ label: "Unit " + u.id + ": " + u.t, action: "unit", unit: u.id })) };
  }
  const top = ranked[0].item;
  let text = top.answer;
  if (top.kind === "unit") text += "\n\nOpen the unit to see its explanation, sections, figures, common mistakes and sources.";
  if (top.kind === "figure") text += "\n\nOpen the figure to see it in full.";
  return { text, links: ranked.slice(1).map(linkOf) };
}

/* ---- any-language layer: translate the question to English, answer locally, translate the answer back ---- */
const FRANCO_WORDS = /\b(ezay|ezayak|ya|3ayez|3ayz|3ayza|ana|enta|enti|mesh|fe|fi|el|ana|eh|ay|leh|lesa|keda|da|di|dah|dee|msh|bta3|bet3|7aga|haga|momken|law|samaht|shokran|ahlan|izay|ezzay|aih|eih|ya3ny|ya3ni)\b/i;
const EN_WORDS = /\b(the|what|how|why|is|are|does|do|can|port|ship|berth|which|who|when|where|explain|tell|me|about|of|and|in|for)\b/gi;
function marinaIsFranco(q) {
  if (/[^\u0000-\u024F]/.test(q)) return false;
  const en = (q.match(EN_WORDS) || []).length;
  return /[2-9]/.test(q.replace(/\d{2,}/g, "")) && /[a-z][2-9]|[2-9][a-z]/i.test(q) || (FRANCO_WORDS.test(q) && en < 2);
}
function marinaLooksEnglish(q) { return !/[^\u0000-\u024F]/.test(q) && (q.match(EN_WORDS) || []).length >= 1 && !marinaIsFranco(q); }
function withTimeout(url, ms) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  return fetch(url, { signal: ctl.signal }).finally(() => clearTimeout(t));
}
function chunkText(text, max) {
  const parts = text.split(/(?<=[.!?\n])\s+/), out = []; let cur = "";
  parts.forEach(p => { if ((cur + " " + p).trim().length > max && cur) { out.push(cur.trim()); cur = p; } else cur = (cur + " " + p).trim(); });
  if (cur) out.push(cur);
  return out.flatMap(c => { const a = []; for (let i = 0; i < c.length; i += max) a.push(c.slice(i, i + max)); return a; });
}
/* Returns { text, lang } where lang is the detected source language. */
async function translateChunk(text, from, to) {
  try {
    const r = await withTimeout("https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=" + encodeURIComponent(from) + "&tl=" + encodeURIComponent(to) + "&q=" + encodeURIComponent(text), 7000);
    if (r.ok) { const j = await r.json(); return { text: j[0].map(x => x[0]).join(""), lang: j[2] || from }; }
  } catch (e) { /* fall through to the second service */ }
  const pair = (from === "auto" ? "Autodetect" : from) + "|" + to;
  const r2 = await withTimeout("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=" + encodeURIComponent(pair), 7000);
  const j2 = await r2.json();
  if (!j2 || !j2.responseData || !j2.responseData.translatedText) throw new Error("translate failed");
  return { text: j2.responseData.translatedText, lang: from === "auto" ? (j2.responseData.detectedLanguage || "") : from };
}
async function translateText(text, from, to) {
  const chunks = chunkText(text, 450), out = []; let lang = from;
  for (const c of chunks) { const r = await translateChunk(c, from, to); out.push(r.text); if (r.lang && from === "auto") lang = r.lang; }
  return { text: out.join(" "), lang };
}
const MARINA = {
  name: "Marina",
  async ask(question) {
    /* Plug-in point for a real model: send the question to your own backend and return { text, links }.
       Never place an API key in this file. This version answers from the card's own content and uses
       free online translation services to answer in the visitor's language (needs internet). */
    const q = question.trim();
    const arabic = marinaHasArabic(q), franco = marinaIsFranco(q);
    if (marinaLooksEnglish(q)) return localAnswer(q);
    if (franco) { // Franco (Arabic in Latin letters): understood directly, answered in Arabic script
      const res = localAnswer(q);
      try { const t = await translateText(res.text, "en", "ar"); return { text: t.text, links: res.links }; }
      catch (e) { return { text: res.text + "\n\n(Translation is not available now, so I answered in English.)", links: res.links }; }
    }
    if (arabic) { // Arabic script: handled with the Arabic keyword map, answered in Arabic
      const res = localAnswer(q);
      try { const t = await translateText(res.text, "en", "ar"); return { text: t.text, links: res.links }; }
      catch (e) { return { text: res.text + "\n\n(Translation is not available now, so I answered in English.)", links: res.links }; }
    }
    try { // any other language
      const toEn = await translateText(q, "auto", "en");
      const lang = toEn.lang || "auto";
      const res = localAnswer(toEn.text);
      if (lang === "en") return res;
      const back = await translateText(res.text, "en", lang === "auto" ? "en" : lang);
      return { text: back.text, links: res.links };
    } catch (e) {
      return { text: "I could not translate your message just now (it needs an internet connection). Please try again, or ask in English, Arabic or Franco. I can answer in English meanwhile.", links: [] };
    }
  }
};
(function initMarina() {
  const btn = document.getElementById("marinaBtn"), panel = document.getElementById("marinaPanel"), log = document.getElementById("marinaLog"),
    form = document.getElementById("marinaForm"), input = document.getElementById("marinaInput"), closeBtn = document.getElementById("marinaClose");
  if (!btn || !panel || !log || !form || !input) return;
  function add(role, text) { const r = document.createElement("div"); r.className = "msg " + role; r.dir = "auto"; r.textContent = text; log.appendChild(r); log.scrollTop = log.scrollHeight; return r; }
  function addLinks(links) {
    if (!links || !links.length) return;
    const wrap = document.createElement("div"); wrap.className = "msg links";
    links.forEach(l => {
      if (l.action === "link" && l.href) { const a = document.createElement("a"); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; a.textContent = l.label; wrap.appendChild(a); }
      else if (l.action === "unit") { const b = document.createElement("button"); b.type = "button"; b.textContent = l.label; b.onclick = () => { panel.hidden = true; openUnit(l.unit); }; wrap.appendChild(b); }
      else if (l.action === "figure") { const b = document.createElement("button"); b.type = "button"; b.textContent = l.label; b.onclick = () => openFigure(l.file); wrap.appendChild(b); }
    });
    if (wrap.children.length) { log.appendChild(wrap); log.scrollTop = log.scrollHeight; }
  }
  btn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      if (!log.dataset.greeted) { log.dataset.greeted = "1"; add("marina", "I am Marina, the assistant for Card 19. Ask me about any unit, figure or source in this card: port models, berths and quays, pilotage, mooring, terminals, performance indicators, ISPS security, shore power or FAL forms. Write in any language (Arabic, English, Chinese, Persian, Pashto, French and more) and I will answer in the same language."); }
      input.focus();
    }
  });
  if (closeBtn) closeBtn.addEventListener("click", () => { panel.hidden = true; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const q = input.value.trim(); if (!q) return;
    add("user", q); input.value = "";
    const ph = add("marina", "...");
    try { const res = await MARINA.ask(q); ph.textContent = res.text; addLinks(res.links); }
    catch (err) { ph.textContent = "Something went wrong while answering. Try again, or open the units directly."; }
    log.scrollTop = log.scrollHeight;
  });
})();

// ===== init =====
glowSplit(document);
progRender();