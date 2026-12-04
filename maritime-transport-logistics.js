/* ============================================================
   MARITERRA — Card 17: Maritime Transport & Logistics
   maritime-transport-logistics.js

   Where to edit:
   1) UNITS  — the twelve units, their text, their chapters and their figures.
               Every figure name below is the file name expected inside the
               "images" folder next to these files.
   2) QUIZ   — the 40 assessment questions.
   3) CALCS  — the interactive calculators.
   Nothing else needs editing to re-theme or re-name the card.
   ============================================================ */
"use strict";

/* ---------- Card navigation: edit the links here, in one place ---------- */
const CARD_NAV = {
  prevCard:  { label: "Card 16", href: "ship-design-construction.html" },
  nextCard:  { label: "Card 18", href: "cargo-handling-stowage.html" },
  home:      { label: "Home page", href: "index.html" },
  sections: [
    { label: "Academics", href: "academics.html" }
  ]
};


/* ---------- 1) Images ---------- */
/* The hero image keeps its own approved name. */
const HERO_IMAGE = "images/card17-hero.png";
const IMG_DIR = "images/";

/* A figure is { file, caption, alt }.
   "file" is the name this card looks for. "alt" is an optional second name that
   is tried if "file" is missing, used while the images on disk still carry their
   older names. A figure with neither present simply does not appear. */
