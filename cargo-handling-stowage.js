/* =====================================================================
   MARITERRA | FIELD 18 | Cargo Handling & Stowage | cargo-handling-stowage.js
   Sections: NAV, INTRO (swappable), UNITS data, ICONS, page logic, EXAM, MARINA
   ===================================================================== */

// ===== NAV (same shape as Card 17 CARD_NAV) =====
const CARD_NAV = {
  home: { label: "Home", href: "index.html" },
  sections: [{ label: "Academics", href: "academics.html" }],
  prev: { label: "Card 17", href: "maritime-transport-logistics.html" },
  next: null // TBD: set { label: "Card 19", href: "..." } when the next card exists
};
const HERO_IMAGE = "images/c18_hero.png";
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

// ===== NAV render =====
(function () {
  const n = document.getElementById("cardNav");
  const add = (o) => { if (!o) return; const a = document.createElement("a"); a.href = o.href; a.textContent = o.label; n.appendChild(a); };
  add(CARD_NAV.home); CARD_NAV.sections.forEach(add);
  if (CARD_NAV.prev) add({ label: "\u2190 " + CARD_NAV.prev.label, href: CARD_NAV.prev.href });
  if (CARD_NAV.next) add({ label: CARD_NAV.next.label + " \u2192", href: CARD_NAV.next.href });
})();

