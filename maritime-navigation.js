
"use strict";

/*
  MARITERRA — MARITIME NAVIGATION ACADEMY
  Independent Learning Engine
  Version: 2.0.0

  HTML contract:
  - body.mn-page
  - #mnLoader
  - #mn-app

  Features:
  - 21 academic modules
  - Search and category filtering
  - Lesson tabs
  - Interactive learning diagrams
  - Worked examples and calculators
  - 20-question assessment
  - Progress and quiz history storage
  - Responsive purple maritime interface
*/

(() => {
  if (window.__MARITERRA_NAVIGATION_ENGINE_V2__) return;
  window.__MARITERRA_NAVIGATION_ENGINE_V2__ = true;

  const ROOT = document.querySelector("#mn-app");
  const LOADER = document.querySelector("#mnLoader");

  if (!ROOT) {
    console.error("MARITERRA Navigation: #mn-app was not found.");
    if (LOADER) LOADER.style.display = "none";
    return;
  }

  const STORAGE_KEY = "mariterra_maritime_navigation_progress_v2";
  const QUIZ_KEY = "mariterra_maritime_navigation_quiz_v2";

  const state = {
    activeUnit: 0,
    activeTab: "overview",
    completed: [],
    search: "",
    category: "all",
    quizAnswers: {},
    quizSubmitted: false,
    quizStarted: false,
    quizHistory: []
  };

  // =========================================================
  // 01. ACADEMIC CURRICULUM
  // =========================================================

  const units = [
    {
      title: "Introduction to Maritime Navigation",
      category: "Navigation Foundations",
      subtitle: "Principles, responsibilities and the navigational process.",
      objective: "Understand the purpose of maritime navigation and how navigational information supports safe passage.",
      overview: "Maritime navigation is the process of determining a vessel's position, planning its route, controlling its movement and monitoring progress. It combines geographical knowledge, mathematics, observation, electronic systems, seamanship and professional judgement.",
      theory: "The navigational process integrates position fixing, route planning, execution and continuous monitoring. Navigation is not simply following a line on a chart. It is a dynamic decision-making process that accounts for uncertainty, environmental forces, vessel characteristics, traffic and navigational constraints.",
      components: [
        "Position fixing and position monitoring",
        "Passage planning and route appraisal",
        "Heading, course and speed control",
        "Charts, publications and navigational warnings",
        "Bridge equipment and information systems",
        "Lookout, communication and bridge resource management"
      ],
      method: "Establish the vessel's position, compare it with the planned route, assess hazards and environmental conditions, determine the required action, execute it and verify the result.",
      engineering: "A navigator must distinguish between heading, course over ground, speed through water and speed over ground. These quantities are related but are not interchangeable. Current, wind, leeway and steering errors can create differences between the intended and actual track.",
      risks: "Position uncertainty, poor lookout, incorrect chart data, equipment failure, misunderstood information, fatigue and inadequate passage planning can combine to create navigational danger.",
      safety: "SOLAS, STCW, COLREGs and applicable flag-state and company procedures establish important elements of safe navigation and bridge operations.",
      case: "A vessel approaches a traffic separation scheme. The bridge team compares the actual position with the planned track, reviews traffic, confirms equipment settings and verifies that the intended manoeuvre complies with applicable routing measures and COLREGs.",
      equation: "Distance = Speed × Time",
      example: "A vessel maintaining 12 knots for 2.5 hours travels 30 nautical miles in a simplified calculation. Actual distance over ground may differ because of current, steering and speed variation.",
      diagram: "Position fixing → Passage planning → Execution → Monitoring → Reassessment",
      references: [
        "IMO — SOLAS Convention",
        "IMO — STCW Convention",
        "IMO — Guidelines for Voyage Planning, Resolution A.893(21)",
        "ICS — Bridge Procedures Guide"
      ]
    },
    {
      title: "Earth, Coordinates & Nautical Measurements",
      category: "Navigation Foundations",
      subtitle: "Geographical reference systems and nautical distance.",
      objective: "Understand latitude, longitude, nautical miles, degrees, minutes and geographical reference systems.",
      overview: "The Earth is represented using a geographical coordinate system. Latitude describes angular distance north or south of the Equator, while longitude describes angular distance east or west of the Greenwich meridian.",
      theory: "Latitude ranges from 0° at the Equator to 90° at the poles. Longitude ranges from 0° to 180° east or west. One minute of latitude corresponds to one nautical mile by definition in the conventional navigational distance relationship.",
      components: [
        "Equator and parallels of latitude",
        "Meridians of longitude",
        "Geographical coordinates",
        "Nautical mile and cable",
        "Geodetic datums and chart reference systems",
        "Position notation and coordinate conversion"
      ],
      method: "Read latitude and longitude from the chart, identify hemisphere and direction, verify the chart datum and express coordinates using the required precision.",
      engineering: "A nautical mile is exactly 1,852 metres. Longitude scale distance varies with latitude and approaches zero at the poles. Chart projections therefore affect how geographical relationships are represented.",
      risks: "Incorrect hemisphere, reversed coordinates, datum mismatch, misplaced decimal points and confusing latitude minutes with longitude minutes can produce major position errors.",
      safety: "Always use the chart's stated horizontal datum and follow the equipment and chart-provider procedures for coordinate entry and transfer.",
      case: "A position is transferred from a GNSS display to a paper chart. The navigator checks the coordinate format, datum and hemisphere before plotting.",
      equation: "1 NM = 1,852 m\nDistance in NM ≈ Difference in latitude in minutes",
      example: "A change from 30°00.0'N to 30°12.0'N represents 12 minutes of latitude, or approximately 12 NM in the north-south direction.",
      diagram: "Equator → Latitude → Longitude → Coordinate pair → Chart position",
      references: [
        "IHO — Standards and Specifications",
        "IHO S-4 — Regulations for International Charts",
        "Bowditch — The American Practical Navigator"
      ]
    },
    {
      title: "Compass Systems & Direction",
      category: "Navigation Instruments",
      subtitle: "True, magnetic and compass directions.",
      objective: "Distinguish true, magnetic and compass bearings and calculate variation and deviation corrections.",
      overview: "A ship's compass provides directional information. The magnetic compass is affected by the Earth's magnetic field and by magnetic influences associated with the vessel.",
      theory: "Variation is the angular difference between true north and magnetic north at a geographical location. Deviation is the compass error caused by magnetic influences associated with the vessel. Compass error is the combined effect of variation and deviation under the adopted sign convention.",
      components: [
        "Magnetic compass",
        "Compass card and lubber line",
        "Binnacle and correctors",
        "Variation and isogonic information",
        "Deviation card",
        "Gyrocompass and heading repeaters"
      ],
      method: "Apply the stated sign convention consistently. With East positive and West negative: Magnetic = True − Variation; Compass = Magnetic − Deviation.",
      engineering: "Magnetic deviation can change with heading and may be affected by vessel magnetic conditions and nearby equipment. A deviation card should be used appropriately and compass checks should follow vessel procedures.",
      risks: "Using an outdated deviation card, confusing variation with deviation, mixing sign conventions or applying corrections twice can cause a substantial heading error.",
      safety: "Compass comparison, error checks and proper use of steering and standard compasses are essential bridge practices.",
      case: "A vessel has a true bearing of 120°, variation 3°E and deviation 2°W. Using East positive and West negative, magnetic bearing is 117° and compass bearing is 119°.",
      equation: "Magnetic = True − Variation\nCompass = Magnetic − Deviation\nCompass = True − Variation − Deviation",
      example: "True = 120°, Variation = +3°, Deviation = −2°. Magnetic = 117°. Compass = 119°.",
      diagram: "True North → Variation correction → Magnetic North → Deviation correction → Compass North",
      references: [
        "Bowditch — The American Practical Navigator",
        "Admiralty Manual of Navigation",
        "IHO — Nautical Chart Information"
      ]
    },
    {
      title: "Dead Reckoning & Estimated Position",
      category: "Position Fixing",
      subtitle: "Position advancement using course, speed and time.",
      objective: "Differentiate dead reckoning from estimated position and understand the effects of environmental forces.",
      overview: "Dead reckoning advances a previously known position using course steered and distance travelled. An estimated position may additionally account for external influences such as current and leeway.",
      theory: "The simplest distance relationship is distance = speed × time. In practical navigation, the selected speed must be understood: speed through water and speed over ground describe different motion references.",
      components: [
        "Last known position",
        "Course steered",
        "Speed information",
        "Elapsed time",
        "Current and tidal stream",
        "Leeway and estimated position"
      ],
      method: "Start from a reliable position, determine the course and distance travelled, advance the position and account for known external effects when estimating the vessel's actual position.",
      engineering: "A simple DR calculation assumes constant course and speed. Changes in heading, speed, current and leeway introduce errors. Position uncertainty generally grows as time passes without an independent fix.",
      risks: "Treating DR as a confirmed fix, ignoring current, using incorrect speed data and failing to account for manoeuvres can create dangerous position discrepancies.",
      safety: "Cross-check estimated positions using independent observations and available positioning systems.",
      case: "A vessel proceeds at 10 knots for 3 hours. The simplified distance run is 30 NM. If a current acts across the track, the estimated position must be adjusted.",
      equation: "Distance = Speed × Time",
      example: "Speed = 10 knots and time = 3 hours. Distance = 10 × 3 = 30 NM.",
      diagram: "Known position → Course and speed → Distance run → DR position → Environmental correction",
      references: [
        "Bowditch — The American Practical Navigator",
        "Admiralty Manual of Navigation",
        "ICS — Bridge Procedures Guide"
      ]
    },
    {
      title: "Position Fixing & Navigational Methods",
      category: "Position Fixing",
      subtitle: "Determining the vessel's geographical position.",
      objective: "Understand visual, radar, electronic and celestial position-fixing methods.",
      overview: "A fix is a position determined from observations or positioning information. A reliable fix depends on the quality, geometry, timing and independence of the observations.",
      theory: "Visual bearings can be plotted as lines of position. Two or more suitably separated lines may establish a fix. Radar ranges and bearings can provide additional observations. GNSS provides a calculated position based on satellite signals.",
      components: [
        "Visual bearings",
        "Radar ranges and bearings",
        "Horizontal lines of position",
        "Running fixes",
        "GNSS position solutions",
        "Fix quality and uncertainty"
      ],
      method: "Select identifiable objects or reliable sensors, obtain observations, plot or process the information, assess the geometry and compare the resulting position with other available evidence.",
      engineering: "Intersecting lines of position at small angles produce poor geometry and greater position uncertainty. Observation timing matters when the vessel is moving.",
      risks: "Misidentified landmarks, poor bearing geometry, sensor errors, incorrect chart symbols and unrecognized system faults can invalidate a fix.",
      safety: "Use independent methods where practicable, especially in restricted waters and when electronic positioning integrity is uncertain.",
      case: "Two visual bearings intersect at a narrow angle. The navigator recognizes the weak geometry and seeks a third observation or a radar range to improve confidence.",
      equation: "Fix = Intersection of independent lines of position",
      example: "Two simultaneous bearings to charted objects produce intersecting lines. Their intersection provides a plotted fix, subject to observation and plotting errors.",
      diagram: "Observation → Line of position → Independent observation → Intersection → Fix assessment",
      references: [
        "Bowditch — The American Practical Navigator",
        "Admiralty Manual of Navigation",
        "IHO — Hydrographic and Chart Standards"
      ]
    },
    {
      title: "Passage Planning & Voyage Appraisal",
      category: "Passage Planning",
      subtitle: "From voyage appraisal to continuous monitoring.",
      objective: "Apply the four stages of voyage planning and identify the information required for a safe passage.",
      overview: "Passage planning is a structured process for preparing, executing and monitoring a vessel's voyage. It considers the vessel, route, weather, traffic, navigational hazards and operational constraints.",
      theory: "The four stages are appraisal, planning, execution and monitoring. Appraisal gathers relevant information. Planning develops the route and contingencies. Execution puts the plan into operation. Monitoring verifies that the vessel remains safe and on plan.",
      components: [
        "Voyage appraisal",
        "Route selection and waypoints",
        "Safety contours and clearing distances",
        "No-go areas and hazards",
        "Contingency and abort points",
        "Execution and monitoring"
      ],
      method: "Collect charts and publications, assess hazards, design the route, review it as a bridge team, approve it, execute it and continuously monitor the vessel's progress.",
      engineering: "Route design must account for draft, UKC, squat, manoeuvring characteristics, turning room, traffic, weather, currents and equipment limitations.",
      risks: "Outdated charts, overlooked hazards, unsafe cross-track limits, inadequate contingency planning and failure to monitor the route can compromise the voyage.",
      safety: "IMO Resolution A.893(21) provides guidance on voyage planning. The vessel's approved procedures and current navigational information must also be followed.",
      case: "Before entering a narrow channel, the bridge team reviews tidal windows, available depth, traffic, abort points and emergency anchorages.",
      equation: "Voyage plan = Appraisal + Planning + Execution + Monitoring",
      example: "A route is reviewed against charted depths, vessel draft, tide predictions, traffic constraints and forecast weather before approval.",
      diagram: "Appraisal → Planning → Execution → Monitoring → Updated appraisal",
      references: [
        "IMO Resolution A.893(21) — Guidelines for Voyage Planning",
        "SOLAS Chapter V",
        "ICS — Bridge Procedures Guide"
      ]
    },
    {
      title: "Nautical Charts, Publications & Chart Symbols",
      category: "Navigation Information",
      subtitle: "Interpreting hydrographic information for safe navigation.",
      objective: "Read nautical charts, understand chart datum, identify hazards and use official navigational publications.",
      overview: "Nautical charts represent coastlines, depths, seabed features, navigational aids, hazards and other information required for marine navigation.",
      theory: "Charted depths are referenced to a vertical datum. Chart symbols and abbreviations follow hydrographic standards. Mariners must distinguish charted information from real-time conditions and consult appropriate publications and notices.",
      components: [
        "Chart scale and projection",
        "Soundings and depth contours",
        "Chart datum",
        "Buoys and beacons",
        "Wrecks and obstructions",
        "Notices to Mariners and sailing directions"
      ],
      method: "Confirm chart coverage and edition, check corrections, identify the chart datum, examine soundings and hazards, and consult relevant publications and warnings.",
      engineering: "Large-scale charts provide more detail for confined waters. Small-scale charts cover larger geographical areas but show less detail. The selected scale must suit the navigational task.",
      risks: "Using an obsolete chart, misunderstanding symbols, confusing chart datum with another vertical reference and overlooking temporary warnings can create serious hazards.",
      safety: "Use official and appropriately updated charts and publications in accordance with SOLAS and vessel procedures.",
      case: "A charted depth is transferred into a passage plan. The navigator checks its datum, scale, correction status and nearby dangers before using it.",
      equation: "Charted depth + Tide height = Simplified available water depth",
      example: "A charted depth of 7.2 m with a tide height of 1.1 m gives a simplified water depth of 8.3 m, before other allowances.",
      diagram: "Chart selection → Datum check → Symbol interpretation → Corrections → Passage planning",
      references: [
        "IHO S-4 — Regulations for International Charts",
        "IHO S-52 — Specifications for Chart Content and Display Aspects of ECDIS",
        "Admiralty Notices to Mariners"
      ]
    },
    {
      title: "Tides, Tidal Streams & Under-Keel Clearance",
      category: "Environmental Navigation",
      subtitle: "Water-level variation, current and depth safety.",
      objective: "Understand tidal height, tidal stream, chart datum and simplified UKC calculations.",
      overview: "Tides cause periodic changes in water level. Tidal streams describe horizontal water movement. Both affect navigation, particularly in shallow or confined waters.",
      theory: "Tidal height is a vertical quantity, while tidal stream is a horizontal current. Under-keel clearance is the vertical distance between the vessel's keel and the seabed.",
      components: [
        "High and low water",
        "Tidal range",
        "Tidal height predictions",
        "Tidal stream direction and rate",
        "Chart datum",
        "Under-keel clearance"
      ],
      method: "Determine charted depth and predicted tidal height, calculate available water depth, assess vessel draft and account for squat, heel, waves and uncertainty.",
      engineering: "A simplified relationship is UKC = Charted depth + Tide height − Draft. Operational UKC assessment requires additional allowances and compliance with the vessel's UKC policy.",
      risks: "Tide prediction errors, shallow-water squat, dynamic draft changes, wave response and inaccurate hydrographic surveys can reduce actual clearance.",
      safety: "Never use the simplified calculator as the sole basis for a passage decision. Apply local port requirements and vessel-specific UKC procedures.",
      case: "Charted depth is 7.2 m, tide height is 1.1 m and effective draft is 8.0 m. Simplified UKC is 0.3 m, before dynamic and uncertainty allowances.",
      equation: "Simplified UKC = Charted depth + Tide height − Draft",
      example: "7.2 + 1.1 − 8.0 = 0.3 m. This does not establish that the passage is safe.",
      diagram: "Charted depth → Tide correction → Available depth → Draft comparison → UKC assessment",
      references: [
        "IHO — Tidal and Hydrographic Information",
        "Admiralty Tide Tables",
        "PIANC — Harbour Approach Channels Design Guidelines"
      ]
    },
    {
      title: "Meteorology, Weather Routing & Sea Conditions",
      category: "Environmental Navigation",
      subtitle: "Atmospheric conditions and their effects on a voyage.",
      objective: "Interpret basic meteorological information and understand how weather affects route and vessel safety.",
      overview: "Marine meteorology examines atmospheric conditions that affect the sea and vessels. Weather routing considers forecast conditions when selecting or adjusting a voyage route.",
      theory: "Pressure gradients influence wind. Wind generates waves and can produce leeway. Swell may arrive from distant weather systems. Visibility can be reduced by fog, precipitation and atmospheric conditions.",
      components: [
        "Atmospheric pressure systems",
        "Wind speed and direction",
        "Wave height, period and direction",
        "Swell and sea state",
        "Visibility and fog",
        "Weather forecasts and routing"
      ],
      method: "Review forecasts and warnings, compare conditions with vessel limitations, assess route alternatives and monitor actual weather against predictions.",
      engineering: "Wave response depends on vessel size, heading, speed, loading condition and wave period. Resonance and parametric effects may create dangerous motion in some conditions.",
      risks: "Severe weather, heavy rolling, green water, icing, reduced visibility and forecast uncertainty can affect navigation and vessel integrity.",
      safety: "Use official marine forecasts and warnings, follow company weather-routing procedures and maintain appropriate safety margins.",
      case: "A vessel receives a forecast of increasing head seas. The bridge team assesses speed reduction, route alteration and cargo and stability limitations.",
      equation: "Wind and wave effects depend on relative direction, speed, vessel response and exposure time.",
      example: "A crosswind may produce leeway, causing the vessel's ground track to differ from the heading maintained by the steering system.",
      diagram: "Forecast review → Environmental assessment → Route decision → Monitoring → Reassessment",
      references: [
        "WMO — Guide to Marine Meteorological Services",
        "WMO — International Cloud Atlas",
        "IMO — Guidance on Voyage Planning"
      ]
    },
    {
      title: "Radar Navigation & Target Detection",
      category: "Bridge Systems",
      subtitle: "Radar principles, range measurement and interpretation.",
      objective: "Understand radar operation, target detection, range measurement and practical limitations.",
      overview: "Marine radar transmits electromagnetic energy and receives reflected signals from objects. It supports navigation, collision avoidance and situational awareness.",
      theory: "Radar range is derived from the time between transmission and reception of an echo. The approximate range relationship is R = c × t / 2, where c is the speed of electromagnetic propagation and t is round-trip time.",
      components: [
        "Transmitter and receiver",
        "Antenna and scanner",
        "Display and controls",
        "Pulse repetition frequency",
        "Range scale and bearing measurement",
        "Clutter and interference controls"
      ],
      method: "Select an appropriate range scale, tune the system, assess gain and clutter settings, identify targets and compare radar information with visual and other navigational observations.",
      engineering: "Radar performance depends on antenna height, target reflectivity, propagation, pulse characteristics and environmental conditions. Small targets may be difficult to detect.",
      risks: "Sea clutter, rain clutter, blind sectors, shadow sectors, false echoes, poor tuning and incorrect interpretation can reduce situational awareness.",
      safety: "Radar is an aid to navigation and does not replace lookout, COLREGs compliance or professional judgement.",
      case: "A small vessel appears intermittently in sea clutter. The operator adjusts controls carefully and compares the echo with visual observations and other available information.",
      equation: "Range = (Propagation speed × Echo round-trip time) / 2",
      example: "If the round-trip echo time is 100 microseconds, range is approximately 15,000 m using a propagation speed of 300,000,000 m/s.",
      diagram: "Transmit pulse → Target reflection → Echo reception → Time measurement → Range display",
      references: [
        "IMO — Radar Performance Standards",
        "IMO — Resolution MSC.192(79)",
        "Admiralty Manual of Navigation"
      ]
    },
    {
      title: "ARPA, Target Tracking & Collision Assessment",
      category: "Bridge Systems",
      subtitle: "Automatic target tracking and collision-risk information.",
      objective: "Understand target vectors, CPA, TCPA and the limitations of automatic tracking.",
      overview: "ARPA systems process radar target information to estimate target motion and support collision-risk assessment.",
      theory: "CPA is the predicted closest point of approach. TCPA is the predicted time to CPA. Both depend on the quality of tracking, assumptions about motion and the stability of the target solution.",
      components: [
        "Target acquisition",
        "Automatic tracking",
        "Relative and true vectors",
        "CPA and TCPA",
        "Trial manoeuvre",
        "Target history and data quality"
      ],
      method: "Acquire targets, allow tracking to stabilize, assess vectors and CPA/TCPA, verify information against radar observations and apply the COLREGs.",
      engineering: "Tracking accuracy depends on observation quality, update intervals, target manoeuvres and own-ship data. A sudden target alteration may invalidate earlier predictions.",
      risks: "Unstable tracking, target swap, delayed data, incorrect own-ship inputs and overreliance on displayed CPA can create false confidence.",
      safety: "ARPA is decision-support equipment. It does not make the collision-avoidance decision on behalf of the navigator.",
      case: "A target's CPA decreases rapidly after a course alteration. The navigator checks the target's new track and determines an appropriate action under the COLREGs.",
      equation: "CPA = Minimum predicted separation\nTCPA = Time until predicted CPA",
      example: "A target with a TCPA of 12 minutes may require immediate assessment even if the current range appears large.",
      diagram: "Radar observation → Target tracking → Vector calculation → CPA/TCPA → Collision assessment",
      references: [
        "IMO Resolution MSC.192(79)",
        "IMO — COLREGs",
        "Admiralty Manual of Navigation"
      ]
    },
    {
      title: "GNSS, GPS & Satellite Positioning",
      category: "Electronic Navigation",
      subtitle: "Satellite-based position, timing and integrity.",
      objective: "Understand satellite positioning and recognize GNSS limitations and vulnerabilities.",
      overview: "Global Navigation Satellite Systems provide position and timing information. GPS is one GNSS constellation; other systems include Galileo, GLONASS and BeiDou.",
      theory: "A receiver estimates its position by processing signals from multiple satellites. Satellite geometry, timing, atmospheric effects and signal quality influence the resulting position solution.",
      components: [
        "Satellite constellations",
        "Receiver and antenna",
        "Pseudorange measurements",
        "Satellite geometry",
        "Datum and coordinate reference",
        "Integrity and augmentation systems"
      ],
      method: "Check the position solution, satellite status, alarms and available integrity information. Compare GNSS with independent navigational observations.",
      engineering: "GNSS accuracy is influenced by geometry, multipath, atmospheric delay, receiver quality and interference. Spoofing can produce misleading position information.",
      risks: "Jamming, spoofing, antenna failure, incorrect datum and degraded satellite geometry may produce unavailable or misleading information.",
      safety: "Maintain independent position cross-checks and follow vessel procedures for suspected GNSS interference.",
      case: "A vessel's GNSS position changes unexpectedly while radar ranges and visual bearings remain consistent. The bridge team investigates possible interference and uses independent methods.",
      equation: "Position solution = Satellite measurements + Receiver processing + Error assessment",
      example: "A receiver may display a valid-looking coordinate while the signal environment is degraded. A displayed coordinate alone is not proof of integrity.",
      diagram: "Satellite signals → Receiver measurements → Position solution → Integrity check → Cross-check",
      references: [
        "IMO — GNSS Performance Standards",
        "IALA — GNSS and Positioning Guidance",
        "GPS.gov — GPS Principles and Applications"
      ]
    },
    {
      title: "ECDIS & Electronic Chart Navigation",
      category: "Electronic Navigation",
      subtitle: "Electronic chart systems, safety settings and route monitoring.",
      objective: "Understand ECDIS functions, electronic chart data and the importance of correct safety configuration.",
      overview: "ECDIS is an electronic chart display and information system used to support navigation with official electronic chart data and other navigational information.",
      theory: "ECDIS combines chart data, own-ship position and navigational information. Safety settings such as safety contour, safety depth and alarms must be configured appropriately for the vessel and voyage.",
      components: [
        "ECDIS hardware and software",
        "ENC data",
        "Safety contour and safety depth",
        "Route planning and checking",
        "Chart scale and display categories",
        "Sensor integration and alarms"
      ],
      method: "Verify chart coverage and updates, check sensor inputs, configure safety parameters, validate the route and monitor the vessel's position and alarms.",
      engineering: "Display scale, chart compilation scale, data quality, sensor offsets and configuration affect interpretation. Over-scaling does not create additional hydrographic detail.",
      risks: "Incorrect safety settings, missing chart cells, outdated ENC data, sensor errors and inappropriate display settings can conceal hazards.",
      safety: "ECDIS must be operated by trained personnel in accordance with applicable IMO standards and vessel procedures. It does not remove the need for passage planning.",
      case: "An ECDIS route crosses a shallow area. The navigator reviews the safety contour, chart quality, vessel draft and route-check warnings before approving the route.",
      equation: "Safety margin = Available depth − Required navigational depth",
      example: "A route-check warning requires investigation. The operator must not simply dismiss it without understanding the underlying chart and safety conditions.",
      diagram: "ENC loading → Sensor validation → Safety configuration → Route check → Monitoring",
      references: [
        "IMO Resolution MSC.232(82)",
        "IHO S-52",
        "IHO S-57 and S-101",
        "IMO — ECDIS Guidance"
      ]
    },
    {
      title: "AIS, VTS & Maritime Communications",
      category: "Bridge Systems",
      subtitle: "Vessel information exchange and traffic services.",
      objective: "Understand AIS, VTS and maritime communication in navigational operations.",
      overview: "AIS automatically exchanges vessel information using radio communication. VTS provides shore-based traffic services in designated areas to improve safety and traffic efficiency.",
      theory: "AIS information may include identity, position, course, speed, navigational status and voyage-related information. The reliability of displayed information depends on correct inputs and system operation.",
      components: [
        "AIS transponder",
        "Static and dynamic data",
        "Voyage-related data",
        "VTS monitoring and communication",
        "VHF marine radio",
        "Communication procedures"
      ],
      method: "Check AIS inputs, assess received information, maintain appropriate VHF communication and follow applicable VTS reporting procedures.",
      engineering: "AIS information is transmitted over VHF data links. Data update behaviour depends on equipment, vessel status and operating conditions.",
      risks: "Incorrect manually entered data, unavailable targets, outdated information, equipment failure and mistaken assumptions about AIS coverage can mislead operators.",
      safety: "AIS is an aid, not a replacement for radar, visual lookout, safe speed or compliance with COLREGs.",
      case: "AIS displays a target's destination and navigational status, but its radar track suggests a different movement pattern. The navigator gives priority to verified observations and investigates the discrepancy.",
      equation: "AIS information = Transmitted vessel data + Receiving equipment + Correct interpretation",
      example: "An incorrect AIS destination can remain displayed even though the vessel has changed its operational plan.",
      diagram: "Ship AIS → VHF data link → Receiving vessels and shore stations → Information assessment",
      references: [
        "IMO — SOLAS Chapter V, Regulation 19",
        "IMO — AIS Performance Standards",
        "IALA — Vessel Traffic Services Manual"
      ]
    },
    {
      title: "COLREGs & Collision Avoidance",
      category: "Collision Avoidance",
      subtitle: "International rules for preventing collisions at sea.",
      objective: "Understand the purpose of COLREGs and the principles of lookout, safe speed and collision avoidance.",
      overview: "The International Regulations for Preventing Collisions at Sea establish rules governing vessel conduct, lights, shapes, sound signals and navigation in different situations.",
      theory: "The rules require a proper lookout, safe speed and assessment of collision risk. Action to avoid collision must be positive, made in ample time and result in passing at a safe distance.",
      components: [
        "Rule 5 — Lookout",
        "Rule 6 — Safe speed",
        "Rule 7 — Risk of collision",
        "Rule 8 — Action to avoid collision",
        "Steering and sailing rules",
        "Lights, shapes and sound signals"
      ],
      method: "Maintain lookout, determine whether risk of collision exists, identify the applicable situation and take appropriate action while monitoring its effectiveness.",
      engineering: "Collision assessment uses relative motion, bearings, range changes, target behaviour and manoeuvring characteristics. No single instrument reading replaces the complete assessment.",
      risks: "Misidentifying the encounter, delaying action, making small ambiguous alterations and assuming another vessel will comply can increase collision risk.",
      safety: "Apply the current COLREGs and the vessel's bridge procedures. Local traffic rules and routing measures may also apply.",
      case: "Two power-driven vessels approach on crossing courses. The bridge team identifies the applicable responsibilities and takes clear, timely action.",
      equation: "Collision risk assessment = Relative bearing + Range trend + Relative motion + Navigational context",
      example: "A nearly constant bearing combined with decreasing range may indicate risk of collision, requiring further assessment.",
      diagram: "Lookout → Risk assessment → Applicable rule → Avoiding action → Monitoring",
      references: [
        "IMO — Convention on the International Regulations for Preventing Collisions at Sea, 1972",
        "COLREGs — Current applicable amendments",
        "ICS — Bridge Procedures Guide"
      ]
    },
    {
      title: "Ship Manoeuvring & Bridge Watchkeeping",
      category: "Bridge Operations",
      subtitle: "Vessel response, watch organization and bridge teamwork.",
      objective: "Understand manoeuvring behaviour and the responsibilities of a navigational watch.",
      overview: "Ship manoeuvring concerns how a vessel responds to helm, propulsion, environmental forces and water conditions. Bridge watchkeeping ensures continuous monitoring and safe operation.",
      theory: "A vessel has inertia and requires time and distance to change speed or direction. Turning ability and stopping performance vary with displacement, speed, hull form, propulsion and environmental conditions.",
      components: [
        "Rudder and steering gear",
        "Propulsion and engine response",
        "Turning circle",
        "Stopping distance",
        "Bridge team and lookout",
        "Watch handover and fatigue management"
      ],
      method: "Review manoeuvring information, maintain a proper lookout, monitor the vessel's response and communicate clearly during manoeuvres and watch changes.",
      engineering: "Advance, transfer, tactical diameter and stopping distance are important manoeuvring characteristics. Actual performance differs with loading, speed and environmental conditions.",
      risks: "Delayed helm response, poor communication, fatigue, machinery limitations and restricted manoeuvring room can create unsafe situations.",
      safety: "Use the vessel's manoeuvring booklet, standing orders, master's instructions and bridge procedures.",
      case: "A vessel enters a confined channel. The bridge team reviews stopping characteristics, steering response and available manoeuvring room before proceeding.",
      equation: "Turning performance depends on speed, rudder angle, hull form, loading and environmental forces.",
      example: "A vessel cannot be assumed to stop immediately when propulsion is set to zero. Inertia and hydrodynamic forces continue to affect motion.",
      diagram: "Bridge briefing → Manoeuvre preparation → Helm and engine action → Response monitoring",
      references: [
        "IMO — STCW Convention and Code",
        "ICS — Bridge Procedures Guide",
        "Ship-specific Manoeuvring Booklet"
      ]
    },
    {
      title: "Celestial Navigation & Astronomical Principles",
      category: "Advanced Navigation",
      subtitle: "Position determination using celestial observations.",
      objective: "Understand the astronomical basis of celestial navigation and the role of observed altitudes.",
      overview: "Celestial navigation determines position using observations of celestial bodies and astronomical calculations. It provides an independent method of position assessment.",
      theory: "The apparent position of a celestial body on the celestial sphere is related to its geographical position. An observed altitude, corrected for relevant errors, can be used to derive a line of position.",
      components: [
        "Celestial sphere",
        "Latitude and longitude",
        "Sextant",
        "Nautical almanac",
        "Sight reduction",
        "Position lines and fixes"
      ],
      method: "Identify the body, measure its altitude, record accurate time, apply corrections and perform sight reduction using appropriate tables or approved methods.",
      engineering: "Sextant observations require corrections for index error, dip, refraction and other relevant effects. Accurate time is essential for longitude-related calculations.",
      risks: "Incorrect body identification, timing errors, poor horizon visibility and calculation mistakes can invalidate observations.",
      safety: "Celestial navigation should be performed by trained personnel using appropriate procedures and checked calculations.",
      case: "A navigator obtains a sun sight and compares the resulting position line with another independent observation to establish a celestial fix.",
      equation: "Observed altitude → Corrected altitude → Calculated altitude → Intercept → Position line",
      example: "A corrected altitude is compared with a calculated altitude. The resulting intercept is plotted toward or away from the celestial body's geographical position.",
      diagram: "Celestial body → Sextant observation → Corrections → Sight reduction → Position line",
      references: [
        "The Nautical Almanac",
        "Bowditch — The American Practical Navigator",
        "Admiralty Manual of Navigation"
      ]
    },
    {
      title: "Current, Leeway & Set and Drift",
      category: "Environmental Navigation",
      subtitle: "Vector effects on the vessel's actual track.",
      objective: "Understand set, drift, leeway and the relationship between heading and course over ground.",
      overview: "A vessel's movement over the ground is influenced by its movement through the water and the movement of the water itself. Wind can also produce leeway.",
      theory: "Set is the direction toward which a current flows. Drift is the speed of the current. Ground velocity is the vector sum of vessel velocity through the water and current velocity, provided all components use the same reference frame.",
      components: [
        "Current direction and rate",
        "Set and drift",
        "Leeway",
        "Speed through water",
        "Speed over ground",
        "Course over ground"
      ],
      method: "Resolve vessel and current velocities into north and east components, add the vectors and calculate the resulting ground speed and course.",
      engineering: "For north and east components, SOG = √(North² + East²). COG is calculated using atan2(East, North), normalized to 0–360°.",
      risks: "Confusing set with drift, reversing vector directions, mixing true and relative directions and ignoring changing current can cause track errors.",
      safety: "Monitor actual COG and SOG and compare them with the planned track, especially in tidal waters.",
      case: "A vessel has a northward component of 10 knots and an eastward current of 2 knots. The resulting ground velocity is approximately 10.20 knots toward 011.3° true.",
      equation: "Ground velocity = Vessel velocity through water + Current velocity",
      example: "North = 10 knots, East = 2 knots. SOG = √(100 + 4) = 10.20 knots. COG ≈ 011.3° true.",
      diagram: "Vessel vector → Current vector → Vector addition → Ground velocity → COG and SOG",
      references: [
        "Bowditch — The American Practical Navigator",
        "Admiralty Manual of Navigation",
        "Admiralty Tidal Stream Atlases"
      ]
    },
    {
      title: "Voyage Calculations: ETA, Speed & Distance",
      category: "Navigation Calculations",
      subtitle: "Practical calculations for voyage progress and arrival estimates.",
      objective: "Calculate distance, speed and transit time and understand the assumptions behind ETA.",
      overview: "Basic voyage calculations relate distance, speed and time. They support voyage planning and progress monitoring.",
      theory: "Distance equals speed multiplied by time. Time equals distance divided by speed. Speed equals distance divided by time. These relationships require consistent units and an appropriate definition of speed.",
      components: [
        "Distance travelled",
        "Speed through water",
        "Speed over ground",
        "Time underway",
        "Estimated time of arrival",
        "Operational allowances"
      ],
      method: "Confirm the remaining distance, select the appropriate speed value, calculate the transit duration and account for expected operational delays.",
      engineering: "ETA based on SOG is generally more directly related to ground distance than ETA based on speed through water. However, future changes in current, weather, traffic and manoeuvring can change the estimate.",
      risks: "Using the wrong speed reference, ignoring route distance, omitting manoeuvring time and treating an estimate as a guaranteed arrival time can lead to planning errors.",
      safety: "Recalculate ETA as conditions change and communicate significant deviations from the voyage plan.",
      case: "A vessel has 120 NM remaining and expects to maintain 10 knots SOG. Simplified transit time is 12 hours.",
      equation: "Distance = Speed × Time\nTime = Distance ÷ Speed\nSpeed = Distance ÷ Time",
      example: "120 NM ÷ 10 knots = 12 hours, before additional allowances for traffic, weather and manoeuvring.",
      diagram: "Remaining distance → Speed assessment → Transit time → Operational allowances → ETA",
      references: [
        "Bowditch — The American Practical Navigator",
        "ICS — Bridge Procedures Guide",
        "IMO Resolution A.893(21)"
      ]
    },
    {
      title: "Bridge Systems Integration & Navigational Data",
      category: "Bridge Operations",
      subtitle: "Integrating sensors, displays and decision-making.",
      objective: "Understand how bridge systems exchange information and why independent verification matters.",
      overview: "Modern bridges integrate information from GNSS, gyrocompass, speed log, radar, AIS, ECDIS, echo sounder and other systems.",
      theory: "Integrated bridge systems combine data from multiple sensors and present information to operators. Integration improves situational awareness but also creates dependencies between systems.",
      components: [
        "Sensor interfaces",
        "Gyrocompass and heading data",
        "GNSS position input",
        "Speed log",
        "Radar and AIS integration",
        "ECDIS and bridge displays"
      ],
      method: "Check sensor status, compare displayed values with independent sources, investigate discrepancies and understand the source and age of each data item.",
      engineering: "Data latency, sensor offsets, interface failures and common-mode faults can affect multiple displays simultaneously. Multiple displays do not necessarily mean multiple independent sources.",
      risks: "A shared faulty sensor may create consistent but incorrect information across several systems. Overreliance on integration can conceal the original fault.",
      safety: "Maintain knowledge of system architecture and use independent cross-checks in accordance with vessel procedures.",
      case: "Two bridge displays show the same GNSS position because they share one receiver. The navigator must not treat them as independent position fixes.",
      equation: "Reliable assessment = Data source + Data quality + Independent verification + Human judgement",
      example: "A radar overlay appears offset from charted coastlines. The operator checks sensor offsets, heading input and position source before trusting the overlay.",
      diagram: "Sensors → Interfaces → Integrated displays → Cross-check → Navigational decision",
      references: [
        "IMO — Integrated Navigation Systems Performance Standards",
        "IMO — ECDIS Performance Standards",
        "ICS — Bridge Procedures Guide"
      ]
    },
    {
      title: "Emergency Navigation & Restricted Visibility",
      category: "Emergency Navigation",
      subtitle: "Navigational response to degraded conditions and emergencies.",
      objective: "Understand safe navigation principles during equipment failures, restricted visibility and emergencies.",
      overview: "Emergency navigation requires rapid recognition of changing conditions, reassessment of risk and coordinated action by the bridge team.",
      theory: "Restricted visibility increases uncertainty and reduces the effectiveness of visual observations. Equipment failure may require a transition to alternative navigation methods and emergency procedures.",
      components: [
        "Restricted visibility procedures",
        "Radar and sound signals",
        "Alternative position fixing",
        "Steering and propulsion failure response",
        "Emergency communications",
        "Bridge team coordination"
      ],
      method: "Recognize the situation, notify the master as required, assess available information, apply relevant COLREGs and vessel procedures, take safe action and monitor continuously.",
      engineering: "The appropriate response depends on vessel speed, stopping ability, traffic, sea room, equipment condition and the nature of the emergency.",
      risks: "Continuing the original plan without reassessment, ignoring alarms, relying on one failed sensor and poor bridge communication can worsen the situation.",
      safety: "Apply current COLREGs, SOLAS requirements, master standing orders and vessel emergency procedures.",
      case: "GNSS information becomes unreliable in restricted visibility. The bridge team increases independent radar and visual cross-checks where available, reassesses speed and follows the vessel's emergency procedures.",
      equation: "Emergency response = Recognition → Notification → Assessment → Safe action → Monitoring",
      example: "A steering failure requires immediate communication, assessment of vessel movement and implementation of the relevant emergency steering procedures.",
      diagram: "Recognize → Notify → Assess → Act → Verify → Reassess",
      references: [
        "IMO — COLREGs",
        "SOLAS Chapter V",
        "STCW Convention and Code",
        "ICS — Bridge Procedures Guide"
      ]
    }
  ];

  // =========================================================
  // 02. ASSESSMENT — 20 QUESTIONS
  // =========================================================

  const questions = [
    {
      q: "What is the main purpose of maritime navigation?",
      a: [
        "To determine only the vessel's speed",
        "To determine position and conduct a safe passage",
        "To control cargo temperature",
        "To maintain engine lubrication"
      ],
      c: 1,
      e: "Navigation integrates position fixing, passage planning, monitoring and decision-making to conduct a safe voyage.",
      w: "Speed is only one navigational parameter. Cargo and machinery systems are not the primary purpose of navigation."
    },
    {
      q: "One nautical mile is equal to:",
      a: ["1,000 metres", "1,500 metres", "1,852 metres", "2,000 metres"],
      c: 2,
      e: "The internationally accepted nautical mile is exactly 1,852 metres.",
      w: "The nautical mile is not the same as a kilometre or statute mile."
    },
    {
      q: "What is compass deviation?",
      a: [
        "Difference between chart and GPS datum",
        "Compass error caused by magnetic influences associated with the vessel",
        "Difference between COG and SOG",
        "A tidal height correction"
      ],
      c: 1,
      e: "Deviation is the compass error caused by magnetic fields associated with the vessel and its equipment.",
      w: "Variation is a geographic magnetic effect, not the vessel-specific deviation."
    },
    {
      q: "A vessel travels at 10 knots for 3 hours. What distance does it cover in the simplified calculation?",
      a: ["13 NM", "20 NM", "30 NM", "40 NM"],
      c: 2,
      e: "Distance = speed × time = 10 × 3 = 30 NM.",
      w: "The calculation uses multiplication, not addition or division."
    },
    {
      q: "What does a dead-reckoned position primarily use?",
      a: [
        "Course, speed and elapsed time from a known position",
        "Only a visual bearing",
        "Only a tide table",
        "Only an AIS destination"
      ],
      c: 0,
      e: "DR advances a known position using course and distance travelled.",
      w: "Visual bearings and GNSS can provide fixes, but they are not the defining basis of DR."
    },
    {
      q: "Which statement about an observed fix is correct?",
      a: [
        "It is always identical to DR",
        "It is derived from navigational observations or positioning data",
        "It is a planned waypoint",
        "It is a predicted arrival time"
      ],
      c: 1,
      e: "A fix is a position determined from observations or positioning information.",
      w: "A waypoint is a planned location; DR is a calculated advance from a known position."
    },
    {
      q: "Which sequence describes the four stages of passage planning?",
      a: [
        "Appraisal, planning, execution, monitoring",
        "Loading, discharging, bunkering, repair",
        "Departure, anchoring, painting, arrival",
        "Radar, AIS, VHF, echo sounder"
      ],
      c: 0,
      e: "IMO voyage-planning guidance describes appraisal, planning, execution and monitoring.",
      w: "The other options list ship operations or equipment rather than the planning cycle."
    },
    {
      q: "Why is chart datum important?",
      a: [
        "It defines the reference for charted depths and heights",
        "It determines engine RPM",
        "It sets the vessel's compass deviation",
        "It determines AIS transmission rate"
      ],
      c: 0,
      e: "Chart datum is the vertical reference used for charted depth and height information.",
      w: "It is a hydrographic reference, not an engine or communications setting."
    },
    {
      q: "What is under-keel clearance?",
      a: [
        "Distance between the mast and bridge",
        "Water depth available beneath the vessel's keel",
        "Distance between two waypoints",
        "Distance between radar targets"
      ],
      c: 1,
      e: "UKC represents the clearance between the vessel's keel and the seabed.",
      w: "It is a vertical clearance, not a horizontal navigational distance."
    },
    {
      q: "What does radar primarily measure to determine range?",
      a: [
        "Echo travel time",
        "Air temperature",
        "Magnetic variation",
        "AIS destination"
      ],
      c: 0,
      e: "Radar estimates range from the time between transmission and reception of the reflected signal.",
      w: "Temperature and magnetic variation are not the basis of radar range measurement."
    },
    {
      q: "What does CPA mean?",
      a: [
        "Course Position Angle",
        "Closest Point of Approach",
        "Compass Position Adjustment",
        "Current Prediction Area"
      ],
      c: 1,
      e: "CPA is the predicted closest point of approach between own ship and a target.",
      w: "The other expansions are not the standard maritime navigation meaning."
    },
    {
      q: "What is a key limitation of AIS?",
      a: [
        "It replaces every other navigational aid",
        "It may contain incorrect, unavailable or outdated information",
        "It directly measures seabed depth",
        "It guarantees collision avoidance"
      ],
      c: 1,
      e: "AIS information depends on correct inputs, configuration, transmission and reception.",
      w: "AIS does not replace lookout, radar, COLREGs or professional judgement."
    },
    {
      q: "Which statement about ECDIS is correct?",
      a: [
        "It removes the need for passage planning",
        "It is a chart-based navigation information system requiring correct data and configuration",
        "It automatically guarantees safe water",
        "It replaces all bridge procedures"
      ],
      c: 1,
      e: "ECDIS supports electronic chart navigation but depends on valid chart data, settings and competent operation.",
      w: "No navigation system guarantees safety or removes the need for proper planning and monitoring."
    },
    {
      q: "What is the primary role of COLREGs?",
      a: [
        "To regulate ship construction materials",
        "To prevent collisions at sea",
        "To determine cargo density",
        "To calculate fuel consumption"
      ],
      c: 1,
      e: "COLREGs establish the international rules for preventing collisions at sea.",
      w: "Construction, cargo and fuel are separate technical areas."
    },
    {
      q: "What is set in tidal-current terminology?",
      a: [
        "The direction toward which the current flows",
        "The height of the tide",
        "The vessel's draft",
        "The compass deviation"
      ],
      c: 0,
      e: "Set is the direction toward which the current flows; drift is its speed.",
      w: "Tidal height is a vertical measurement, not the direction of current flow."
    },
    {
      q: "A vessel has 120 NM remaining at 10 knots SOG. What is the simplified transit time?",
      a: ["10 hours", "12 hours", "15 hours", "20 hours"],
      c: 1,
      e: "Time = distance ÷ speed = 120 ÷ 10 = 12 hours.",
      w: "The calculation uses division. Real ETA also needs operational allowances."
    },
    {
      q: "Why should GNSS information be cross-checked?",
      a: [
        "GNSS cannot provide position",
        "It can be affected by interference, spoofing, faults or degraded signals",
        "It only works at night",
        "It measures only water depth"
      ],
      c: 1,
      e: "GNSS can be degraded or manipulated, so independent position verification remains important.",
      w: "GNSS does provide position, but the quality and integrity of the solution must be assessed."
    },
    {
      q: "What is the most important principle during a navigation emergency?",
      a: [
        "Continue the original plan regardless of conditions",
        "Recognize the problem, reassess the situation and take safe action",
        "Ignore alarms",
        "Use only one electronic display"
      ],
      c: 1,
      e: "Emergency navigation requires recognition, notification, independent assessment, safe action and continuous monitoring.",
      w: "Continuing blindly or relying on one display can increase risk."
    },
    {
      q: "Which statement correctly describes the relationship between SOG and COG?",
      a: [
        "SOG is direction and COG is speed",
        "SOG is speed over ground and COG is course over ground",
        "They are always identical to STW and heading",
        "Both describe water depth"
      ],
      c: 1,
      e: "SOG is the vessel's speed over the ground, while COG is its direction of movement over the ground.",
      w: "Heading and speed through water are different motion references."
    },
    {
      q: "What is the primary purpose of a proper lookout under COLREGs Rule 5?",
      a: [
        "To observe only vessels directly ahead",
        "To maintain a proper lookout by sight, hearing and all available appropriate means",
        "To rely entirely on AIS",
        "To monitor engine performance"
      ],
      c: 1,
      e: "Rule 5 requires a proper lookout using sight, hearing and all available appropriate means.",
      w: "Lookout is not restricted to one direction or one electronic system."
    }
  ];

  // =========================================================
  // 03. HELPERS AND STORAGE
  // =========================================================

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function normalizeBearing(value) {
    return ((value % 360) + 360) % 360;
  }

  function readNumber(id) {
    const element = document.getElementById(id);
    if (!element || element.value.trim() === "") return NaN;

    const value = Number(element.value);
    return Number.isFinite(value) ? value : NaN;
  }

  function showResult(id, message) {
    const element = document.getElementById(id);
    if (element) element.textContent = message;
  }

  function loadStoredState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");

      if (Array.isArray(saved.completed)) {
        state.completed = [...new Set(
          saved.completed.filter(n =>
            Number.isInteger(n) && n >= 0 && n < units.length
          )
        )];
      }

      const history = JSON.parse(localStorage.getItem(QUIZ_KEY) || "[]");

      if (Array.isArray(history)) {
        state.quizHistory = history.slice(0, 10);
      }
    } catch (error) {
      console.warn("MARITERRA: Stored progress could not be loaded.", error);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed: state.completed,
        updatedAt: new Date().toISOString()
      }));
    } catch (error) {
      showToast("Progress could not be saved in this browser.");
    }
  }

  function saveQuizHistory(record) {
    state.quizHistory.unshift(record);
    state.quizHistory = state.quizHistory.slice(0, 10);

    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(state.quizHistory));
    } catch (error) {
      console.warn("MARITERRA: Quiz history could not be saved.", error);
    }
  }

  function showToast(message) {
    const toast = document.querySelector("#mnToast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  // =========================================================
  // 04. STYLES
  // =========================================================

  function injectStyles() {
    if (document.querySelector("#mn-engine-styles")) return;

    const style = document.createElement("style");
    style.id = "mn-engine-styles";

    style.textContent = `
      .mn-engine{
        --mn-bg:#070816;
        --mn-panel:#101126;
        --mn-panel2:#15152e;
        --mn-purple:#9333ea;
        --mn-purple-light:#c4b5fd;
        --mn-blue:#38bdf8;
        --mn-white:#f7f5ff;
        --mn-muted:#a6a4bd;
        --mn-border:rgba(196,181,253,.18);
        color:var(--mn-white);
        font-family:Inter,Arial,sans-serif;
        width:100%;
        position:relative
      }
      .mn-engine *{box-sizing:border-box}
      .mn-engine button,.mn-engine input,.mn-engine select{font:inherit}
      .mn-engine button{cursor:pointer}
      .mn-engine .mn-shell{max-width:1320px;margin:auto;padding:28px 22px 80px}
      .mn-engine .mn-kicker{color:var(--mn-purple-light);font:700 11px Orbitron,monospace;letter-spacing:2px}
      .mn-engine h1,.mn-engine h2,.mn-engine h3,.mn-engine h4{line-height:1.35}
      .mn-engine .mn-heading{
        font:800 clamp(26px,4vw,42px) Orbitron,Inter,sans-serif;
        margin:10px 0;color:#fff
      }
      .mn-engine .mn-heading span{
        color:var(--mn-purple-light);
        text-shadow:0 0 24px #9333ea66
      }
      .mn-engine .mn-subtitle{color:var(--mn-muted);line-height:1.8;max-width:850px}
      .mn-engine .mn-hero{
        padding:clamp(25px,5vw,55px);
        border:1px solid var(--mn-border);
        border-radius:26px;
        background:
          radial-gradient(circle at 85% 20%,#9333ea30,transparent 35%),
          linear-gradient(135deg,#17142d,#0b1021 65%,#101126);
        box-shadow:0 20px 70px #0005,inset 0 0 35px #9333ea0c;
        overflow:hidden;position:relative
      }
      .mn-engine .mn-hero:after{
        content:"";position:absolute;width:250px;height:250px;
        border:1px solid #c4b5fd22;border-radius:50%;
        right:-80px;bottom:-150px;
        box-shadow:0 0 0 22px #9333ea0b,0 0 0 48px #9333ea08;
        pointer-events:none
      }
      .mn-engine .mn-stats{
        display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
        gap:12px;margin-top:30px;max-width:760px
      }
      .mn-engine .mn-stat{
        padding:15px;border:1px solid var(--mn-border);
        border-radius:14px;background:#080a19a8
      }
      .mn-engine .mn-stat strong{
        display:block;font:700 24px Orbitron;color:var(--mn-purple-light)
      }
      .mn-engine .mn-stat small{color:var(--mn-muted);font-size:10px;letter-spacing:1px}
      .mn-engine .mn-progress{
        height:7px;background:#ffffff12;border-radius:20px;
        overflow:hidden;margin-top:22px
      }
      .mn-engine .mn-progress span{
        display:block;height:100%;width:0;
        background:linear-gradient(90deg,#9333ea,#c4b5fd,#38bdf8);
        transition:width .35s
      }
      .mn-engine .mn-toolbar{
        display:grid;grid-template-columns:1fr 220px;
        gap:12px;margin:30px 0 18px
      }
      .mn-engine .mn-field{
        width:100%;padding:14px 16px;border:1px solid var(--mn-border);
        border-radius:12px;background:#0c0d20;color:#fff;outline:none
      }
      .mn-engine .mn-field:focus{
        border-color:var(--mn-purple-light);
        box-shadow:0 0 0 3px #9333ea22
      }
      .mn-engine .mn-layout{
        display:grid;grid-template-columns:290px minmax(0,1fr);
        gap:20px;align-items:start
      }
      .mn-engine .mn-sidebar,.mn-engine .mn-content-panel,.mn-engine .mn-card{
        border:1px solid var(--mn-border);
        border-radius:18px;background:linear-gradient(145deg,#111226,#0b0d1d)
      }
      .mn-engine .mn-sidebar{
        padding:15px;position:sticky;top:18px;
        max-height:calc(100vh - 36px);overflow:auto
      }
      .mn-engine .mn-sidebar-title{
        font:700 11px Orbitron;color:var(--mn-purple-light);
        letter-spacing:1.5px;margin:5px 7px 13px
      }
      .mn-engine .mn-unit-link{
        display:flex;gap:12px;align-items:flex-start;width:100%;
        text-align:left;border:1px solid transparent;border-radius:11px;
        padding:11px 9px;background:transparent;color:var(--mn-muted);
        margin:4px 0;transition:.2s
      }
      .mn-engine .mn-unit-link:hover,.mn-engine .mn-unit-link.active{
        color:#fff;background:#9333ea19;border-color:#9333ea55;
        transform:translateX(2px)
      }
      .mn-engine .mn-unit-number{
        font:700 11px Orbitron;color:var(--mn-purple-light);min-width:24px
      }
      .mn-engine .mn-unit-name{font-size:12px;line-height:1.5}
      .mn-engine .mn-unit-done{margin-left:auto;color:#86efac}
      .mn-engine .mn-content-panel{padding:clamp(17px,3vw,30px);min-height:550px}
      .mn-engine .mn-unit-top{
        display:flex;justify-content:space-between;gap:15px;
        align-items:center;flex-wrap:wrap
      }
      .mn-engine .mn-chip{
        display:inline-flex;padding:7px 10px;border:1px solid #9333ea55;
        border-radius:30px;color:var(--mn-purple-light);
        font-size:10px;letter-spacing:1px
      }
      .mn-engine .mn-tabs{
        display:flex;flex-wrap:wrap;gap:8px;margin:24px 0;
        border-bottom:1px solid var(--mn-border);padding-bottom:13px
      }
      .mn-engine .mn-tab{
        border:1px solid var(--mn-border);border-radius:9px;
        padding:9px 12px;background:#0a0b19;color:var(--mn-muted);
        font-size:11px
      }
      .mn-engine .mn-tab.active{
        background:#9333ea2b;border-color:#9333ea;color:#fff
      }
      .mn-engine .mn-section{padding:18px 0;border-bottom:1px solid #ffffff12}
      .mn-engine .mn-section:last-child{border:0}
      .mn-engine .mn-section h3{
        font:700 14px Orbitron;color:var(--mn-purple-light);
        letter-spacing:.5px;margin:0 0 12px
      }
      .mn-engine .mn-section p,.mn-engine .mn-section li{
        color:#d4d1e2;font-size:13px;line-height:1.9
      }
      .mn-engine .mn-section ul{padding-left:20px}
      .mn-engine .mn-callout{
        border-left:3px solid var(--mn-purple);padding:15px 17px;
        background:#9333ea12;border-radius:0 12px 12px 0;margin:15px 0;
        color:#e6e1f4;line-height:1.8;font-size:13px
      }
      .mn-engine .mn-equation{
        padding:17px;border:1px solid #38bdf855;background:#38bdf80c;
        border-radius:12px;color:#fff;font:600 14px monospace;
        line-height:1.8;white-space:pre-line
      }
      .mn-engine .mn-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:25px}
      .mn-engine .mn-btn{
        border:1px solid var(--mn-border);border-radius:10px;
        padding:11px 15px;background:#15152c;color:#fff;
        font-size:12px;transition:.2s
      }
      .mn-engine .mn-btn:hover{
        border-color:var(--mn-purple-light);
        box-shadow:0 0 20px #9333ea30;transform:translateY(-2px)
      }
      .mn-engine .mn-btn.primary{
        background:linear-gradient(110deg,#7e22ce,#9333ea);
        border-color:#a855f7
      }
      .mn-engine .mn-btn:disabled{opacity:.35;cursor:not-allowed;transform:none}
      .mn-engine .mn-diagram{
        padding:20px;border:1px solid var(--mn-border);
        border-radius:16px;background:#080a19;margin:18px 0
      }
      .mn-engine .mn-diagram-title{
        color:var(--mn-purple-light);font:700 11px Orbitron;
        letter-spacing:1px;margin-bottom:15px
      }
      .mn-engine .mn-flow{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .mn-engine .mn-flow-step{
        padding:12px;border:1px solid #9333ea55;
        background:#9333ea14;border-radius:10px;
        font-size:11px;color:#eee
      }
      .mn-engine .mn-flow-step.active{
        border-color:#c4b5fd;background:#9333ea40;
        box-shadow:0 0 18px #9333ea35
      }
      .mn-engine .mn-flow-arrow{color:var(--mn-blue);font-size:18px}
      .mn-engine .mn-zone-detail{
        margin-top:13px;padding:15px;border-radius:12px;
        background:#9333ea12;color:#e6e1f4;font-size:13px;line-height:1.8
      }
      .mn-engine .mn-calculator{
        display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
        gap:12px;margin:15px 0
      }
      .mn-engine .mn-calculator label{
        color:var(--mn-muted);font-size:12px;line-height:1.8
      }
      .mn-engine .mn-calculator label input{margin-top:5px}
      .mn-engine .mn-result{
        grid-column:1/-1;padding:16px;background:#38bdf80c;
        border:1px solid #38bdf855;border-radius:12px;
        color:#fff;line-height:1.8;font-size:13px
      }
      .mn-engine .mn-case{
        padding:17px;margin:15px 0;border:1px solid var(--mn-border);
        border-radius:13px;background:#0a0c1b
      }
      .mn-engine .mn-case h4{color:var(--mn-purple-light);margin:0 0 10px}
      .mn-engine .mn-case p{color:#d4d1e2;font-size:13px;line-height:1.9}
      .mn-engine .mn-quiz-option{
        display:flex;gap:12px;width:100%;text-align:left;
        padding:14px;margin:9px 0;background:#101126;
        border:1px solid var(--mn-border);border-radius:11px;
        color:#eee;line-height:1.6
      }
      .mn-engine .mn-quiz-option.selected{
        border-color:var(--mn-purple-light);background:#9333ea24
      }
      .mn-engine .mn-quiz-option.correct{
        border-color:#22c55e;background:#22c55e13
      }
      .mn-engine .mn-quiz-option.wrong{
        border-color:#ef4444;background:#ef444413
      }
      .mn-engine .mn-option-letter{
        color:var(--mn-purple-light);font:700 12px Orbitron;min-width:18px
      }
      .mn-engine .mn-quiz-meta{
        display:flex;justify-content:space-between;gap:12px;
        flex-wrap:wrap;color:var(--mn-muted);font-size:11px;margin:12px 0
      }
      .mn-engine .mn-feedback{
        padding:14px;border-radius:11px;margin-top:12px;
        font-size:12px;line-height:1.8
      }
      .mn-engine .mn-feedback.good{
        background:#22c55e14;border:1px solid #22c55e55
      }
      .mn-engine .mn-feedback.bad{
        background:#ef444414;border:1px solid #ef444455
      }
      .mn-engine .mn-toast{
        position:fixed;z-index:99999;bottom:22px;left:50%;
        transform:translate(-50%,20px);opacity:0;pointer-events:none;
        background:#17152e;border:1px solid #9333ea;
        padding:12px 18px;border-radius:12px;color:#fff;
        font-size:12px;transition:.25s
      }
      .mn-engine .mn-toast.is-visible{
        opacity:1;transform:translate(-50%,0)
      }
      .mn-engine .mn-empty{padding:25px;text-align:center;color:var(--mn-muted)}
      .mn-engine .mn-quiz-question{
        padding:17px;margin:15px 0;border:1px solid var(--mn-border);
        border-radius:13px;background:#0a0c1b
      }
      .mn-engine .mn-quiz-question h3{
        font:600 13px Inter,sans-serif;color:#fff;line-height:1.8
      }
      .mn-engine .mn-quiz-result{
        padding:20px;border:1px solid #9333ea66;
        border-radius:14px;background:#9333ea13;margin-top:20px
      }
      .mn-engine .mn-quiz-result strong{
        color:var(--mn-purple-light);font:700 25px Orbitron
      }
      @media(max-width:900px){
        .mn-engine .mn-layout{grid-template-columns:1fr}
        .mn-engine .mn-sidebar{
          position:relative;top:auto;max-height:400px
        }
        .mn-engine .mn-sidebar-list{
          display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px
        }
      }
      @media(max-width:600px){
        .mn-engine .mn-shell{padding:15px 12px 50px}
        .mn-engine .mn-toolbar{grid-template-columns:1fr}
        .mn-engine .mn-stats{grid-template-columns:1fr}
        .mn-engine .mn-calculator{grid-template-columns:1fr}
        .mn-engine .mn-sidebar-list{grid-template-columns:1fr}
        .mn-engine .mn-content-panel{padding:15px}
        .mn-engine .mn-tabs{gap:5px}
        .mn-engine .mn-tab{padding:8px;font-size:10px}
      }
    `;

    document.head.appendChild(style);
  }

  // =========================================================
  // 05. PAGE SHELL
  // =========================================================

  function renderShell() {
    ROOT.innerHTML = `
      <div class="mn-engine">
        <div class="mn-shell">

          <section class="mn-hero">
            <div class="mn-kicker">MARITERRA / ACADEMIC DISCIPLINE 01</div>

            <h1 class="mn-heading">
              MARITIME <span>NAVIGATION</span>
            </h1>

            <p class="mn-subtitle">
              A structured academic learning environment covering navigational
              science, bridge systems, voyage planning, position fixing,
              environmental navigation and operational decision-making.
            </p>

            <div class="mn-stats">
              <div class="mn-stat">
                <strong>${units.length}</strong>
                <small>ACADEMIC MODULES</small>
              </div>

              <div class="mn-stat">
                <strong>${questions.length}</strong>
                <small>ASSESSMENT QUESTIONS</small>
              </div>

              <div class="mn-stat">
                <strong id="mnCompletedCount">0 / ${units.length}</strong>
                <small>MODULES COMPLETED</small>
              </div>
            </div>

            <div class="mn-progress">
              <span id="mnProgressFill"></span>
            </div>
          </section>

          <div class="mn-toolbar">
            <input
              class="mn-field"
              id="mnSearch"
              type="search"
              placeholder="Search navigation modules..."
              aria-label="Search modules"
            >

            <select class="mn-field" id="mnCategory" aria-label="Filter modules">
              <option value="all">All categories</option>
              ${[...new Set(units.map(u => u.category))]
                .map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`)
                .join("")}
            </select>
          </div>

          <div class="mn-layout">
            <aside class="mn-sidebar">
              <div class="mn-sidebar-title">
                NAVIGATION CURRICULUM / ${units.length}
              </div>
              <div class="mn-sidebar-list" id="mnUnitNavigation"></div>
            </aside>

            <main class="mn-content-panel">
              <div id="mnLessonView"></div>
            </main>
          </div>

          <section class="mn-card" id="mnAssessment" style="margin-top:24px;padding:22px">
            <div class="mn-kicker">KNOWLEDGE ASSESSMENT</div>
            <h2 class="mn-heading" style="font-size:25px">
              NAVIGATION <span>REVIEW</span>
            </h2>
            <p class="mn-subtitle">
              Twenty questions covering core navigation principles,
              systems, calculations and safety.
            </p>
            <div id="mnQuizArea"></div>
          </section>

        </div>

        <div class="mn-toast" id="mnToast" role="status" aria-live="polite"></div>
      </div>
    `;
  }

  // =========================================================
  // 06. PROGRESS AND NAVIGATION
  // =========================================================

  function updateProgress() {
    const count = state.completed.length;
    const percent = Math.round(count / units.length * 100);

    const countEl = document.querySelector("#mnCompletedCount");
    const fill = document.querySelector("#mnProgressFill");

    if (countEl) countEl.textContent = `${count} / ${units.length}`;
    if (fill) fill.style.width = `${percent}%`;
  }

  function renderNavigation() {
    const nav = document.querySelector("#mnUnitNavigation");
    if (!nav) return;

    const term = state.search.toLowerCase();

    const filtered = units
      .map((unit, index) => ({ unit, index }))
      .filter(({ unit }) => {
        const matchesText =
          `${unit.title} ${unit.category} ${unit.subtitle}`
            .toLowerCase().includes(term);

        const matchesCategory =
          state.category === "all" ||
          unit.category === state.category;

        return matchesText && matchesCategory;
      });

    if (!filtered.length) {
      nav.innerHTML = `<div class="mn-empty">No matching modules found.</div>`;
      return;
    }

    nav.innerHTML = filtered.map(({ unit, index }) => `
      <button
        class="mn-unit-link ${state.activeUnit === index ? "active" : ""}"
        data-unit="${index}"
        type="button"
      >
        <span class="mn-unit-number">
          ${String(index + 1).padStart(2, "0")}
        </span>

        <span class="mn-unit-name">${escapeHTML(unit.title)}</span>

        ${state.completed.includes(index)
          ? `<span class="mn-unit-done" aria-label="Completed">✓</span>`
          : ""}
      </button>
    `).join("");
  }

  function openUnit(index) {
    if (!Number.isInteger(index) || index < 0 || index >= units.length) {
      return;
    }

    state.activeUnit = index;
    state.activeTab = "overview";

    renderNavigation();
    renderLesson();
  }

  // =========================================================
  // 07. LESSON RENDERING
  // =========================================================

  function renderOverview(unit) {
    return `
      <section class="mn-section">
        <h3>01 / LEARNING OBJECTIVE</h3>
        <p>${escapeHTML(unit.objective)}</p>
      </section>

      <section class="mn-section">
        <h3>02 / ACADEMIC OVERVIEW</h3>
        <p>${escapeHTML(unit.overview)}</p>
      </section>

      <section class="mn-section">
        <h3>03 / SCIENTIFIC & TECHNICAL THEORY</h3>
        <p>${escapeHTML(unit.theory)}</p>
      </section>

      <section class="mn-section">
        <h3>04 / MAIN COMPONENTS</h3>
        <ul>
          ${unit.components.map(x => `<li>${escapeHTML(x)}</li>`).join("")}
        </ul>
      </section>

      <section class="mn-section">
        <h3>05 / OPERATIONAL METHOD</h3>
        <p>${escapeHTML(unit.method)}</p>
      </section>

      <section class="mn-section">
        <h3>06 / ENGINEERING CONSIDERATIONS</h3>
        <p>${escapeHTML(unit.engineering)}</p>
      </section>

      <section class="mn-section">
        <h3>07 / FAILURE MODES & NAVIGATIONAL RISKS</h3>
        <p>${escapeHTML(unit.risks)}</p>
      </section>

      <section class="mn-section">
        <h3>08 / SAFETY & REGULATORY FRAMEWORK</h3>
        <p>${escapeHTML(unit.safety)}</p>
      </section>
    `;
  }

  function renderDiagram(unit) {
    const steps = unit.diagram
      .split("→")
      .map(s => s.trim())
      .filter(Boolean);

    return `
      <div class="mn-diagram">
        <div class="mn-diagram-title">INTERACTIVE LEARNING FLOW</div>

        <div class="mn-flow">
          ${steps.map((step, i) => `
            <button
              class="mn-flow-step"
              data-flow="${i}"
              type="button"
            >
              ${escapeHTML(step)}
            </button>

            ${i < steps.length - 1
              ? `<span class="mn-flow-arrow">→</span>`
              : ""}
          `).join("")}
        </div>

        <div class="mn-zone-detail" id="mnFlowDetail">
          Select a stage in the process to focus on its role.
        </div>
      </div>
    `;
  }

  function renderCase(unit) {
    return `
      <div class="mn-case">
        <h4>OPERATIONAL SCENARIO</h4>
        <p>${escapeHTML(unit.case)}</p>

        <div class="mn-callout">
          <strong>Engineering lesson:</strong>
          The navigator must verify assumptions, understand the limitations
          of available information and confirm that the selected action
          remains safe.
        </div>
      </div>
    `;
  }

  // =========================================================
  // 08. CALCULATORS
  // =========================================================

  function renderCalculator(index) {
    const calculators = {
      2: `
        <div class="mn-calculator">
          <label>
            True direction (°)
            <input class="mn-field" id="mnTrueBearing" type="number" value="120" step="0.1">
          </label>

          <label>
            Variation (° East + / West −)
            <input class="mn-field" id="mnVariation" type="number" value="3" step="0.1">
          </label>

          <label>
            Deviation (° East + / West −)
            <input class="mn-field" id="mnDeviation" type="number" value="-2" step="0.1">
          </label>

          <div class="mn-result" id="mnCompassResult">
            Enter values to calculate compass direction.
          </div>

          <button class="mn-btn primary" id="mnCompassCalculate" type="button">
            CALCULATE COMPASS COURSE
          </button>
        </div>
      `,

      3: `
        <div class="mn-calculator">
          <label>
            Speed (knots)
            <input class="mn-field" id="mnDRSpeed" type="number" min="0" step="0.1" value="12">
          </label>

          <label>
            Time (hours)
            <input class="mn-field" id="mnDRTime" type="number" min="0" step="0.1" value="2.5">
          </label>

          <div class="mn-result" id="mnDRResult">
            Distance run will appear here.
          </div>

          <button class="mn-btn primary" id="mnDRCalculate" type="button">
            CALCULATE DISTANCE RUN
          </button>
        </div>
      `,

      7: `
        <div class="mn-calculator">
          <label>
            Charted depth (m)
            <input class="mn-field" id="mnChartDepth" type="number" min="0" step="0.1" value="7.2">
          </label>

          <label>
            Tide height (m)
            <input class="mn-field" id="mnTideHeight" type="number" step="0.1" value="1.1">
          </label>

          <label>
            Effective vessel draft (m)
            <input class="mn-field" id="mnEffectiveDraft" type="number" min="0" step="0.1" value="8.0">
          </label>

          <div class="mn-result" id="mnUKCResult">
            UKC calculation will appear here.
          </div>

          <button class="mn-btn primary" id="mnUKCCalculate" type="button">
            CALCULATE SIMPLIFIED UKC
          </button>
        </div>
      `,

      18: `
        <div class="mn-calculator">
          <label>
            Distance to go (NM)
            <input class="mn-field" id="mnETADistance" type="number" min="0" step="0.1" value="96">
          </label>

          <label>
            Speed over ground (knots)
            <input class="mn-field" id="mnETASpeed" type="number" min="0.1" step="0.1" value="12">
          </label>

          <div class="mn-result" id="mnETAResult">
            Estimated transit time will appear here.
          </div>

          <button class="mn-btn primary" id="mnETACalculate" type="button">
            CALCULATE TRANSIT TIME
          </button>
        </div>
      `,

      17: `
        <div class="mn-calculator">
          <label>
            Ship north component (knots)
            <input class="mn-field" id="mnNorth" type="number" step="0.1" value="10">
          </label>

          <label>
            Ship east component (knots)
            <input class="mn-field" id="mnEast" type="number" step="0.1" value="0">
          </label>

          <label>
            Current north component (knots)
            <input class="mn-field" id="mnCurrentNorth" type="number" step="0.1" value="0">
          </label>

          <label>
            Current east component (knots)
            <input class="mn-field" id="mnCurrentEast" type="number" step="0.1" value="2">
          </label>

          <div class="mn-result" id="mnVectorResult">
            Ground velocity vector will appear here.
          </div>

          <button class="mn-btn primary" id="mnVectorCalculate" type="button">
            CALCULATE SET & DRIFT EFFECT
          </button>
        </div>
      `
    };

    return calculators[index] || `
      <div class="mn-callout">
        This module uses a conceptual engineering workflow.
        Review the governing relationship, worked example and operational
        scenario to apply the principles.
      </div>
    `;
  }

  function renderWorkedExample(unit) {
    return `
      <section class="mn-section">
        <h3>GOVERNING RELATIONSHIP</h3>
        <div class="mn-equation">${escapeHTML(unit.equation)}</div>
      </section>

      <section class="mn-section">
        <h3>WORKED NAVIGATION EXAMPLE</h3>
        <p>${escapeHTML(unit.example)}</p>
      </section>

      ${renderCalculator(state.activeUnit)}
    `;
  }

  function renderReferences(unit) {
    return `
      <section class="mn-section">
        <h3>TECHNICAL REFERENCES & FURTHER STUDY</h3>

        <ul>
          ${unit.references.map(ref => `<li>${escapeHTML(ref)}</li>`).join("")}
        </ul>

        <div class="mn-callout">
          Consult the latest official editions and applicable vessel procedures.
          These references are starting points for further study, not a
          substitute for current regulatory texts.
        </div>
      </section>
    `;
  }

  function renderLesson() {
    const unit = units[state.activeUnit];
    const view = document.querySelector("#mnLessonView");

    if (!view || !unit) return;

    const tabs = [
      ["overview", "ACADEMIC LESSON"],
      ["diagram", "INTERACTIVE DIAGRAM"],
      ["case", "CASE STUDY"],
      ["calculations", "SOLVED PROBLEMS"],
      ["references", "REFERENCES"]
    ];

    let content = "";

    if (state.activeTab === "overview") content = renderOverview(unit);
    if (state.activeTab === "diagram") content = renderDiagram(unit);
    if (state.activeTab === "case") content = renderCase(unit);
    if (state.activeTab === "calculations") content = renderWorkedExample(unit);
    if (state.activeTab === "references") content = renderReferences(unit);

    view.innerHTML = `
      <div class="mn-unit-top">
        <span class="mn-chip">${escapeHTML(unit.category)}</span>

        <span class="mn-kicker">
          MODULE ${String(state.activeUnit + 1).padStart(2, "0")} / ${units.length}
        </span>
      </div>

      <h2 class="mn-heading" style="font-size:clamp(22px,3vw,32px);margin-top:18px">
        ${escapeHTML(unit.title)}
      </h2>

      <p class="mn-subtitle">${escapeHTML(unit.subtitle)}</p>

      <div class="mn-tabs">
        ${tabs.map(([id, label]) => `
          <button
            class="mn-tab ${state.activeTab === id ? "active" : ""}"
            data-tab="${id}"
            type="button"
          >
            ${label}
          </button>
        `).join("")}
      </div>

      <div id="mnLessonBody">${content}</div>

      <div class="mn-actions">
        <button
          class="mn-btn"
          id="mnPrevious"
          ${state.activeUnit === 0 ? "disabled" : ""}
          type="button"
        >
          ← PREVIOUS MODULE
        </button>

        <button class="mn-btn primary" id="mnComplete" type="button">
          ${state.completed.includes(state.activeUnit)
            ? "COMPLETED ✓"
            : "MARK MODULE COMPLETE"}
        </button>

        <button
          class="mn-btn"
          id="mnNext"
          ${state.activeUnit === units.length - 1 ? "disabled" : ""}
          type="button"
        >
          NEXT MODULE →
        </button>
      </div>
    `;

    bindLessonControls();
  }

  // =========================================================
  // 09. LESSON INTERACTIONS
  // =========================================================

  function bindLessonControls() {
    document.querySelectorAll("[data-tab]").forEach(button => {
      button.addEventListener("click", () => {
        state.activeTab = button.dataset.tab;
        renderLesson();
      });
    });

    document.querySelectorAll("[data-flow]").forEach(button => {
      button.addEventListener("click", () => {
        const detail = document.querySelector("#mnFlowDetail");

        const steps = units[state.activeUnit].diagram
          .split("→")
          .map(x => x.trim())
          .filter(Boolean);

        const selected = Number(button.dataset.flow);

        if (detail && steps[selected]) {
          detail.textContent =
            `STAGE ${selected + 1}: ${steps[selected]}. ` +
            "Review how this stage contributes to the complete navigational process.";
        }

        document.querySelectorAll("[data-flow]").forEach(item => {
          item.classList.toggle("active", item === button);
        });
      });
    });

    document.querySelector("#mnPrevious")?.addEventListener("click", () => {
      openUnit(state.activeUnit - 1);
    });

    document.querySelector("#mnNext")?.addEventListener("click", () => {
      openUnit(state.activeUnit + 1);
    });

    document.querySelector("#mnComplete")?.addEventListener("click", () => {
      if (!state.completed.includes(state.activeUnit)) {
        state.completed.push(state.activeUnit);
        state.completed.sort((a, b) => a - b);

        saveProgress();
        updateProgress();
        renderNavigation();
        renderLesson();

        showToast("Navigation module marked as completed.");
      }
    });

    bindCalculators();
  }

  // =========================================================
  // 10. CALCULATOR EVENT BINDINGS
  // Only one calculator engine is used.
  // =========================================================

  function bindCalculators() {

    // 1. COMPASS ERROR
    // East positive; West negative.

    document.querySelector("#mnCompassCalculate")
      ?.addEventListener("click", () => {

        const trueBearing = readNumber("mnTrueBearing");
        const variation = readNumber("mnVariation");
        const deviation = readNumber("mnDeviation");

        if (![trueBearing, variation, deviation].every(Number.isFinite)) {
          showResult("mnCompassResult", "Enter valid values for all fields.");
          return;
        }

        const magnetic = normalizeBearing(trueBearing - variation);
        const compass = normalizeBearing(magnetic - deviation);

        showResult(
          "mnCompassResult",
          `Magnetic direction: ${magnetic.toFixed(1)}° | ` +
          `Compass direction: ${compass.toFixed(1)}°. ` +
          "East is positive; west is negative."
        );
      });

    // 2. DEAD RECKONING

    document.querySelector("#mnDRCalculate")
      ?.addEventListener("click", () => {

        const speed = readNumber("mnDRSpeed");
        const time = readNumber("mnDRTime");

        if (
          !Number.isFinite(speed) ||
          !Number.isFinite(time) ||
          speed < 0 ||
          time < 0
        ) {
          showResult(
            "mnDRResult",
            "Enter valid non-negative speed and time."
          );
          return;
        }

        const distance = speed * time;

        showResult(
          "mnDRResult",
          `Distance travelled: ${distance.toFixed(2)} NM. ` +
          "Simplified calculation assuming constant speed."
        );
      });

    // 3. UNDER KEEL CLEARANCE

    document.querySelector("#mnUKCCalculate")
      ?.addEventListener("click", () => {

        const depth = readNumber("mnChartDepth");
        const tide = readNumber("mnTideHeight");
        const draft = readNumber("mnEffectiveDraft");

        if (
          ![depth, tide, draft].every(Number.isFinite) ||
          depth < 0 ||
          draft < 0
        ) {
          showResult(
            "mnUKCResult",
            "Enter valid chart depth, tide height and vessel draft."
          );
          return;
        }

        const availableDepth = depth + tide;
        const ukc = availableDepth - draft;

        showResult(
          "mnUKCResult",
          `Available water depth: ${availableDepth.toFixed(2)} m | ` +
          `Simplified UKC: ${ukc.toFixed(2)} m. ` +
          (
            ukc < 0
              ? "WARNING: Calculated water depth is less than vessel draft."
              : "Check squat, heel, waves, density, survey uncertainty and local UKC policy."
          )
        );
      });

    // 4. ETA / TRANSIT TIME

    document.querySelector("#mnETACalculate")
      ?.addEventListener("click", () => {

        const distance = readNumber("mnETADistance");
        const speed = readNumber("mnETASpeed");

        if (
          !Number.isFinite(distance) ||
          !Number.isFinite(speed) ||
          distance < 0 ||
          speed <= 0
        ) {
          showResult(
            "mnETAResult",
            "Enter a non-negative distance and a positive speed."
          );
          return;
        }

        const totalMinutes = Math.round((distance / speed) * 60);
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;

        showResult(
          "mnETAResult",
          `Estimated transit time: ${hours} hours ${minutes} minutes. ` +
          "Allow additional time for weather, traffic, manoeuvring and restrictions."
        );
      });

    // 5. GROUND VELOCITY / COG

    document.querySelector("#mnVectorCalculate")
      ?.addEventListener("click", () => {

        const vesselNorth = readNumber("mnNorth");
        const vesselEast = readNumber("mnEast");
        const currentNorth = readNumber("mnCurrentNorth");
        const currentEast = readNumber("mnCurrentEast");

        if (
          ![
            vesselNorth,
            vesselEast,
            currentNorth,
            currentEast
          ].every(Number.isFinite)
        ) {
          showResult(
            "mnVectorResult",
            "Enter valid vessel and current vector components."
          );
          return;
        }

        const groundNorth = vesselNorth + currentNorth;
        const groundEast = vesselEast + currentEast;

        const sog = Math.hypot(groundNorth, groundEast);

        const cog = sog === 0
          ? null
          : normalizeBearing(
              Math.atan2(groundEast, groundNorth) * 180 / Math.PI
            );

        showResult(
          "mnVectorResult",
          cog === null
            ? "Ground speed is zero. Course over ground is undefined."
            : `Speed Over Ground (SOG): ${sog.toFixed(2)} knots | ` +
              `Course Over Ground (COG): ${cog.toFixed(1)}° true.`
        );
      });
  }

  // =========================================================
  // 11. QUIZ SYSTEM
  // =========================================================

  function renderQuizIntro() {
    const area = document.querySelector("#mnQuizArea");
    if (!area) return;

    const previous = state.quizHistory[0];

    area.innerHTML = `
      <div class="mn-case">
        <h4>ASSESSMENT INSTRUCTIONS</h4>

        <p>
          This assessment contains ${questions.length} questions.
          Select one answer for every question, then submit your answers
          to receive your score and explanations.
        </p>

        ${previous ? `
          <div class="mn-callout">
            Previous result: ${previous.score}/${previous.total}
            (${previous.percentage}%)
          </div>
        ` : ""}

        <button class="mn-btn primary" id="mnStartQuiz" type="button">
          START ASSESSMENT
        </button>
      </div>
    `;

    document.querySelector("#mnStartQuiz")
      ?.addEventListener("click", () => {
        state.quizStarted = true;
        state.quizSubmitted = false;
        state.quizAnswers = {};
        renderQuiz();
      });
  }

  function renderQuiz() {
    const area = document.querySelector("#mnQuizArea");
    if (!area) return;

    area.innerHTML = `
      <div class="mn-quiz-meta">
        <span>QUESTIONS: ${questions.length}</span>
        <span id="mnAnsweredCount">ANSWERED: 0 / ${questions.length}</span>
      </div>

      ${questions.map((question, index) => `
        <div class="mn-quiz-question">
          <h3>
            ${index + 1}. ${escapeHTML(question.q)}
          </h3>

          ${question.a.map((answer, optionIndex) => {
            const selected = state.quizAnswers[index] === optionIndex;

            let resultClass = "";

            if (state.quizSubmitted) {
              if (optionIndex === question.c) resultClass = "correct";
              else if (selected) resultClass = "wrong";
            }

            return `
              <button
                class="mn-quiz-option
                  ${selected ? "selected" : ""}
                  ${resultClass}"
                data-question="${index}"
                data-answer="${optionIndex}"
                type="button"
                ${state.quizSubmitted ? "disabled" : ""}
              >
                <span class="mn-option-letter">
                  ${String.fromCharCode(65 + optionIndex)}
                </span>

                <span>${escapeHTML(answer)}</span>
              </button>
            `;
          }).join("")}

          ${state.quizSubmitted ? `
            <div class="mn-feedback ${state.quizAnswers[index] === question.c ? "good" : "bad"}">
              <strong>
                ${state.quizAnswers[index] === question.c
                  ? "Correct answer"
                  : "Incorrect answer"}
              </strong>

              <p>
                <strong>Explanation:</strong>
                ${escapeHTML(question.e)}
              </p>

              ${state.quizAnswers[index] !== question.c ? `
                <p>
                  <strong>Why your selected answer is incorrect:</strong>
                  ${escapeHTML(question.w)}
                </p>
              ` : ""}
            </div>
          ` : ""}
        </div>
      `).join("")}

      ${state.quizSubmitted
        ? `<div id="mnQuizFinalResult"></div>`
        : `
          <div class="mn-actions">
            <button class="mn-btn primary" id="mnSubmitQuiz" type="button">
              SUBMIT ASSESSMENT
            </button>

            <button class="mn-btn" id="mnResetQuiz" type="button">
              RESET ANSWERS
            </button>
          </div>
        `
      }
    `;

    bindQuizControls();

    if (state.quizSubmitted) {
      renderQuizResult();
    } else {
      updateAnsweredCount();
    }
  }

  function updateAnsweredCount() {
    const element = document.querySelector("#mnAnsweredCount");
    if (!element) return;

    element.textContent =
      `ANSWERED: ${Object.keys(state.quizAnswers).length} / ${questions.length}`;
  }

  function bindQuizControls() {
    document.querySelectorAll("[data-question]").forEach(button => {
      button.addEventListener("click", () => {
        if (state.quizSubmitted) return;

        const questionIndex = Number(button.dataset.question);
        const answerIndex = Number(button.dataset.answer);

        state.quizAnswers[questionIndex] = answerIndex;

        renderQuiz();
      });
    });

    document.querySelector("#mnSubmitQuiz")
      ?.addEventListener("click", () => {

        if (Object.keys(state.quizAnswers).length !== questions.length) {
          showToast("Please answer all questions before submitting.");
          return;
        }

        state.quizSubmitted = true;
        renderQuiz();
      });

    document.querySelector("#mnResetQuiz")
      ?.addEventListener("click", () => {
        state.quizAnswers = {};
        renderQuiz();
      });

    document.querySelector("#mnRestartQuiz")
      ?.addEventListener("click", () => {
        state.quizStarted = true;
        state.quizSubmitted = false;
        state.quizAnswers = {};
        renderQuiz();
      });
  }

  function renderQuizResult() {
    const resultArea = document.querySelector("#mnQuizFinalResult");
    if (!resultArea) return;

    const score = questions.reduce((total, question, index) => {
      return total + (
        state.quizAnswers[index] === question.c ? 1 : 0
      );
    }, 0);

    const percentage = Math.round(score / questions.length * 100);

    let message = "Keep studying and review the explanations.";

    if (percentage >= 90) {
      message = "Excellent performance. You demonstrated strong understanding.";
    } else if (percentage >= 75) {
      message = "Good performance. Review the questions you missed.";
    } else if (percentage >= 60) {
      message = "Satisfactory progress. More revision is recommended.";
    }

    resultArea.innerHTML = `
      <div class="mn-quiz-result">
        <div class="mn-kicker">ASSESSMENT RESULT</div>

        <strong>${score} / ${questions.length}</strong>

        <h3>${percentage}%</h3>

        <p>${escapeHTML(message)}</p>

        <button class="mn-btn primary" id="mnRestartQuiz" type="button">
          RETAKE ASSESSMENT
        </button>
      </div>
    `;

    // The retake button is created here, after bindQuizControls() already ran, so bind it now.
    resultArea.querySelector("#mnRestartQuiz")
      ?.addEventListener("click", () => {
        state.quizStarted = true;
        state.quizSubmitted = false;
        state.quizAnswers = {};
        renderQuiz();
        document.querySelector("#mnQuizArea")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      });

    saveQuizHistory({
      score,
      total: questions.length,
      percentage,
      completedAt: new Date().toISOString()
    });

    state.quizSubmitted = true;
  }

  // =========================================================
  // 12. GLOBAL CONTROLS
  // =========================================================

  function bindGlobalControls() {
    const search = document.querySelector("#mnSearch");
    const category = document.querySelector("#mnCategory");

    search?.addEventListener("input", () => {
      state.search = search.value;
      renderNavigation();
    });

    category?.addEventListener("change", () => {
      state.category = category.value;
      renderNavigation();
    });

    document.querySelector("#mnUnitNavigation")
      ?.addEventListener("click", event => {
        const button = event.target.closest("[data-unit]");
        if (!button) return;

        openUnit(Number(button.dataset.unit));
      });
  }

  // =========================================================
  // 13. INITIALIZATION
  // =========================================================

  function init() {
    try {
      loadStoredState();
      injectStyles();
      renderShell();
      updateProgress();
      renderNavigation();
      renderLesson();
      renderQuizIntro();
      bindGlobalControls();

      console.info(
        `MARITERRA Navigation Engine initialized: ${units.length} modules, ${questions.length} questions.`
      );

    } catch (error) {
      console.error("MARITERRA Navigation initialization failed:", error);

      ROOT.innerHTML = `
        <div style="
          padding:25px;
          background:#101126;
          color:#fff;
          border:1px solid #9333ea;
          border-radius:15px;
          line-height:1.8;
        ">
          <h2>Navigation Engine Error</h2>
          <p>
            The learning environment could not be initialized.
            Check the browser console for technical details.
          </p>
        </div>
      `;

    } finally {
      if (LOADER) {
        LOADER.style.display = "none";
        LOADER.setAttribute("aria-hidden", "true");
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

})();