const UNITS = [
  {
    "id": 1,
    "phase": 1,
    "title": "Introduction to Maritime Transport & Logistics",
    "brief": "What maritime transport is, who moves the cargo, and how the sea leg fits into a supply chain.",
    "def": "Unit 1 sets the frame for the whole card. Maritime transport is the movement of goods by sea between a port of loading and a port of discharge, and maritime logistics is the wider system that plans, books, moves, documents and delivers that cargo from a factory door to a customer door. The unit defines the actors (shipper, freight forwarder, carrier, terminal operator, ship agent, customs authority, inland haulier), the service types (liner, tramp, project), and the vocabulary the rest of the card uses: TEU, deadweight, freight rate, charter, laytime.",
    "why": "Almost every physical import and export in the world passes through this system, and about four fifths of world merchandise trade by volume travels by sea (UNCTAD, Review of Maritime Transport). A logistics decision that ignores the sea leg is a decision made on partial information: transit time, cost, risk and inventory all change at the water's edge.",
    "apps": [
      "Reading a shipment as a chain of legs and handovers rather than a single transport job",
      "Choosing between sea, air, road and rail using cost, time and cargo value together",
      "Identifying which actor owns the cargo, the risk and the document at each stage"
    ],
    "mistakes": [
      "Treating the sea freight rate as the total cost of a shipment, ignoring terminal, inland, customs and inventory costs",
      "Confusing the carrier (who operates the ship) with the forwarder (who arranges the transport)",
      "Assuming sea transport is slow by nature rather than slow by choice of service and route"
    ],
    "rel": "The parent unit. Units 2 to 12 each take one part of the chain introduced here and develop it: the market, the ship, the port, the box, the network, the contract, the documents, the technology, the cost and the rules.",
    "chapters": [
      [
        "1.1",
        "What Maritime Transport Is"
      ],
      [
        "1.2",
        "Maritime Transport in the World Economy"
      ],
      [
        "1.3",
        "The Logistics Chain and the Sea Leg"
      ],
      [
        "1.4",
        "The Actors in the Chain"
      ],
      [
        "1.5",
        "Transport Modes and Their Interfaces"
      ],
      [
        "1.6",
        "Service Types: Liner, Tramp and Project Cargo"
      ],
      [
        "1.7",
        "The Working Vocabulary: TEU, DWT, Freight, Charter"
      ]
    ],
    "images": [
      {
        "file": "u1_1-maritime-transport-overview.png",
        "caption": "Maritime transport overview: the modes, the ships and the interfaces that make up the sea leg of a supply chain."
      },
      {
        "file": "u1_2-logistics-chain-sea-leg.png",
        "caption": "The logistics chain: factory, inland haulage, terminal, sea voyage, discharge port, customs and final delivery, with the sea leg in the middle."
      },
      {
        "file": "u1_3-maritime-share-of-world-trade.png",
        "caption": "The maritime share of world trade: why sea transport carries the great majority of traded goods by volume."
      }
    ]
  },
  {
    "id": 2,
    "phase": 2,
    "title": "Shipping Markets & Freight Economics",
    "brief": "Why freight rates move: derived demand, fleet supply, cycles, and the cost stack behind a rate.",
    "def": "Unit 2 explains the market that prices sea transport. Demand for shipping is derived demand: nobody wants a ship, they want the cargo moved, so freight demand follows trade volumes, distances and the state of the economy. Supply is the world fleet: how many ships of each type and size exist, how fast they sail, and how much of their capacity is available at any moment. The unit covers how the two meet in the freight market, how rates are formed, why the market cycles, and what sits inside a freight rate (bunker fuel, port charges, canal dues, crew, capital, margin).",
    "why": "Freight is a large part of the landed cost of bulk commodities and a visible part of the cost of manufactured goods. Rates can multiply within months, and that volatility changes sourcing, inventory and contract decisions far from the sea. Understanding the market is what turns a rate quote from a number into an argument.",
    "apps": [
      "Explaining a rate movement by separating demand, supply and cost drivers",
      "Reading a market index and knowing which segment it actually measures",
      "Building a freight budget that separates the base rate from surcharges and ancillary charges"
    ],
    "mistakes": [
      "Reading a rise in rates as proof of higher demand when it came from slower steaming or rerouting",
      "Comparing rates from different routes, container types or incoterms as if they were the same product",
      "Treating a spot rate as a contract rate, or a contract rate as fixed for every shipment"
    ],
    "rel": "Unit 1 introduces the chain; Unit 2 prices it. The cost elements here are built up in detail in Unit 11, and the market cycles are the reason the charter forms in Unit 8 exist.",
    "chapters": [
      [
        "2.1",
        "Demand for Sea Transport as Derived Demand"
      ],
      [
        "2.2",
        "Supply: the World Fleet and Effective Capacity"
      ],
      [
        "2.3",
        "How a Freight Rate Is Formed"
      ],
      [
        "2.4",
        "The Shipping Cycle and Its Phases"
      ],
      [
        "2.5",
        "Freight Cost Components"
      ],
      [
        "2.6",
        "Bunkers, Canal Dues and Surcharges"
      ],
      [
        "2.7",
        "Market Indexes and Market Information"
      ]
    ],
    "images": [
      {
        "file": "u2_1-supply-demand-freight-rates.png",
        "caption": "Supply, demand and freight rates: how available tonnage and cargo demand meet to set the price of a voyage."
      },
      {
        "file": "u2_2-freight-market-cycle.png",
        "caption": "The freight market cycle: trough, recovery, peak and collapse, with fleet ordering and scrapping lagging the rate."
      },
      {
        "file": "u2_3-freight-cost-components.png",
        "caption": "What a freight rate is made of: bunkers, port and canal charges, crew, capital cost, insurance and margin."
      }
    ]
  },
  {
    "id": 3,
    "phase": 3,
    "title": "Ship Types & Trades",
    "brief": "Form follows cargo: container ships, bulk carriers, tankers, ro-ro and the specialised fleet.",
    "def": "Unit 3 covers the ships that do the work. Cargo determines the ship: containers need cellular holds, guides and lashing; dry bulk needs wide holds and heavy-lift derricks or shore cranes; liquid bulk needs tanks, pumps, inert gas and a double hull; ro-ro needs ramps, decks and ventilation; reefers, car carriers, heavy-lift and project ships each answer a narrower need. The unit also covers size classes (Handysize to Capesize, feeder to ULCV), the trade each class serves, and the constraints (canal dimensions, port draught, berth length) that decide how large a ship can usefully be.",
    "why": "The ship type fixes the cost structure, the ports it can call at, the cargo it can carry and the regulations it must meet. A trade that is described in tonnes, cubic metres, TEU or lane metres needs the right ship before any rate can be compared.",
    "apps": [
      "Matching a cargo and a trade lane to the right ship type and size class",
      "Explaining why a ship cannot simply be made larger: canal, port and draught limits",
      "Reading a ship's particulars (DWT, TEU, GT, draught, speed) as a statement of what it can do"
    ],
    "mistakes": [
      "Using deadweight as a measure of container capacity, when container ships are limited by slots and stack height",
      "Assuming a bigger ship is always cheaper per unit, ignoring the ports that cannot take it",
      "Treating ro-ro, reefer and heavy-lift capacity as interchangeable with dry container capacity"
    ],
    "rel": "Unit 1 defines the chain and Unit 2 the market; Unit 3 supplies the hardware. The ports these ships call at are Unit 4, the containers they carry are Unit 5, and their costs are Unit 11.",
    "chapters": [
      [
        "3.1",
        "Classifying Ships by Cargo and Trade"
      ],
      [
        "3.2",
        "Container Ships and Cellular Stowage"
      ],
      [
        "3.3",
        "Bulk Carriers and the Dry Bulk Trades"
      ],
      [
        "3.4",
        "Tankers and the Liquid Bulk Trades"
      ],
      [
        "3.5",
        "Ro-Ro, Reefer and Specialised Vessels"
      ],
      [
        "3.6",
        "Size Classes and the Limits of Scale"
      ],
      [
        "3.7",
        "Matching a Ship to a Trade"
      ]
    ],
    "images": [
      {
        "file": "u3_1-main-ship-types.png",
        "caption": "The main ship types side by side: container ship, bulk carrier, tanker and ro-ro, with the cargo handling each one needs."
      },
      {
        "file": "u3_2-bulk-and-tanker-trades.png",
        "caption": "Bulk and tanker trades by region: where dry bulk and liquid bulk cargoes load and where they discharge."
      },
      {
        "file": "u3_3-roro-and-specialised-vessels.png",
        "caption": "Ro-ro and specialised vessels: vehicle decks, ramps, reefer capacity and heavy-lift gear."
      }
    ]
  },
  {
    "id": 4,
    "phase": 3,
    "title": "Ports & Terminals",
    "brief": "Where the sea leg meets the land: berths, cranes, yards, gates and the port call.",
    "def": "Unit 4 covers the port as a system. A port is a set of terminals, each built for one cargo family: containers, dry bulk, liquid bulk, ro-ro, cruise, general cargo. A container terminal is a flow line: quay with ship-to-shore cranes, apron, yard with stacking cranes, and a gate or railhead. The unit follows one vessel through a port call (arrival and pilotage, berthing, cargo operations, departure), covers terminal equipment and handling systems, and explains how ports are owned and governed (public, landlord, tool port, fully privatised) and why hinterland connections decide which port wins a region's cargo.",
    "why": "The port is where most delay and most avoidable cost sit. A ship earns nothing while alongside, and a terminal's productivity decides how long that is. For the cargo owner, port choice sets inland cost, transit time and reliability; for the carrier, it sets schedule integrity for the whole service.",
    "apps": [
      "Reading a terminal layout and explaining what each zone does to cargo flow",
      "Estimating the time a port call takes from cargo quantity, crane rate and berth availability",
      "Comparing ports on hinterland access, not only on quay length"
    ],
    "mistakes": [
      "Judging a terminal by its cranes alone, when yard capacity and gate flow usually set the limit",
      "Assuming berth productivity is a property of the port rather than of the ship, the stow and the exchange",
      "Ignoring the landside: a fast berth with a congested gate still holds the container"
    ],
    "rel": "Unit 3 brings the ship, Unit 5 the box; Unit 4 is where they meet. Terminal KPIs return in Unit 11, port community systems in Unit 10, and chokepoint and port disruption risk in Unit 12.",
    "chapters": [
      [
        "4.1",
        "The Function of a Port in the Chain"
      ],
      [
        "4.2",
        "Port Layout, Berths and Terminals"
      ],
      [
        "4.3",
        "Container Terminal Equipment"
      ],
      [
        "4.4",
        "The Port Call from Arrival to Departure"
      ],
      [
        "4.5",
        "Handling Systems: Straddle, RTG, RMG and Automation"
      ],
      [
        "4.6",
        "Ownership, Governance and Concessions"
      ],
      [
        "4.7",
        "Hinterland, Competition and Port Choice"
      ]
    ],
    "images": [
      {
        "file": "u4_1-port-layout-and-functions.png",
        "caption": "Port layout and functions: approach channel, basin, quay, yard, gate and rail connections."
      },
      {
        "file": "u4_2-container-terminal-equipment.png",
        "caption": "Container terminal equipment: ship-to-shore cranes, yard cranes, reach stackers, terminal tractors and empty handlers."
      },
      {
        "file": "u4_3-port-call-vessel-flow.png",
        "caption": "The port call as a flow: anchorage, pilot boarding, berthing, cargo operations, unberthing and departure."
      }
    ]
  },
  {
    "id": 5,
    "phase": 3,
    "title": "Containers & Intermodal Transport",
    "brief": "The box that standardised world trade, and the land legs it connects to.",
    "def": "Unit 5 is about the container and what it made possible. Standard ISO containers (20 ft and 40 ft, standard and high cube, plus reefer, open top, flat rack and tank types) let cargo move from factory to customer without being unpacked. The unit covers the dimensions and ratings, TEU and FEU as capacity measures, stowage on board in bay-row-tier, the transfer to rail, road and barge, inland terminals and dry ports, and the equipment cycle: leasing, repair, and the costly business of repositioning empty boxes.",
    "why": "Containerisation is the reason unit transport costs collapsed in the second half of the twentieth century, and the container is the unit in which most manufactured goods are priced, booked and tracked. Almost every commercial term in container shipping (TEU rate, slot, free time, demurrage) is defined by the box.",
    "apps": [
      "Converting a cargo between tonnes, cubic metres and TEU for booking and stowage",
      "Planning an intermodal move across sea, rail and road with the handovers identified",
      "Explaining why empty container repositioning is a cost the trade has to absorb"
    ],
    "mistakes": [
      "Treating TEU as a measure of cargo weight rather than of twenty-foot slot capacity",
      "Assuming a 40 ft container carries twice the payload of a 20 ft; road weight limits usually decide first",
      "Ignoring free time and demurrage, which can cost more than the ocean freight on a short haul"
    ],
    "rel": "Unit 4 is the terminal where the box changes mode. Unit 5's TEU measures return in Unit 7 (service capacity), Unit 9 (stowage and documents) and Unit 11 (terminal productivity).",
    "chapters": [
      [
        "5.1",
        "The Container and Standardisation"
      ],
      [
        "5.2",
        "Container Types, Sizes and Ratings"
      ],
      [
        "5.3",
        "TEU, FEU and How Capacity Is Measured"
      ],
      [
        "5.4",
        "Stowage on Board: Bay, Row and Tier"
      ],
      [
        "5.5",
        "Intermodal Transfer: Rail, Road and Barge"
      ],
      [
        "5.6",
        "Inland Terminals and Dry Ports"
      ],
      [
        "5.7",
        "Container Equipment, Leasing and Repositioning"
      ]
    ],
    "images": [
      {
        "file": "u5_1-container-types-and-sizes.png",
        "caption": "Container types and sizes: 20 ft and 40 ft standard, 40 ft high cube, reefer, open top, flat rack and tank, with external dimensions."
      },
      {
        "file": "u5_2-intermodal-transfer-chain.png",
        "caption": "The intermodal chain: the same box moving between vessel, rail, road and barge without being unpacked."
      },
      {
        "file": "u5_3-container-ship-stowage-cutaway.png",
        "caption": "Container ship stowage in cutaway: holds, hatch covers, deck stacks, lashing and the bay-row-tier reference system."
      }
    ]
  },
  {
    "id": 6,
    "phase": 4,
    "title": "Maritime Supply Chains & Global Trade Flows",
    "brief": "Trade lanes, hubs, transhipment, and what makes a chain resilient.",
    "def": "Unit 6 zooms out from one shipment to the network. Global trade moves along a small number of very large lanes (Asia to Europe, trans-Pacific, trans-Atlantic, north-south routes), and most cargo passes through a hub port where it is transhipped from a large ocean vessel to a smaller one. The unit covers trade lane geography, hub-and-spoke networks, transhipment economics, the way lead time, inventory and transport cost trade against each other, and the sources of disruption: congestion, weather, canal restrictions, conflict and pandemics.",
    "why": "A shipment is only as reliable as the network it uses. Understanding the network explains why a delay in one region empties shelves in another, why a single canal can move the price of a container, and why companies hold buffer stock that costs more than the freight it protects.",
    "apps": [
      "Tracing a shipment's route and identifying the hubs and handovers it passes through",
      "Explaining transhipment: why cargo is discharged and reloaded rather than carried direct",
      "Assessing supply chain risk by concentration, not only by average transit time"
    ],
    "mistakes": [
      "Assuming the shortest sea distance gives the fastest or cheapest delivery",
      "Treating transhipment as unnecessary handling rather than as the mechanism that makes frequent services possible",
      "Judging reliability by average transit time instead of by the spread of arrival times"
    ],
    "rel": "Unit 5 supplies the box, Unit 7 the services that connect the hubs; Unit 6 is the network view of both. Disruption sources return in Unit 12, and lead-time cost in Unit 11.",
    "chapters": [
      [
        "6.1",
        "The Supply Chain and the Sea Leg"
      ],
      [
        "6.2",
        "Trade Lanes and Route Geography"
      ],
      [
        "6.3",
        "Hub-and-Spoke Networks"
      ],
      [
        "6.4",
        "Transhipment and Feeder Services"
      ],
      [
        "6.5",
        "Lead Time, Inventory and Cost Trade-offs"
      ],
      [
        "6.6",
        "Disruption, Concentration and Resilience"
      ],
      [
        "6.7",
        "Trade Data and Forecasting"
      ]
    ],
    "images": [
      {
        "file": "u6_1-global-trade-lanes.png",
        "caption": "Global trade lanes: the main east-west and north-south routes that carry most seaborne trade."
      },
      {
        "file": "u6_2-supply-chain-network.png",
        "caption": "A supply chain as a network: suppliers, ports, hubs, inland terminals and customers, with the sea leg inside it."
      },
      {
        "file": "u6_3-trade-flow-ports-hubs.png",
        "caption": "Trade flows through ports and hubs: how cargo concentrates at a few gateways and is redistributed by feeders."
      }
    ]
  },
  {
    "id": 7,
    "phase": 4,
    "title": "Liner Networks, Services & Alliances",
    "brief": "Fixed schedules, port rotations, slot sharing, and the alliance landscape of 2026.",
    "def": "Unit 7 explains liner shipping: services that run on a published schedule, at a fixed rotation of ports, with advertised transit times. A service is a loop of vessels, and its rotation decides which ports get a direct call and which are served by feeder. The unit covers schedule design and reliability, vessel sharing agreements and slot chartering, the alliance structures carriers use to offer a global network without owning every ship, and the difference between liner and tramp operation.",
    "why": "Most manufactured goods move on liner services, and the service design decides the transit time a shipper can rely on. Alliances and slot sharing shape which carrier can offer which port pair, and the reorganisations of recent years changed those offers. For anyone buying or selling container transport, the network is the product.",
    "apps": [
      "Reading a service rotation and working out transit time and transhipment points",
      "Explaining slot chartering and why a carrier can sell space on a ship it does not operate",
      "Comparing carriers by service coverage and schedule reliability rather than by rate alone"
    ],
    "mistakes": [
      "Assuming a direct port pair is always available when it is served through a hub",
      "Comparing nominal transit times without checking schedule reliability and cut-offs",
      "Describing alliances from memory: membership changes, and the current structure has to be checked"
    ],
    "rel": "Unit 6 gives the network geography, Unit 7 the scheduled services that use it. The contracts behind those services are Unit 8, the documents Unit 9, the performance measures Unit 11.",
    "chapters": [
      [
        "7.1",
        "What a Liner Service Is"
      ],
      [
        "7.2",
        "Rotations, Port Sequencing and Proformas"
      ],
      [
        "7.3",
        "Schedules, Transit Time and Reliability"
      ],
      [
        "7.4",
        "Vessel Sharing, Slot Chartering and Co-Loading"
      ],
      [
        "7.5",
        "Alliances and the 2026 Landscape"
      ],
      [
        "7.6",
        "Liner Against Tramp Operation"
      ],
      [
        "7.7",
        "Network Design and Hub Selection"
      ]
    ],
    "images": [
      {
        "file": "u7_1-liner-service-rotation.png",
        "caption": "A liner service rotation: a closed loop of ports served by a fixed group of vessels on a repeating schedule."
      },
      {
        "file": "u7_2-shipping-alliances-and-slots.png",
        "caption": "Alliances and slot sharing: how carriers combine capacity and buy space on each other's ships."
      },
      {
        "file": "u7_3-liner-vs-tramp-services.png",
        "caption": "Liner against tramp: scheduled common-carrier services compared with chartered, voyage-based operation."
      }
    ]
  },
  {
    "id": 8,
    "phase": 5,
    "title": "Chartering & Charter Parties",
    "brief": "Who pays for what: voyage, time and bareboat charters, and the contract that says so.",
    "def": "Unit 8 is the commercial heart of tramp shipping. In a voyage charter the shipowner provides the ship and crew and pays the voyage costs, including fuel and port charges, and the charterer pays freight for the cargo carried. In a time charter the owner still provides the ship and crew, but the charterer pays fuel, port costs and hire, and directs the ship's employment. In a bareboat (demise) charter the charterer takes the ship without crew and pays everything operating, including crewing, maintenance, insurance and fuel, plus hire. The unit covers the main charter party forms, laytime, demurrage and despatch, hire and off-hire, and how fixtures are made through brokers.",
    "why": "Most of the world's bulk and tanker tonnage moves under charter, and the charter type decides who carries which cost and which risk. A voyage estimate and a time charter equivalent are only meaningful once you know which party pays for fuel, ports and time.",
    "apps": [
      "Choosing the charter form that matches who wants to control the voyage",
      "Calculating laytime, demurrage and despatch from a charter party's terms",
      "Comparing a voyage charter offer with a time charter rate through the TCE"
    ],
    "mistakes": [
      "Saying the charterer pays fuel in a voyage charter; in a voyage charter the owner pays voyage costs, including bunkers and port charges",
      "Confusing hire (a payment for time) with freight (a payment for cargo carried)",
      "Forgetting that laytime exceptions and notice of readiness decide whether demurrage is even owed"
    ],
    "rel": "Unit 2 prices the market, Unit 3 supplies the ships; Unit 8 is the contract that puts them together. Voyage costs are broken down in Unit 11, and cargo documents in Unit 9.",
    "chapters": [
      [
        "8.1",
        "The Charter Market and the Fixture"
      ],
      [
        "8.2",
        "The Voyage Charter"
      ],
      [
        "8.3",
        "The Time Charter"
      ],
      [
        "8.4",
        "The Bareboat (Demise) Charter"
      ],
      [
        "8.5",
        "Charter Party Forms: GENCON, NYPE, BALTIME"
      ],
      [
        "8.6",
        "Laytime, Demurrage and Despatch"
      ],
      [
        "8.7",
        "Hire, Off-Hire and Withdrawal"
      ],
      [
        "8.8",
        "Brokers and the Baltic Exchange"
      ]
    ],
    "images": [
      {
        "file": "u8_1-charter-types.png",
        "caption": "The three charter types compared: who provides the ship, who crews it, and who pays fuel, port costs and hire."
      },
      {
        "file": "u8_2-charter-party-and-parties.png",
        "caption": "A charter party and its parties: owner, charterer, broker, master and agent, and the clauses that bind them."
      },
      {
        "file": "u8_3-voyage-timeline-laytime.png",
        "caption": "The voyage timeline: arrival, notice of readiness, laytime counting, demurrage and completion of loading or discharge."
      }
    ]
  },
  {
    "id": 9,
    "phase": 5,
    "title": "Cargo Handling, Stowage & Documents",
    "brief": "Planning the stow, securing the cargo, and the paper that proves who owns it.",
    "def": "Unit 9 covers the operational and documentary side of a shipment. Cargo has to be planned into the ship (weight, volume, port rotation, segregation, stability), secured against the sea (lashing, securing, the CSS Code), and handled safely when it is dangerous (IMDG Code classes, packing and segregation). Alongside the physical cargo runs the documentary chain: the bill of lading as receipt, evidence of the contract of carriage and document of title; the sea waybill for non-negotiable cargo; the manifest; the certificate of origin; and the Incoterms rule that decides where risk and cost pass between seller and buyer.",
    "why": "Cargo that is badly stowed damages itself and the ship; documents that are wrong stop cargo at customs or in a port dispute; and a bill of lading in the wrong hands can deliver cargo to the wrong party. These are the failures that cost real money and cannot be fixed after the ship sails.",
    "apps": [
      "Planning a stow that respects port rotation, weight distribution and segregation rules",
      "Choosing the right Incoterm for a sale and stating exactly where risk passes",
      "Explaining the three functions of a bill of lading and when a waybill is enough"
    ],
    "mistakes": [
      "Treating the bill of lading as a simple receipt and ignoring its role as title to the goods",
      "Using an Incoterm that puts the buyer's obligation somewhere the seller cannot actually deliver",
      "Assuming lashing is a detail: securing is a class and SOLAS requirement, not a preference"
    ],
    "rel": "Unit 8 sets the commercial terms, Unit 9 executes them. Digital alternatives to these documents are Unit 10, and the liability rules behind them are Unit 12.",
    "chapters": [
      [
        "9.1",
        "Cargo Planning and Stowage"
      ],
      [
        "9.2",
        "Securing and Lashing Cargo"
      ],
      [
        "9.3",
        "Dangerous Goods and the IMDG Code"
      ],
      [
        "9.4",
        "The Bill of Lading and Its Three Functions"
      ],
      [
        "9.5",
        "Sea Waybills and Electronic Documents"
      ],
      [
        "9.6",
        "Incoterms 2020 and the Transfer of Risk"
      ],
      [
        "9.7",
        "Customs, Manifest and Clearance"
      ]
    ],
    "images": [
      {
        "file": "u9_1-bill-of-lading-document-flow.png",
        "caption": "The bill of lading document flow: shipper, carrier, bank, consignee and the original set that releases the cargo."
      },
      {
        "file": "u9_2-incoterms-risk-transfer.png",
        "caption": "Incoterms 2020 and risk transfer: where cost and risk pass between seller and buyer along the chain."
      },
      {
        "file": "u9_3-cargo-securing-and-lashing.png",
        "caption": "Cargo securing and lashing: lashing points, stacking limits and the forces a stow has to resist."
      }
    ]
  },
  {
    "id": 10,
    "phase": 5,
    "title": "Digitalisation & Technology in Maritime Logistics",
    "brief": "From port community systems to automated terminals and electronic bills of lading.",
    "def": "Unit 10 covers the technology layer. A container terminal runs on a terminal operating system that plans berths, yard positions and crane work; a port community system connects carriers, agents, customs and hauliers so that a container can be cleared before it is discharged; tracking and IoT devices report the position and condition of boxes and cargo; automation replaces the driver and sometimes the crane operator with a scheduled machine; and electronic bills of lading replace paper title documents with a controlled digital record.",
    "why": "Most of the remaining cost in maritime logistics is information cost: waiting for a document, a slot, a clearance or a truck. Digital systems cut that waiting, but they also concentrate risk: one system outage or one compromised account can stop a terminal or divert a payment.",
    "apps": [
      "Describing how a container is cleared before discharge using a port community system",
      "Explaining what an automated terminal changes and what it does not change",
      "Assessing an electronic bill of lading platform for legal acceptance and control of title"
    ],
    "mistakes": [
      "Treating digitalisation as paper replacement when it usually means process redesign",
      "Assuming a tracking device gives real-time certainty rather than a reported position with a delay",
      "Ignoring cybersecurity: shipping systems are operational technology, and an outage is a physical stoppage"
    ],
    "rel": "Unit 9 defines the documents that Unit 10 digitises; Unit 4 defines the terminal that Unit 10 automates; Unit 11 measures whether either actually improved performance.",
    "chapters": [
      [
        "10.1",
        "Port Community Systems"
      ],
      [
        "10.2",
        "Terminal Operating Systems"
      ],
      [
        "10.3",
        "Container Tracking and IoT"
      ],
      [
        "10.4",
        "Terminal Automation: AGV, ASC and Remote Cranes"
      ],
      [
        "10.5",
        "Electronic Bills of Lading and eBL"
      ],
      [
        "10.6",
        "Data Standards: EDIFACT, DCSA and APIs"
      ],
      [
        "10.7",
        "Cybersecurity in Shipping and Ports"
      ]
    ],
    "images": [
      {
        "file": "u10_1-port-community-digital-systems.png",
        "caption": "Port community digital systems: the platforms that connect terminal, carrier, agent, customs and inland transport."
      },
      {
        "file": "u10_2-container-tracking-and-iot.png",
        "caption": "Container tracking and IoT: sensors, gateways and platforms that report position, temperature and door events."
      },
      {
        "file": "u10_3-automated-terminal-operations.png",
        "caption": "Automated terminal operations: automated stacking cranes, automated guided vehicles and remote-controlled ship-to-shore cranes."
      }
    ]
  },
  {
    "id": 11,
    "phase": 6,
    "title": "Costs & Performance Indicators",
    "brief": "The voyage estimate, the TCE, and the numbers that show whether a terminal or a ship is working.",
    "def": "Unit 11 puts numbers on the chain. A voyage cost structure separates capital cost, operating cost, voyage cost and cargo cost, and a voyage estimate tests whether a fixture pays. The time charter equivalent converts a voyage result into a daily rate so that a voyage and a time charter can be compared. On the performance side the unit covers ship measures (utilisation, idle time, fuel per tonne-mile, carbon intensity) and terminal measures (moves per crane hour, berth productivity, truck turn time, container dwell time), and it explains what each indicator does and does not prove.",
    "why": "Without a cost model, every commercial decision is a guess. With one, a rate can be tested, a slow steaming decision can be priced, and a terminal's real constraint can be found. Indicators are also how regulation now works: carbon intensity is a compliance measure, not only an efficiency ratio.",
    "apps": [
      "Building a voyage estimate from distance, speed, consumption, port and canal costs",
      "Converting a voyage result into a TCE and comparing it with the market",
      "Reading terminal KPIs and identifying which one is actually the bottleneck"
    ],
    "mistakes": [
      "Comparing a voyage result with a daily hire rate without converting to a TCE",
      "Judging a terminal by gross moves per hour without accounting for the exchange and the stow",
      "Using one average indicator for a system whose problem is variance, not average"
    ],
    "rel": "Unit 2 introduced the market, Unit 8 the contracts; Unit 11 measures both. The regulatory measures (EEXI, CII) that use these numbers are Unit 12.",
    "chapters": [
      [
        "11.1",
        "The Voyage Cost Structure"
      ],
      [
        "11.2",
        "Operating Costs and Capital Costs"
      ],
      [
        "11.3",
        "Voyage Estimation and the TCE"
      ],
      [
        "11.4",
        "Fuel Consumption and Speed"
      ],
      [
        "11.5",
        "Port and Terminal KPIs"
      ],
      [
        "11.6",
        "Ship KPIs and Carbon Intensity"
      ],
      [
        "11.7",
        "Benchmarking and How to Use a KPI"
      ]
    ],
    "images": [
      {
        "file": "u11_1-voyage-cost-structure.png",
        "caption": "Voyage cost structure: capital, operating, voyage and cargo costs, and which of them a voyage decision can change."
      },
      {
        "file": "u11_2-port-and-terminal-kpis.png",
        "caption": "Port and terminal KPIs: moves per crane hour, berth productivity, dwell time and truck turn time."
      },
      {
        "file": "u11_3-fuel-and-speed-relationship.png",
        "caption": "Fuel and speed: consumption rising with roughly the cube of speed, and the slow-steaming trade-off against time."
      }
    ]
  },
  {
    "id": 12,
    "phase": 6,
    "title": "Regulation, Risk, Sustainability & Chokepoints",
    "brief": "The rules that govern the sea, the risks that interrupt it, and the waterways everyone depends on.",
    "def": "Unit 12 covers the frame around the whole system. Regulation comes from the IMO (SOLAS, MARPOL, the collision and load line conventions), from flag states, port states and classification societies, and from regional law such as the EU emissions trading system. Risk includes the physical (weather, piracy, war risk areas), the commercial (credit, cargo claims) and the geographical: a handful of chokepoints, the Suez Canal, the Panama Canal, Bab el-Mandeb, the Strait of Hormuz and the Strait of Malacca, carry a disproportionate share of trade. Sustainability now sits in the same unit: efficiency rules, carbon intensity ratings, fuel transition and the draft IMO net-zero framework.",
    "why": "Regulation decides what a ship may burn, carry and emit, and where it may trade. Chokepoints decide route, transit time and cost for a large share of world trade: when a canal is restricted or a sea area becomes unsafe, the rerouting cost appears on every freight invoice within weeks.",
    "apps": [
      "Identifying which regulator governs a given ship, cargo or emission",
      "Quantifying the effect of a chokepoint closure on distance, time and cost",
      "Explaining the current state of shipping's decarbonisation rules without overstating them"
    ],
    "mistakes": [
      "Treating a draft IMO instrument as adopted law before it has been adopted and entered into force",
      "Assuming a rerouting decision is only about distance, when insurance, canal dues and schedule also move",
      "Confusing flag state, port state and classification society responsibilities"
    ],
    "rel": "The closing unit. It draws on every earlier unit: the ships of Unit 3, the ports of Unit 4, the contracts of Unit 8, the documents of Unit 9 and the cost measures of Unit 11.",
    "chapters": [
      [
        "12.1",
        "The Regulatory Framework: IMO, Flag, Port State, Class"
      ],
      [
        "12.2",
        "SOLAS, MARPOL and the MLC"
      ],
      [
        "12.3",
        "Chokepoints and the Suez Canal"
      ],
      [
        "12.4",
        "Maritime Security, Piracy and War Risk"
      ],
      [
        "12.5",
        "Weather, Delay and Force Majeure"
      ],
      [
        "12.6",
        "Decarbonisation: EEXI, CII, EU ETS and the IMO Framework"
      ],
      [
        "12.7",
        "Insurance, Liability and Claims"
      ],
      [
        "12.8",
        "Resilience: Rerouting, Buffer and Contingency"
      ]
    ],
    "images": [
      {
        "file": "u12_1-suez-canal-and-chokepoints.png",
        "caption": "The Suez Canal and the world's main maritime chokepoints: the narrow waterways that a large share of trade must pass."
      },
      {
        "file": "u12_2-imo-regulation-and-safety.png",
        "caption": "IMO regulation and safety: the conventions, certificates and inspections that govern a ship in service."
      },
      {
        "file": "u12_3-decarbonisation-and-green-shipping.png",
        "caption": "Decarbonisation and green shipping: efficiency measures, alternative fuels and the regulatory timeline."
      },
      {
        "file": "u12_4-maritime-risks-piracy-weather-delay.png",
        "caption": "Maritime risks: piracy and armed robbery areas, severe weather routes and the delay they cause."
      }
    ]
  }
];