// ===== UNITS (15 units, sourced; each has sections, mistakes, images and sources) =====
const UNITS = [
{
  id: 1, t: "Cargo Operations Overview", ico: "flow",
  brief: "Cargo types, who does what, and how cargo moves from shipper to receiver.",
  def: "Cargo operations are everything done to load, stow, secure, carry, care for and discharge cargo so that it arrives in the condition in which it was received. The ship, the terminal, the shipper and the receiver each own a part of the chain. The master is responsible for the safety of the ship and the cargo on board, and the chief officer normally plans and supervises the cargo work.",
  sections: [
    { h: "The cargo flow chain", items: [
      "Shipper delivers the cargo by road or rail to the port terminal, where it is stored or stacked.",
      "A quay crane or the ship's own gear loads it. The ship carries it to the port of discharge, where the same steps run in reverse to the receiver.",
      "At every handover, someone checks quantity, condition and documents, and the responsibility moves with the cargo." ] },
    { h: "Main cargo types", items: [
      "Containers (boxed general cargo) and general or breakbulk cargo (bags, pallets, steel, project cargo).",
      "Dry bulk (grain, coal, ore), liquid bulk (oil, chemicals) and liquefied gases (LNG, LPG).",
      "Wheeled cargo on ro-ro ships, refrigerated cargo, and dangerous goods in packages. Each type has its own ship design, equipment and rules." ] },
    { h: "Who does what", items: [
      "Master: final authority on loading and safety. Chief officer: cargo plan, supervision, stability and stress checks.",
      "Terminal or stevedores: handle the cargo ashore and on board under the ship's instructions.",
      "Shipper declares the cargo correctly (weight, nature, dangerous goods). The carrier issues the documents and plans the voyage." ] },
    { h: "The regulatory frame", items: [
      "SOLAS Chapter VI covers the carriage of cargoes and oil fuels, and Chapter VII covers the carriage of dangerous goods.",
      "Cargo-specific codes sit under them: IMSBC (solid bulk), IGC (liquefied gas), IMDG (packaged dangerous goods) and the CSS Code (stowage and securing).",
      "MARPOL controls pollution from cargo operations, mainly oil (Annex I) and noxious liquids (Annex II)." ] }
  ],
  mistakes: [
    "Treating loading as only a crane job and forgetting the plan, stability and documents that come before it.",
    "Assuming the shipper's description of the cargo is always complete, instead of checking it against the documents and the cargo itself.",
    "Mixing up who is responsible at each stage of the chain, which causes claims later."
  ],
  images: [
    { f: "c18_u1_1-cargo-flow-chain", cap: "Cargo flow chain", d: "Cargo flow from shipper to receiver: road or rail transport, port terminal, quay crane loading, ship at sea, port of discharge and receiver." },
    { f: "c18_u1_2-cargo-types", cap: "Main cargo types", d: "The main cargo types carried by sea: containers, general cargo, dry bulk, liquid bulk, gas, vehicles and refrigerated cargo, each with its own ship type." }
  ],
  src: [
    ["IMO: SOLAS convention overview (Chapters VI and VII)", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2c-1974.aspx"],
    ["IMO: MARPOL convention overview", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-%28marpol%29.aspx"]
  ]
},
{
  id: 2, t: "Ship Types, Cargo Spaces & Hatch Covers", ico: "hull",
  brief: "Holds, tween decks, hatch coamings, hatch covers and the main cargo ship types.",
  def: "The cargo space of a ship is shaped by the cargo it is built for. A general cargo ship has holds closed by weathertight hatch covers, often with tween decks that split a hold into levels. Specialised ships replace this layout: cell guides for containers, sloping hoppers for bulk, tanks for liquids and ramps for vehicles.",
  sections: [
    { h: "Parts of a cargo hold", items: [
      "The hold is the space below the main deck. A tween deck is an intermediate deck that divides it into levels, so heavy cargo can be kept low and the weight on lower cargo is limited.",
      "The hatch coaming is the raised steel edge around the hatch opening. The hatch cover sits on it and seals the hold against sea and rain.",
      "Double-bottom and wing tanks beside and below the hold hold ballast, fuel or fresh water." ] },
    { h: "Hatch cover types", items: [
      "Pontoon covers are lifted off by a crane and stacked. Folding covers open by hydraulic arms like a concertina.",
      "Side-rolling covers move sideways on rails. Each type trades opening speed against weight, space and maintenance.",
      "Weathertightness depends on the seals and cleats being in good order, so crews inspect them. A leaking cover is a common cause of wet damage." ] },
    { h: "Ship types and their cargo", items: [
      "General cargo ship and multipurpose ship: holds, tween decks and own cranes for mixed cargo.",
      "Container ship (cell guides, no tween decks), bulk carrier (large holds, topside and hopper tanks), tanker (tanks and pipes), and ro-ro (ramps and vehicle decks).",
      "Gas carriers carry liquefied gas in insulated or pressure tanks, and reefer ships carry refrigerated cargo in cooled holds." ] }
  ],
  mistakes: [
    "Calling a hatch cover \"watertight\". It is built to be weathertight, which is not the same as being able to resist being submerged.",
    "Loading to the full height of a tween deck without checking the deck's strength limit.",
    "Ignoring wet or damaged hatch seals before departure."
  ],
  images: [
    { f: "c18_u2_1-general-cargo-ship-section", cap: "General cargo ship hold section", d: "A section through a general cargo ship showing the hold, tween deck, hatch coaming and cover, and the double-bottom and wing tanks." },
    { f: "c18_u2_2-hatch-cover-types", cap: "Hatch cover types", d: "Three common hatch cover types: pontoon (lifted off by crane), folding (hydraulic arms) and side-rolling (moves along rails)." },
    { f: "c18_u2_3-ship-types-silhouettes", cap: "Cargo ship types", d: "Silhouettes of five cargo ship types, each with its typical cargo space layout." }
  ],
  src: [
    ["IMO: SOLAS convention overview", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2c-1974.aspx"]
  ]
},
{
  id: 3, t: "Stowage Planning & Cargo Calculations", ico: "plan",
  brief: "Stowage factor, broken stowage, port rotation and how a cargo plan is built.",
  def: "A cargo plan decides where each parcel of cargo goes on the ship so that the ship stays safe throughout the voyage and discharge can proceed in port order without extra shifting. The plan balances four things: stability and strength, compatibility between cargoes, port rotation and the loading and discharge rate.",
  sections: [
    { h: "Stowage factor and broken stowage", items: [
      "The stowage factor is the volume that one tonne of cargo occupies (volume of cargo space occupied divided by weight of cargo). A high stowage factor means a bulky cargo.",
      "Broken stowage is the space lost between cargo and the hull, around frames and between irregular packages, and it is not usable.",
      "Space needed = weight × stowage factor, plus an allowance for broken stowage. Example (illustrative): 4,000 t at a stowage factor of 1.25 m3/t needs 5,000 m3 before the broken stowage allowance." ] },
    { h: "Building the plan", items: [
      "Start from the cargo list, the ship's capacity plan and the port rotation.",
      "Spread weight along the ship so that trim, stability and hull strength stay within limits, and keep heavy cargo low.",
      "Stow cargo for the last port of discharge first (lowest, furthest in) and the first discharge port on top, so nothing is overstowed. Overstowage means cargo for an early port is covered by cargo for a later port." ] },
    { h: "Compatibility and limits", items: [
      "Keep incompatible cargoes apart: dangerous goods under segregation rules, wet from dry, odorous or taint-prone from food.",
      "Respect deck and tank-top strength, hatch cover loads and the load line (the maximum allowed draught).",
      "Re-check the plan whenever the cargo or the sailing order changes. A plan that was safe on paper must still be safe after each change." ] }
  ],
  mistakes: [
    "Planning by volume only. A hold can be full by volume and still be light, or heavy and half empty.",
    "Ignoring broken stowage, which leaves the ship short of space at the end of loading.",
    "Overstowing cargo for an early port, so discharge needs unplanned extra moves."
  ],
  images: [
    { f: "c18_u3_1-stowage-factor-broken-stowage", cap: "Stowage factor and broken stowage", d: "Stowage factor equals volume of cargo space occupied divided by weight of cargo, with broken stowage shown as lost space between packages and hull." },
    { f: "c18_u3_2-cargo-plan-port-rotation", cap: "Cargo plan and port rotation", d: "Holds one to five numbered from the bow, with cargo loaded in reverse order of discharge: last discharge port at the bottom and the first on top, so nothing is overstowed." }
  ],
  src: [
    ["IMO: CSS Code (stowage and securing, general principles)", "https://www.imo.org/en/ourwork/safety/pages/css-code.aspx"],
    ["IMO: SOLAS convention overview", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2c-1974.aspx"]
  ]
},
{
  id: 4, t: "Stability, Trim & Hull Strength in Cargo Work", ico: "balance",
  brief: "GM, free surface, trim, list, hogging, sagging and the intact stability criteria.",
  def: "Every cargo movement changes the ship's weight distribution. Stability decides whether the ship returns upright after a heel, trim sets the angle between the keel and the water, and longitudinal strength decides whether the hull girder is bent too far. Cargo work is planned so that all three stay within the limits in the ship's approved stability information.",
  sections: [
    { h: "Transverse stability", items: [
      "GM is the metacentric height, equal to KM minus KG. A positive GM means the ship tends to return upright. Weight placed high raises KG and lowers GM.",
      "Free surface of liquid in partly filled tanks reduces the effective GM, so slack tanks are avoided during cargo work.",
      "The 2008 IS Code sets minimum criteria: GZ of at least 0.20 m at 30 degrees of heel or more, and initial GM of at least 0.15 m after free surface correction." ] },
    { h: "Trim and list", items: [
      "Trim is the difference between the forward and aft draughts. A ship trimmed by the stern is deeper aft.",
      "List is a permanent heel to one side, usually caused by an uneven load or ballast. It is corrected by moving or loading weight to the other side.",
      "Draught, trim and list are read at the start and during cargo work so errors are caught early." ] },
    { h: "Longitudinal strength", items: [
      "Hogging is when the ship's middle is supported by buoyancy and the ends droop. Sagging is when the middle is heavy and the ends are supported.",
      "Shear force and bending moment are checked at set points along the hull, normally with the ship's loading computer.",
      "Loading and discharging sequences are planned so that the limits are not exceeded at any stage, especially on bulk carriers." ] }
  ],
  mistakes: [
    "Checking the final condition only and not the stages of loading and discharge.",
    "Forgetting free surface effect from slack tanks and ballast operations.",
    "Trusting a loading computer without checking that the input data (weights, tank contents) is correct."
  ],
  images: [
    { f: "c18_u4_1-trim-and-list", cap: "Trim and list", d: "Trim by the stern, where the aft draught is greater than the forward draught, and list, where G and B move off the centreline and weight and buoyancy form a heeling couple." },
    { f: "c18_u4_2-hogging-sagging", cap: "Hogging and sagging", d: "Hogging arches the hull upward with the middle supported by buoyancy, and sagging dips the hull with the middle heavy. Bending moment and shear force curves are shown for each case." }
  ],
  src: [
    ["2008 IS Code: intact stability standards (text of the criteria)", "https://imorules.com/GUID-395B2213-38E4-4D30-A520-1A9B42D46F8B.html"],
    ["IMO: 2008 IS Code adoption resolution MSC.267(85)", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.267%2885%29.pdf"]
  ]
},
{
  id: 5, t: "Container Ships: Handling & Stowage", ico: "boxes",
  brief: "Bay-row-tier positions, container types, cell guides, deck lashing and verified gross mass.",
  def: "A container ship carries standard boxes in stacks. Each box has a unique position written as bay, row and tier, and the stack is held in place by cell guides below deck and by lashing and twist locks on deck. The weight of each box must be known before loading, because stack weight, stability and lashing forces all depend on it.",
  sections: [
    { h: "Positions and types", items: [
      "Bay is the position along the length of the ship, row is the position across the ship, and tier is the height. Tiers are numbered with even numbers from the bottom, starting at 02 in the hold, and 82 for the first tier on deck.",
      "Common types: 20 ft and 40 ft dry containers, high cube, reefer, open-top, flat rack and tank containers.",
      "One 20 ft container is 1 TEU. A 40 ft container is 2 TEU." ] },
    { h: "Stowing a container", items: [
      "Below deck, cell guides hold the stacks in place. On deck, containers are secured with twist locks at the corner castings and with lashing rods and turnbuckles, often with lashing bridges.",
      "Heavier containers go lower in the stack. A heavy box high in a stack raises the ship's KG and loads the lashings more.",
      "Reefer containers need to be stowed where a power point is available and in reach for monitoring." ] },
    { h: "Verified gross mass", items: [
      "Since 1 July 2016 SOLAS Chapter VI requires the shipper to verify the gross mass of a packed container and give it in the shipping document before it is loaded.",
      "The terminal and ship use this mass in the stowage plan. A wrong declared weight can overload a stack or upset stability.",
      "The shipper can weigh the packed container, or weigh the contents and add the tare, using an approved method." ] }
  ],
  mistakes: [
    "Using a declared weight that is not verified, or an estimate.",
    "Stowing heavy boxes on top of light boxes in a stack, or ignoring the stack weight limits.",
    "Forgetting that damaged twist locks or lashing gear must be replaced, not reused."
  ],
  images: [
    { f: "c18_u5_1-container-bay-row-tier", cap: "Bay, row and tier", d: "The bay-row-tier coordinate system for container positions: bay along the ship, row across the ship and tier by height, with even tier numbers from the bottom." },
    { f: "c18_u5_2-container-types", cap: "Common container types", d: "Common container types: 20 ft dry, 40 ft dry, high cube, reefer, open-top, flat rack and tank container." },
    { f: "c18_u5_3-deck-container-lashing", cap: "Deck container lashing", d: "Deck container securing: twist locks at the corner castings, lashing rods with turnbuckles and lashing bridges between stacks." }
  ],
  src: [
    ["Container Handbook: container stowage plans (bay-row-tier)", "https://www.containerhandbuch.de/chb_e/stra/stra_01_03_03.html"],
    ["IMO: verification of the gross mass of containers", "https://www.imo.org/en/ourwork/safety/pages/verification-of-the-gross-mass.aspx"],
    ["IMO: MSC.1/Circ.1475, VGM guidelines", "https://wwwcdn.imo.org/localresources/en/OurWork/Safety/Documents/MSC.1%20Circ.1475.pdf"]
  ]
},
{
  id: 6, t: "Cargo Securing & Lashing", ico: "lash",
  brief: "Forces on cargo at sea, securing methods, lashing gear and the Cargo Securing Manual.",
  def: "At sea the ship rolls, pitches and heaves, and every item of cargo feels those accelerations as forces. Securing means keeping cargo from sliding, tipping or breaking loose in those conditions. SOLAS Chapter VI requires cargoes, cargo units and cargo transport units to be loaded, stowed and secured for the whole voyage, and the CSS Code gives the international guidance on how to do it.",
  sections: [
    { h: "Forces on cargo", items: [
      "Accelerations act in three directions: longitudinal (pitching and surging), transverse (rolling) and vertical (heaving). The forces they create cause the majority of securing problems, and transverse forces are usually the largest.",
      "Forces depend on the ship's size and motion, the cargo position on board and the weather expected on the voyage.",
      "Weight alone does not decide the risk. A tall, narrow unit can tip before it slides, so tipping and sliding are both checked." ] },
    { h: "Securing methods", items: [
      "Blocking and bracing use fixed structures, dunnage or timber to stop movement.",
      "Friction between the cargo and the deck helps, and anti-slip mats can raise it. Lashing holds the cargo with wire, chain, webbing or rods from the cargo to fixed securing points.",
      "A good method uses the right mix. Mixing different lashing types on the same unit needs care, because they stretch differently and may not share the load as expected." ] },
    { h: "Gear and the manual", items: [
      "Securing gear has a maximum securing load (MSL) marked by the maker. Use gear in good condition and within its rating.",
      "Typical gear: wire rope and clips, chains, webbing, turnbuckles, shackles, D-rings and lashing plates.",
      "Each ship has an approved Cargo Securing Manual that describes the securing arrangement and the gear. The crew follows it and keeps the gear in order." ] }
  ],
  mistakes: [
    "Using worn, damaged or unrated lashing gear.",
    "Securing for fine weather. The plan must cover the worst weather expected on the voyage.",
    "Leaving lashings slack. Check and tighten them, especially after the first hours at sea and after bad weather."
  ],
  images: [
    { f: "c18_u6_1-forces-on-cargo", cap: "Forces acting on cargo", d: "The three accelerations at sea (longitudinal, transverse and vertical) and the forces they create on cargo, with tipping and sliding shown." },
    { f: "c18_u6_2-lashing-gear", cap: "Lashing gear", d: "Typical securing gear: wire rope with clips, chain, webbing, turnbuckles, shackles and lashing plates." }
  ],
  src: [
    ["IMO: CSS Code (forces and general principles)", "https://www.imo.org/en/ourwork/safety/pages/css-code.aspx"],
    ["IMO: CSS Code, Assembly resolution A.714(17)", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.714(17).pdf"],
    ["UK MCA MGN 699 Annex C: Cargo Securing Manual", "https://www.gov.uk/government/publications/mgn-699-m-guidance-on-the-merchant-shipping-carriage-of-cargoes-regulations-2024/annex-c-stowage-and-securing-cargo-securing-manual"]
  ]
},
{
  id: 7, t: "General, Breakbulk & Heavy-Lift Cargo", ico: "coil",
  brief: "Dunnage, steel coils, bagged and packaged goods, and tandem heavy lifts.",
  def: "Breakbulk is cargo that is handled as separate pieces rather than in a container or in bulk: bags, pallets, crates, steel products and project cargo. It needs more hands-on stowage than boxed cargo, so the quality of the stowage and securing decides the condition at the other end.",
  sections: [
    { h: "Stowage principles", items: [
      "Know the cargo before loading: weight, dimensions, centre of gravity, lifting points and any marks. Check the packing for damage at the quay and record it.",
      "Use dunnage (timber, boards, mats) to protect cargo from the steel floor and from moisture, to spread weight and to separate parcels by mark and port.",
      "Stow in tight, level tiers. Gaps are filled or braced so that the stow cannot shift." ] },
    { h: "Steel products", items: [
      "Steel coils are normally stowed on dunnage with their axes in a fixed direction, in rows that are chocked and wedged to stop rolling.",
      "Steel is heavy per unit of space, so the tank-top and deck strength limits and the position of the weight along the ship must be checked.",
      "Steel is sensitive to wetting and rust, so hatch covers, ventilation and dunnage must keep it dry." ] },
    { h: "Heavy lifts and project cargo", items: [
      "Know the true weight and centre of gravity of the piece, and check that lifting gear and attachment points are rated for it.",
      "A heavy piece lifted with a crane or derrick moves weight outboard and can heel the ship, so the effect on stability is calculated before the lift.",
      "Two cranes can lift a piece in tandem, which requires a lift plan, one person in command of the signals and rigging that shares the load. After landing, the piece is secured to the deck or hold under a written plan." ] }
  ],
  mistakes: [
    "Loading cargo whose weight is only an estimate for a heavy lift.",
    "Stowing steel directly on the steel deck without dunnage, so it slides and rusts.",
    "Lifting without a plan for the stability change when the load is outboard."
  ],
  images: [
    { f: "c18_u7_1-steel-coils-dunnage", cap: "Steel coils on dunnage", d: "Steel coils stowed on dunnage with chocks and wedges to stop them rolling." },
    { f: "c18_u7_2-heavy-lift-tandem", cap: "Tandem heavy lift", d: "A heavy piece lifted in tandem by two cranes, with the load shared between them and a spreader beam." }
  ],
  src: [
    ["IMO: CSS Code (cargo stowage and securing)", "https://www.imo.org/en/ourwork/safety/pages/css-code.aspx"],
    ["IMO: SOLAS convention overview", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2c-1974.aspx"]
  ]
},
{
  id: 8, t: "Dry Bulk Cargo", ico: "pile",
  brief: "IMSBC Code groups, grain shift, liquefaction and safe loading of bulk carriers.",
  def: "Dry bulk cargoes such as grain, coal, iron ore and bauxite are carried loose in the hold. The IMSBC Code is the international rulebook for solid bulk cargoes. It requires the shipper to provide accurate information about the cargo before loading, because the main dangers (shifting, liquefaction, chemical hazards and structural overload) depend on the properties of the cargo.",
  sections: [
    { h: "IMSBC Code groups", items: [
      "Group A: cargoes that may liquefy if shipped at a moisture content above their transportable moisture limit (TML).",
      "Group B: cargoes with a chemical hazard that could create a dangerous situation on a ship.",
      "Group C: cargoes that are neither liable to liquefy nor chemically hazardous. They can still be hazardous in other ways, for example by dust or by shifting." ] },
    { h: "Liquefaction", items: [
      "A cargo that is too wet can turn from a solid-like pile to a fluid on a ship in motion. The fluid surges to one side, the ship loses stability and can capsize.",
      "The shipper must give the moisture content and the TML in a certificate, and the master should not load a Group A cargo that exceeds the TML.",
      "A simple can test is a rough check on board, not a replacement for the certificates." ] },
    { h: "Grain and cargo shift", items: [
      "Grain flows like a fluid when the ship heels. The International Grain Code requires a ship to show that, after an assumed shift of the grain, the heel angle is not more than 12 degrees (or the deck-edge immersion angle, if less), the residual dynamic stability is at least 0.075 metre-radians, and the initial GM is at least 0.30 m.",
      "Holds are filled as full as practicable and trimmed level, and shifting boards or other measures limit movement where holds are not full.",
      "The ship must carry a grain loading document or certificate of authorisation that shows compliance." ] },
    { h: "Loading a bulk carrier", items: [
      "The loading and discharging plan fixes the order of holds and the amount in each to keep the hull stresses and the trim within limits.",
      "Fast loading from a conveyor can overstress the hull if the sequence is wrong, so the master and terminal agree the plan and check progress against it.",
      "Holds are cleaned and dry for the cargo, and hatch covers and bilges are checked before loading." ] }
  ],
  mistakes: [
    "Loading a Group A cargo without checking the moisture certificate and TML.",
    "Treating a Group C cargo as fully safe. It can still shift or create dust.",
    "Following the terminal's loading rate without checking the hull stress at each stage."
  ],
  images: [
    { f: "c18_u8_1-bulk-carrier-section", cap: "Bulk carrier section", d: "A section through a bulk carrier showing a cargo hold, topside tanks, hopper tanks and the hatch cover." },
    { f: "c18_u8_2-grain-shifting", cap: "Grain shifting", d: "Grain shifting to one side when the ship heels, and how it adds to the heeling moment." },
    { f: "c18_u8_3-liquefaction", cap: "Liquefaction", d: "How a wet Group A cargo can change from a solid pile into a fluid when moisture exceeds the transportable moisture limit." }
  ],
  src: [
    ["IMO: IMSBC Code adoption text MSC.268(85), group definitions", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.268%2885%29.pdf"],
    ["IMO: International Grain Code overview", "https://www.imo.org/en/ourwork/safety/pages/grain-code.aspx"],
    ["International Grain Code: stability requirements (text)", "https://www.imorules.com/GUID-1F470238-ED95-4F39-953B-B6DFC021C1A0.html"]
  ]
},
{
  id: 9, t: "Oil & Chemical Tanker Cargo Handling", ico: "drop",
  brief: "Tanker piping, pumps, inert gas, ship-shore safety and pollution rules.",
  def: "A tanker carries liquid cargo in tanks and moves it through pipelines and pumps. The main risks are fire and explosion from flammable vapour, pollution from spills and the effect of liquid movement on stability. Handling is therefore tightly controlled by procedures, checklists and the pollution rules in MARPOL.",
  sections: [
    { h: "Cargo system", items: [
      "Cargo tanks are connected by pipelines, valves and pumps to the manifold, where hoses or loading arms connect the ship to the shore.",
      "The pumps can be in a pump room or submerged in the tanks. Segregated ballast tanks keep ballast water separate from cargo.",
      "Venting systems let vapour out and air in as the tanks load, discharge and change temperature." ] },
    { h: "Inert gas and flammability", items: [
      "An inert gas system fills the vapour space of a tank with gas that has too little oxygen to burn. Tankers fitted with it keep tank atmospheres non-flammable at all times, with the oxygen content at 8% or less by volume and a positive pressure.",
      "Hydrocarbon gas normally carried in petroleum tankers cannot burn in an atmosphere with less than approximately 11% oxygen by volume, so the 8% limit leaves a margin.",
      "Tanks must be gas-free and tested before anyone enters." ] },
    { h: "Safe operations", items: [
      "Before cargo transfer, ship and shore complete and sign a ship-shore safety checklist, agree the transfer rate and signals, and agree the stop procedure.",
      "Follow the industry guide ISGOTT (International Safety Guide for Oil Tankers and Terminals) for procedures such as static electricity control, mooring and gas testing.",
      "The loading and discharging sequence is planned and monitored to keep stability, trim and hull stress within limits." ] },
    { h: "Pollution control", items: [
      "MARPOL Annex I covers oil and Annex II covers noxious liquid substances carried in bulk. Chemical tankers are built and operated under the IBC Code.",
      "Cargo and tank-washing residues must be handled as MARPOL requires, with records kept in the cargo record book.",
      "Spill prevention: watch tank levels, check hoses and valves, keep the ship's shipboard oil pollution emergency plan ready." ] }
  ],
  mistakes: [
    "Opening a tank or allowing entry before the atmosphere is tested and the space is declared safe.",
    "Starting transfer without agreeing the stop signal and emergency stop with the shore.",
    "Letting the inert gas oxygen content rise without immediate corrective action."
  ],
  images: [
    { f: "c18_u9_1-tanker-piping", cap: "Tanker piping", d: "The tanker cargo piping layout with manifold, valves, pipelines and cargo pumps, with the pump room shown as an inset." },
    { f: "c18_u9_2-tanker-section", cap: "Tanker section", d: "A section through an oil tanker showing cargo tanks, slop tank, segregated ballast tanks and double hull." }
  ],
  src: [
    ["IMO: inert gas system guidance, general policy (imorules.com)", "https://www.imorules.com/GUID-62EDC4B3-7444-47F0-8525-ACD00EF56D3D.html"],
    ["OCIMF: inert gas systems, use of inert gas for flammable oil cargoes", "https://www.ocimf.org/document-libary/96-inert-gas-systems-the-use-of-inert-gas-for-the-carriage-of-flammable-oil-cargoes/file"],
    ["IMO: MARPOL convention overview (Annex I and II)", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-%28marpol%29.aspx"]
  ]
},
{
  id: 10, t: "Gas Carriers (LNG & LPG)", ico: "gas",
  brief: "LNG and LPG carriage, tank types, boil-off, cold hazards and the IGC Code.",
  def: "Gas carriers carry liquefied gas in bulk. The gas is turned into a liquid, by cooling or by pressure or both, so that a large amount can be carried in a small volume. The IGC Code sets the design and equipment rules for these ships because the cargo is flammable, very cold or toxic.",
  sections: [
    { h: "LNG carriers", items: [
      "LNG is natural gas cooled to its atmospheric boiling point of about minus 162 degrees Celsius, so it is carried as a liquid at close to atmospheric pressure.",
      "Containment systems: membrane tanks (a thin primary barrier supported by the insulation and the inner hull) and independent tanks such as the spherical Type B (Moss) tank.",
      "Heat leaking into the tanks makes some LNG evaporate. This boil-off gas is managed by using it as fuel, re-liquefying it or other approved methods." ] },
    { h: "LPG carriers", items: [
      "LPG (propane, butane) is carried in one of three ways: fully pressurised, semi-refrigerated (some pressure and some cooling), or fully refrigerated at low temperature near atmospheric pressure.",
      "Pressurised cargoes use cylindrical Type C tanks that can withstand the pressure. Refrigerated cargoes use insulated tanks, which may be of Type A (prismatic) design.",
      "The IGC Code defines independent tank types A, B and C by the design basis." ] },
    { h: "Hazards and handling", items: [
      "Very cold cargo can cause severe cold burns and can make ordinary steel brittle, so the hull must be protected from spills. Special low-temperature materials are used for the tanks and piping.",
      "Gas vapour is flammable and can displace oxygen. Atmospheres are controlled by inerting and gas-freeing procedures before and after cargo operations.",
      "Cool-down, loading, discharge and warm-up follow tight procedures with ship-shore agreement and emergency shutdown links." ] }
  ],
  mistakes: [
    "Spilling cryogenic cargo onto ordinary deck steel.",
    "Skipping inerting and gas-freeing steps when changing cargo or before dry dock.",
    "Treating LNG and LPG as the same: they differ in temperature, pressure and tank design."
  ],
  images: [
    { f: "c18_u10_1-lng-tank-types", cap: "LNG tank types", d: "The main LNG containment types: membrane tanks and independent tanks such as the spherical Moss type." },
    { f: "c18_u10_2-lpg-tank-types", cap: "LPG tank types", d: "LPG tank types: pressurised cylindrical Type C tanks, semi-refrigerated tanks and fully refrigerated tanks." }
  ],
  src: [
    ["IMO: IGC Code overview", "https://www.imo.org/en/ourwork/safety/pages/igc-code.aspx"],
    ["UK P&I Club: Carefully to Carry 2023, gas carriers", "https://www.ukpandi.com/fileadmin/uploads/ukpandi/Documents/uk-p-i-club/carefully-to-carry/2023/UKPI_Carefully_to_Carry_2023_23.pdf"],
    ["Sea-man: LNG vessel types (boiling point about minus 162 C)", "https://sea-man.org/lng-vessel-types.html"]
  ]
},
{
  id: 11, t: "Ro-Ro, Vehicle & Reefer Cargo", ico: "ramp",
  brief: "Ramps and vehicle decks, securing wheeled cargo, and refrigerated cargo in containers.",
  def: "Ro-ro ships carry wheeled cargo that drives or is towed on and off over ramps: cars, trucks, trailers and rolling equipment. Reefer cargo is temperature-controlled cargo, usually in refrigerated containers. Both need continuous attention: the first because the cargo is mobile and fire-sensitive, the second because the cargo spoils if the cold chain breaks.",
  sections: [
    { h: "Ro-ro ships and vehicle decks", items: [
      "Cargo enters over a stern, bow or side ramp onto vehicle decks that may be linked by internal ramps or lifts.",
      "Vehicle decks are large open spaces. If water gets on to them, the free surface can reduce stability very quickly, so closing the openings and watertight doors is critical.",
      "Ro-ro spaces carry special fire safety requirements in SOLAS Chapter II-2, because vehicles carry fuel and a fire can spread quickly." ] },
    { h: "Securing wheeled cargo", items: [
      "Vehicles are secured at the lashing points on the deck with lashings of rated strength, with brakes applied and gear engaged where the CSS Code guidance calls for it.",
      "Trailers are secured at the correct points and supported by trestles where needed. Lashing patterns are set by the vehicle type and the ship's securing manual.",
      "Check that lashings stay tight on passage, and keep tracks clear for crew access." ] },
    { h: "Reefer cargo", items: [
      "A reefer container has its own cooling unit that is plugged into the ship or terminal power. The set point is the carriage temperature given by the shipper.",
      "In a reefer container, cold air is supplied through the T-shaped floor, rises through the cargo and returns along the top. Cargo must be stowed so this airflow is not blocked, and it must not be stacked above the load line marked on the container.",
      "Reefers need a pre-trip inspection of the unit, correct set point and ventilation settings, and monitoring through the voyage." ] }
  ],
  mistakes: [
    "Loading a reefer cargo that is not at the right temperature. A reefer unit holds the temperature but does not cool warm cargo quickly.",
    "Blocking the airflow around the cargo or stowing it above the load line.",
    "Leaving vehicle deck drains or openings in poor condition."
  ],
  images: [
    { f: "c18_u11_1-roro-profile", cap: "Ro-ro ship profile", d: "A ro-ro ship profile showing the stern ramp, vehicle decks and internal ramps." },
    { f: "c18_u11_2-reefer-airflow", cap: "Reefer container airflow", d: "Airflow in a reefer container: refrigeration unit, cold air supply through the T-floor, return air along the top, cargo stowed below the load line and an air gap at the doors." }
  ],
  src: [
    ["IMO: CSS Code overview (ro-ro and vehicle securing guidance)", "https://www.imo.org/en/ourwork/safety/pages/css-code.aspx"],
    ["Skuld: cargo on board reefer vessels and in reefer containers", "https://www.skuld.com/topics/cargo/reefer/cargo-on-board-reefer-vessels-and-in-reefer-containers/"],
    ["Steamship Mutual: reefer cargo in containers (RA 118)", "https://www.steamshipmutual.com/sites/default/files/medialibrary/files/RA118%20-%20Reefer%20Cargo%20in%20Containers.pdf"]
  ]
},
{
  id: 12, t: "Dangerous Goods", ico: "hazard",
  brief: "IMDG Code classes, packaging, marking, segregation terms and documents.",
  def: "Dangerous goods are substances and articles that can harm people, the ship or the environment if carried carelessly. SOLAS Chapter VII makes the IMDG Code the rulebook for dangerous goods carried by sea in packaged form, including in containers. The shipper must classify, pack, mark and declare them correctly, and the ship must stow and segregate them as the Code requires.",
  sections: [
    { h: "The nine classes", items: [
      "Class 1 explosives, class 2 gases, class 3 flammable liquids, class 4 flammable solids, class 5 oxidizing substances and organic peroxides.",
      "Class 6 toxic and infectious substances, class 7 radioactive material, class 8 corrosive substances, class 9 miscellaneous dangerous substances.",
      "Each class has a diamond-shaped label with a symbol and colour, and the class number is shown at the bottom." ] },
    { h: "Shipper's duties and documents", items: [
      "The shipper classifies the goods, uses approved packaging, marks and labels the packages, and provides a dangerous goods declaration to the carrier.",
      "The container is placarded, and the packing must be certified where the Code requires it.",
      "The ship keeps the dangerous goods manifest or special stowage plan, and the master has the right to refuse goods that are not properly declared or packed." ] },
    { h: "Segregation", items: [
      "Segregation keeps incompatible substances apart so that a leak or fire in one does not reach the other.",
      "The IMDG Code uses four segregation terms in increasing severity: away from, separated from, separated by a complete compartment or hold from, and separated longitudinally by an intervening complete compartment or hold from.",
      "The Dangerous Goods List and the segregation table decide the term for each pair, and subsidiary hazards must be considered too." ] },
    { h: "Emergencies", items: [
      "The crew uses the emergency schedules (EmS) for fire and spillage for the goods on board, and knows where the dangerous goods are stowed.",
      "Fire-fighting and protective equipment must be available for the cargo carried.",
      "Report incidents involving dangerous goods as the Code and the flag state require." ] }
  ],
  mistakes: [
    "Accepting dangerous goods with an incomplete or incorrect declaration.",
    "Ignoring subsidiary hazards when choosing segregation.",
    "Stowing dangerous goods next to heat sources or in a position the Code does not allow."
  ],
  images: [
    { f: "c18_u12_1-imdg-classes", cap: "IMDG classes and labels", d: "The nine IMDG Code classes with their labels: explosives, gases, flammable liquids, flammable solids, oxidizing substances, toxic substances, radioactive material, corrosive substances and miscellaneous dangerous substances." },
    { f: "c18_u12_2-dg-segregation", cap: "Segregation of dangerous goods", d: "Segregation terms on a container ship: away from, separated from, and separated by a complete compartment, shown on a deck plan and side view." }
  ],
  src: [
    ["IMO: the IMDG Code", "https://www.imo.org/en/ourwork/safety/pages/dangerousgoods-default.aspx"],
    ["IMDG segregation terms (CEPA brochure on segregation on ships)", "https://www.cepa.be/wp-content/uploads/brochure_scheidingsvoorschriften_op_schepen_eng.pdf"],
    ["IMO: SOLAS convention overview (Chapter VII)", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2c-1974.aspx"]
  ]
},
{
  id: 13, t: "Cargo Gear, Cranes & Port Equipment", ico: "crane",
  brief: "Derricks, ship cranes, gantry cranes, spreaders, safe working load and inspection.",
  def: "Cargo gear is the equipment used to lift and move cargo: derricks and cranes on the ship, and gantry cranes and other equipment in the terminal. Each item has a safe working load (SWL) that must never be exceeded, and every item must be examined, tested and certified as the rules require.",
  sections: [
    { h: "Ship's gear", items: [
      "A derrick is a boom hinged at a mast or post. In a union purchase, two derricks work together: one over the hatch and one over the side, with their runners joined at the hook, so cargo moves between the hatch and the quay without turning the booms.",
      "Ship's cranes are slewing cranes on deck, often serving several holds, and common on multipurpose ships and bulk carriers.",
      "Each item has a rated SWL, which for a crane can change with the radius, so the load chart must be checked." ] },
    { h: "Container gantry cranes", items: [
      "A ship-to-shore gantry crane runs on rails along the quay. A trolley carries the spreader out over the ship and back, and the boom lifts to let the ship pass.",
      "The spreader locks on to the corner castings of the container, and the operator sits in a cabin that moves with the trolley.",
      "The crane's backreach and portal legs allow vehicles to pass under it." ] },
    { h: "Inspection and safe use", items: [
      "Lifting appliances are periodically examined and tested by a competent person, and the results are recorded in the register of lifting appliances, as national rules and the ILO dock work convention require.",
      "Before each use, crew check wires, blocks, hooks, shackles and slings for wear, kinks, cracks and deformation.",
      "Keep clear of loads, use clear signals, never exceed the SWL, and stop lifting in unsafe weather." ] }
  ],
  mistakes: [
    "Lifting without checking the load chart for the radius being used.",
    "Using slings and shackles with unclear or missing SWL markings.",
    "Standing under or near a suspended load."
  ],
  images: [
    { f: "c18_u13_1-derrick-union-purchase", cap: "Derricks in union purchase", d: "Two derricks in a union purchase rig, showing mast, derrick booms, topping lifts, guys, runners and the cargo hook." },
    { f: "c18_u13_2-gantry-crane-spreader", cap: "Container gantry crane", d: "A ship-to-shore container gantry crane: boom, trolley, spreader, operator cabin, portal legs, backreach and quay rail." }
  ],
  src: [
    ["ILO Convention 152, Occupational Safety and Health (Dock Work), 1979", "https://www.ports.org/files/PDFs/C152%20Occupational%20Safety%20and%20Health.pdf"],
    ["ILO: Port Safety and Health Audit Manual", "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@ed_dialogue/@sector/documents/publication/wcms_161214.pdf"]
  ]
},
{
  id: 14, t: "Cargo Care, Ventilation & Safe Practice", ico: "fan",
  brief: "Ship's sweat, cargo sweat, the dew point rule, and entering enclosed spaces safely.",
  def: "Cargo care means keeping cargo in good condition during the voyage. The main enemy is moisture, so ventilation is managed carefully. A second part of safe practice is crew safety: cargo spaces, tanks and holds can be oxygen-deficient or toxic, so entry follows a strict procedure.",
  sections: [
    { h: "Ship's sweat and cargo sweat", items: [
      "Ship's sweat is condensation that forms on the cold steel of the hull and drips on to the cargo. It can happen when a ship moves from a warmer to a colder area and the sea and the steel cool while the hold air is still warm and humid.",
      "Cargo sweat is condensation that forms directly on cold cargo when warmer, more humid air reaches it. A rule of thumb is \"cold to hot, ventilate not\".",
      "Damage includes mould, rust, caking and wet damage, and is a common source of claims." ] },
    { h: "The dew point rule", items: [
      "Ventilate only if the dew point of the outside air is lower than the dew point of the air in the hold. If it is higher, do not ventilate.",
      "This is for moisture control. Some cargoes also need ventilation for other reasons, such as removing gas or heat, and the shipper's instructions apply.",
      "Keep a ventilation log with air and cargo temperatures and the decisions taken." ] },
    { h: "Entering enclosed spaces", items: [
      "Enclosed spaces such as holds, tanks and voids can have too little oxygen or dangerous gas, even when they look safe.",
      "The IMO recommendations call for a risk assessment, a permit to work, ventilation, testing the atmosphere, a rescue team on standby, communication, and a controlled entry.",
      "Normal air is about 20.9% oxygen by volume. The entry criteria are set out in the current recommendations, which were revised in 2025." ] }
  ],
  mistakes: [
    "Ventilating a cold cargo with warm, humid air.",
    "Entering a space to rescue a colleague without the right equipment and plan. Many enclosed space deaths are would-be rescuers.",
    "Relying on an old gas test or on smell."
  ],
  images: [
    { f: "c18_u14_1-ship-and-cargo-sweat", cap: "Ship's sweat and cargo sweat", d: "Ship's sweat forms on cold hull steel and drips on cargo; cargo sweat forms on cold cargo in warm humid air, with ventilation and dew point shown." },
    { f: "c18_u14_2-enclosed-space-entry", cap: "Enclosed space entry steps", d: "The eight steps of enclosed space entry: risk assessment, permit to work, ventilation, atmosphere testing, rescue team standby, communication, entry, and completing and closing the permit." }
  ],
  src: [
    ["IMO: revised recommendations for entering enclosed spaces, MSC.581(110) (2025)", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.581(110).pdf"],
    ["West of England P&I: cargo ventilation and precautions to minimise sweat", "https://www.westpandi.com/globalassets/loss-prevention/loss-prevention-bulletins/west-of-england---loss-prevention-bulletin---cargo-ventilation-and-precautions-to-minimise-sweat.pdf"],
    ["Britannia P&I: essential guide to cargo ventilation", "https://britanniapandi.com/en_gb/guidance/loss-prevention-insight-essential-guide-to-understanding-cargo-ventilation/"],
    ["Steamship Mutual: the problem of sweat", "https://www.steamshipmutual.com/publications/articles/problem-sweat"]
  ]
},
{
  id: 15, t: "Cargo Documentation, Draft Survey & Claims", ico: "doc",
  brief: "Bill of lading, mate's receipt, manifest, stowage plan, draft survey and cargo claims.",
  def: "Documents record what was loaded, in what condition, where it is stowed and who is entitled to it. A draft survey measures how much cargo was loaded by reading the ship's draughts. Claims arise when cargo is lost, short or damaged, and good records are the best defence.",
  sections: [
    { h: "The main documents", items: [
      "Booking note: the shipper's request to the carrier. Mate's receipt: issued by the ship when cargo is received on board, recording its apparent condition.",
      "Bill of lading: a receipt for the goods, evidence of the contract of carriage and, in its negotiable form, a document of title. Cargo manifest: the list of all cargo on the voyage, used by the discharge port and the authorities.",
      "Stowage plan: where each item is stowed. Dangerous goods declaration: the shipper's declaration for dangerous cargo." ] },
    { h: "Draft survey", items: [
      "A draft survey finds the cargo weight from the change in the ship's displacement. Read the draughts at the marks forward, midship and aft on both sides, and measure the water density with a hydrometer.",
      "Displacement is found from the hydrostatic tables, corrected for trim and density. From it, subtract the light ship, ballast, fuel, fresh water and stores. What remains is the cargo, and the survey is done before and after loading.",
      "Conditions affect accuracy: calm water, ballast and tank soundings, and stable readings matter." ] },
    { h: "Claims and records", items: [
      "Under the Hague-Visby Rules, the usual time limit to bring a claim is one year from delivery, and the carrier's liability per package or unit is limited unless a higher value was declared.",
      "Note any damage at delivery, in writing. If it is not apparent at delivery, notice is due within a short period afterwards.",
      "Keep the statement of facts, tally sheets, photographs, temperature records and ventilation logs. Issue a letter of protest when cargo or conditions are not acceptable." ] }
  ],
  mistakes: [
    "Signing for cargo in good condition when it is visibly damaged.",
    "Reading draughts in poor conditions and not recording them.",
    "Missing the time limits for notice of loss or damage, or for starting a claim."
  ],
  images: [
    { f: "c18_u15_1-cargo-document-flow", cap: "Cargo document flow", d: "Cargo documents flow between shipper, shipping line, discharge port and receiver: booking note, mate's receipt, bill of lading, cargo manifest, stowage plan and dangerous goods declaration." },
    { f: "c18_u15_2-draft-survey", cap: "Draft survey", d: "Draft survey elements: draught marks aft, midship and forward, a hull section with ballast, fuel and cargo, the weight components from light ship to displacement, and a hydrometer for water density." }
  ],
  src: [
    ["Hague-Visby Rules: liability limits and deadlines (CarrierLimits)", "https://carrierlimits.com/conventions/hague-visby-rules/"],
    ["Hague-Visby limits table (Wecox Claims Group, Dec 2024)", "https://www.wecoxclaimsgroup.com/wp-content/uploads/2024/12/Conventions-Update-12-2024.pdf"],
    ["SurveyEra: how to perform a draft survey", "https://surveyera.com/draft-survey/how-to-perform-a-draft-survey/"],
    ["Draft survey formulae (Arbrink)", "https://www.arbrink.com/wp-content/uploads/2022/01/DRAFT-SURVEY-FORMULAE.pdf"]
  ]
}
];

// ===== ICONS (glowing, animated line icons, one per unit) =====
const ICONS = {
  flow: '<circle cx="10" cy="24" r="5"/><circle cx="38" cy="12" r="5"/><circle cx="38" cy="36" r="5"/><path d="M15 22L33 14M15 26L33 34"/>',
  hull: '<path d="M4 28h40l-6 10H10z"/><path d="M12 28v-8h10v8M26 28v-12h8v12"/>',
  plan: '<rect x="6" y="6" width="36" height="36" rx="2"/><path d="M6 18h36M6 30h36M18 6v36M30 6v36"/><rect x="19" y="19" width="10" height="10" fill="currentColor" opacity=".35"/>',
  balance: '<path d="M24 6v32M10 40h28M8 14h32"/><path d="M8 14l-4 12h8zM40 14l-4 12h8z"/>',
  boxes: '<rect x="6" y="28" width="16" height="12"/><rect x="26" y="28" width="16" height="12"/><rect x="16" y="14" width="16" height="12"/><path d="M12 28v12M32 28v12M24 14v12"/>',
  lash: '<rect x="8" y="14" width="32" height="22"/><path d="M8 14l32 22M40 14L8 36"/>',
  coil: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="10"/><circle cx="24" cy="24" r="3"/>',
  pile: '<path d="M4 40L20 12l8 14 6-8 10 22z"/><circle cx="14" cy="36" r="1.5"/><circle cx="26" cy="36" r="1.5"/><circle cx="34" cy="34" r="1.5"/>',
  drop: '<path d="M24 5C16 16 12 22 12 29a12 12 0 0 0 24 0c0-7-4-13-12-24z"/><path d="M18 30a6 6 0 0 0 6 6"/>',
  gas: '<circle cx="16" cy="28" r="10"/><circle cx="34" cy="20" r="7"/><path d="M16 18V8M34 13V6"/>',
  ramp: '<path d="M4 38h40M4 38l22-14h18v14"/><circle cx="32" cy="38" r="3"/><circle cx="40" cy="38" r="3"/>',
  hazard: '<path d="M24 4l20 20-20 20L4 24z"/><path d="M24 14v12"/><circle cx="24" cy="32" r="1.6" fill="currentColor"/>',
  crane: '<path d="M10 42V8h6v34M10 14l30 6M16 8l24 12"/><path d="M36 20v14"/><path d="M36 34a3 3 0 1 1-3 3"/>',
  fan: '<circle cx="24" cy="24" r="4"/><path d="M24 20c-2-8 4-14 10-12-1 6-4 10-10 12zM28 24c8-2 14 4 12 10-6-1-10-4-12-10zM24 28c2 8-4 14-10 12 1-6 4-10 10-12zM20 24c-8 2-14-4-12-10 6 1 10 4 12 10z"/>',
  doc: '<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8M18 22h14M18 28h14M18 34h10"/>'
};
const ICON_ANIM = { flow: "sway", hull: "bob", plan: "pulse", balance: "rock", boxes: "bob", lash: "pulse", coil: "spin", pile: "bob", drop: "bob", gas: "pulse", ramp: "sway", hazard: "pulse", crane: "swing", fan: "spin", doc: "bob" };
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
const PROG_KEY = "card18_progress_v1";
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
(function () {
  const h = document.getElementById("heroBg");
  if (h) h.style.backgroundImage = "linear-gradient(90deg,rgba(8,11,28,.94) 0%,rgba(8,11,28,.78) 38%,rgba(8,11,28,.12) 72%),url('" + HERO_IMAGE + "')";
})();

// =====================================================================
// EXAM: 40 questions, pass mark 70%
// =====================================================================
const QUIZ_PASS = 0.70;
/* [type, question, options (mcq) or answer, correct index (mcq) / true-false / number, explanation, tolerance] */
const QUIZ = [
  { t: "mcq", q: "Who normally plans and supervises the cargo work on board, under the master's authority?", o: ["The terminal operator", "The chief officer", "The shipper", "The port agent"], a: 1, why: "The master has overall responsibility, and the chief officer normally plans and supervises the cargo work. The terminal and shipper have their own duties but do not run the ship's cargo plan." },
  { t: "mcq", q: "Which SOLAS chapter deals with the carriage of dangerous goods?", o: ["Chapter II-1", "Chapter VI", "Chapter VII", "Chapter IX"], a: 2, why: "Chapter VI covers the carriage of cargoes and oil fuels. Chapter VII covers dangerous goods, and makes the IMDG Code apply." },
  { t: "mcq", q: "What is a tween deck?", o: ["A type of hatch cover", "An intermediate deck that divides a hold into levels", "A ballast tank beside the hold", "A ramp for vehicles"], a: 1, why: "A tween deck is an intermediate deck in a hold. It allows heavy cargo to be kept low and limits the weight on cargo below." },
  { t: "mcq", q: "Which hatch cover type opens using hydraulic arms, like a concertina?", o: ["Pontoon", "Side-rolling", "Folding", "Tarpaulin"], a: 2, why: "Folding covers open on hydraulic arms. Pontoon covers are lifted off by a crane and side-rolling covers move on rails." },
  { t: "mcq", q: "The stowage factor is:", o: ["The weight of cargo per unit of volume", "The volume that one tonne of cargo occupies", "The freight cost per tonne", "The number of packages in a hold"], a: 1, why: "Stowage factor is volume divided by weight, for example m3 per tonne. A high stowage factor means a bulky cargo." },
  { t: "mcq", q: "Broken stowage is:", o: ["Cargo damaged during loading", "Space lost between the cargo and the hull and between packages", "Cargo moved from one hold to another", "Extra cargo carried on deck"], a: 1, why: "Broken stowage is unusable space around irregular packages and structure. It must be allowed for when planning space." },
  { t: "mcq", q: "To avoid overstowage, where should cargo for the first port of discharge be stowed?", o: ["At the very bottom of the hold", "On top or otherwise accessible, not covered by cargo for later ports", "Only in the aft hold", "Always on deck"], a: 1, why: "Cargo is loaded in reverse order of discharge, so the first discharge port's cargo is on top and nothing has to be moved to reach it." },
  { t: "mcq", q: "What does a positive GM mean?", o: ["The ship tends to return upright after being heeled", "The ship is overloaded", "The ship is trimmed by the head", "The ship has a permanent list"], a: 0, why: "A positive metacentric height gives a righting lever, so the ship returns upright. It is the basic measure of initial stability." },
  { t: "num", q: "KM = 8.6 m and KG = 7.7 m. Calculate GM in metres.", a: 0.9, tol: 0.02, why: "GM = KM - KG = 8.6 - 7.7 = 0.9 m." },
  { t: "mcq", q: "What is the effect of a free surface in a slack tank?", o: ["It raises the metacentric height", "It reduces the effective GM", "It has no effect on stability", "It reduces hull bending"], a: 1, why: "Liquid moving in a partly filled tank shifts weight to the low side and reduces effective GM. This is the free surface effect." },
  { t: "mcq", q: "Hogging is when:", o: ["The ship is trimmed by the stern", "The middle of the ship is supported by buoyancy and the ends droop", "The ship lists to port", "The middle of the ship is heavy and the ends are supported"], a: 1, why: "Hogging arches the hull upward. The opposite, with the middle heavy, is sagging." },
  { t: "mcq", q: "The 2008 IS Code requires the initial metacentric height, after free surface correction, to be at least:", o: ["0.05 m", "0.15 m", "0.50 m", "1.00 m"], a: 1, why: "The criteria include an initial GM of at least 0.15 m and a righting lever GZ of at least 0.20 m at 30 degrees or more." },
  { t: "mcq", q: "In the bay-row-tier system, tiers in the hold are numbered from:", o: ["01", "02", "10", "82"], a: 1, why: "Tiers use even numbers starting at 02 in the hold. The first tier on deck, standing on the hatches, is 82." },
  { t: "mcq", q: "A 40 ft container is counted as:", o: ["1 TEU", "2 TEU", "4 TEU", "0.5 TEU"], a: 1, why: "TEU means twenty-foot equivalent unit. A 20 ft box is 1 TEU and a 40 ft box is 2 TEU." },
  { t: "mcq", q: "Who must provide the verified gross mass of a packed container?", o: ["The shipper", "The crane operator", "The port state authority", "The pilot"], a: 0, why: "Under SOLAS Chapter VI (in force since 1 July 2016), the shipper verifies the gross mass and states it in the shipping document." },
  { t: "mcq", q: "Where should heavier containers be stowed in a stack?", o: ["As low as practicable", "At the top", "Only in the bow", "Anywhere, mass does not matter"], a: 0, why: "Heavy boxes low keep the ship's KG low and limit loads on the lashings." },
  { t: "mcq", q: "Forces on cargo at sea mainly come from:", o: ["Accelerations caused by ship motions", "Cargo temperature", "Tides", "Sunlight"], a: 0, why: "Rolling, pitching and heaving create accelerations in three directions, and these cause the forces that securing must resist." },
  { t: "mcq", q: "What does MSL stand for on securing gear?", o: ["Maximum securing load", "Minimum stowage length", "Main safety line", "Mean sea level"], a: 0, why: "The maximum securing load is the rating of the lashing item, and it must not be exceeded." },
  { t: "mcq", q: "Which document describes the securing arrangements of a ship?", o: ["Cargo Securing Manual", "Bill of lading", "Mate's receipt", "Booking note"], a: 0, why: "SOLAS requires securing in accordance with the ship's approved Cargo Securing Manual." },
  { t: "num", q: "A cargo of 4,000 tonnes has a stowage factor of 1.25 m3/t. How many cubic metres does it occupy, ignoring broken stowage?", a: 5000, tol: 0.01, why: "Volume = weight x stowage factor = 4,000 x 1.25 = 5,000 m3." },
  { t: "mcq", q: "IMSBC Group A cargoes are those that:", o: ["May liquefy if shipped above their transportable moisture limit", "Have a chemical hazard", "Are neither liable to liquefy nor chemically hazardous", "Are only grains"], a: 0, why: "Group A may liquefy, Group B has a chemical hazard, and Group C is neither." },
  { t: "num", q: "A ship carries 120 x 40 ft containers and 80 x 20 ft containers. How many TEU is this?", a: 320, tol: 0.001, why: "120 x 2 + 80 x 1 = 320 TEU." },
  { t: "mcq", q: "Under the International Grain Code, the initial GM after free surface correction must be at least:", o: ["0.15 m", "0.30 m", "0.50 m", "1.00 m"], a: 1, why: "The Grain Code also limits the heel after a grain shift to 12 degrees (or the deck-edge immersion angle if less) and requires 0.075 metre-radians of residual dynamic stability." },
  { t: "mcq", q: "According to the Grain Code, the heel angle after a grain shift must not be more than:", o: ["5 degrees", "12 degrees", "20 degrees", "30 degrees"], a: 1, why: "12 degrees, or the angle at which the deck edge is immersed if that is less, for ships built on or after 1 January 1994." },
  { t: "mcq", q: "On an inerted tanker, the oxygen content of cargo tank atmospheres should be kept at:", o: ["8% or less by volume", "21% by volume", "At least 11% by volume", "There is no limit"], a: 0, why: "Tanks are kept at 8% oxygen or less with positive pressure. Hydrocarbon gas cannot burn below about 11%, so 8% gives a margin." },
  { t: "mcq", q: "MARPOL Annex I deals with:", o: ["Oil", "Noxious liquid substances in bulk", "Sewage", "Air pollution"], a: 0, why: "Annex I covers oil. Annex II covers noxious liquid substances carried in bulk." },
  { t: "mcq", q: "LNG is carried as a liquid at about:", o: ["Minus 162 degrees Celsius", "0 degrees Celsius", "Minus 40 degrees Celsius", "Plus 20 degrees Celsius"], a: 0, why: "LNG is natural gas cooled to about minus 162 degrees Celsius, its boiling point at close to atmospheric pressure." },
  { t: "mcq", q: "Which tank type is used for pressurised LPG?", o: ["Type C cylindrical tank", "Membrane tank", "Open hopper", "Cell guide"], a: 0, why: "Type C tanks are designed to hold pressure, so they suit fully pressurised and semi-refrigerated LPG." },
  { t: "mcq", q: "In a reefer container, cold air is normally supplied:", o: ["Through the T-shaped floor", "From the roof only", "From the door", "By natural convection only"], a: 0, why: "Cold air flows along the T-floor, rises through the cargo and returns along the top, so the airflow must not be blocked." },
  { t: "mcq", q: "Which is the dangerous goods class for flammable liquids?", o: ["Class 1", "Class 2", "Class 3", "Class 8"], a: 2, why: "Class 3 is flammable liquids. Class 1 is explosives, class 2 gases and class 8 corrosive substances." },
  { t: "mcq", q: "Which IMDG segregation term is the strictest of the four?", o: ["Away from", "Separated from", "Separated by a complete compartment or hold from", "Separated longitudinally by an intervening complete compartment or hold from"], a: 3, why: "The four terms rise in severity from 1 (away from) to 4 (separated longitudinally by an intervening complete compartment or hold from)." },
  { t: "mcq", q: "The dew point rule says to ventilate when:", o: ["The dew point of the outside air is lower than that of the air in the hold", "The dew point of the outside air is higher than that of the air in the hold", "The ship is in port", "The cargo is warm"], a: 0, why: "Ventilating with drier outside air removes moisture. If the outside air has a higher dew point, ventilation would add moisture and cause sweat." },
  { t: "mcq", q: "Ship's sweat is condensation that forms:", o: ["On cold hull steel and drips onto the cargo", "Only on warm cargo", "Inside ballast tanks only", "Only in port"], a: 0, why: "Ship's sweat forms on cold steel surfaces. Cargo sweat forms directly on cold cargo in warm humid air." },
  { t: "mcq", q: "Which is NOT a function of a bill of lading?", o: ["Receipt for the goods", "Evidence of the contract of carriage", "Document of title in its negotiable form", "Certificate of the ship's seaworthiness"], a: 3, why: "A bill of lading is a receipt, evidence of the contract and, if negotiable, a document of title. It does not certify seaworthiness." },
  { t: "mcq", q: "Under the Hague-Visby Rules, the usual time limit to bring a cargo claim is:", o: ["30 days", "6 months", "One year", "Five years"], a: 2, why: "The Rules set a time limit of one year from delivery, or from the date delivery should have taken place." },
  { t: "num", q: "The forward draught is 6.2 m and the aft draught is 7.0 m. What is the trim by the stern, in metres?", a: 0.8, tol: 0.02, why: "Trim = aft draught - forward draught = 7.0 - 6.2 = 0.8 m, by the stern." },
  { t: "tf", q: "Hatch covers are designed to be weathertight, not to withstand the ship being submerged.", a: true, why: "Weathertight means they keep out rain and spray and heavy seas on deck, which is not the same as being able to resist submersion." },
  { t: "tf", q: "Group C bulk cargoes can never be hazardous.", a: false, why: "Group C is neither liable to liquefy nor chemically hazardous, but the cargo can still be hazardous, for example through dust or shifting." },
  { t: "tf", q: "The effect of a heavy lift on stability should be calculated before the lift.", a: true, why: "A load outboard on a crane or derrick creates a heeling moment, so it is calculated in advance." },
  { t: "tf", q: "A space that smells normal is safe to enter without testing the atmosphere.", a: false, why: "Dangerous atmospheres can be odourless. The atmosphere must be tested with calibrated equipment before entry." }
];

const quizBox = document.getElementById("quizBox");
document.getElementById("startQuiz").addEventListener("click", () => { quizBox.hidden = false; renderQuiz(); quizBox.scrollIntoView({ behavior: "smooth" }); });
function renderQuiz() {
  const typeNames = { mcq: "multiple choice", tf: "true / false", num: "calculation" };
  let html = '<p class="note">' + QUIZ.length + " questions. Pass mark " + Math.round(QUIZ_PASS * 100) + "% (" + Math.ceil(QUIZ.length * QUIZ_PASS) + " correct). Calculation answers can be entered as decimals.</p>";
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
  const total = QUIZ.length, pct = scored / total, pass = pct >= QUIZ_PASS;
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
// MARINA: the card assistant. English answers only; understands Arabic and Franco input.
// =====================================================================
const MARINA_CREATOR = "This website was made by Eng. Zeinab Mohamed, Software Engineering & Social Work (future job title: Social Specialist).";
const MARINA_STOP = new Set(("the a an and or of to in on for with about what how why does do is are was were can could you me my i we it its this that these those explain tell show give find please from at by as be been being there their then than into over under more most less least which who whom whose when where").split(" "));
function marinaTokens(text) { return String(text || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(w => w.length > 2 && !MARINA_STOP.has(w)); }
function marinaNorm(s) {
  return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[\u0625\u0623\u0622]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064a").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064a");
}
const MARINA_FAQ = [
  { k: "teu feu twenty foot equivalent container capacity slots", a: "A TEU is a twenty-foot equivalent unit. A 20 ft container is 1 TEU and a 40 ft container is 2 TEU, so a ship's capacity is counted in TEU." },
  { k: "stowage factor volume per tonne bulky", a: "The stowage factor is the volume that one tonne of cargo occupies (volume of cargo space occupied divided by weight of cargo). A high stowage factor means a bulky cargo. Space needed = weight x stowage factor, plus an allowance for broken stowage." },
  { k: "broken stowage lost space", a: "Broken stowage is the unusable space between cargo and the hull, around frames and between irregular packages. It must be added to the space calculation." },
  { k: "overstow overstowage port rotation order discharge", a: "Overstowage happens when cargo for an early port is covered by cargo for a later port. To avoid it, load in the reverse order of discharge, so the first discharge port's cargo is on top." },
  { k: "gm metacentric height stability righting", a: "GM is the metacentric height, KM minus KG. A positive GM means the ship tends to return upright. The 2008 IS Code requires at least 0.15 m initial GM after free surface correction, and a GZ of at least 0.20 m at 30 degrees or more." },
  { k: "free surface slack tank liquid", a: "Free surface is the effect of liquid moving in a partly filled tank. It reduces the ship's effective GM, so slack tanks are avoided during cargo work." },
  { k: "hogging sagging hull bending moment shear force strength", a: "Hogging is when the middle of the ship is supported by buoyancy and the ends droop. Sagging is when the middle is heavy and the ends are supported. Bending moment and shear force are checked, usually with the loading computer." },
  { k: "trim list draught draft forward aft heel", a: "Trim is the difference between the forward and aft draughts. List is a permanent heel to one side, usually from uneven loading or ballast." },
  { k: "vgm verified gross mass weighing container weight solas", a: "Under SOLAS Chapter VI, since 1 July 2016 the shipper must verify the gross mass of a packed container and state it in the shipping document before loading. The ship and terminal use it in the stowage plan." },
  { k: "bay row tier container position numbering", a: "A container position is written as bay (along the ship), row (across the ship) and tier (height). Tiers use even numbers from 02 in the hold, and 82 for the first tier on deck." },
  { k: "twist lock lashing rod turnbuckle lashing bridge cell guide container securing", a: "Below deck, cell guides hold container stacks. On deck, containers are secured with twist locks at the corner castings and with lashing rods and turnbuckles, often with lashing bridges. Heavier boxes go lower in the stack." },
  { k: "msl maximum securing load lashing rating", a: "MSL is the maximum securing load, the rating of a lashing item. Gear must be used within its MSL and be in good condition." },
  { k: "cargo securing manual csm css code solas securing", a: "SOLAS Chapter VI requires cargoes to be loaded, stowed and secured for the whole voyage according to the ship's approved Cargo Securing Manual. The CSS Code gives the international guidance on stowage and securing." },
  { k: "forces cargo acceleration roll pitch heave", a: "At sea the ship's motions create accelerations in three directions (longitudinal, transverse and vertical). The forces they produce cause the majority of securing problems." },
  { k: "dunnage timber wood protect separate", a: "Dunnage is timber, boards or mats used to protect cargo from the steel and from moisture, to spread weight, and to separate parcels." },
  { k: "imsbc bulk solid group a b c", a: "The IMSBC Code covers solid bulk cargoes. Group A cargoes may liquefy, Group B have a chemical hazard, and Group C are neither liable to liquefy nor chemically hazardous." },
  { k: "tml transportable moisture limit liquefaction can test", a: "The transportable moisture limit (TML) is the moisture limit for the safe carriage of a Group A cargo. Above it the cargo may liquefy on a ship in motion and cause loss of stability. The shipper must provide the moisture content and the TML in a certificate." },
  { k: "grain code grain shift heel 12 degrees", a: "The International Grain Code requires that after an assumed shift of grain the heel angle is no more than 12 degrees (or the deck-edge immersion angle if less), the residual dynamic stability is at least 0.075 metre-radians, and the initial GM is at least 0.30 m." },
  { k: "inert gas oxygen tanker flammable", a: "An inert gas system keeps the cargo tank atmosphere non-flammable. Oxygen is kept at 8% or less by volume with positive pressure. Hydrocarbon gas cannot burn below about 11% oxygen." },
  { k: "isgott tanker terminal checklist safety guide", a: "ISGOTT is the International Safety Guide for Oil Tankers and Terminals. Ship and shore complete a ship-shore safety checklist before cargo transfer and agree the rate, signals and stop procedure." },
  { k: "marpol oil annex pollution chemical noxious", a: "MARPOL Annex I covers oil and Annex II covers noxious liquid substances carried in bulk. Chemical tankers are built and operated under the IBC Code." },
  { k: "lng liquefied natural gas boil-off membrane moss minus 162", a: "LNG is natural gas cooled to about minus 162 degrees Celsius so it is carried as a liquid near atmospheric pressure. Tanks may be membrane or independent (such as spherical Type B). Boil-off gas from heat leakage is managed by using it as fuel, re-liquefying it or other approved methods." },
  { k: "lpg propane butane pressurised refrigerated semi-refrigerated type c", a: "LPG is carried fully pressurised, semi-refrigerated, or fully refrigerated. Pressurised cargo uses Type C cylindrical tanks. The IGC Code defines independent tank types A, B and C." },
  { k: "igc code gas carrier", a: "The IGC Code sets the design and equipment rules for ships carrying liquefied gases in bulk, because the cargo is flammable, very cold or toxic." },
  { k: "imdg dangerous goods class labels placard", a: "The IMDG Code has nine classes: 1 explosives, 2 gases, 3 flammable liquids, 4 flammable solids, 5 oxidizing substances and organic peroxides, 6 toxic and infectious substances, 7 radioactive material, 8 corrosive substances, 9 miscellaneous dangerous substances." },
  { k: "segregation away from separated complete compartment longitudinally", a: "IMDG segregation has four terms in rising severity: away from, separated from, separated by a complete compartment or hold from, and separated longitudinally by an intervening complete compartment or hold from. Subsidiary hazards must be considered." },
  { k: "reefer refrigerated container airflow t-floor set point", a: "A reefer container has its own cooling unit plugged into power. Cold air is supplied through the T-shaped floor, rises through the cargo and returns along the top, so cargo must not block airflow and must stay below the load line marked in the container. Cargo should arrive at the right temperature, because the unit holds temperature, it does not cool warm cargo quickly." },
  { k: "roro ro-ro ramp vehicle lashing deck water", a: "Ro-ro ships carry wheeled cargo over ramps. Vehicles are secured at lashing points with rated lashings. Water on a vehicle deck creates a free surface and can reduce stability very quickly." },
  { k: "sweat condensation ship sweat cargo sweat dew point ventilation", a: "Ship's sweat is condensation on cold hull steel that drips on cargo. Cargo sweat forms on cold cargo in warm humid air. The dew point rule: ventilate if the dew point of the outside air is lower than that of the hold air, and do not ventilate if it is higher." },
  { k: "enclosed space entry permit atmosphere test oxygen rescue", a: "Enclosed spaces can have too little oxygen or dangerous gas. Entry needs a risk assessment, permit to work, ventilation, atmosphere testing, a rescue team on standby, communication and controlled entry. The recommendations were revised by IMO resolution MSC.581(110) in 2025." },
  { k: "bill of lading document title receipt manifest mate", a: "A bill of lading is a receipt for the goods, evidence of the contract of carriage and, in its negotiable form, a document of title. A mate's receipt is issued when cargo is received on board. The cargo manifest lists all cargo on the voyage." },
  { k: "draft survey draught survey displacement hydrometer cargo weight", a: "A draft survey finds the cargo weight from the change in displacement. Read the draughts at the forward, midship and aft marks on both sides, measure the water density with a hydrometer, find displacement from the hydrostatic tables, and subtract light ship, ballast, fuel, fresh water and stores." },
  { k: "hague visby claim liability time limit one year", a: "Under the Hague-Visby Rules the usual time limit for a cargo claim is one year from delivery, and the carrier's liability per package or unit is limited unless a higher value was declared. Note damage in writing at delivery." },
  { k: "swl safe working load crane derrick union purchase gantry spreader", a: "SWL is the safe working load and must never be exceeded. A union purchase uses two derricks, one over the hatch and one over the side. A gantry crane's trolley carries a spreader that locks on to a container's corner castings." },
  { k: "solas chapter vi vii cargoes dangerous", a: "SOLAS Chapter VI covers the carriage of cargoes and oil fuels, and Chapter VII covers dangerous goods. Codes such as IMSBC, IGC, IMDG and the CSS Code sit under them." },
  { k: "hatch cover pontoon folding side rolling weathertight coaming", a: "Hatch covers are weathertight, not designed to resist submersion. Pontoon covers are lifted by crane, folding covers open on hydraulic arms, and side-rolling covers move on rails. The raised edge of the hatch opening is the coaming." },
  { k: "marina assistant who are you", a: "I am Marina, the assistant for Card 18. I answer in English and I can help with any topic in cargo handling and stowage." }
];
const MARINA_AR = [
  [/\u062d\u0627\u0648\u064a|\u0643\u0648\u0646\u062a\u064a\u0646\u0631|\u0643\u0648\u0646\u062a\u0646\u0631/, "container teu bay row tier"],
  [/\u062a\u0633\u062a\u064a\u0641|\u0631\u0635|\u062a\u062e\u0632\u064a\u0646|\u062a\u0648\u0632\u064a\u0639 \u0627\u0644\u062d\u0645\u0648\u0644\u0647/, "stowage factor plan"],
  [/\u0631\u0628\u0637|\u062a\u062b\u0628\u064a\u062a|\u0644\u0627\u0634\u064a\u0646\u062c|\u062a\u0623\u0645\u064a\u0646 \u0627\u0644\u062d\u0645\u0648\u0644\u0647/, "lashing securing cargo securing manual"],
  [/\u062b\u0628\u0627\u062a|\u0627\u062a\u0632\u0627\u0646|\u062a\u0648\u0627\u0632\u0646|\u0645\u064a\u0644\u0627\u0646|\u062c\u064a \u0627\u0645/, "stability gm free surface list trim"],
  [/\u063a\u0627\u0637\u0633|\u063a\u0637\u0633|\u0645\u0633\u062d \u0627\u0644\u063a\u0627\u0637\u0633/, "draft survey trim"],
  [/\u062d\u0628\u0648\u0628|\u0642\u0645\u062d|\u0633\u0627\u0626\u0628\u0647|\u0634\u062d\u0646\u0627\u062a \u0633\u0627\u0626\u0628\u0647|\u0641\u062d\u0645|\u062e\u0627\u0645\u0627\u062a/, "dry bulk grain imsbc liquefaction"],
  [/\u062a\u0645\u064a\u0639|\u0633\u064a\u0648\u0644\u0647/, "liquefaction transportable moisture limit"],
  [/\u0646\u0627\u0642\u0644\u0647 \u0646\u0641\u0637|\u0646\u0641\u0637|\u0628\u062a\u0631\u0648\u0644|\u0646\u0627\u0642\u0644\u0647 \u0643\u064a\u0645\u0627\u0648\u064a/, "tanker oil chemical inert gas marpol"],
  [/\u063a\u0627\u0632 \u0645\u0633\u0627\u0644|\u063a\u0627\u0632 \u0637\u0628\u064a\u0639\u064a|\u0627\u0644 \u0627\u0644 \u062c\u064a|\u0627\u0644 \u0628\u064a \u062c\u064a|\u063a\u0627\u0632/, "lng lpg gas carrier igc"],
  [/\u0628\u0636\u0627\u064a\u0639 \u062e\u0637\u0631\u0647|\u0628\u0636\u0627\u0626\u0639 \u062e\u0637\u0631\u0647|\u0645\u0648\u0627\u062f \u062e\u0637\u0631\u0647|\u062e\u0637\u0631\u0647|\u062e\u0637\u064a\u0631/, "dangerous goods imdg segregation"],
  [/\u0648\u0646\u0634|\u0631\u0627\u0641\u0639\u0647|\u0648\u0646\u0634\u0627\u062a|\u0628\u0631\u062c \u0627\u0644\u0634\u062d\u0646|\u0633\u0644\u0627\u0644\u0647/, "crane gantry derrick spreader swl"],
  [/\u062a\u0647\u0648\u064a\u0647|\u062a\u0639\u0631\u0642|\u0646\u062f\u0627\u0648\u0647|\u062a\u0643\u062b\u0641/, "ventilation sweat dew point"],
  [/\u0645\u0633\u062a\u0646\u062f|\u0648\u062b\u0627\u0626\u0642|\u0628\u0648\u0644\u064a\u0635\u0647|\u0628\u064a\u0627\u0646 \u0627\u0644\u0634\u062d\u0646|\u0627\u0648\u0631\u0627\u0642/, "bill of lading manifest documents"],
  [/\u0645\u0637\u0627\u0644\u0628\u0647|\u062a\u0639\u0648\u064a\u0636|\u0645\u0637\u0627\u0644\u0628\u0627\u062a|\u062a\u0644\u0641 \u0627\u0644\u0628\u0636\u0627\u0639\u0647|\u0627\u0636\u0631\u0627\u0631/, "claim hague visby"],
  [/\u062b\u0644\u0627\u062c\u0647|\u0645\u0628\u0631\u062f|\u062a\u0628\u0631\u064a\u062f|\u0645\u062c\u0645\u062f/, "reefer refrigerated"],
  [/\u0633\u064a\u0627\u0631\u0627\u062a|\u0631\u0648 \u0631\u0648|\u0631\u0648\u0631\u0648|\u0645\u0631\u0643\u0628\u0627\u062a|\u0645\u0646\u062d\u062f\u0631/, "roro ramp vehicle"],
  [/\u0641\u0636\u0627\u0621 \u0645\u063a\u0644\u0642|\u062f\u062e\u0648\u0644 \u0627\u0644\u062e\u0632\u0627\u0646|\u0627\u0644\u062f\u062e\u0648\u0644 \u0644\u0644\u062e\u0632\u0627\u0646|\u0623\u0643\u0633\u062c\u064a\u0646|\u0627\u0643\u0633\u062c\u064a\u0646/, "enclosed space entry oxygen"],
  [/\u0633\u0641\u064a\u0646\u0647|\u0633\u0641\u0646|\u0645\u0631\u0643\u0628|\u0628\u0627\u062e\u0631\u0647/, "ship types hold hatch"],
  [/\u0634\u062d\u0646|\u062d\u0645\u0648\u0644\u0647|\u0628\u0636\u0627\u0639\u0647/, "cargo handling stowage"],
  [/\u0642\u0627\u0646\u0648\u0646|\u0627\u062a\u0641\u0627\u0642\u064a\u0647|\u0644\u0648\u0627\u0626\u062d|\u0633\u0644\u0627\u0645\u0647/, "solas marpol regulation"]
];
const MARINA_FR = [
  [/\b(7awiya|hawiya|7awya|container|conteiner|kontainer)\b/, "container teu bay row tier"],
  [/\b(tastif|tasteef|rass|rasss)\b/, "stowage factor plan"],
  [/\b(rabt|rapt|tathbeet|lashing)\b/, "lashing securing"],
  [/\b(thabat|sabat|stability|tawazon)\b/, "stability gm free surface"],
  [/\b(7obob|hobob|8amh|grain)\b/, "dry bulk grain imsbc"],
  [/\b(naft|batrol|petrol|tanker)\b/, "tanker oil chemical"],
  [/\b(ghaz|gaz|gas|lng|lpg)\b/, "lng lpg gas carrier"],
  [/\b(khatar|khatara|khatera|dangerous)\b/, "dangerous goods imdg"],
  [/\b(wonsh|winch|crane|raf3a|rafe3a)\b/, "crane gantry derrick swl"],
  [/\b(tahweya|ta7weya|sweat|ventilation)\b/, "ventilation sweat dew point"],
  [/\b(bolisa|bolisit|wasa2e2|wasayek|documents)\b/, "bill of lading documents"],
  [/\b(talab|ta3weed|claim|claims)\b/, "claim hague visby"],
  [/\b(talaga|reefer|mobarrad)\b/, "reefer refrigerated"],
  [/\b(safina|safeena|markeb|marakeb|ship)\b/, "ship types hold hatch"],
  [/\b(shehn|shan7|sh7n|shipping|cargo)\b/, "cargo handling stowage"]
];
function marinaBoost(q) {
  const n = marinaNorm(q), s = String(q).toLowerCase(), out = [];
  MARINA_AR.forEach(([re, en]) => { if (re.test(n)) out.push(en); });
  MARINA_FR.forEach(([re, en]) => { if (re.test(s)) out.push(en); });
  return out.join(" ");
}
function marinaHasArabic(q) { return /[\u0600-\u06FF]/.test(q); }

const MARINA_INDEX = (() => {
  const items = [];
  UNITS.forEach(u => {
    const secText = u.sections.map(s => s.h + " " + s.items.join(" ")).join(" ");
    items.push({ kind: "unit", label: "Unit " + u.id + ": " + u.t, text: u.t + " " + u.t + " " + u.brief + " " + u.def + " " + secText + " " + u.mistakes.join(" "), answer: u.def, action: "unit", unit: u.id });
    u.sections.forEach(s => items.push({ kind: "section", label: "Unit " + u.id + ", " + s.h, text: s.h + " " + s.h + " " + s.items.join(" "), answer: s.h + ". " + s.items.join(" "), action: "unit", unit: u.id }));
    (u.images || []).forEach(im => items.push({ kind: "figure", label: "Figure: " + im.cap, text: im.cap + " " + im.d, answer: im.d, action: "figure", file: im.f }));
    u.src.forEach(r => items.push({ kind: "source", label: r[0], text: r[0] + " unit " + u.id + " " + u.t, answer: r[0] + ". Listed as a source for Unit " + u.id + " (" + u.t + ").", action: "link", href: r[1] }));
  });
  return items;
})();
function marinaScore(tokens, item) {
  const hay = " " + item.text.toLowerCase() + " ", label = " " + item.label.toLowerCase() + " ";
  let score = 0;
  tokens.forEach(t => { if (label.includes(t)) score += 4; const hits = hay.split(t).length - 1; if (hits) score += Math.min(3, hits); });
  return score;
}
function marinaFaqRank(tokens) {
  return MARINA_FAQ.map(f => {
    const kw = f.k.split(" "); let score = 0;
    tokens.forEach(t => { if (kw.some(w => w === t || (t.length > 3 && w.length > 3 && (w.startsWith(t) || t.startsWith(w))))) score += 1; });
    return { f, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}
function marinaSmall(q) {
  const s = q.toLowerCase(), n = marinaNorm(q);
  const enMade = /(who|which).*(made|built|created|designed|developed|programmed|owns?|behind|founder).*(site|website|web|card|page|platform|mariterra|you)|(creator|developer|founder|author|your maker|website owner|site owner)|(made|built|created|designed|developed) (by|this)/.test(s);
  const arMade = /(\u0645\u064a\u0646|\u0645\u0646|\u0645\u0646\u0648|\u0645\u0646 \u0627\u0644\u0630\u064a|\u0645\u0646 \u0647\u0648).*(\u0639\u0645\u0644|\u0635\u0646\u0639|\u0628\u0646\u064a|\u0628\u0631\u0645\u062c|\u0635\u0645\u0645|\u0627\u0646\u0634\u0627|\u0637\u0648\u0631|\u0643\u062a\u0628|\u0627\u0633\u0633|\u0635\u0627\u062d\u0628).*(\u0645\u0648\u0642\u0639|\u0648\u064a\u0628|\u0633\u0627\u064a\u062a|\u0635\u0641\u062d\u0647|\u0643\u0627\u0631\u062a|\u0628\u0637\u0627\u0642|\u0645\u0646\u0635\u0647)|\u0635\u0627\u062d\u0628 (\u0627\u0644\u0645\u0648\u0642\u0639|\u0627\u0644\u0648\u064a\u0628|\u0627\u0644\u0633\u0627\u064a\u062a|\u0627\u0644\u0645\u0646\u0635\u0647|\u0627\u0644\u0643\u0627\u0631\u062a)|(\u0645\u0637\u0648\u0631|\u0645\u0628\u0631\u0645\u062c|\u0645\u0635\u0645\u0645|\u0645\u0624\u0633\u0633|\u0645\u0646\u0634\u0626|\u0645\u0646\u0634\u064a) (\u0627\u0644\u0645\u0648\u0642\u0639|\u0627\u0644\u0633\u0627\u064a\u062a|\u0627\u0644\u0648\u064a\u0628|\u0627\u0644\u0645\u0646\u0635\u0647|\u0627\u0644\u0643\u0627\u0631\u062a)|\u0645\u064a\u0646 (\u0639\u0645\u0644|\u0635\u0646\u0639|\u0635\u0645\u0645|\u0628\u0631\u0645\u062c) (\u062f\u0647|\u062f\u0627|\u0647\u0630\u0627|\u0627\u0644\u0645\u0648\u0642\u0639)/.test(n);
  const frMade = /(meen|min|men|mn).*(3amal|3aml|3mal|amal|sana3|sama2|samam|bana|barmag|7ata|ensha2).*(site|website|web|mawqe3|mawqa3|card|platform)|(sa7eb|saheb|sahib|mo3ammer).*(el |al )?(site|website|mawqe3|mawqa3|platform)|(meen|min) (3amal|3aml|3mal) (da|dah|dee|el site|el website)/.test(s);
  if (enMade || arMade || frMade) return { text: MARINA_CREATOR, links: [] };
  if (/(who are you|what are you|your name)/.test(s) || /(\u0627\u0646\u062a\u064a|\u0627\u0646\u062a|\u062d\u0636\u0631\u062a\u0643) (\u0645\u064a\u0646|\u0627\u064a\u0647)|\u0645\u064a\u0646 (\u0627\u0646\u062a\u064a|\u0627\u0646\u062a)|\u0627\u064a\u0647 \u0627\u0633\u0645\u0643|\u0627\u0633\u0645\u0643 \u0627\u064a\u0647|\u0639\u0631\u0641\u064a\u0646\u064a \u0628\u0646\u0641\u0633\u0643/.test(n) || /\b(enti meen|enta meen|meen enti|meen enta|esmek eh|esmek ay)\b/.test(s))
    return { text: "I am Marina, the assistant for Card 18. I answer in English and I can help with any topic in cargo handling and stowage. Ask me about cargo plans, stability, containers, lashing, bulk, tankers, gas carriers, dangerous goods, cargo gear, cargo care or documents.", links: [] };
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening)|salam|salaam|ahlan|ahlen|marhaba|peace|ezayak|ezzayak|izayak|sabah el|3amel eh|a3mel eh|how are you)\b/.test(s) || /^(\u0645\u0631\u062d\u0628\u0627|\u0627\u0647\u0644\u0627|\u0627\u0647\u0644\u064a\u0646|\u0627\u0644\u0633\u0644\u0627\u0645|\u0633\u0644\u0627\u0645|\u0647\u0627\u064a|\u0647\u0644\u0627|\u0635\u0628\u0627\u062d|\u0645\u0633\u0627\u0621|\u0627\u0632\u064a\u0643|\u0627\u0632\u064a\u0643\u0645|\u0639\u0627\u0645\u0644 \u0627\u064a\u0647|\u0627\u062e\u0628\u0627\u0631\u0643|\u0643\u064a\u0641\u0643|\u0643\u064a\u0641 \u062d\u0627\u0644\u0643)/.test(n))
    return { text: "Hello. I am Marina. Ask me anything about cargo handling and stowage. You can write in Arabic, Franco (Arabic in Latin letters) or English, and I will answer in English.", links: [] };
  if (/^(thanks|thank you|thx|great|ok|okay|cool|shokran|shukran)\b/.test(s) || /^(\u0634\u0643\u0631\u0627|\u062a\u0633\u0644\u0645|\u0645\u062a\u0634\u0643\u0631|\u0645\u064a\u0631\u0633\u064a|\u0645\u0631\u0633\u064a|\u062c\u0645\u064a\u0644|\u062a\u0645\u0627\u0645|\u062d\u0644\u0648|\u0645\u0627\u0634\u064a|\u0627\u0648\u0643\u064a)/.test(n))
    return { text: "You are welcome. Ask me anything else you want to know.", links: [] };
  if (/(help|what can you do|how do you work)/.test(s) || /\u0633\u0627\u0639\u062f|\u0645\u0633\u0627\u0639\u062f\u0647|\u0628\u062a\u0639\u0645\u0644 \u0627\u064a\u0647|\u062a\u0642\u062f\u0631 \u062a\u0639\u0645\u0644 \u0627\u064a\u0647/.test(n))
    return { text: "I can explain any unit, figure or source in this card, and answer questions on cargo handling and stowage: stowage factor, stability and trim, containers and lashing, dry bulk, tankers, gas carriers, ro-ro and reefers, dangerous goods, cargo gear, cargo care and cargo documents. I always answer in English.", links: [] };
  return null;
}
function linkOf(r) { return { label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, href: r.item.href }; }
function localAnswer(question) {
  const small = marinaSmall(question);
  if (small) return small;
  const arabic = marinaHasArabic(question);
  const qTokens = marinaTokens(question + " " + marinaBoost(question));
  if (!qTokens.length && !arabic) return { text: "Ask me about cargo handling and stowage. For example: what is a stowage factor, what is the dew point rule, or how are dangerous goods segregated.", links: [] };
  const faq = marinaFaqRank(qTokens);
  const ranked = MARINA_INDEX.map(item => ({ item, score: marinaScore(qTokens, item) })).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
  if (faq.length) return { text: faq[0].f.a, links: ranked.slice(0, 3).map(linkOf) };
  const whole = ranked.length && qTokens.some(t => new RegExp("\\b" + t + "\\b", "i").test(ranked[0].item.text));
  if (!ranked.length || !whole) {
    const lead = arabic ? "I read your question, but I could not match it to a topic yet. I always answer in English. " : "I could not match that to a topic yet. ";
    return { text: lead + "I can help with cargo handling and stowage. Try rewording it with a topic word, for example stowage, stability, lashing, bulk, tanker, gas, dangerous goods, crane, ventilation or bill of lading. These units may help:", links: [1, 3, 6, 8, 12].map(n => UNITS.find(u => u.id === n)).map(u => ({ label: "Unit " + u.id + ": " + u.t, action: "unit", unit: u.id })) };
  }
  const top = ranked[0].item;
  let text = top.answer;
  if (top.kind === "unit") text += "\n\nOpen the unit to see its sections, figures, common mistakes and sources.";
  if (top.kind === "figure") text += "\n\nOpen the figure to see it in full.";
  return { text, links: ranked.slice(1).map(linkOf) };
}
const MARINA = {
  name: "Marina",
  async ask(question) {
    /* Plug-in point for a real model: send the question to your own backend and return { text, links }.
       Never place an API key in this file. This version answers from the card's own content. */
    return localAnswer(question);
  }
};
(function initMarina() {
  const btn = document.getElementById("marinaBtn"), panel = document.getElementById("marinaPanel"), log = document.getElementById("marinaLog"),
    form = document.getElementById("marinaForm"), input = document.getElementById("marinaInput"), closeBtn = document.getElementById("marinaClose");
  if (!btn || !panel || !log || !form || !input) return;
  function add(role, text) { const r = document.createElement("div"); r.className = "msg " + role; r.textContent = text; log.appendChild(r); log.scrollTop = log.scrollHeight; return r; }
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
      if (!log.dataset.greeted) { log.dataset.greeted = "1"; add("marina", "I am Marina, the assistant for Card 18. Ask me about any unit, figure or source in this card: how to work out a stowage factor, what the dew point rule says, how dangerous goods are segregated, or how a draft survey works. You can write in Arabic, Franco or English; I answer in English."); }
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