const PHASES = [
  {
    "id": 1,
    "name": "Foundations of Maritime Transport"
  },
  {
    "id": 2,
    "name": "Shipping Markets & Economics"
  },
  {
    "id": 3,
    "name": "The Physical System: Ships, Ports, Containers"
  },
  {
    "id": 4,
    "name": "Networks & Commercial Practice"
  },
  {
    "id": 5,
    "name": "Cargo Operations & Digitalisation"
  },
  {
    "id": 6,
    "name": "Costs, Regulation & Risk"
  }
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
    id: "teu", name: "Container slots (TEU)",
    fields: [["bays", "Bays of 20 ft (along the ship)", 40], ["rows", "Rows (across the ship)", 20], ["tiers", "Tiers (hold plus deck, total)", 10]],
    note: "A simple box model: every slot is a full 20 ft position. Real ships lose slots to the hatch coamings, the bridge view, the lashing bridges and the narrowing at bow and stern. Nominal capacity is a count of slots, not a weight.",
    run(v) {
      const teu = v.bays * v.rows * v.tiers;
      return {
        main: "Capacity = " + Math.round(teu) + " TEU (" + Math.round(teu / 2) + " FEU if every box were 40 ft)",
        steps: "TEU = bays × rows × tiers = " + v.bays + " × " + v.rows + " × " + v.tiers + "\n1 FEU (40 ft) = 2 TEU"
      };
    }
  },
  {
    id: "laytime", name: "Laytime, demurrage and despatch",
    fields: [["q", "Cargo quantity (t)", 60000], ["r", "Loading rate (t per working day)", 10000], ["used", "Time actually used (days)", 7.5], ["dem", "Demurrage rate (USD per day)", 20000], ["des", "Despatch rate (USD per day)", 10000]],
    note: "Allowed laytime is written in the charter party. This simple model ignores notice of readiness, weather, holidays and the exceptions clause. Despatch is usually agreed at half the demurrage rate, but the contract decides.",
    run(v) {
      const allowed = v.q / v.r, diff = v.used - allowed;
      const money = diff > 0 ? "Demurrage due from the charterer = USD " + Math.round(diff * v.dem).toLocaleString("en-US")
        : diff < 0 ? "Despatch due from the owner = USD " + Math.round(-diff * v.des).toLocaleString("en-US")
        : "Laytime exactly used: no demurrage and no despatch";
      return {
        main: "Laytime allowed = " + allowed.toFixed(2) + " days. " + money,
        steps: "Laytime allowed = cargo / rate = " + v.q + " / " + v.r + " = " + allowed.toFixed(2) + " days\nTime used − allowed = " + v.used + " − " + allowed.toFixed(2) + " = " + diff.toFixed(2) + " days\nOver the allowed time: × demurrage rate. Under it: × despatch rate."
      };
    }
  },
  {
    id: "voyage", name: "Steaming days and fuel",
    fields: [["d", "Distance (nautical miles)", 6300], ["v", "Speed (knots)", 14], ["c", "Fuel consumption at sea (t per day)", 35], ["p", "Fuel price (USD per t)", 600]],
    note: "Sea time only. Port time, canal waiting, weather, currents and the fuel burned by the auxiliary engines in port are extra. The fuel price is an input you change, not a quoted market price.",
    run(v) {
      const days = v.d / (v.v * 24), fuel = days * v.c;
      return {
        main: days.toFixed(1) + " days at sea, " + fuel.toFixed(0) + " t of fuel, USD " + Math.round(fuel * v.p).toLocaleString("en-US"),
        steps: "Days = distance / (speed × 24) = " + v.d + " / (" + v.v + " × 24) = " + days.toFixed(2) + "\nFuel = days × consumption = " + days.toFixed(2) + " × " + v.c + " = " + fuel.toFixed(1) + " t\nCost = fuel × price = " + fuel.toFixed(1) + " × " + v.p
      };
    }
  },
  {
    id: "tce", name: "Time charter equivalent (TCE)",
    fields: [["rev", "Freight revenue (USD)", 1200000], ["vc", "Voyage costs: fuel, port, canal (USD)", 480000], ["days", "Voyage duration, sea and port (days)", 30]],
    note: "TCE removes the voyage costs and gives a daily figure that can be compared with a time charter hire rate. It leaves out the shipowner's operating costs and the ballast leg unless you include its days and costs.",
    run(v) {
      const tce = (v.rev - v.vc) / v.days;
      return {
        main: "TCE = USD " + Math.round(tce).toLocaleString("en-US") + " per day",
        steps: "TCE = (freight revenue − voyage costs) / voyage days = (" + v.rev + " − " + v.vc + ") / " + v.days
      };
    }
  },
  {
    id: "util", name: "Slot and weight utilisation",
    fields: [["slots", "Slots on the ship (TEU)", 8000], ["loaded", "TEU loaded", 7200], ["avg", "Average gross weight per TEU (t)", 11], ["cap", "Deadweight available for cargo (t)", 90000]],
    note: "A container ship fills up in space or in weight, whichever limit comes first. Real stowage also depends on stack weights, stability, reefer plugs and the port rotation.",
    run(v) {
      const w = v.loaded * v.avg, su = 100 * v.loaded / v.slots, wu = 100 * w / v.cap;
      return {
        main: "Slots " + su.toFixed(1) + "% full, weight " + wu.toFixed(1) + "% of the cargo deadweight. Limit reached first: " + (su > wu ? "space" : "weight"),
        steps: "Cargo weight = loaded TEU × average weight = " + v.loaded + " × " + v.avg + " = " + w.toFixed(0) + " t\nSlot use = loaded / slots = " + su.toFixed(1) + "%\nWeight use = cargo weight / available deadweight = " + wu.toFixed(1) + "%"
      };
    }
  },
  {
    id: "cube", name: "Speed and fuel: the cube law",
    fields: [["c1", "Daily fuel at the reference speed (t per day)", 100], ["v1", "Reference speed (knots)", 20], ["v2", "New speed (knots)", 17]],
    note: "Daily fuel scales roughly with the cube of speed for a given ship. It is a rule of thumb for a hull away from its design limits. The exponent changes with the ship and the speed range, and slow steaming may need engine changes.",
    run(v) {
      const c2 = v.c1 * Math.pow(v.v2 / v.v1, 3);
      const perNm1 = v.c1 / (v.v1 * 24), perNm2 = c2 / (v.v2 * 24);
      return {
        main: "Daily fuel = " + c2.toFixed(1) + " t. Fuel per nautical mile changes by " + (100 * (perNm2 / perNm1 - 1)).toFixed(1) + "%",
        steps: "Daily fuel₂ = fuel₁ × (v₂ / v₁)³ = " + v.c1 + " × (" + v.v2 + " / " + v.v1 + ")³ = " + c2.toFixed(1) + " t\nPer nautical mile: fuel / (speed × 24): " + perNm1.toFixed(4) + " to " + perNm2.toFixed(4) + " t. The voyage takes longer, so the saving per mile is smaller than the saving per day."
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
const DYS_KEY = "card17_dys_v1";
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
  {
    "t": "mcq",
    "q": "In a voyage charter, who pays for bunker fuel and port charges?",
    "o": [
      "The shipowner",
      "The charterer",
      "The terminal operator",
      "The cargo receiver"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "TEU stands for:",
    "o": [
      "Twenty-foot equivalent unit",
      "Total equipment unit",
      "Tonnes equivalent unloaded",
      "Terminal entry unit"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "A bill of lading is:",
    "o": [
      "A receipt, evidence of the contract of carriage and a document of title",
      "Only a receipt for the cargo",
      "A customs declaration",
      "An insurance certificate"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "Which Incoterm passes risk to the buyer when the goods are on board at the port of shipment?",
    "o": [
      "FOB",
      "DAP",
      "EXW",
      "DDP"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "Freight demand is called derived demand because:",
    "o": [
      "It follows the demand for the goods being carried",
      "It is derived from the ship's deadweight",
      "It is set by the flag state",
      "It comes from the canal authority"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "In a bareboat charter, the charterer pays for:",
    "o": [
      "Crew, maintenance, insurance and fuel",
      "Only the fuel",
      "Only the port charges",
      "Nothing beyond hire"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "A ship's CII rating under MARPOL Annex VI is:",
    "o": [
      "An annual A to E carbon intensity rating",
      "A hull strength classification",
      "A port state inspection grade",
      "A cargo securing certificate"
    ],
    "a": 0
  },
  {
    "t": "mcq",
    "q": "Transhipment means:",
    "o": [
      "Cargo discharged from one vessel and loaded onto another at an intermediate port",
      "Cargo carried on deck instead of below",
      "Cargo transferred from ship to rail",
      "Cargo stored in a bonded warehouse"
    ],
    "a": 0
  },
  {
    "t": "tf",
    "q": "In a time charter the charterer pays fuel and port costs.",
    "a": true
  },
  {
    "t": "tf",
    "q": "A 40 ft container normally carries twice the payload of a 20 ft container on the road.",
    "a": false
  },
  {
    "t": "tf",
    "q": "A sea waybill is a document of title.",
    "a": false
  },
  {
    "t": "tf",
    "q": "Demurrage is paid when loading or discharge takes longer than the laytime allowed.",
    "a": true
  },
  {
    "t": "tf",
    "q": "Hub ports exist mainly because of the size of their local market.",
    "a": false
  },
  {
    "t": "tf",
    "q": "Container shipping alliance membership has been unchanged since 2015.",
    "a": false
  },
  {
    "t": "tf",
    "q": "Fuel consumption rises roughly with the cube of speed.",
    "a": true
  },
  {
    "t": "tf",
    "q": "The IMO net-zero framework has been adopted and is in force.",
    "a": false
  },
  {
    "t": "match",
    "term": "TEU",
    "o": [
      "A twenty-foot equivalent unit of container capacity",
      "The weight of the cargo carried",
      "The time allowed for loading",
      "A terminal handling charge"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "Laytime",
    "o": [
      "The time allowed for loading or discharging before demurrage starts",
      "The time a ship spends at sea",
      "The time a container waits at the gate",
      "The notice that the ship has arrived"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "Demurrage",
    "o": [
      "Payment for time used beyond the laytime allowed",
      "A discount for fast loading",
      "The daily hire of a ship",
      "The cost of bunker fuel"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "Despatch",
    "o": [
      "A reward for completing loading or discharge faster than the laytime allowed",
      "A surcharge for port congestion",
      "The cost of pilotage",
      "The freight for one container"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "TCE",
    "o": [
      "A voyage result expressed as a daily rate, so it can be compared with hire",
      "The total cargo exported",
      "The terminal container exchange",
      "A time charter's delivery clause"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "FCL",
    "o": [
      "A full container load belonging to one shipper",
      "A container moved by rail",
      "A fixed container location",
      "A freight charge per load"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "LCL",
    "o": [
      "Cargo from several shippers consolidated into one container",
      "A loaded container limit",
      "A liner conference levy",
      "A long coastal leg"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "BAF",
    "o": [
      "A bunker adjustment factor applied to a freight rate",
      "A berth allocation form",
      "A bill of lading amendment",
      "A bulk cargo fee"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "NOR",
    "o": [
      "Notice of readiness: the ship's notice that it is ready to load or discharge",
      "A non-operating reefer",
      "A national ocean route",
      "A notice of rejection"
    ],
    "a": 0
  },
  {
    "t": "match",
    "term": "Dwell time",
    "o": [
      "The time a container spends in a terminal before it leaves",
      "The time a ship waits at anchorage",
      "The time a truck takes to load",
      "The life of a container"
    ],
    "a": 0
  },
  {
    "t": "essay",
    "q": "Explain why freight demand is derived demand, and what follows from it.",
    "a": "Because nobody wants sea transport for its own sake: they want the goods moved. Demand for shipping therefore follows demand for the cargo, the distance it travels and the state of the economy. The consequences are that freight demand is outside the carrier's control, that it is volatile because trade and inventories are volatile, and that a shipping forecast has to start from a trade forecast. It also explains why freight rates move so sharply: demand shifts quickly while the fleet cannot."
  },
  {
    "t": "essay",
    "q": "Compare the voyage charter, the time charter and the bareboat charter on cost responsibility.",
    "a": "In a voyage charter the owner provides the ship and the crew and pays the voyage costs, including fuel and port charges; the charterer pays freight for the cargo carried. In a time charter the owner still provides ship and crew, but the charterer pays fuel, port costs and hire, and decides the ship's employment. In a bareboat charter the charterer takes the ship without crew and pays everything operating: crewing, maintenance, insurance, stores and fuel, plus hire. The progression is a transfer of operating responsibility from owner to charterer, and with it the transfer of the corresponding risks."
  },
  {
    "t": "essay",
    "q": "Explain the three functions of a bill of lading.",
    "a": "First, it is a receipt: the carrier acknowledges the quantity and apparent order and condition of the goods received. Second, it is evidence of the contract of carriage, recording the terms on which the goods are carried. Third, in its negotiable form it is a document of title: whoever lawfully holds it can claim the goods, and transferring it can transfer the right to them while the cargo is still at sea. That third function is why a bill of lading is not interchangeable with a waybill."
  },
  {
    "t": "essay",
    "q": "Why does transhipment exist, and what does it cost?",
    "a": "Transhipment exists because no direct service can connect every port pair economically. Large ocean vessels call at a few hubs; smaller feeders distribute cargo from there. That allows frequent services and high utilisation of the largest ships. The cost is extra handling, extra time at the hub, a second risk of delay or damage, and a dependence on the hub's performance: a congested hub delays cargo that never intended to stop there."
  },
  {
    "t": "essay",
    "q": "How does the closure or restriction of a chokepoint affect cost, time and inventory?",
    "a": "Rerouting adds distance and days, so it adds fuel, crew and capital cost per voyage and ties up cargo for longer. Fewer voyages per ship per year reduce effective capacity, which pushes freight rates up. Surcharges appear: war risk, diversion and emergency freight adjustments. Insurance premiums rise for the affected area. For the cargo owner, longer and less predictable transit means more safety stock or lost sales, so the inventory cost is often larger than the visible freight increase."
  },
  {
    "t": "essay",
    "q": "What does a set of terminal KPIs tell you that a single number cannot?",
    "a": "A single number hides the constraint. Crane rate measures the quay, dwell time measures the yard and customs, and truck turn time measures the gate. A terminal can be excellent at one and poor at another, and the customer experiences the worst of them. Reading the set together shows where the queue forms, which is the only way to know whether investment should go into cranes, yard capacity or landside access."
  },
  {
    "t": "essay",
    "q": "Explain the difference between EEXI and CII.",
    "a": "EEXI is a one-off design efficiency index: a ship must meet a required value, calculated from its technical characteristics, and if it does not it can comply through engine power limitation or efficiency measures. CII is an operational measure: it rates the ship's actual carbon intensity each year from the fuel it burned and the transport work it did, giving a rating from A to E. EEXI sets a technical floor; CII tracks how the ship is actually operated."
  },
  {
    "t": "essay",
    "q": "Why is empty container repositioning a cost the trade has to absorb?",
    "a": "Trade is unbalanced: many routes export more than they import, so containers accumulate where exports are low and are needed where exports are high. Empty boxes must be moved back, by ship, rail or road, and they earn no freight. The cost is real and has to be recovered from the cargo that does pay, through rates, equipment imbalance surcharges and depot charges. It is one of the reasons a backhaul leg is priced far below a headhaul leg."
  },
  {
    "t": "num",
    "q": "A 20 ft container has an external length of 6.06 m. Give the length in metres of a 40 ft container.",
    "a": 12.19,
    "tol": 0.01
  },
  {
    "t": "num",
    "q": "A cargo of 60,000 t is loaded at a shore rate of 8,000 t per day. Calculate the allowed laytime in days.",
    "a": 7.5,
    "tol": 0.01
  },
  {
    "t": "num",
    "q": "Laytime is exceeded by 1.75 days and demurrage is USD 18,000 per day. Calculate the demurrage payable in USD.",
    "a": 31500,
    "tol": 0.01
  },
  {
    "t": "num",
    "q": "A voyage of 6,000 nautical miles at 15 knots. Calculate the steaming time in days (2 decimal places).",
    "a": 16.67,
    "tol": 0.02
  },
  {
    "t": "num",
    "q": "A ship burns 40 t of fuel per day for 16.67 days. Calculate the fuel consumed in tonnes (1 decimal place).",
    "a": 666.8,
    "tol": 0.02
  },
  {
    "t": "num",
    "q": "A ship has 20 bays, 22 rows and 8 tiers. Calculate the number of TEU slots.",
    "a": 3520,
    "tol": 0.01
  }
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
const PROG_KEY = "card17_progress_v1";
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
const THEME_KEY = "card17_theme";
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
   13) Loading scene: four ports side by side under the Suez Canal, built block by block
   ============================================================ */
const SHIP_BLOCKS = (() => {
  const blocks = [];
  /* the Suez Canal on top, four sections */
  for (let i = 0; i < 4; i++) {
    blocks.push({ tag: "rect", cls: "canal", x: 60 + i * 195, y: 36, w: 195, attrs: { x: 60 + i * 195, y: 36, width: 195, height: 40 } });
  }
  /* four ports side by side: quay, container stacks, quay crane */
  [160, 360, 560, 760].forEach(cx => {
    blocks.push({ tag: "rect", cls: "hull", x: cx - 80, y: 360, w: 160, attrs: { x: cx - 80, y: 360, width: 160, height: 32 } });
    for (let r = 0; r < 2; r++) {
      for (let k = 0; k < 2; k++) {
        const x = cx - 66 + k * 58, y = 332 - r * 28;
        blocks.push({ tag: "rect", cls: "container", x: x, y: y, w: 54, attrs: { x: x, y: y, width: 54, height: 24 } });
      }
    }
    blocks.push({ tag: "path", cls: "tower", x: cx + 20, y: 250, w: 50, attrs: { d: "M" + (cx + 68) + " 360 V250 H" + (cx + 14) + " M" + (cx + 68) + " 250 L" + (cx + 40) + " 360" } });
  });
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
  "u1_1-maritime-transport-overview.png": "The card in one picture: the modes that carry trade, the ships that do the sea leg, and the interfaces where cargo changes hands. Read it left to right and you can follow a shipment from a factory to a customer without losing track of who is holding it.\n\nUse it as the map for the rest of the card. Unit 3 zooms into the ships, Unit 4 into the ports, Unit 5 into the containers, and Units 7 to 9 into the services, contracts and documents that connect them.",
  "u1_2-logistics-chain-sea-leg.png": "A shipment is a chain of legs with handovers between them. The sea leg sits in the middle, and on either side of it sit inland haulage, a terminal, customs and a final delivery. Every handover is a place where time is spent and risk changes hands.\n\nThe point of the figure is that the sea freight is only one cost line. Terminal handling, inland transport, customs and inventory are added around it, and for short-sea moves they can exceed the ocean freight itself.",
  "u1_3-maritime-share-of-world-trade.png": "Sea transport carries the great majority of world merchandise trade by volume, commonly cited as about 80 per cent, with air and land modes sharing the rest. The figure shows why: a single large vessel moves hundreds of thousands of tonnes at a cost per tonne-kilometre no other mode can approach.\n\nRead the figure together with its caveat: the share is high by volume and lower by value, because air carries the expensive, light and urgent goods. Both statements are true and they answer different questions.",
  "u2_1-supply-demand-freight-rates.png": "Freight rates are the price where available tonnage meets cargo demand. Supply in shipping is inelastic in the short run: a ship takes years to order and deliver, so when demand jumps the only immediate response is price. The curve in the figure is steep for that reason.\n\nRead it as an explanation of volatility, not as a forecast. The same diagram explains why a small change in tonnage demand can move a rate several-fold, and why a rate collapse follows quickly once new ships arrive.",
  "u2_2-freight-market-cycle.png": "Shipping moves in cycles: a trough where rates sit near operating cost, a recovery as demand outruns the fleet, a peak where rates cover any cost, then ordering, delivery and collapse. The figure shows how fleet decisions lag the rate, which is what makes the cycle repeat.\n\nThe useful lesson is about timing. Ships ordered at the peak arrive in the trough, so the industry's own optimism is one of the mechanisms that produces the next downturn.",
  "u2_3-freight-cost-components.png": "A freight rate is a stack: bunker fuel, port and canal charges, crew, insurance, capital cost and margin. Each component moves for its own reason, which is why a rate can rise while cargo demand is flat, for example when fuel prices or canal dues change.\n\nRead it as a checklist for arguing about a rate. If a quote moved and the market did not, one of these lines moved: bunker adjustment, congestion surcharge, war risk premium or canal transit cost.",
  "u3_1-main-ship-types.png": "Four ship types side by side, and the cargo that shaped each one. A container ship is a cellular box carrier with deck stacks; a bulk carrier is a set of wide holds with hatches; a tanker is an arrangement of tanks and pumps; a ro-ro is a set of decks reached by ramps.\n\nWhen you can explain each silhouette from its cargo, you have the logic of Unit 3: form follows cargo, and the handling system is part of the design, not an accessory to it.",
  "u3_2-bulk-and-tanker-trades.png": "Dry bulk and liquid bulk move on their own geography. Iron ore, coal and grain load in a few exporting regions and discharge in industrial ones; crude oil loads where it is produced and discharges where it is refined. The figure shows the broad regional flows rather than individual port calls.\n\nNote the caveat in the drawing: the arrows are regional directions, not exact routes. Use the figure to understand the pattern, and a market report or AIS data to get a specific voyage.",
  "u3_3-roro-and-specialised-vessels.png": "Some cargo does not fit a box or a hold. Cars and trucks drive on through stern or quarter ramps onto vehicle decks; reefers carry temperature-controlled cargo; heavy-lift ships carry project pieces with cranes rated in hundreds of tonnes; livestock, cement and chemical carriers each have their own arrangement.\n\nThe figure is a reminder that the specialised fleet is where the logistics chain is least standardised, and therefore where the planning and the documentation cost most per tonne.",
  "u4_1-port-layout-and-functions.png": "A port is a sequence of zones with different jobs: approach channel and basin for navigation, quay for the ship, apron for the cranes, yard for temporary storage, gate and railhead for the landside. The figure lays them out in the order cargo passes through them.\n\nRead the layout as a flow line and you can spot the constraint. A terminal with fast cranes and a small yard is limited by the yard; one with a big yard and a single gate is limited by the gate.",
  "u4_2-container-terminal-equipment.png": "The equipment set of a container terminal: ship-to-shore cranes on the quay, yard cranes (RTG or RMG or straddle carriers) in the stacks, terminal tractors and reach stackers between them, and empty handlers in a separate depot. Each machine has a rated productivity, and the slowest one sets the terminal's throughput.\n\nRead the figure as a chain of rates. A crane that moves 30 boxes an hour is useless if the yard can only receive 22 of them, which is why terminal performance is quoted as a system figure rather than a crane figure.",
  "u4_3-port-call-vessel-flow.png": "The port call as a sequence: arrival at the anchorage, pilot boarding, towage and berthing, cargo operations, then unberthing and departure. Only the cargo operations phase earns money; everything around it is time the ship spends not earning.\n\nThe figure explains most port delay arguments. Waiting for a berth, waiting for a pilot or waiting for a document all cost the same ship-day, and the fix for each sits with a different party.",
  "u5_1-container-types-and-sizes.png": "Seven container types with their external dimensions. The 20 ft and 40 ft standard boxes are 6.06 m and 12.19 m long; standard height is 2.59 m and the high cube is 2.90 m. Reefer, open top, flat rack and tank types are drawn as 20 ft examples, and each exists for a cargo the standard box cannot take.\n\nRead the dimensions as a design constraint, not trivia: they set what fits on a truck, in a rail wagon, under a crane and in a ship's cell, and that chain of fits is the reason the box standardised world trade.",
  "u5_2-intermodal-transfer-chain.png": "One box, several modes. The container is loaded at the factory, carried by road or rail to a terminal, lifted onto a vessel, discharged at another terminal, and moved inland again, without the cargo being unpacked at any point. The figure shows the handovers and the equipment at each one.\n\nThe economic point is that the box removes the labour of rehandling. The cost that remains is the transfer itself, which is why inland distance and terminal efficiency decide whether intermodal beats a direct truck.",
  "u5_3-container-ship-stowage-cutaway.png": "A container ship cut open: holds below deck divided into cells, hatch covers, and stacks on deck held by lashing. Positions are addressed by bay (along the ship), row (across) and tier (height), which is the coordinate system every stow plan uses.\n\nRead it as a weight and access problem. Heavy boxes go low and near the middle, boxes for the first port go on top, and dangerous goods are segregated by class. The stow is the plan that satisfies all of those at once.",
  "u6_1-global-trade-lanes.png": "World trade concentrates on a few lanes. The east-west routes across the Pacific, from Asia to Europe through Suez, and across the Atlantic carry the largest volumes; north-south routes carry raw materials to industrial regions and manufactured goods back.\n\nThe figure is a reminder that a shipping network is not evenly spread. A disruption on one mainlane is felt in every market that depends on it, which is what makes chokepoints a commercial issue and not only a security one.",
  "u6_2-supply-chain-network.png": "A supply chain drawn as a network rather than a line: suppliers, inland nodes, ports, hubs and customers, with alternative paths between them. Real chains have branches, and the branch taken decides the transit time and the cost.\n\nRead it to find single points of failure. A chain with one port and one carrier is cheaper to manage and far more fragile than one with two routes, and the difference is a risk decision, not only a price decision.",
  "u6_3-trade-flow-ports-hubs.png": "Cargo concentrates at hub ports and is redistributed from them by smaller feeder ships. The figure shows how a small number of gateways handle the deep-sea calls while a wider ring of regional ports receives transhipped boxes.\n\nThis is why a port can be busy without being a market: a hub exists because of its position on the network and its water depth, not because of the size of its local economy.",
  "u7_1-liner-service-rotation.png": "A liner service is a closed loop: the same group of ships calls at the same sequence of ports on a repeating schedule. The figure shows the rotation as a cycle, with the transit legs between consecutive calls.\n\nRead it as a timetable, not a route plan. Because the loop is closed, a delay at one port is carried around the whole rotation until it is absorbed by a buffer or a skipped call.",
  "u7_2-shipping-alliances-and-slots.png": "Carriers do not each run their own global network. Through vessel sharing agreements and slot chartering they pool capacity, so a shipper buying space on one line may be carried on another line's ship. The figure shows how slots move between partners.\n\nAlliance membership changes, and it changed significantly in 2025: the current structure has to be checked against a live source rather than recalled. The mechanism in the figure stays the same whatever the membership is.",
  "u7_3-liner-vs-tramp-services.png": "Two ways of selling sea transport. A liner service sells space on a scheduled ship to anyone who books it; a tramp ship is chartered for a voyage or a period to one cargo interest. The figure contrasts the two on schedule, contract and cargo.\n\nThe practical difference is who carries the commercial risk of the voyage. In liner shipping the carrier does; in a voyage charter the owner does, and the charterer pays freight for the result.",
  "u8_1-charter-types.png": "Three charter types and the cost lines each one carries. Voyage charter: the owner provides ship and crew and pays voyage costs, fuel and port charges included; the charterer pays freight. Time charter: the owner provides ship and crew, the charterer pays fuel, port costs and hire. Bareboat: the charterer crews the ship and pays everything operating, plus hire.\n\nRead the figure by asking one question at a time: who provides the crew, who pays the fuel, who pays the ports, who decides where the ship goes. The answers identify the charter type without any ambiguity.",
  "u8_2-charter-party-and-parties.png": "A charter party is a contract between an owner and a charterer, negotiated through brokers, executed by the master and the agent at the port. The figure shows the parties and the clauses that carry most of the money: delivery, laytime, demurrage, hire, off-hire, war risks and arbitration.\n\nThe rider clauses matter as much as the printed form. A standard GENCON or NYPE with twenty pages of riders is a different contract from the printed document, and disputes are usually about the riders.",
  "u8_3-voyage-timeline-laytime.png": "A voyage on a time axis: approach, notice of readiness, laytime counting, loading or discharge, and completion. Demurrage begins when laytime is used up and the ship is still waiting; despatch is the reward for finishing early, if the charter party provides for it.\n\nRead the figure to see why the notice of readiness is so important. Laytime does not start until a valid NOR has been tendered and accepted, so the paperwork at the anchorage decides who pays for the wait.",
  "u9_1-bill-of-lading-document-flow.png": "The bill of lading travels a different route from the cargo. It is issued by the carrier to the shipper, may pass through a bank as security, and must reach the consignee before the cargo can be released. The figure shows that parallel journey.\n\nThe three functions are the reason it is not a formality: it is a receipt for the goods, evidence of the contract of carriage, and a document of title that can transfer ownership of cargo still at sea.",
  "u9_2-incoterms-risk-transfer.png": "Incoterms 2020 define where cost and risk pass between seller and buyer, and they say nothing about ownership or payment. The figure places the eleven rules along the chain, from EXW at the seller's premises to DDP at the buyer's.\n\nRead it as a set of precise handover points. FOB passes risk when the cargo is on board; CIF passes it at the same point but obliges the seller to arrange carriage and insurance; DAP and DDP push the seller much further along the chain.",
  "u9_3-cargo-securing-and-lashing.png": "Cargo at sea experiences forces from rolling, pitching and slamming, and securing is the system that resists them: lashing rods and chains, twist locks, dunnage, shoring and stacking limits. The figure shows the arrangement on a deck stow and inside a hold.\n\nSecuring is regulated, not optional: the CSS Code and SOLAS set requirements, class societies inspect them, and a lashing plan is part of the cargo documentation. Failure here is a casualty, not a delay.",
  "u10_1-port-community-digital-systems.png": "A port community system is the shared platform where terminal, carrier, agent, customs and haulier exchange the messages that release a container. The figure shows the parties and the messages that cross between them.\n\nIts value is in pre-clearance: if the declaration and the manifest are matched before the ship berths, the box can leave the terminal on a truck instead of waiting in the yard for a decision.",
  "u10_2-container-tracking-and-iot.png": "Tracking has moved from a gate event to a continuous report. Sensors in or on the box record position, temperature, humidity, shock and door openings, and send them through gateways on ships, in terminals and over mobile networks. The figure shows the path from device to platform to customer.\n\nRead it with the right expectation: a tracking platform reports what a device sent, sometimes late and sometimes not at all. It narrows uncertainty, and it does not remove it.",
  "u10_3-automated-terminal-operations.png": "Automation replaces the driver and often the operator. Automated stacking cranes work the yard, automated guided vehicles move boxes between quay and stack, and ship-to-shore cranes are driven remotely from a control room. The figure shows the layout and the control layer above it.\n\nThe gain is predictability and lower labour cost per move; the cost is capital, a hard dependence on software, and a new kind of risk where an outage stops the whole terminal rather than one machine.",
  "u11_1-voyage-cost-structure.png": "Four cost families, and what a voyage decision can actually change. Capital cost is fixed by the ship; operating cost covers crew, maintenance, insurance and stores; voyage cost covers fuel, port charges and canal dues; cargo cost covers handling and claims. The figure stacks them.\n\nRead it to see which lines are controllable in the short run. Speed changes fuel, route changes canal dues, port choice changes port cost; crew and capital do not move at all, which is why a marginal voyage can be worth taking at a rate below full cost.",
  "u11_2-port-and-terminal-kpis.png": "Terminal performance in four numbers: moves per crane hour, berth productivity (moves per hour alongside), container dwell time and truck turn time. The figure sets them against the flow they measure.\n\nEach number answers a different question. Crane rate measures the quay, dwell time measures the yard and customs, turn time measures the gate. A terminal can be excellent at one and poor at another, and the customer feels the worst of them.",
  "u11_3-fuel-and-speed-relationship.png": "Fuel consumption rises roughly with the cube of speed, so a small reduction in speed gives a large reduction in fuel per day, while adding days to the voyage. The figure shows the trade against voyage time and total fuel.\n\nRead it as an optimisation, not a rule. Slow steaming saves fuel and emissions but costs time, ties up capital in cargo and can break a schedule; where the balance falls depends on the rate, the fuel price and the service commitment.",
  "u12_1-suez-canal-and-chokepoints.png": "A handful of narrow waterways carry a disproportionate share of world trade: the Suez Canal, the Panama Canal, Bab el-Mandeb, the Strait of Hormuz and the Strait of Malacca. The figure marks them and the routes that depend on them.\n\nThe Suez Canal is the clearest case in this card. Traffic fell sharply after the Red Sea disruption at the end of 2023 and has been recovering through 2026, with container lines returning during the year and revenue in November 2026 roughly double the same month a year earlier, though still below pre-disruption levels.",
  "u12_2-imo-regulation-and-safety.png": "Regulation works through documents and inspections. The IMO writes the conventions, the flag state certifies the ship, the classification society sets and surveys technical standards, and the port state inspects what actually arrives. The figure shows the chain and the certificates it produces.\n\nRead it to know who to ask. A safety question belongs to the flag state and class, an operational question to the port state, and a design question to the rules the ship was built to.",
  "u12_3-decarbonisation-and-green-shipping.png": "Shipping's climate rules now operate at two levels: efficiency and carbon intensity measures that apply to ships in service (EEXI and CII under MARPOL Annex VI), and market measures that put a price on emissions, such as the EU emissions trading system for voyages touching the EU and the draft IMO net-zero framework.\n\nRead the timeline carefully. The IMO framework was approved in draft at MEPC 83 in April 2025 but has not been adopted: the October 2025 extraordinary session deferred the decision and, as of late November 2026, it is still before the committee. Treat it as a proposal with a date, not as law in force.",
  "u12_4-maritime-risks-piracy-weather-delay.png": "Risk on a voyage is a map as much as a probability. Piracy and armed robbery have concentrated areas, severe weather has seasonal routes, and war risk areas are declared by insurers. The figure marks the main ones and the diversions they force.\n\nRead it as a cost map. Each marked area carries an insurance premium, a routing decision and a delay, and those three appear in the freight rate long before they appear in a news report."
};


/* ============================================================
   Per-unit references: what each unit is written against
   ============================================================ */
const UNIT_REFS = {
  "1": [
    {
      "t": "UNCTAD - Review of Maritime Transport 2026",
      "u": "The opening chapters: seaborne trade volumes, the modal split and the actors in the chain.",
      "h": "https://unctad.org/system/files/official-document/rmt2026_en.pdf"
    },
    {
      "t": "Stopford, M. - Maritime Economics, 3rd ed., Routledge, 2009",
      "u": "The standard textbook: the chain, the market, the ship and the port in one volume."
    },
    {
      "t": "Notteboom, Rodrigue & Pallis - Port Economics, Management and Policy",
      "u": "Ports and terminals as nodes in the logistics chain, with a free online edition.",
      "h": "https://porteconomicsmanagement.org/"
    }
  ],
  "2": [
    {
      "t": "UNCTAD - Review of Maritime Transport 2026",
      "u": "Fleet development, freight rate trends and the market conditions of the latest year.",
      "h": "https://unctad.org/system/files/official-document/rmt2026_en.pdf"
    },
    {
      "t": "The Baltic Exchange",
      "u": "The indices themselves: BDI, BSI and the route assessments behind them.",
      "h": "https://www.balticexchange.com/en/index.html"
    },
    {
      "t": "Stopford, M. - Maritime Economics, 3rd ed., Routledge, 2009",
      "u": "Chapters on demand, supply, the freight market and the shipping cycle."
    }
  ],
  "3": [
    {
      "t": "Lamb, T. (ed.) - Ship Design and Construction, SNAME, 2003",
      "u": "Ship types and the arrangement and cargo handling each one needs."
    },
    {
      "t": "UNCTAD - Review of Maritime Transport 2026",
      "u": "Fleet composition by ship type and size, and the trades each serves.",
      "h": "https://unctad.org/system/files/official-document/rmt2026_en.pdf"
    },
    {
      "t": "Alderton, P. - Reeds Sea Transport: Operation and Economics, 7th ed., Adlard Coles, 2011",
      "u": "A practical description of the trades and the ships that serve them."
    }
  ],
  "4": [
    {
      "t": "Notteboom, Rodrigue & Pallis - Port Economics, Management and Policy",
      "u": "Terminal layout, equipment, governance models and hinterland competition.",
      "h": "https://porteconomicsmanagement.org/"
    },
    {
      "t": "Bichou, K. - Port Operations, Planning and Logistics, Informa Law, 2013",
      "u": "Port operations and planning with terminal performance measures."
    },
    {
      "t": "World Bank - Logistics Performance Index",
      "u": "Country logistics performance, including port and customs infrastructure scores.",
      "h": "https://lpi.worldbank.org/"
    }
  ],
  "5": [
    {
      "t": "ISO 668 - Series 1 freight containers: classification, dimensions and ratings",
      "u": "The standard that fixes container sizes, ratings and corner fittings."
    },
    {
      "t": "Levinson, M. - The Box: How the Shipping Container Made the World Smaller, 2nd ed., Princeton, 2016",
      "u": "The history and economics of containerisation."
    },
    {
      "t": "Digital Container Shipping Association (DCSA)",
      "u": "Container and data standards, including track-and-trace and eBL specifications.",
      "h": "https://dcsa.org/"
    }
  ],
  "6": [
    {
      "t": "UNCTAD - Review of Maritime Transport 2026",
      "u": "Trade lane volumes, transhipment and the concentration of trade on a few routes.",
      "h": "https://unctad.org/system/files/official-document/rmt2026_en.pdf"
    },
    {
      "t": "Notteboom, Rodrigue & Pallis - Port Economics, Management and Policy",
      "u": "Hub-and-spoke networks, transhipment and the economics of hub ports.",
      "h": "https://porteconomicsmanagement.org/"
    },
    {
      "t": "World Bank - Logistics Performance Index",
      "u": "National logistics performance as a proxy for supply chain reliability.",
      "h": "https://lpi.worldbank.org/"
    }
  ],
  "7": [
    {
      "t": "CMA CGM - Ocean Alliance, ten years and the 2026 network",
      "u": "A current alliance statement of service structure and network coverage.",
      "h": "https://www.cmacgm-group.com/en/news-media/cma-cgm-and-ocean-alliance-mark-10-years-strengthening-worlds-largest-maritime-network"
    },
    {
      "t": "The Baltic Exchange",
      "u": "Freight indices and route assessments for container and dry bulk markets.",
      "h": "https://www.balticexchange.com/en/index.html"
    },
    {
      "t": "Stopford, M. - Maritime Economics, 3rd ed., Routledge, 2009",
      "u": "Liner services, alliances and the economics of scheduled networks."
    }
  ],
  "8": [
    {
      "t": "BIMCO",
      "u": "Charter party forms and clause guidance, including laytime and demurrage wording.",
      "h": "https://www.bimco.org/"
    },
    {
      "t": "Wilson, J.F. - Carriage of Goods by Sea, 7th ed., Pearson, 2010",
      "u": "Charter parties, bills of lading and the liability framework behind them."
    },
    {
      "t": "The Baltic Exchange",
      "u": "The market that produces the daily assessments used in charter negotiations.",
      "h": "https://www.balticexchange.com/en/index.html"
    }
  ],
  "9": [
    {
      "t": "International Chamber of Commerce - Incoterms 2020",
      "u": "The Incoterms 2020 rules and the exact point of risk transfer for each one.",
      "h": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/"
    },
    {
      "t": "IMO - SOLAS, International Convention for the Safety of Life at Sea, 1974",
      "u": "Cargo carriage and securing requirements, including the CSS Code framework.",
      "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas)%2C-1974.aspx"
    },
    {
      "t": "Wilson, J.F. - Carriage of Goods by Sea, 7th ed., Pearson, 2010",
      "u": "Bills of lading, waybills and the carrier's obligations and exceptions."
    }
  ],
  "10": [
    {
      "t": "Digital Container Shipping Association (DCSA)",
      "u": "Data standards for container shipping and the electronic bill of lading.",
      "h": "https://dcsa.org/"
    },
    {
      "t": "Notteboom, Rodrigue & Pallis - Port Economics, Management and Policy",
      "u": "Port community systems, digitalisation and terminal operating models.",
      "h": "https://porteconomicsmanagement.org/"
    },
    {
      "t": "IMO - SOLAS, International Convention for the Safety of Life at Sea, 1974",
      "u": "The regulatory background to maritime cyber risk management in safety management systems.",
      "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas)%2C-1974.aspx"
    }
  ],
  "11": [
    {
      "t": "The Baltic Exchange",
      "u": "The market assessments used as the benchmark in a voyage estimate.",
      "h": "https://www.balticexchange.com/en/index.html"
    },
    {
      "t": "Notteboom, Rodrigue & Pallis - Port Economics, Management and Policy",
      "u": "Terminal and port performance indicators and how they are interpreted.",
      "h": "https://porteconomicsmanagement.org/"
    },
    {
      "t": "IMO - MARPOL 73/78",
      "u": "The carbon intensity measures (EEXI, CII) that turn fuel data into a compliance rating.",
      "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx"
    }
  ],
  "12": [
    {
      "t": "IMO - SOLAS, International Convention for the Safety of Life at Sea, 1974",
      "u": "The safety convention and the certificates that follow from it.",
      "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas)%2C-1974.aspx"
    },
    {
      "t": "IMO - MARPOL 73/78",
      "u": "Pollution prevention, including the air pollution annex behind the efficiency rules.",
      "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx"
    },
    {
      "t": "IMO - The IMO Net-Zero Framework, FAQs",
      "u": "The IMO net-zero framework: what it proposes and where it stands.",
      "h": "https://www.imo.org/en/mediacentre/hottopics/pages/faqs-the-imo-net-zero-framework.aspx"
    }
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
  {
    "title": "UNCTAD - Review of Maritime Transport 2026: Shipping at a crossroads",
    "meta": "Seaborne trade, the world fleet, freight markets and port data. The annual statistical base for Units 1, 2, 3 and 6.",
    "tags": "unctad trade fleet statistics market data review maritime transport",
    "h": "https://unctad.org/system/files/official-document/rmt2026_en.pdf",
    "href": "https://unctad.org/system/files/official-document/rmt2026_en.pdf"
  },
  {
    "title": "Stopford, M. - Maritime Economics, 3rd ed., Routledge, 2009",
    "meta": "Demand, supply, the freight market, shipping cycles, liner economics and ports. Used by Units 1, 2 and 7.",
    "tags": "maritime economics freight market cycle liner textbook",
    "h": "",
    "href": ""
  },
  {
    "title": "Levinson, M. - The Box, 2nd ed., Princeton University Press, 2016",
    "meta": "How the container standardised trade and what it did to ports and labour. Used by Unit 5.",
    "tags": "container history standardisation teu intermodal",
    "h": "",
    "href": ""
  },
  {
    "title": "Alderton, P. - Reeds Sea Transport: Operation and Economics, 7th ed., 2011",
    "meta": "A practical account of trades, ships and operations. Used by Unit 3.",
    "tags": "ship types trades operations practical",
    "h": "",
    "href": ""
  },
  {
    "title": "Notteboom, T., Rodrigue, J-P. & Pallis, A. - Port Economics, Management and Policy",
    "meta": "Free online reference on port governance, terminals, hinterlands and performance. Used by Units 4, 6, 10 and 11.",
    "tags": "port terminal governance hinterland kpi",
    "h": "https://porteconomicsmanagement.org/",
    "href": "https://porteconomicsmanagement.org/"
  },
  {
    "title": "Bichou, K. - Port Operations, Planning and Logistics, Informa Law, 2013",
    "meta": "Terminal operations and planning, with performance measurement. Used by Units 4 and 11.",
    "tags": "port operations planning terminal",
    "h": "",
    "href": ""
  },
  {
    "title": "Wilson, J.F. - Carriage of Goods by Sea, 7th ed., Pearson, 2010",
    "meta": "Charter parties, bills of lading, obligations and liability. Used by Units 8 and 9.",
    "tags": "charter party bill of lading carrier liability",
    "h": "",
    "href": ""
  },
  {
    "title": "ISO 668 - Series 1 freight containers: classification, dimensions and ratings",
    "meta": "The dimensional and rating standard for the containers the card describes. Used by Unit 5.",
    "tags": "container dimensions iso standard teu",
    "h": "",
    "href": ""
  },
  {
    "title": "IMO - SOLAS, 1974, as amended",
    "meta": "Ship safety, cargo carriage, securing and fire protection. Used by Units 9, 10 and 12.",
    "tags": "solas safety imo regulation",
    "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas)%2C-1974.aspx",
    "href": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-(solas)%2C-1974.aspx"
  },
  {
    "title": "IMO - MARPOL 73/78, Annex VI",
    "meta": "Air pollution prevention, EEXI and CII. Used by Units 11 and 12.",
    "tags": "marpol emissions eexi cii imo",
    "h": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx",
    "href": "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx"
  },
  {
    "title": "IMO - The IMO Net-Zero Framework, FAQs",
    "meta": "The draft fuel standard and emissions price, and its status. Used by Unit 12.",
    "tags": "net zero framework carbon price ghg imo",
    "h": "https://www.imo.org/en/mediacentre/hottopics/pages/faqs-the-imo-net-zero-framework.aspx",
    "href": "https://www.imo.org/en/mediacentre/hottopics/pages/faqs-the-imo-net-zero-framework.aspx"
  },
  {
    "title": "International Chamber of Commerce - Incoterms 2020",
    "meta": "The eleven delivery rules and their risk transfer points. Used by Unit 9.",
    "tags": "incoterms risk transfer fob cif dap ddp",
    "h": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
    "href": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/"
  },
  {
    "title": "BIMCO",
    "meta": "Standard charter parties, clauses and contract guidance. Used by Unit 8.",
    "tags": "charter party gencon nype laytime demurrage bimco",
    "h": "https://www.bimco.org/",
    "href": "https://www.bimco.org/"
  },
  {
    "title": "The Baltic Exchange",
    "meta": "Freight market indices and route assessments. Used by Units 2, 7, 8 and 11.",
    "tags": "bdi index freight rate assessment baltic",
    "h": "https://www.balticexchange.com/en/index.html",
    "href": "https://www.balticexchange.com/en/index.html"
  },
  {
    "title": "Digital Container Shipping Association (DCSA)",
    "meta": "Open standards for container data and the electronic bill of lading. Used by Units 5 and 10.",
    "tags": "dcsa ebl data standard api track trace",
    "h": "https://dcsa.org/",
    "href": "https://dcsa.org/"
  },
  {
    "title": "World Bank - Logistics Performance Index",
    "meta": "Country logistics performance, customs and infrastructure. Used by Units 4 and 6.",
    "tags": "lpi logistics performance customs infrastructure",
    "h": "https://lpi.worldbank.org/",
    "href": "https://lpi.worldbank.org/"
  },
  {
    "title": "Suez Canal Authority - ONE returns to the Suez Canal, 15 November 2026",
    "meta": "A primary record of a liner returning during the 2026 recovery. Used by Unit 12 and case study A.",
    "tags": "suez canal red sea diversion recovery sca",
    "h": "https://www.suezcanal.gov.eg/English/MediaCenter/News/Pages/Sca_15-11-2026.aspx",
    "href": "https://www.suezcanal.gov.eg/English/MediaCenter/News/Pages/Sca_15-11-2026.aspx"
  },
  {
    "title": "CMA CGM - Ocean Alliance ten years and the 2026 network",
    "meta": "An alliance's own statement of its 2026 service structure. Used by Unit 7.",
    "tags": "alliance ocean gemini premier slot vessel sharing",
    "h": "https://www.cmacgm-group.com/en/news-media/cma-cgm-and-ocean-alliance-mark-10-years-strengthening-worlds-largest-maritime-network",
    "href": "https://www.cmacgm-group.com/en/news-media/cma-cgm-and-ocean-alliance-mark-10-years-strengthening-worlds-largest-maritime-network"
  }
];

const CASE_NOTES = [
  {
    "title": "Case study A - The Suez Canal and the Red Sea diversion, 2023 to 2026",
    "text": "From late 2023 attacks on ships in the Red Sea pushed most container lines to route around the Cape of Good Hope, adding roughly ten days and several thousand nautical miles per voyage. Suez Canal revenue fell sharply, and the cost appeared in freight rates, surcharges and inventory. Through 2026 traffic recovered: the Suez Canal Authority recorded the container ship ONE CONTINUITY transiting on 15 November 2026 as its line returned, and November 2026 revenue was reported at about double the same month a year earlier, though still below pre-disruption levels. The case teaches chokepoint dependence, the real cost of rerouting and how slowly a network returns once it has reorganised.",
    "tags": "suez canal red sea cape of good hope chokepoint diversion war risk"
  },
  {
    "title": "Case study B - One container from booking to delivery",
    "text": "A single 40 ft container of manufactured goods, followed through every handover: booking and space allocation, empty pick-up, stuffing and sealing, export customs, gate-in and terminal cut-off, loading, the sea leg, discharge, import clearance, free time and delivery, with the documents issued at each stage. The case shows where time is actually spent and which party carries the risk at each point.",
    "tags": "booking container shipment documents incoterms customs delivery"
  },
  {
    "title": "Case study C - A Panamax grain voyage charter",
    "text": "A 60,000 tonne grain cargo on a Panamax under a voyage charter, with a shore loading rate of 8,000 tonnes per day: allowed laytime is 7.5 days. The ship completes loading in 9 days 6 hours, so 1.75 days of demurrage is due at the charter rate. The case works the numbers and then asks the harder question: who actually caused the delay, and what would have prevented it.",
    "tags": "voyage charter laytime demurrage panamax grain freight"
  },
  {
    "title": "Case study D - Port congestion and terminal productivity",
    "text": "A terminal with high crane rates but long container dwell: the bottleneck is the yard and the gate, not the quay. The case traces a queue of ships back to a landside constraint, and shows why berth productivity, dwell time and truck turn time have to be read together.",
    "tags": "port congestion terminal productivity dwell time berth queue kpi"
  }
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


/* ---------- Marina: general knowledge for the whole field, answered in English ---------- */
const MARINA_CREATOR = "This website was made by Eng. Zeinab Mohamed, Software Engineering & Social Work (future job title: Social Specialist).";
const MARINA_FAQ = [
  { k: "teu feu twenty foot equivalent container capacity slots", a: "A TEU is a twenty-foot equivalent unit, the standard way to count container capacity. A 20 ft container is 1 TEU and a 40 ft container is 2 TEU (1 FEU). A ship of 8,000 TEU has about 8,000 twenty-foot slots." },
  { k: "container sizes dimensions length high cube 20ft 40ft", a: "Standard ISO containers are 20 ft (about 6.06 m) or 40 ft (about 12.19 m) long and about 2.44 m wide. A standard box is about 2.59 m high, and a high cube is about 2.90 m." },
  { k: "incoterms fob cif exw dap ddp terms of sale", a: "Incoterms are ICC rules that say who arranges and pays for transport and insurance, and where risk passes from seller to buyer. Under FOB (sea transport only) risk passes when the goods are on board at the port of loading. Under CIF the seller pays freight and minimum insurance to the destination port, but risk still passes on loading. The current edition is Incoterms 2020." },
  { k: "bill of lading bl b/l document receipt title", a: "A bill of lading is the main sea transport document. It is a receipt for the goods, evidence of the contract of carriage and, in its original negotiable form, a document of title. A sea waybill is similar but is not a document of title." },
  { k: "charter party voyage time bareboat charterer shipowner hire", a: "In a voyage charter the owner runs the ship and pays fuel and port costs; the charterer pays freight. In a time charter the charterer pays hire per day plus fuel and port costs, and the owner still crews and operates the ship. In a bareboat charter the charterer crews the ship and pays all operating costs plus hire." },
  { k: "demurrage despatch laytime detention", a: "Laytime is the time the charter allows for loading and discharging. If the charterer uses more time, it pays demurrage per day. If it finishes early, the owner may pay despatch, usually half the demurrage rate. For containers, detention and demurrage are charges for keeping a box outside or inside the terminal beyond free time." },
  { k: "tce time charter equivalent earnings", a: "Time charter equivalent (TCE) is voyage revenue minus voyage costs (fuel, port and canal charges), divided by voyage days. It lets you compare a voyage charter with a time charter hire rate." },
  { k: "suez canal egypt red sea mediterranean shortcut", a: "The Suez Canal links the Mediterranean and the Red Sea and has no locks, so it shortens the Asia to Europe route by avoiding the way round the Cape of Good Hope. Since late 2023 many carriers diverted around Africa because of Red Sea security; the case study in this card covers the position checked in November 2026." },
  { k: "panama canal atlantic pacific locks", a: "The Panama Canal links the Atlantic and the Pacific through a system of locks. It saves the long voyage around South America. Ship size and draught are limited by the lock dimensions and the water level in Gatun Lake." },
  { k: "cape of good hope diversion detour red sea houthi rerouting", a: "Going around the Cape of Good Hope adds roughly ten days or more to an Asia to Northern Europe voyage, so ships burn more fuel, need more ships for the same weekly service and add cost. See the Suez case study in this card." },
  { k: "slow steaming speed fuel cube law consumption", a: "Fuel use per day rises roughly with the cube of speed, so a small speed cut saves a lot of fuel per day. The voyage takes longer, so the saving per nautical mile is smaller, about the square of the speed ratio. The calculator in this card shows it." },
  { k: "bunker fuel bunkering vlsfo lng methanol", a: "Bunkers are the fuel a ship burns. Fuel is a major voyage cost. Today most ships burn low-sulphur fuel oil, and some use LNG, methanol or other fuels to meet emission rules." },
  { k: "dwt deadweight gross tonnage gt nt displacement lightship", a: "Deadweight (DWT) is the mass a ship can carry in cargo, fuel, water and stores. Gross tonnage (GT) is a volume-based measure from the tonnage convention, used for fees and rules, not a weight. Displacement is the total mass of the ship and what it carries." },
  { k: "port terminal quay berth crane gantry yard", a: "A container terminal receives ships at a berth, discharges and loads boxes with quay cranes, moves them in the yard and passes them to trucks, trains or barges through the gate. Terminal productivity is often measured in moves per hour." },
  { k: "transshipment hub feeder hub-and-spoke relay", a: "Transshipment means moving a container from one ship to another at an intermediate port. Large ships call at hub ports, and smaller feeder ships carry boxes to the smaller ports. It saves ship calls but adds handling and waiting time." },
  { k: "congestion delay waiting berth backlog port congestion", a: "Port congestion happens when ships arrive faster than the berths, yards and inland links can process them. Ships wait at anchor, schedules slip and effective capacity falls. See case study D in this card." },
  { k: "alliance carriers ocean gemini premier liner shipping network", a: "Container carriers form alliances to share ships and services on the main trades. The 2026 alliances are commonly listed as Gemini, Ocean and Premier. A shared network lets each carrier offer more ports and sailings with fewer ships." },
  { k: "liner tramp service schedule fixed bulk", a: "Liner shipping runs ships on fixed routes and published schedules, mostly for containers. Tramp shipping runs ships where cargo is available, under charter, mostly for bulk cargo such as grain, coal, ore and oil." },
  { k: "freight forwarder nvocc broker agent logistics provider", a: "A freight forwarder arranges transport for a shipper and handles documents and bookings, usually without owning ships. An NVOCC issues its own bills of lading but does not operate ships. A shipbroker links cargo owners and shipowners in the charter market. The carrier is the company that operates the ship." },
  { k: "vgm verified gross mass weighing container weight solas", a: "Under SOLAS, the shipper must provide the verified gross mass (VGM) of a packed container before it is loaded. A wrong weight can hurt ship stability and stack safety." },
  { k: "dangerous goods imdg hazardous cargo class", a: "Dangerous goods at sea are governed by the IMDG Code under SOLAS. It sets classes, packing, marking, documents and segregation. Shippers must declare them correctly." },
  { k: "solas marpol imo safety pollution convention regulation", a: "The IMO is the UN agency for shipping. SOLAS covers safety of life at sea, and MARPOL covers prevention of pollution from ships. Flag states enforce them, and port state control inspects foreign ships in port." },
  { k: "imo net zero framework decarbonisation emissions greenhouse gas", a: "The IMO net-zero framework was approved as a draft in April 2025, but it was not adopted. When this card was checked, in late November 2026, talks were still continuing at the IMO. Check the IMO website for the current status." },
  { k: "baltic dry index bdi freight index rates market", a: "The Baltic Dry Index is published by the Baltic Exchange and tracks the cost of shipping dry bulk cargo. It moves with ship supply and with demand for raw materials, so it is often read as a signal of trade activity." },
  { k: "lpi logistics performance index world bank trade", a: "The Logistics Performance Index (LPI) is a World Bank measure of how well countries perform in trade logistics: customs, infrastructure, shipments, tracking, quality and timeliness." },
  { k: "reefer refrigerated cold chain temperature", a: "A reefer is a refrigerated container with its own cooling unit, plugged into the ship or terminal power supply. It carries food and medicine that need a controlled temperature, so it needs power plugs, monitoring and quick handling." },
  { k: "lashing securing stowage stack cargo securing", a: "Containers are stacked in cells and secured with twist locks and lashing rods. Heavier boxes go low in the stack, because weight placed high on the ship lowers stability. The stowage plan is checked for stack weights and lashing forces." },
  { k: "marina assistant who are you", a: "I am Marina, the assistant for Card 17. I answer in English and I can help with any topic in maritime transport and logistics." }
];

/* Arabic and Franco (Arabic written in Latin letters) input: normalised, then mapped to English keywords. Replies are always English. */
function marinaNorm(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[إأآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي");
}
const MARINA_AR = [
  [/حاوي|كونتينر|كونتنر/, "container teu"],
  [/ميناء|موانئ|مواني|رصيف|مرسي|محطه/, "port terminal quay berth"],
  [/قناه السويس|السويس/, "suez canal"],
  [/بنما/, "panama canal"],
  [/البحر الاحمر|الحوثي|راس الرجاء|تحويل المسار/, "red sea cape of good hope diversion"],
  [/شارتر|تاجير سفين|استئجار سفين|ايجار سفين|عقد ايجار/, "charter party voyage time bareboat"],
  [/بوليصه شحن|بوليصه|وثيقه شحن|مستند|وثائق|اوراق الشحن/, "bill of lading documents"],
  [/غرامه (ال)?تاخير|غرامات (ال)?تاخير|التاخير|ديمريج|وقت التحميل|وقت التفريغ/, "demurrage despatch laytime"],
  [/وقود|بنكر|سولار|مازوت/, "bunker fuel"],
  [/سرعه|ابطاء|بطيئه/, "speed slow steaming fuel"],
  [/ازدحام|تكدس|انتظار السفن/, "congestion port delay"],
  [/تحالف/, "alliance carriers"],
  [/اسعار الشحن|سعر الشحن|اجره الشحن|اجور الشحن|تكلفه الشحن|نولون/, "freight rates cost"],
  [/تبريد|مبرد|مجمد/, "reefer refrigerated"],
  [/بضايع خطره|خطره|خطير|مواد خطره/, "dangerous goods imdg"],
  [/وزن|حموله|ثقل/, "weight vgm deadweight"],
  [/تثبيت|ربط|رص|تستيف|تخزين الحاوي/, "lashing stowage"],
  [/وسيط|مخلص|شركه شحن|ناقل/, "freight forwarder nvocc broker carrier"],
  [/تجاره|اقتصاد|سلسله امداد|لوجستي|لوجيستي/, "logistics chain trade"],
  [/سفينه|سفن|مركب|بواخر|باخره/, "ship types"],
  [/شحن|نقل بحري/, "maritime transport freight"],
  [/قانون|اتفاقيه|لوائح|سلامه|تلوث|منظمه البحريه/, "imo solas marpol regulation"],
  [/انبعاثات|صفر انبعاثات|كربون/, "imo net zero emissions"],
  [/شروط التجاره|انكوتيرمز|اينكوتيرمز/, "incoterms"]
];
const MARINA_FR = [
  [/\b(container|conteiner|kontainer|7awiya|hawiya)\b/, "container teu"],
  [/\b(mina|mina2|meena|mawani|port)\b/, "port terminal quay"],
  [/\b(qanat|canal)\b.*\b(suez|sewis|swis)\b|\b(suez|sewis|swis)\b/, "suez canal"],
  [/\b(shehn|shan7|sh7n|shipping)\b/, "maritime transport freight"],
  [/\b(markeb|marakeb|safina|safeena)\b/, "ship types"],
  [/\b(sharter|charter)\b/, "charter party voyage time bareboat"]
];
function marinaArabicBoost(q) {
  const n = marinaNorm(q);
  const out = [];
  MARINA_AR.forEach(([re, en]) => { if (re.test(n)) out.push(en); });
  MARINA_FR.forEach(([re, en]) => { if (re.test(n)) out.push(en); });
  return out.join(" ");
}
function marinaHasArabic(q) { return /[\u0600-\u06FF]/.test(q); }

function marinaAskSmall(q) {
  const s = q.toLowerCase(), n = marinaNorm(q);
  /* who made this website: English, Arabic and Franco */
  const enMade = /(who|which).*(made|built|created|designed|developed|programmed|owns?|behind|founder).*(site|website|web|card|page|platform|mariterra|you)|(creator|developer|founder|author|your maker|website owner|site owner)|(made|built|created|designed|developed) (by|this)/.test(s);
  const arMade = /(مين|من|مين اللي|من الذي|من هو|منو|مين هو).*(عمل|صنع|بني|برمج|صمم|انشا|طور|كتب|اسس|صاحب).*(موقع|ويب|سايت|صفحه|كارت|بطاق|منصه)|صاحب (الموقع|الويب|السايت|المنصه|الكارت)|(مطور|مبرمج|مصمم|مؤسس|منشئ|منشي) (الموقع|السايت|الويب|المنصه|الكارت)|(الموقع|السايت|الويب|المنصه|الكارت).*(مين عمل|مين صنع|مين اللي عمل|من صنع|من صمم|من عمل|لمين)|مين (عمل|صنع|صمم|برمج) (ده|دا|هذا|الموقع)/.test(n);
  const frMade = /(meen|min|men|mn).*(3amal|3aml|3mal|amal|sana3|sama2|samam|bana|barmag|7ata|ensha2).*(site|website|web|mawqe3|mawqa3|card|platform)|(sa7eb|saheb|sahib|mo3ammer).*(el |al )?(site|website|mawqe3|mawqa3|platform)|(meen|min) (3amal|3aml|3mal) (da|dah|dee|el site|el website)/.test(s);
  if (enMade || arMade || frMade) return { text: MARINA_CREATOR, links: [] };
  if (/(who are you|what are you|your name)/.test(s) || /(انتي|انت|حضرتك) (مين|ايه)|مين (انتي|انت)|ايه اسمك|اسمك ايه|عرفيني بنفسك|عرفني بنفسك/.test(n) || /\b(enti meen|enta meen|meen enti|meen enta|esmek eh|esmek ay)\b/.test(s))
    return { text: "I am Marina, the assistant for Card 17. I answer in English and I can help with any topic in maritime transport and logistics. Ask me about ships, ports, containers, charters, documents, freight rates, fuel or regulations.", links: [] };
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening)|salam|salaam|ahlan|ahlen|marhaba|peace|ezayak|ezzayak|izayak|sabah el|3amel eh|a3mel eh|how are you)\b/.test(s) || /^(مرحبا|مرحبتين|اهلا|اهلين|السلام|سلام|هاي|هلا|صباح|مساء|ازيك|ازيكم|عامل ايه|عامله ايه|اخبارك|كيفك|كيف حالك|هلو|ايه الاخبار)/.test(n))
    return { text: "Hello. I am Marina. Ask me anything about maritime transport and logistics. You can write in Arabic or English, and I will answer in English.", links: [] };
  if (/^(thanks|thank you|thx|great|ok|okay|cool|shokran|shukran)\b/.test(s) || /^(شكرا|شكرا جزيلا|تسلم|تسلمي|متشكر|متشكره|ميرسي|مرسي|جميل|تمام|حلو|ماشي|اوكي|اوك)/.test(n))
    return { text: "You are welcome. Ask me anything else you want to know.", links: [] };
  if (/(help|what can you do|how do you work)/.test(s) || /ساعد|تقدر تعمل ايه|بتعمل ايه|تقدري|مساعده|ايه اللي تقدر/.test(n))
    return { text: "I can explain any unit, chapter, figure, case study or reference in this card, and answer general questions about maritime transport and logistics: ships and cargo types, ports and terminals, containers, charters, Incoterms, shipping documents, freight rates, fuel and speed, canals and regulations. Write in Arabic or English; I always answer in English.", links: [] };
  return null;
}

function marinaFaqRank(tokens) {
  return MARINA_FAQ.map(f => {
    const kw = f.k.split(" ");
    let score = 0;
    tokens.forEach(t => { if (kw.some(w => w === t || (t.length > 3 && (w.startsWith(t) || t.startsWith(w) && w.length > 3)))) score += 1; });
    return { f, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}

function localAnswer(question) {
  const small = marinaAskSmall(question);
  if (small) return small;
  const arabic = marinaHasArabic(question);
  const boost = marinaArabicBoost(question);
  const qTokens = marinaTokens(question + " " + boost);
  if (!qTokens.length && !arabic) {
    return { text: "Ask me about maritime transport and logistics. For example: what is a TEU, what is the difference between a voyage and a time charter, what does a bill of lading do, or what the Red Sea diversion case shows.", links: [] };
  }
  const faq = marinaFaqRank(qTokens);
  const ranked = MARINA_INDEX
    .map(item => ({ item, score: marinaScore(qTokens, item) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
  const links = ranked.slice(1).map(r => ({ label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, caption: r.item.caption, href: r.item.href }));

  if (faq.length) {
    const extra = ranked.slice(0, 3).map(r => ({ label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, caption: r.item.caption, href: r.item.href }));
    return { text: faq[0].f.a, links: extra };
  }
  const wholeWord = ranked.length && qTokens.some(t => new RegExp("\\b" + t + "\\b", "i").test(ranked[0].item.text));
  if (!ranked.length || !wholeWord) {
    const pick = [1, 4, 6, 8, 10].map(n => UNITS.find(u => u.id === n)).filter(Boolean);
    const lead = arabic
      ? "I read your question, but I could not match it to a topic yet. I always answer in English. "
      : "I could not match that to a topic yet. ";
    return {
      text: lead + "I can help with maritime transport and logistics: ships and cargo types, ports and terminals, containers, charters, Incoterms, shipping documents, freight rates, fuel and speed, canals such as Suez and Panama, and the rules from the IMO. Try rewording it with a topic word, for example container, port, charter, freight, Suez, or bill of lading. These units may help:",
      links: pick.map(u => ({ label: "Unit " + u.id + " — " + u.title, action: "unit", unit: u.id }))
    };
  }

  const top = ranked[0].item;
  let text = top.answer;
  if (top.kind === "unit") text += "\n\nOpen the unit to see its applications, common mistakes, chapters and figures.";
  if (top.kind === "figure") text += "\n\nOpen the figure to see it with its caption.";
  if (top.kind === "reference") text += "\n\nThe reference list at the end of the card has the full entry and the link.";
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
         body: JSON.stringify({ question, card: "17" })
       });
       const data = await res.json();
       return { text: data.answer, links: [] };
    */
    return localAnswer(question);
  }
};

/* ---------- Marina chat interface ---------- */
(function initMarina() {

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
        add("marina", "I am Marina, the assistant for Card 17. Ask me about any unit, chapter, figure, case study or reference in this card: how a container booking becomes a delivery, who pays what in a voyage charter, what demurrage is, or where to read more about the Red Sea diversion.");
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
  return '<div class="quiz-sketch"><svg viewBox="0 0 360 120" role="img" aria-label="The logistics chain reference drawing">' +
    '<rect class="sk-hull" x="10" y="40" width="56" height="36" fill="none"/><text x="38" y="62" class="sk-lbl" text-anchor="middle">shipper</text>' +
    '<path class="sk-line" d="M66 58 H96"/>' +
    '<rect class="sk-hull" x="96" y="40" width="56" height="36" fill="none"/><text x="124" y="62" class="sk-lbl" text-anchor="middle">port</text>' +
    '<path class="sk-line" d="M152 58 H182"/>' +
    '<rect class="sk-hull" x="182" y="40" width="56" height="36" fill="none"/><text x="210" y="62" class="sk-lbl" text-anchor="middle">ship</text>' +
    '<path class="sk-line" d="M238 58 H268"/>' +
    '<rect class="sk-hull" x="268" y="40" width="56" height="36" fill="none"/><text x="296" y="62" class="sk-lbl" text-anchor="middle">port</text>' +
    '<text x="10" y="104" class="sk-lbl">the sea leg is one link in a chain of handovers</text>' +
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
  "0": "In a voyage charter the owner provides the ship and crew and pays the voyage costs, fuel and port charges included; the charterer pays freight for the cargo. The reverse is true in a time charter, which is the confusion this question tests.",
  "1": "TEU is a twenty-foot equivalent unit, the standard capacity measure. It counts slots, not weight, which is why a ship's TEU capacity and its deadweight are different numbers.",
  "2": "A bill of lading does three jobs at once: receipt, evidence of the contract of carriage, and document of title. Dropping the third function is the commonest error and the most expensive one.",
  "3": "FOB passes risk when the goods are on board at the port of shipment. EXW passes it at the seller's premises, DAP at the named destination, and DDP after import clearance and duty.",
  "4": "Nobody buys sea transport for itself; they buy the movement of goods. Freight demand therefore follows trade, which is why a shipping forecast begins with a trade forecast.",
  "5": "A bareboat charter transfers the whole operating burden: the charterer crews the ship and pays maintenance, insurance, stores and fuel, plus hire. In a time charter the owner keeps the crew and the technical operation.",
  "6": "CII is an annual operational rating from A to E based on the fuel burned and the transport work done. It is not a classification grade or an inspection result.",
  "7": "Transhipment is a change of vessel at an intermediate port, usually a hub. It is how a small port gets a frequent connection to the world without a direct deep-sea call.",
  "8": "True. In a time charter the charterer pays fuel, port costs and hire, and directs the employment of the ship; the owner keeps the crew and the technical management.",
  "9": "False. Road weight limits usually bind first: a 40 ft box carries roughly twice the volume but not twice the payload, and overweight boxes are refused or penalised.",
  "10": "False. A sea waybill is not a document of title: it names a consignee who can take delivery without presenting it. That is why it is used for trusted, routine shipments.",
  "11": "True. Demurrage compensates the owner for time lost beyond the laytime allowed, provided a valid notice of readiness was tendered and the exceptions do not apply.",
  "12": "False. Hubs exist because of position on the network and water depth, not local demand. Many large hubs serve small domestic markets.",
  "13": "False. Alliances have been reorganised repeatedly, most recently in 2025, when the structure moved to the current groupings. Membership must be checked against a current source.",
  "14": "True. Consumption rises roughly with the cube of speed, which is why a modest speed reduction produces a large fuel saving and why slow steaming is used when rates are low.",
  "15": "False. As of late November 2026 the framework has not been adopted: the October 2025 extraordinary session deferred the decision and it remains before the committee. It is a proposal with a date, not law in force.",
  "16": "TEU is a capacity measure of twenty-foot slots. It is used for ship, terminal and trade statistics, and it says nothing directly about weight or value.",
  "17": "Laytime is the time allowed for loading or discharge. Once it is used up, the ship is on demurrage and the charterer pays for the extra time.",
  "18": "Demurrage is the payment for exceeding laytime. It is a liquidated rate agreed in the charter party, not a penalty and not the market hire rate.",
  "19": "Despatch is the reward for finishing early, usually at half the demurrage rate, and only where the charter party provides for it.",
  "20": "The time charter equivalent converts a voyage result into a daily rate: revenue minus voyage costs, divided by the round voyage days. It is the only fair way to compare a voyage with a hire rate.",
  "21": "FCL is a full container load: one shipper's cargo fills the box, and the box is sealed at origin and opened at destination.",
  "22": "LCL is less than container load: several shippers' cargo is consolidated into one container at a consolidation terminal, which adds handling and time.",
  "23": "The bunker adjustment factor passes part of a fuel price change through to the freight rate. It is a surcharge, not part of the base ocean freight.",
  "24": "Notice of readiness is the ship's declaration that it has arrived and is ready to load or discharge. Laytime does not start without a valid NOR, so the notice decides who pays for waiting.",
  "25": "Dwell time is how long a container stays in the terminal. It measures the landside, not the quay, and it is usually the number that explains a congestion problem.",
  "34": "A 40 ft container is 12.19 m long externally, twice the 6.06 m of a 20 ft box. The internal length is shorter, which is why the usable volume is not exactly double.",
  "35": "60,000 t divided by 8,000 t per day is 7.5 days of laytime. Converting to 7 days 12 hours is what the charter party actually requires.",
  "36": "1.75 days at USD 18,000 per day is USD 31,500. Demurrage is charged on the time beyond laytime, not on the whole time in port.",
  "37": "6,000 nautical miles at 15 knots is 400 hours, which is 16.67 days. Dividing distance by speed gives hours; dividing by 24 gives days.",
  "38": "40 t per day for 16.67 days is about 666.8 t. Small differences here come from rounding the days; keep the days unrounded until the end.",
  "39": "20 bays times 22 rows times 8 tiers is 3,520 TEU slots. Real capacity is lower because of lashing space, hatch covers and stack weight limits."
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

/* ---------- Bottom navigation bar, built from CARD_NAV ---------- */
(function buildCardNav() {
  const host = document.getElementById("cardNav");
  if (!host) return;
  const a = (cls, text, href) => '<a class="' + cls + '" href="' + esc(href) + '">' + text + "</a>";
  const secs = CARD_NAV.sections.map(s => '<a href="' + esc(s.href) + '">' + esc(s.label) + "</a>").join("");
  host.innerHTML =
    a("nav-arrow", "← " + esc(CARD_NAV.prevCard.label), CARD_NAV.prevCard.href) +
    a("nav-home", esc(CARD_NAV.home.label), CARD_NAV.home.href) +
    '<div class="nav-sections"><button type="button" id="navSecBtn" aria-expanded="false">Other sections ▾</button><div class="nav-menu" id="navMenu" hidden>' + secs + "</div></div>" +
    a("nav-arrow", esc(CARD_NAV.nextCard.label) + " →", CARD_NAV.nextCard.href);
  const btn = document.getElementById("navSecBtn"), menu = document.getElementById("navMenu");
  btn.addEventListener("click", () => { menu.hidden = !menu.hidden; btn.setAttribute("aria-expanded", String(!menu.hidden)); });
  document.addEventListener("click", e => { if (!host.contains(e.target)) { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
})();