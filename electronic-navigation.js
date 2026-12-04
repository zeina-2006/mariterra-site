"use strict";

/* =========================================================
   MARITERRA — ELECTRONIC NAVIGATION & ECDIS
   File: electronic-navigation.js
   Academic Reference Edition

   Main responsibilities:
   - Academic chapters and topic navigation
   - Dynamic lesson rendering
   - Reading progress and bookmarks
   - Technical systems and diagrams
   - Educational navigation calculators
   - Maritime case studies
   - External learning directory
   - Academic references
   - 20-question assessment
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     01. HELPERS & PAGE REFERENCES
  ======================================================= */

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);

  const icon = (name, className = "") =>
    `<i data-lucide="${escapeHTML(name)}" class="${escapeHTML(className)}" aria-hidden="true"></i>`;

  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons({
        attrs: {
          "stroke-width": 1.8
        }
      });
    }
  };

  const storage = {
    read(key, fallback) {
      try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch {
        return fallback;
      }
    },

    write(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // The page remains usable if browser storage is unavailable.
      }
    },

    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch {
        // No action required.
      }
    }
  };

  const STORAGE_KEYS = {
    progress: "mariterra_en_progress_v1",
    bookmarks: "mariterra_en_bookmarks_v1"
  };

  const elements = {
    loader: $("#enPageLoader"),
    currentYear: $("#enCurrentYear"),

    partsGrid: $("#enPartsGrid"),
    moduleList: $("#enModuleList"),

    lessonPlaceholder: $("#enLessonPlaceholder"),
    lessonContent: $("#enLessonContent"),
    lessonNumber: $("#enLessonNumber"),
    lessonTitle: $("#enLessonTitle"),
    lessonDescription: $("#enLessonDescription"),
    lessonBreadcrumb: $("#enLessonBreadcrumb"),
    lessonPartLabel: $("#enLessonPartLabel"),
    lessonTopicCount: $("#enLessonTopicCount"),
    lessonReadingTime: $("#enLessonReadingTime"),
    chapterTopicList: $("#enChapterTopicList"),
    lessonBody: $("#enLessonBody"),
    chapterReferenceList: $("#enChapterReferenceList"),

    currentPart: $("#enCurrentPart"),
    previousChapter: $("#enPreviousChapter"),
    nextChapter: $("#enNextChapter"),
    markComplete: $("#enMarkComplete"),
    bookmarkButton: $("#enBookmarkButton"),

    progressPercentage: $("#enProgressPercentage"),
    progressDescription: $("#enProgressDescription"),
    completedCount: $("#enCompletedCount"),
    progressBar: $("#enProgressBar"),
    progressTrack: $("#enProgressTrack"),
    progressReset: $("#enProgressReset"),

    systemsGrid: $("#enSystemsGrid"),
    diagramContainer: $("#enDiagramContainer"),
    calculatorGrid: $("#enCalculatorGrid"),
    caseGrid: $("#enCaseGrid"),
    platformGrid: $("#enPlatformGrid"),
    referenceGrid: $("#enReferenceGrid"),

    sidebar: $("#enSidebar"),
    sidebarToggle: $("#enSidebarToggle"),
    sidebarClose: $("#enSidebarClose"),
    sidebarBackdrop: $("#enSidebarBackdrop"),

    mobileMenuButton: $("#enMobileMenuButton"),
    mobileMenu: $("#enMobileMenu"),

    fontDecrease: $("#enFontDecrease"),
    fontIncrease: $("#enFontIncrease"),
    backToTop: $("#enBackToTop"),

    startExploring: $("#enStartExploring"),

    quizIntro: $("#enQuizIntro"),
    quizContent: $("#enQuizContent"),
    quizResult: $("#enQuizResult"),
    startQuiz: $("#enStartQuiz"),
    quizQuestionCounter: $("#enQuizQuestionCounter"),
    quizQuestionCategory: $("#enQuizQuestionCategory"),
    quizQuestionDifficulty: $("#enQuizQuestionDifficulty"),
    quizQuestion: $("#enQuizQuestion"),
    quizOptions: $("#enQuizOptions"),
    quizFeedback: $("#enQuizFeedback"),
    quizProgressPercentage: $("#enQuizProgressPercentage"),
    quizProgressBar: $("#enQuizProgressBar"),
    quizProgressTrack: $("#enQuizProgressTrack"),
    quizPrevious: $("#enQuizPrevious"),
    quizNext: $("#enQuizNext"),
    quizSubmit: $("#enQuizSubmit"),
    quizScore: $("#enQuizScore"),
    quizScoreDetails: $("#enQuizScoreDetails"),
    quizResultTitle: $("#enQuizResultTitle"),
    quizResultSummary: $("#enQuizResultSummary"),
    quizReviewList: $("#enQuizReviewList"),
    quizRestart: $("#enQuizRestart")
  };

  const progressState = new Set(
    storage.read(STORAGE_KEYS.progress, [])
  );

  const bookmarkState = new Set(
    storage.read(STORAGE_KEYS.bookmarks, [])
  );

  let currentChapterIndex = -1;
  let currentFontSize = 1;
  let quizState = null;

  /* =======================================================
     02. ACADEMIC STRUCTURE — 18 CHAPTERS
  ======================================================= */

  const academicParts = [
    {
      id: "part-1",
      number: "PART I",
      title: "Foundations & Chart Science",
      subtitle: "Scientific foundations and electronic chart technologies",
      chapters: [1, 2, 3, 4, 5]
    },
    {
      id: "part-2",
      number: "PART II",
      title: "ECDIS Data, Standards & Operation",
      subtitle: "International standards, chart data and system operation",
      chapters: [6, 7, 8]
    },
    {
      id: "part-3",
      number: "PART III",
      title: "Navigation Planning & Safety",
      subtitle: "Passage planning, monitoring and navigational safety",
      chapters: [9, 10, 11]
    },
    {
      id: "part-4",
      number: "PART IV",
      title: "Sensors & Integrated Bridge Systems",
      subtitle: "Electronic sensors, data inputs and bridge integration",
      chapters: [12, 13, 14, 15]
    },
    {
      id: "part-5",
      number: "PART V",
      title: "Reliability, Security & Professional Practice",
      subtitle: "System reliability, cybersecurity and professional operation",
      chapters: [16, 17, 18]
    }
  ];

  const chapters = [
    {
      id: 1,
      part: 1,
      icon: "compass",
      title: "Foundations of Electronic Navigation",
      description:
        "Explore the scientific principles, historical development, positioning concepts, measurement systems and information architecture underlying modern electronic maritime navigation.",
      topics: [
        {
          title: "Introduction to Electronic Navigation",
          description:
            "Electronic navigation is the application of electronic, radio-frequency, satellite, computational and sensor technologies to determine, represent, monitor and interpret a vessel's navigational state. It combines measurements from multiple sources with geographic reference information and decision-support systems.",
          details: [
            "The navigational problem: determining where a vessel is, where it is moving and how its movement relates to a planned route and surrounding hazards.",
            "The distinction between a navigation sensor, a navigation information system and an integrated bridge system.",
            "The relationship between measurement, processing, presentation, interpretation and navigational decision-making.",
            "The difference between electronic navigation as a broad discipline and ECDIS as a specific type of navigational information system.",
            "The importance of independent verification, situational awareness and understanding system limitations."
          ],
          application:
            "A bridge team may receive position information from GNSS, heading from a gyrocompass, speed information from a speed log and surrounding target information from radar and AIS. These inputs do not represent the same physical quantity. The navigator must understand each source, its reference, update characteristics and limitations before interpreting the combined display.",
          takeaway:
            "Electronic navigation is not the act of looking at a digital chart. It is the disciplined interpretation and verification of information generated by multiple technical systems."
        },
        {
          title: "Historical Evolution of Marine Navigation",
          description:
            "The development of electronic navigation reflects a transition from direct observation and manual computation toward radio-based positioning, satellite navigation, digital charting and integrated information systems.",
          details: [
            "Traditional celestial and terrestrial navigation established the foundations of position determination and navigational observation.",
            "Radio direction finding introduced electronic assistance using the direction of received radio signals.",
            "Radar transformed the ability to detect and measure the relative position of surrounding objects.",
            "Satellite navigation introduced global positioning based on precisely timed signals transmitted by satellites.",
            "Digital charting and ECDIS brought geographic information, route planning and monitoring into a computational environment.",
            "Integrated bridge systems connected multiple sensors and displays, increasing information availability while introducing integration and common-mode risks."
          ],
          application:
            "The transition from paper chart plotting to electronic chart systems changed how information is stored, updated, displayed and monitored. It did not eliminate the need for chart interpretation, position verification or traditional navigational competence.",
          takeaway:
            "Technological development changed the tools available to the navigator, not the fundamental responsibility to maintain safe navigation."
        },
        {
          title: "Fundamentals of Position, Course and Heading",
          description:
            "Navigation terminology describes different properties of a vessel's location, orientation and movement. These quantities must not be treated as interchangeable.",
          details: [
            "Position identifies a location relative to a defined geographic reference system.",
            "Heading describes the direction in which the vessel's bow is pointing, measured relative to a specified north reference.",
            "Course is a direction of intended or actual travel. The precise meaning depends on the context in which the term is used.",
            "Course Over Ground (COG) describes the direction of the vessel's movement over the Earth's surface.",
            "Speed Over Ground (SOG) describes the rate of movement over the Earth's surface.",
            "Bearing describes the direction of an object from an observer or reference point.",
            "Set and drift describe the direction and speed of current, respectively, in common navigational usage."
          ],
          application:
            "A vessel heading north-east may have a COG different from its heading because of wind, current, steering effects or other influences. A navigator must distinguish the vessel's orientation from its actual movement over the ground.",
          takeaway:
            "Heading, course, bearing, COG and SOG describe different aspects of navigation. Correct interpretation depends on the measurement source and reference."
        },
        {
          title: "Reference Frames and Coordinate Systems",
          description:
            "Electronic navigation depends on mathematical reference systems that allow positions, directions and distances to be represented consistently.",
          details: [
            "Geographic coordinates use latitude and longitude to identify locations on or near the Earth.",
            "Latitude describes angular position north or south of the Equator.",
            "Longitude describes angular position east or west of the adopted prime meridian.",
            "Geodetic datums define the reference framework used to relate coordinates to the Earth.",
            "A chart projection transforms geographic coordinates onto a two-dimensional representation.",
            "Different reference systems and transformations can introduce positional differences if handled incorrectly."
          ],
          application:
            "A position received from a navigation sensor and a charted position must be interpreted within compatible geographic reference frameworks. A datum mismatch can create an apparent displacement even when the underlying measurement is otherwise valid.",
          takeaway:
            "Coordinates are meaningful only when their reference framework is understood."
        },
        {
          title: "Principles of Electronic Position Determination",
          description:
            "Electronic positioning systems estimate location by measuring signals or observations whose geometry and timing provide constraints on the receiver's position.",
          details: [
            "Range-based positioning estimates distance from known or estimated reference points.",
            "Radio and satellite systems use signal propagation and timing measurements.",
            "Position estimation depends on reference geometry, measurement quality and system models.",
            "A receiver may calculate a solution using multiple observations and mathematical estimation techniques.",
            "Position integrity concerns whether the system can identify or bound conditions in which the position solution should not be trusted."
          ],
          application:
            "GNSS receivers use signals from multiple satellites to estimate receiver position and clock offset. The quality of the solution depends on satellite geometry, signal conditions, corrections and receiver processing.",
          takeaway:
            "An electronic position is an estimate derived from measurements, not an error-free statement of location."
        },
        {
          title: "Navigation Sensors and Data Sources",
          description:
            "A modern bridge uses different instruments to measure position, direction, speed, depth and surrounding traffic. Each sensor has its own measurement principle and operational limitations.",
          details: [
            "GNSS receivers provide satellite-derived position and related movement information.",
            "Gyrocompasses provide heading reference based on gyroscopic principles.",
            "Magnetic compasses indicate direction relative to the Earth's magnetic field, subject to deviation and variation.",
            "Speed logs measure speed using specific water-referenced or ground-referenced principles.",
            "Echo sounders measure depth beneath the transducer using acoustic propagation.",
            "Radar detects objects through reflected electromagnetic energy and supports relative-motion assessment."
          ],
          application:
            "When a bridge display shows position, heading, speed and depth together, the information may originate from different sensors. The display does not make the underlying measurements identical or equally reliable.",
          takeaway:
            "Understanding a sensor means understanding what it measures, how it measures it and what can make its output unreliable."
        },
        {
          title: "Accuracy, Precision, Resolution and Reliability",
          description:
            "Measurement quality has several dimensions. A displayed value with many decimal places is not necessarily accurate, precise or reliable.",
          details: [
            "Accuracy describes closeness to an accepted reference or true value.",
            "Precision describes the consistency or repeatability of measurements.",
            "Resolution describes the smallest change that a measurement or display can represent.",
            "Repeatability concerns consistency under specified repeated conditions.",
            "Reliability concerns the ability of a system to perform its intended function over time and under stated conditions.",
            "Integrity concerns confidence in the validity of information and the ability to identify hazardous misleading information."
          ],
          application:
            "A GNSS display may present coordinates to several decimal places, but the number of displayed digits does not establish the actual positional accuracy. Environmental conditions, satellite geometry and receiver characteristics remain relevant.",
          takeaway:
            "Never infer measurement quality from display precision alone."
        },
        {
          title: "Sources of Navigation Errors and Uncertainty",
          description:
            "Navigational measurements are affected by instrument characteristics, environmental conditions, signal propagation, reference systems, processing and human interpretation.",
          details: [
            "Systematic errors create a consistent bias under defined conditions.",
            "Random errors vary unpredictably and may be described statistically.",
            "Gross errors may result from incorrect settings, wrong inputs, equipment faults or human mistakes.",
            "Environmental effects include interference, multipath, weather and changing propagation conditions.",
            "Uncertainty expresses the limitations of knowledge about a measured quantity.",
            "Error propagation explains how uncertainty in input quantities affects calculated outputs."
          ],
          application:
            "If a route-monitoring decision depends on several sensor inputs, an error in one input may affect the interpretation of the combined information. Cross-checking with independent sources can help identify inconsistencies.",
          takeaway:
            "Navigation safety requires recognizing uncertainty, identifying abnormal data and avoiding blind reliance on a single source."
        },
        {
          title: "Navigation Data Integration and Information Flow",
          description:
            "Integrated navigation environments exchange information between sensors, processing units, displays and bridge applications. Correct interpretation requires understanding the origin and path of each data item.",
          details: [
            "Sensors produce measurements and status information.",
            "Interfaces and networks transfer data between equipment.",
            "Processing systems interpret, filter, transform or combine incoming information.",
            "Displays present information in a form intended to support human interpretation.",
            "Data quality can be affected by configuration, timing, interface compatibility and source selection.",
            "Integrated displays can share dependencies and therefore may share failure modes."
          ],
          application:
            "A radar overlay on an electronic chart depends on correct alignment between radar information, heading, position and chart reference. An apparent mismatch may arise from sensor error, alignment error, timing, configuration or data integration problems.",
          takeaway:
            "A combined display is only as trustworthy as its data sources, interfaces, configuration and interpretation."
        },
        {
          title: "Electronic Navigation vs Traditional Navigation",
          description:
            "Electronic and traditional navigation methods differ in tools, data handling and presentation, but they address related navigational questions and can provide complementary forms of verification.",
          details: [
            "Traditional methods include visual bearings, terrestrial observations, celestial observations and manual chart work.",
            "Electronic methods include satellite positioning, radar observations, electronic chart systems and digital sensor integration.",
            "Electronic systems can improve information availability and reduce some manual tasks.",
            "Electronic systems introduce dependencies on power, software, databases, configuration and signal availability.",
            "Independent observations can reveal inconsistencies that may not be obvious from one electronic display.",
            "The appropriate method depends on the navigational situation, available equipment and applicable procedures."
          ],
          application:
            "A navigator may compare electronic position information with radar ranges, visual bearings, charted features or other independent observations where appropriate and safe.",
          takeaway:
            "Electronic navigation complements navigational competence; it does not remove the need for it."
        },
        {
          title: "Human Factors and the Navigator's Role",
          description:
            "The human operator remains responsible for interpreting information, monitoring the vessel's progress and recognizing when system output may be misleading.",
          details: [
            "Situational awareness includes perception, comprehension and projection of relevant information.",
            "Automation can reduce workload but may also create over-reliance and reduced manual engagement.",
            "Display design, alarms and information density influence human performance.",
            "Bridge Resource Management supports communication, cross-checking and shared situational awareness.",
            "The navigator must understand equipment limitations and follow applicable procedures.",
            "An alert or alarm requires interpretation; acknowledging it does not necessarily resolve the underlying condition."
          ],
          application:
            "If a bridge team observes disagreement between independent sensors, the correct response is not to select whichever value appears more convenient. The discrepancy must be assessed using equipment status, operational context and established procedures.",
          takeaway:
            "Technology supports decisions. It does not assume the navigator's responsibility."
        },
        {
          title: "Limitations, Risks and Safety Principles",
          description:
            "Electronic navigation systems operate within technical, environmental, operational and regulatory boundaries. Safe use requires recognizing these limits and maintaining appropriate contingency arrangements.",
          details: [
            "Signal loss, interference and degraded reception can affect electronic positioning.",
            "Power failure, equipment faults and network problems can interrupt information availability.",
            "Incorrect settings, unsuitable display scales and outdated chart data can produce misleading interpretations.",
            "Cybersecurity incidents can affect the availability or integrity of navigation information.",
            "Redundancy does not guarantee independence if systems share power, data, sensors or software dependencies.",
            "The bridge team must understand approved procedures, backup arrangements and the limits of each system."
          ],
          application:
            "A vessel experiencing unreliable position input should follow its approved procedures, assess available independent sources and maintain safe navigation. The appropriate actions depend on the vessel, equipment, operating area and applicable requirements.",
          takeaway:
            "Safe electronic navigation depends on technical knowledge, procedural discipline, verification and contingency readiness."
        }
      ],
      references: [
        "International Maritime Organization — E-navigation",
        "International Hydrographic Organization — Standards and Publications",
        "IALA — Maritime Aids to Navigation",
        "IMO — SOLAS, Chapter V",
        "Bowditch — The American Practical Navigator"
      ]
    },

    {
      id: 2,
      part: 1,
      icon: "monitor",
      title: "ECDIS Architecture, ECS and System Classification",
      description:
        "Examine electronic chart systems, ECDIS architecture, system components, functional boundaries and the distinction between approved ECDIS and other electronic chart applications.",
      topics: [
        "Electronic Chart Systems: Scope and Classification",
        "ECDIS Functional Architecture",
        "Hardware Components and Processing Units",
        "Software Architecture and User Interfaces",
        "ECDIS, ECS and Other Digital Chart Displays",
        "System Configuration and Operational Modes"
      ],
      references: [
        "IMO — ECDIS Performance Standards",
        "IHO — ECDIS Related Standards",
        "IEC — Maritime Navigation and Radiocommunication Equipment Standards"
      ]
    },

    {
      id: 3,
      part: 1,
      icon: "map",
      title: "Electronic Navigational Charts: ENC and SENC",
      description:
        "Study the structure, content, compilation, encoding, validation and operational use of electronic navigational chart data.",
      topics: [
        "ENC Fundamentals and Data Structure",
        "Vector Chart Objects and Attributes",
        "SENC Database Architecture",
        "ENC Cells, Usage Bands and Compilation Scales",
        "Chart Objects, Features and Metadata",
        "ENC Quality and Data Validation"
      ],
      references: [
        "IHO S-57 — Transfer Standard for Digital Hydrographic Data",
        "IHO S-101 — Electronic Navigational Chart Product Specification",
        "IHO S-52 — Specifications for Chart Content and Display Aspects"
      ]
    },

    {
      id: 4,
      part: 1,
      icon: "layers",
      title: "Raster and Vector Chart Technologies",
      description:
        "Compare raster and vector chart models, their data structures, visual characteristics, operational capabilities and limitations.",
      topics: [
        "Raster Chart Fundamentals",
        "Vector Chart Fundamentals",
        "ENC and RNC Characteristics",
        "Data Representation and Display Behaviour",
        "Scale, Resolution and Chart Generalization",
        "Operational Advantages and Limitations"
      ],
      references: [
        "IHO S-61 — Product Specification for Raster Navigational Charts",
        "IHO S-52 — Chart Display Specifications",
        "IHO S-57 — Digital Hydrographic Data"
      ]
    },

    {
      id: 5,
      part: 1,
      icon: "globe",
      title: "Geodesy, Chart Datums, Projections and Coordinate Systems",
      description:
        "Explore the geodetic and mathematical foundations of nautical charting, geographic coordinates and chart projections.",
      topics: [
        "Earth Shape and Reference Ellipsoids",
        "Geodetic Datums and Reference Frames",
        "Latitude, Longitude and Geographic Coordinates",
        "Mercator Projection and Rhumb Lines",
        "Great Circles and Other Chart Projections",
        "Datum Transformations and Positional Differences"
      ],
      references: [
        "IHO — Hydrographic Survey Standards",
        "IHO S-60 — User's Handbook on Datum Transformations",
        "Bowditch — The American Practical Navigator"
      ]
    },

    {
      id: 6,
      part: 2,
      icon: "file-check",
      title: "IHO Standards, S-57, S-101 and ECDIS Performance Standards",
      description:
        "Study the international hydrographic and equipment standards that govern electronic chart data, presentation and ECDIS performance.",
      topics: [
        "International Hydrographic Organization",
        "IHO S-57 Data Transfer Standard",
        "IHO S-101 ENC Product Specification",
        "IHO S-52 Presentation Library",
        "IHO S-64 Test Data Sets",
        "IMO and IEC ECDIS Performance Requirements"
      ],
      references: [
        "IHO Standards and Publications",
        "IMO ECDIS Performance Standards",
        "IEC 61174 — ECDIS Operational and Performance Requirements"
      ]
    },

    {
      id: 7,
      part: 2,
      icon: "sliders-horizontal",
      title: "Chart Display, Symbology and Presentation Controls",
      description:
        "Analyze electronic chart presentation, display categories, symbology, information selection and the effects of scale and display settings.",
      topics: [
        "ECDIS Display Organization",
        "Standard, Base and Other Display Information",
        "Chart Symbols and Presentation Library",
        "Display Scale and Overscale Indications",
        "Layers, User Data and Mariner Objects",
        "Display Settings and Human Factors"
      ],
      references: [
        "IHO S-52 — Chart Content and Display Aspects",
        "IHO S-52 Presentation Library",
        "IMO ECDIS Performance Standards"
      ]
    },

    {
      id: 8,
      part: 2,
      icon: "database",
      title: "ENC Updates, Data Management and Chart Quality",
      description:
        "Examine chart permits, update mechanisms, data management, edition control, validation and the operational consequences of outdated or incomplete chart information.",
      topics: [
        "ENC Production and Distribution",
        "Chart Editions and Update Status",
        "ENC Update Mechanisms",
        "Cell Permits and Data Availability",
        "Update Verification and Validation",
        "Chart Data Quality and Management"
      ],
      references: [
        "IHO S-57 and S-101 Product Specifications",
        "IHO S-63 — Data Protection Scheme",
        "Official Hydrographic Office Guidance"
      ]
    },

    {
      id: 9,
      part: 3,
      icon: "route",
      title: "Route Planning, Validation and Monitoring",
      description:
        "Study passage planning in an electronic chart environment, route construction, safety checks, monitoring and the limitations of automated route assessment.",
      topics: [
        "Principles of Passage Planning",
        "Route Construction and Waypoint Design",
        "Leg Geometry and Cross-Track Distance",
        "Route Checking and Safety Parameters",
        "Route Monitoring and Deviation",
        "Voyage Plan Review and Change Management"
      ],
      references: [
        "IMO — Resolution A.893(21), Guidelines for Voyage Planning",
        "IMO — SOLAS Chapter V",
        "Official ECDIS Manufacturer Documentation"
      ]
    },

    {
      id: 10,
      part: 3,
      icon: "shield-check",
      title: "Safety Parameters, Contours, Depths and UKC Considerations",
      description:
        "Explore safety depth, safety contour, shallow and deep contours, under-keel clearance concepts and the limitations of chart-based safety settings.",
      topics: [
        "Safety Depth and Safety Contour",
        "Shallow and Deep Contours",
        "Contour Selection and Display Behaviour",
        "Under-Keel Clearance Principles",
        "Tidal and Environmental Considerations",
        "Safety Settings and Operational Verification"
      ],
      references: [
        "IMO ECDIS Performance Standards",
        "IHO S-52 — Chart Display Specifications",
        "Relevant Hydrographic Office Guidance"
      ]
    },

    {
      id: 11,
      part: 3,
      icon: "bell-ring",
      title: "ECDIS Alerts, Alarms, Warnings and Human Factors",
      description:
        "Examine alert management, alarm classification, operator response, information overload and human factors in electronic navigation.",
      topics: [
        "Alert and Alarm Concepts",
        "ECDIS Alarm and Indication Categories",
        "Safety-Related Warnings",
        "Alert Prioritization and Management",
        "Human-Machine Interface",
        "Alarm Fatigue and Situational Awareness"
      ],
      references: [
        "IMO ECDIS Performance Standards",
        "IMO — Bridge Alert Management Guidance",
        "IEC Maritime Navigation Equipment Standards"
      ]
    },

    {
      id: 12,
      part: 4,
      icon: "satellite",
      title: "GNSS, Positioning and Position Integrity",
      description:
        "Study satellite positioning principles, GNSS constellations, receiver operation, accuracy, integrity, interference and position verification.",
      topics: [
        "Global Navigation Satellite Systems",
        "Satellite Geometry and Ranging",
        "GNSS Position Calculation",
        "Differential and Augmentation Concepts",
        "Position Accuracy and Integrity",
        "Interference, Multipath and Spoofing"
      ],
      references: [
        "IMO — GNSS Performance Standards",
        "International GNSS Service",
        "GPS.gov — Official GPS Information"
      ]
    },

    {
      id: 13,
      part: 4,
      icon: "compass",
      title: "Gyrocompass, Heading Reference and Motion Inputs",
      description:
        "Explore heading-reference systems, gyrocompass principles, magnetic compass comparison, heading distribution and motion-related inputs.",
      topics: [
        "Gyrocompass Operating Principles",
        "Earth Rotation and Gyroscopic Behaviour",
        "Gyro Error and Correction",
        "Magnetic Compass and Magnetic References",
        "Heading Data Distribution",
        "Heading Sensor Failure and Verification"
      ],
      references: [
        "IMO — Gyrocompass Performance Standards",
        "IEC — Heading and Bearing Measurement Equipment Standards",
        "Bowditch — The American Practical Navigator"
      ]
    },

    {
      id: 14,
      part: 4,
      icon: "waves",
      title: "Speed Logs, Echo Sounders and Environmental Inputs",
      description:
        "Study speed and depth measurement principles, sensor configurations, environmental effects and the interpretation of instrument outputs.",
      topics: [
        "Marine Speed Measurement",
        "Doppler and Electromagnetic Logs",
        "Speed Through Water and Speed Over Ground",
        "Echo Sounder Acoustic Principles",
        "Depth Measurement and Reference Levels",
        "Sensor Errors and Environmental Influences"
      ],
      references: [
        "IMO — Speed and Distance Measuring Equipment Standards",
        "IMO — Echo-Sounding Equipment Standards",
        "IHO — Hydrographic Survey Guidance"
      ]
    },

    {
      id: 15,
      part: 4,
      icon: "network",
      title: "Radar, ARPA, AIS and Integrated Navigation Systems",
      description:
        "Examine the technical and operational relationship between radar, ARPA, AIS, ECDIS and integrated bridge information systems.",
      topics: [
        "Marine Radar Principles",
        "ARPA Tracking and Target Motion",
        "AIS Data and Target Information",
        "Radar Overlay and Chart Alignment",
        "Integrated Navigation System Architecture",
        "Sensor Synchronization and Data Consistency"
      ],
      references: [
        "IMO — Radar Performance Standards",
        "IMO — AIS Performance Standards",
        "IEC — Integrated Navigation Systems Standards"
      ]
    },

    {
      id: 16,
      part: 5,
      icon: "alert-triangle",
      title: "Sensor Failures, System Degradation and Backup Navigation",
      description:
        "Analyze equipment faults, degraded navigation conditions, sensor disagreement, redundancy and contingency arrangements.",
      topics: [
        "Navigation Equipment Failure Modes",
        "Sensor Disagreement and Fault Diagnosis",
        "Loss of Position or Heading Inputs",
        "Power and Network Failure",
        "Redundancy and Common-Mode Failure",
        "Backup Navigation Arrangements"
      ],
      references: [
        "IMO ECDIS Performance Standards",
        "SOLAS Chapter V",
        "Official Equipment Manuals and Vessel Procedures"
      ]
    },

    {
      id: 17,
      part: 5,
      icon: "shield",
      title: "Cybersecurity, Data Integrity and Bridge Resource Management",
      description:
        "Study cybersecurity risks to navigation systems, information integrity, human coordination and the management of bridge resources.",
      topics: [
        "Maritime Cyber Risk Concepts",
        "Navigation System Attack Surfaces",
        "GNSS Interference and Spoofing Risks",
        "Data Integrity and Configuration Control",
        "Bridge Resource Management",
        "Human Verification and Cyber Incident Response"
      ],
      references: [
        "IMO — Maritime Cyber Risk Management",
        "IMO Resolution MSC.428(98)",
        "IMO Guidelines on Maritime Cyber Risk Management"
      ]
    },

    {
      id: 18,
      part: 5,
      icon: "clipboard-check",
      title: "Operational Case Studies, ECDIS Failures and Professional Decision-Making",
      description:
        "Integrate the discipline's scientific, technical and operational knowledge through structured analysis of navigational situations and system-related failures.",
      topics: [
        "ECDIS Operational Incident Analysis",
        "Chart and Route-Planning Errors",
        "Sensor Failure Scenarios",
        "Position Disagreement and Verification",
        "Bridge Team Decision-Making",
        "Lessons Learned and Risk Reduction"
      ],
      references: [
        "IMO — Casualty Investigation Code",
        "Marine Accident Investigation Reports",
        "Official Maritime Safety Bulletins"
      ]
    }
  ];

  /* =======================================================
     03. ACADEMIC CHAPTER CONTENT GENERATION
  ======================================================= */

  const chapterIntro = chapter => `
    <section class="en-chapter-introduction">
      <h2>Academic Overview</h2>
      <p>${escapeHTML(chapter.description)}</p>
      <div class="en-callout">
        <div class="en-callout-icon">${icon("book-open")}</div>
        <div class="en-callout-content">
          <strong>How to explore this chapter</strong>
          <p>
            Use the chapter contents to move between its subjects.
            Each subject should be studied in relation to its scientific
            foundations, technical context, operational significance
            and relevant limitations.
          </p>
        </div>
      </div>
    </section>
  `;

  const renderChapterTopic = (topic, index, chapter) => {
    const topicNumber = `${String(chapter.id).padStart(2, "0")}.${String(index + 1).padStart(2, "0")}`;

    const details = topic.details?.length
      ? `
        <h3>Key Academic Areas</h3>
        <ul>
          ${topic.details.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      `
      : `
        <h3>Areas of Study</h3>
        <p>
          This subject examines the scientific principles, technical
          characteristics, system behaviour and operational implications
          associated with ${escapeHTML(topic.title.toLowerCase())}.
          Its study should distinguish the underlying physical or
          computational principle from the way the information is
          processed, presented and used on the bridge.
        </p>
        <p>
          Particular attention should be given to the source of the
          information, its reference framework, system configuration,
          measurement limitations, possible failure conditions and
          the need for independent verification.
        </p>
      `;

    const application = topic.application
      ? `<div class="en-callout">
          <div class="en-callout-icon">${icon("ship")}</div>
          <div class="en-callout-content">
            <strong>Maritime Application</strong>
            <p>${escapeHTML(topic.application)}</p>
          </div>
        </div>`
      : `
        <h3>Technical and Operational Context</h3>
        <p>
          In practical navigation, the subject must be interpreted
          alongside the vessel's equipment configuration, operating
          environment, relevant publications and approved bridge
          procedures. No single instrument or display should be assumed
          to provide complete information in every condition.
        </p>
      `;

    const takeaway = topic.takeaway
      ? `<blockquote><strong>Key Principle:</strong> ${escapeHTML(topic.takeaway)}</blockquote>`
      : "";

    return `
      <section id="en-topic-${chapter.id}-${index + 1}">
        <span class="en-topic-anchor" id="topic-${chapter.id}-${index + 1}"></span>

        <h2>
          <span class="en-topic-index">${topicNumber}</span>
          ${escapeHTML(topic.title)}
        </h2>

        <p>${escapeHTML(topic.description)}</p>

        ${details}

        ${application}

        ${takeaway}
      </section>
    `;
  };

  const renderChapterBody = chapter => {
    const topicSections = chapter.topics
      .map((topic, index) => renderChapterTopic(topic, index, chapter))
      .join("");

    const chapterSpecificContent = chapter.id === 1
      ? `
        <section class="en-foundation-analysis">
          <h2>Core Navigation Relationships</h2>

          <p>
            Electronic navigation relies on the correct interpretation
            of position, orientation, direction and movement. These
            quantities are related, but they are not interchangeable.
          </p>

          <div class="en-equation-card">
            <span class="en-equation-label">GROUND SPEED VECTOR</span>
            <div class="en-equation">
              V<sub>G</sub> = V<sub>W</sub> + V<sub>C</sub>
            </div>
            <p class="en-equation-explanation">
              The ground-velocity vector is the vector sum of the
              vessel's velocity through the water and the current
              velocity, when both are expressed in a consistent
              reference frame.
            </p>
          </div>

          <div class="en-equation-card">
            <span class="en-equation-label">DISTANCE, SPEED AND TIME</span>
            <div class="en-equation">
              D = S × t
            </div>
            <p class="en-equation-explanation">
              Distance equals speed multiplied by time when the speed
              is constant over the interval and the units are consistent.
            </p>
          </div>

          <h3>Important Distinctions</h3>

          <table>
            <thead>
              <tr>
                <th>Term</th>
                <th>Meaning</th>
                <th>Typical source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Position</td>
                <td>Geographic location within a reference system.</td>
                <td>GNSS or another fixing method.</td>
              </tr>
              <tr>
                <td>Heading</td>
                <td>Direction the vessel's bow is pointing.</td>
                <td>Gyrocompass or magnetic compass.</td>
              </tr>
              <tr>
                <td>COG</td>
                <td>Direction of movement over the ground.</td>
                <td>Position-derived movement estimate.</td>
              </tr>
              <tr>
                <td>SOG</td>
                <td>Speed of movement over the ground.</td>
                <td>Position-derived movement estimate.</td>
              </tr>
              <tr>
                <td>Bearing</td>
                <td>Direction of an object from a reference point.</td>
                <td>Visual, radar or electronic observation.</td>
              </tr>
            </tbody>
          </table>

          <div class="en-callout warning">
            <div class="en-callout-icon">${icon("alert-triangle")}</div>
            <div class="en-callout-content">
              <strong>Important Technical Limitation</strong>
              <p>
                The vector relationship above is a conceptual model.
                Actual bridge interpretation must account for the
                reference of each measurement, sensor alignment,
                timing, environmental effects and the applicable
                operating procedures.
              </p>
            </div>
          </div>

          <h3>Knowledge Integration</h3>

          <p>
            The topics in this chapter establish the conceptual
            foundation for later study of electronic chart systems,
            satellite positioning, sensor integration, route monitoring,
            system reliability and navigational safety.
          </p>
        </section>
      `
      : `
        <section class="en-chapter-integration">
          <h2>Chapter Integration</h2>
          <p>
            The subjects in this chapter are interconnected. Their
            technical meaning should be assessed in relation to the
            complete navigational environment, rather than as isolated
            equipment descriptions.
          </p>

          <div class="en-callout">
            <div class="en-callout-icon">${icon("network")}</div>
            <div class="en-callout-content">
              <strong>Systems Perspective</strong>
              <p>
                Consider the information source, processing path,
                display behaviour, operational purpose and failure
                implications of each system or concept.
              </p>
            </div>
          </div>

          <h3>Academic Analysis Questions</h3>
          <ol>
            <li>What physical or computational principle supports the subject?</li>
            <li>What information does the system measure, calculate or display?</li>
            <li>Which reference system and data sources are involved?</li>
            <li>What factors can reduce accuracy, reliability or integrity?</li>
            <li>How should the information be verified in an operational context?</li>
          </ol>
        </section>
      `;

    return `
      ${chapterIntro(chapter)}
      ${topicSections}
      ${chapterSpecificContent}
    `;
  };

  /* =======================================================
     04. CHAPTER NAVIGATION AND PARTS
  ======================================================= */

  function renderPartsGrid() {
    if (!elements.partsGrid) return;

    elements.partsGrid.innerHTML = academicParts.map(part => {
      const partChapters = part.chapters
        .map(chapterNumber => {
          const chapter = chapters.find(item => item.id === chapterNumber);

          return `
            <div class="en-part-chapter">
              <span>${String(chapter.id).padStart(2, "0")}</span>
              <strong>${escapeHTML(chapter.title)}</strong>
            </div>
          `;
        })
        .join("");

      return `
        <article class="en-part-card">
          <div class="en-part-card-header">
            <span class="en-part-number">${part.number.replace("PART ", "")}</span>
            <div>
              <h3>${escapeHTML(part.title)}</h3>
              <p>${escapeHTML(part.subtitle)}</p>
            </div>
          </div>

          <div class="en-part-chapters">
            ${partChapters}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderModuleList() {
    if (!elements.moduleList) return;

    let previousPart = null;
    let output = "";

    chapters.forEach((chapter, index) => {
      if (chapter.part !== previousPart) {
        const part = academicParts.find(item =>
          item.chapters.includes(chapter.id)
        );

        output += `
          <div class="en-part-nav-label">
            ${escapeHTML(part.number)} — ${escapeHTML(part.title)}
          </div>
        `;

        previousPart = chapter.part;
      }

      const active = index === currentChapterIndex;
      const completed = progressState.has(chapter.id);
      const bookmarked = bookmarkState.has(chapter.id);

      output += `
        <button
          type="button"
          class="en-module-item ${active ? "active" : ""} ${completed ? "completed" : ""}"
          data-chapter-index="${index}"
          aria-current="${active ? "page" : "false"}"
        >
          <span class="en-module-icon">
            ${icon(chapter.icon)}
          </span>

          <span class="en-module-info">
            <span class="en-module-number">
              CHAPTER ${String(chapter.id).padStart(2, "0")}
            </span>

            <span class="en-module-title">
              ${escapeHTML(chapter.title)}
            </span>

            <span class="en-module-duration">
              ${chapter.topics.length} academic topics
              ${bookmarked ? " · Bookmarked" : ""}
            </span>
          </span>

          <span class="en-module-status" aria-hidden="true">
            ${completed ? "✓" : String(chapter.id).padStart(2, "0")}
          </span>
        </button>
      `;
    });

    elements.moduleList.innerHTML = output;
    refreshIcons();
  }

  function renderChapterTopicList(chapter) {
    if (!elements.chapterTopicList) return;

    elements.chapterTopicList.innerHTML = chapter.topics
      .map((topic, index) => `
        <a
          class="en-chapter-topic-link"
          href="#en-topic-${chapter.id}-${index + 1}"
        >
          <span>
            ${String(chapter.id).padStart(2, "0")}.${String(index + 1).padStart(2, "0")}
          </span>
          <strong>${escapeHTML(topic.title)}</strong>
        </a>
      `)
      .join("");
  }

  function renderChapterReferences(chapter) {
    if (!elements.chapterReferenceList) return;

    const references = chapter.references || [];

    elements.chapterReferenceList.innerHTML = references.map(reference => `
      <div class="en-chapter-reference">
        ${icon("book-open")}
        <div>
          <a href="#enReferences">
            ${escapeHTML(reference)}
          </a>
          <p>Reference listed for further academic consultation.</p>
        </div>
      </div>
    `).join("");
  }

  function selectChapter(index, options = {}) {
    if (!Number.isInteger(index) || index < 0 || index >= chapters.length) {
      return;
    }

    const chapter = chapters[index];

    currentChapterIndex = index;

    if (elements.lessonPlaceholder) {
      elements.lessonPlaceholder.hidden = true;
    }

    if (elements.lessonContent) {
      elements.lessonContent.hidden = false;
    }

    if (elements.lessonNumber) {
      elements.lessonNumber.textContent =
        `CHAPTER ${String(chapter.id).padStart(2, "0")}`;
    }

    if (elements.lessonTitle) {
      elements.lessonTitle.textContent = chapter.title;
    }

    if (elements.lessonDescription) {
      elements.lessonDescription.textContent = chapter.description;
    }

    if (elements.lessonBreadcrumb) {
      const part = academicParts.find(item => item.chapters.includes(chapter.id));

      elements.lessonBreadcrumb.textContent =
        `${part.number} / CHAPTER ${String(chapter.id).padStart(2, "0")}`;
    }

    if (elements.lessonPartLabel) {
      elements.lessonPartLabel.textContent =
        academicParts.find(item => item.chapters.includes(chapter.id)).title;
    }

    if (elements.lessonTopicCount) {
      elements.lessonTopicCount.textContent =
        `${chapter.topics.length} Academic Topics`;
    }

    if (elements.lessonReadingTime) {
      elements.lessonReadingTime.textContent = "Academic Reference";
    }

    if (elements.currentPart) {
      elements.currentPart.textContent =
        academicParts.find(item => item.chapters.includes(chapter.id)).number;
    }

    if (elements.lessonBody) {
      elements.lessonBody.innerHTML = renderChapterBody(chapter);
    }

    renderChapterTopicList(chapter);
    renderChapterReferences(chapter);
    renderModuleList();
    updateChapterControls();
    updateBookmarkButton();

    if (options.scroll !== false) {
      elements.lessonContent?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

    closeSidebar();
    refreshIcons();
  }

  function updateChapterControls() {
    if (elements.previousChapter) {
      elements.previousChapter.disabled = currentChapterIndex <= 0;
    }

    if (elements.nextChapter) {
      elements.nextChapter.disabled =
        currentChapterIndex >= chapters.length - 1;
    }

    const chapter = chapters[currentChapterIndex];

    if (chapter && elements.markComplete) {
      const completed = progressState.has(chapter.id);

      elements.markComplete.classList.toggle("is-complete", completed);

      elements.markComplete.innerHTML = completed
        ? `${icon("check-circle")}<span>Explored</span>`
        : `${icon("check-circle")}<span>Mark as Explored</span>`;
    }

    refreshIcons();
  }

  /* =======================================================
     05. PROGRESS TRACKING
  ======================================================= */

  function saveProgress() {
    storage.write(
      STORAGE_KEYS.progress,
      [...progressState]
    );
  }

  function updateProgress() {
    const total = chapters.length;
    const completed = progressState.size;
    const percentage = Math.round((completed / total) * 100);

    if (elements.progressPercentage) {
      elements.progressPercentage.textContent = `${percentage}%`;
    }

    if (elements.completedCount) {
      elements.completedCount.textContent = completed;
    }

    if (elements.progressBar) {
      elements.progressBar.style.width = `${percentage}%`;
    }

    if (elements.progressTrack) {
      elements.progressTrack.setAttribute("aria-valuenow", percentage);
    }

    if (elements.progressDescription) {
      elements.progressDescription.textContent =
        completed === 0
          ? "Begin exploring the academic chapters."
          : completed === total
            ? "All academic chapters have been marked as explored."
            : `${completed} of ${total} chapters marked as explored.`;
    }

    renderModuleList();
  }

  function toggleChapterComplete() {
    const chapter = chapters[currentChapterIndex];

    if (!chapter) return;

    if (progressState.has(chapter.id)) {
      progressState.delete(chapter.id);
    } else {
      progressState.add(chapter.id);
    }

    saveProgress();
    updateProgress();
    updateChapterControls();
  }

  function resetProgress() {
    const confirmed = window.confirm(
      "Reset all saved chapter exploration progress?"
    );

    if (!confirmed) return;

    progressState.clear();
    saveProgress();
    updateProgress();
    updateChapterControls();
  }

  /* =======================================================
     06. BOOKMARKS
  ======================================================= */

  function saveBookmarks() {
    storage.write(
      STORAGE_KEYS.bookmarks,
      [...bookmarkState]
    );
  }

  function updateBookmarkButton() {
    const chapter = chapters[currentChapterIndex];

    if (!chapter || !elements.bookmarkButton) return;

    const bookmarked = bookmarkState.has(chapter.id);

    elements.bookmarkButton.setAttribute(
      "aria-pressed",
      String(bookmarked)
    );

    elements.bookmarkButton.setAttribute(
      "aria-label",
      bookmarked ? "Remove chapter bookmark" : "Bookmark this chapter"
    );

    elements.bookmarkButton.innerHTML = bookmarked
      ? icon("bookmark-check")
      : icon("bookmark");

    refreshIcons();
  }

  function toggleBookmark() {
    const chapter = chapters[currentChapterIndex];

    if (!chapter) return;

    if (bookmarkState.has(chapter.id)) {
      bookmarkState.delete(chapter.id);
    } else {
      bookmarkState.add(chapter.id);
    }

    saveBookmarks();
    updateBookmarkButton();
    renderModuleList();
  }

  /* =======================================================
     07. SIDEBAR CONTROLS
  ======================================================= */

  function openSidebar() {
    elements.sidebar?.classList.add("is-open");
    elements.sidebarBackdrop?.classList.add("is-visible");

    elements.sidebarToggle?.setAttribute("aria-expanded", "true");

    document.body.classList.add("en-sidebar-open");
  }

  function closeSidebar() {
    elements.sidebar?.classList.remove("is-open");
    elements.sidebarBackdrop?.classList.remove("is-visible");

    elements.sidebarToggle?.setAttribute("aria-expanded", "false");

    document.body.classList.remove("en-sidebar-open");
  }

  /* =======================================================
     08. TECHNICAL SYSTEM LIBRARY
  ======================================================= */

  const systems = [
    {
      icon: "monitor",
      category: "CHART SYSTEM",
      title: "ECDIS",
      description:
        "Electronic Chart Display and Information System: chart information, route planning, route monitoring and navigational data presentation.",
      chapter: 2
    },
    {
      icon: "satellite",
      category: "POSITIONING",
      title: "GNSS",
      description:
        "Satellite-based positioning and timing systems, including position estimation, signal quality and integrity considerations.",
      chapter: 12
    },
    {
      icon: "radar",
      category: "TARGET DETECTION",
      title: "Marine Radar",
      description:
        "Electromagnetic target detection, range and bearing measurement, target presentation and navigational interpretation.",
      chapter: 15
    },
    {
      icon: "crosshair",
      category: "TARGET TRACKING",
      title: "ARPA",
      description:
        "Automatic Radar Plotting Aid concepts, target tracking, relative motion and collision-avoidance information.",
      chapter: 15
    },
    {
      icon: "radio-tower",
      category: "VESSEL IDENTIFICATION",
      title: "AIS",
      description:
        "Automatic Identification System data, vessel identity, dynamic information and the limitations of received target data.",
      chapter: 15
    },
    {
      icon: "compass",
      category: "HEADING REFERENCE",
      title: "Gyrocompass",
      description:
        "Gyroscopic heading reference, error sources, performance and heading data distribution.",
      chapter: 13
    },
    {
      icon: "waves",
      category: "SPEED MEASUREMENT",
      title: "Speed Log",
      description:
        "Water-referenced and ground-referenced speed measurement principles and operational interpretation.",
      chapter: 14
    },
    {
      icon: "audio-waveform",
      category: "DEPTH MEASUREMENT",
      title: "Echo Sounder",
      description:
        "Acoustic depth measurement, transducer principles, depth references and environmental influences.",
      chapter: 14
    },
    {
      icon: "network",
      category: "SYSTEM INTEGRATION",
      title: "Integrated Bridge Systems",
      description:
        "Sensor data exchange, information integration, display architecture and system dependencies.",
      chapter: 15
    }
  ];

  function renderSystems() {
    if (!elements.systemsGrid) return;

    elements.systemsGrid.innerHTML = systems.map(system => `
      <article class="en-system-card">

        <div class="en-system-card-top">
          <span class="en-system-icon">
            ${icon(system.icon)}
          </span>

          <span class="en-system-category">
            ${escapeHTML(system.category)}
          </span>
        </div>

        <h3>${escapeHTML(system.title)}</h3>

        <p>${escapeHTML(system.description)}</p>

        <button
          type="button"
          data-open-chapter="${system.chapter}"
        >
          Explore academic chapter
          ${icon("arrow-up-right")}
        </button>

      </article>
    `).join("");

    refreshIcons();
  }

  /* =======================================================
     09. DIAGRAMS AND TECHNICAL VISUALS
  ======================================================= */

  const diagrams = [
    {
      category: "POSITIONING",
      title: "Electronic Positioning Concept",
      description:
        "A conceptual representation of reference signals, a receiver and an estimated geographic position.",
      svg: `
        <svg viewBox="0 0 560 270" role="img" aria-label="Conceptual electronic positioning diagram">
          <defs>
            <linearGradient id="enD1" x1="0" x2="1">
              <stop offset="0%" stop-color="#9333EA"/>
              <stop offset="100%" stop-color="#38BDF8"/>
            </linearGradient>
          </defs>
          <g fill="none" stroke="#38BDF8" stroke-opacity=".65" stroke-width="1.5" stroke-dasharray="5 5">
            <path d="M105 55 L280 190"/>
            <path d="M280 45 L280 190"/>
            <path d="M455 55 L280 190"/>
          </g>
          <g fill="#C4B5FD" stroke="#9333EA" stroke-width="2">
            <circle cx="105" cy="55" r="12"/>
            <circle cx="280" cy="45" r="12"/>
            <circle cx="455" cy="55" r="12"/>
          </g>
          <circle cx="280" cy="190" r="17" fill="#9333EA" fill-opacity=".2" stroke="url(#enD1)" stroke-width="2"/>
          <circle cx="280" cy="190" r="5" fill="#F8FAFC"/>
          <g fill="#E7E8F2" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">
            <text x="105" y="30">Reference A</text>
            <text x="280" y="20">Reference B</text>
            <text x="455" y="30">Reference C</text>
            <text x="280" y="225">Receiver / Estimated Position</text>
          </g>
          <path d="M280 205 L280 244" stroke="#9333EA" stroke-width="1.5"/>
        </svg>
      `
    },
    {
      category: "DATA INTEGRATION",
      title: "Bridge Sensor Information Flow",
      description:
        "A simplified diagram of navigation sensors supplying data to processing and presentation systems.",
      svg: `
        <svg viewBox="0 0 560 300" role="img" aria-label="Bridge sensor data integration diagram">
          <g fill="#171832" stroke="#9333EA" stroke-width="1.5">
            <rect x="15" y="20" width="125" height="45" rx="8"/>
            <rect x="15" y="91" width="125" height="45" rx="8"/>
            <rect x="15" y="162" width="125" height="45" rx="8"/>
            <rect x="15" y="233" width="125" height="45" rx="8"/>
            <rect x="218" y="104" width="135" height="88" rx="12"/>
            <rect x="420" y="68" width="125" height="55" rx="8"/>
            <rect x="420" y="176" width="125" height="55" rx="8"/>
          </g>
          <g fill="none" stroke="#38BDF8" stroke-width="1.7">
            <path d="M140 42 H180 V125 H218"/>
            <path d="M140 113 H218"/>
            <path d="M140 184 H180 V170 H218"/>
            <path d="M140 255 H180 V190 H218"/>
            <path d="M353 125 H385 V95 H420"/>
            <path d="M353 170 H385 V203 H420"/>
          </g>
          <g fill="#F8FAFC" font-family="Inter, sans-serif" font-size="11" text-anchor="middle">
            <text x="77" y="47">GNSS</text>
            <text x="77" y="118">Gyro</text>
            <text x="77" y="189">Radar</text>
            <text x="77" y="260">AIS / Log</text>
            <text x="285" y="140">Processing</text>
            <text x="285" y="158">and Integration</text>
            <text x="482" y="91">ECDIS</text>
            <text x="482" y="199">Bridge Displays</text>
          </g>
        </svg>
      `
    },
    {
      category: "NAVIGATION GEOMETRY",
      title: "Heading, Course and Current",
      description:
        "A conceptual vector diagram showing that vessel heading and movement over the ground may differ.",
      svg: `
        <svg viewBox="0 0 560 300" role="img" aria-label="Heading and current vector diagram">
          <g stroke="#667085" stroke-width="1" stroke-dasharray="4 5">
            <path d="M280 25 V265"/>
            <path d="M70 150 H490"/>
          </g>
          <g fill="none" stroke-width="4" stroke-linecap="round">
            <path d="M280 230 L280 75" stroke="#C4B5FD"/>
            <path d="M280 230 L410 95" stroke="#38BDF8"/>
            <path d="M280 230 L410 230" stroke="#9333EA"/>
          </g>
          <g fill="#F8FAFC" font-family="Inter, sans-serif" font-size="12">
            <text x="291" y="70">Heading</text>
            <text x="415" y="91">COG</text>
            <text x="416" y="248">Current component</text>
          </g>
          <circle cx="280" cy="230" r="7" fill="#F8FAFC"/>
        </svg>
      `
    },
    {
      category: "DATA QUALITY",
      title: "Measurement Quality Concepts",
      description:
        "A conceptual comparison of accuracy, precision and measurement spread. The illustration is explanatory, not a calibration chart.",
      svg: `
        <svg viewBox="0 0 560 270" role="img" aria-label="Measurement quality illustration">
          <g fill="none" stroke="#667085" stroke-width="1">
            <circle cx="105" cy="125" r="75"/>
            <circle cx="280" cy="125" r="75"/>
            <circle cx="455" cy="125" r="75"/>
          </g>
          <g fill="#38BDF8">
            <circle cx="105" cy="125" r="4"/>
            <circle cx="280" cy="125" r="4"/>
            <circle cx="455" cy="125" r="4"/>
          </g>
          <g fill="#C4B5FD">
            <circle cx="93" cy="111" r="4"/><circle cx="117" cy="138" r="4"/><circle cx="100" cy="139" r="4"/>
            <circle cx="274" cy="119" r="4"/><circle cx="284" cy="129" r="4"/><circle cx="280" cy="123" r="4"/>
            <circle cx="410" cy="89" r="4"/><circle cx="475" cy="157" r="4"/><circle cx="441" cy="105" r="4"/>
          </g>
          <g fill="#E7E8F2" font-family="Inter, sans-serif" font-size="12" text-anchor="middle">
            <text x="105" y="225">Accuracy</text>
            <text x="280" y="225">Precision</text>
            <text x="455" y="225">Variation</text>
          </g>
        </svg>
      `
    }
  ];

  function renderDiagrams() {
    if (!elements.diagramContainer) return;

    elements.diagramContainer.innerHTML = diagrams.map(diagram => `
      <article class="en-diagram-card">

        <div class="en-diagram-card-visual">
          ${diagram.svg}
        </div>

        <div class="en-diagram-card-content">
          <span>${escapeHTML(diagram.category)}</span>
          <h3>${escapeHTML(diagram.title)}</h3>
          <p>${escapeHTML(diagram.description)}</p>
        </div>

      </article>
    `).join("");
  }

  /* =======================================================
     10. EDUCATIONAL CALCULATORS
  ======================================================= */

  const calculators = [
    {
      id: "eta",
      icon: "clock",
      title: "Estimated Time of Arrival",
      subtitle: "Distance and speed relationship",
      fields: [
        {
          name: "distance",
          label: "Distance (nautical miles)",
          placeholder: "Enter distance",
          min: "0.01"
        },
        {
          name: "speed",
          label: "Speed (knots)",
          placeholder: "Enter speed",
          min: "0.01"
        }
      ],
      button: "Calculate ETA",
      resultLabel: "Estimated travel time",
      calculate(values) {
        const distance = Number(values.distance);
        const speed = Number(values.speed);

        if (!(distance > 0) || !(speed > 0)) {
          throw new Error("Enter positive distance and speed values.");
        }

        const hours = distance / speed;
        const wholeHours = Math.floor(hours);
        const minutes = Math.round((hours - wholeHours) * 60);

        return `${wholeHours} h ${minutes} min`;
      }
    },
    {
      id: "distance",
      icon: "route",
      title: "Distance Calculation",
      subtitle: "Speed multiplied by elapsed time",
      fields: [
        {
          name: "speed",
          label: "Speed (knots)",
          placeholder: "Enter speed",
          min: "0.01"
        },
        {
          name: "hours",
          label: "Time (hours)",
          placeholder: "Enter time",
          min: "0.01"
        }
      ],
      button: "Calculate Distance",
      resultLabel: "Distance travelled",
      calculate(values) {
        const speed = Number(values.speed);
        const hours = Number(values.hours);

        if (!(speed > 0) || !(hours > 0)) {
          throw new Error("Enter positive speed and time values.");
        }

        return `${(speed * hours).toFixed(2)} nautical miles`;
      }
    },
    {
      id: "set-drift",
      icon: "waves",
      title: "Set and Drift Vector",
      subtitle: "Simplified current vector calculation",
      fields: [
        {
          name: "heading",
          label: "Vessel course through water (°)",
          placeholder: "0–359",
          min: "0",
          max: "359"
        },
        {
          name: "speed",
          label: "Vessel speed through water (knots)",
          placeholder: "Enter speed",
          min: "0"
        },
        {
          name: "set",
          label: "Current set (° true)",
          placeholder: "0–359",
          min: "0",
          max: "359"
        },
        {
          name: "drift",
          label: "Current drift (knots)",
          placeholder: "Enter drift",
          min: "0"
        }
      ],
      button: "Calculate Ground Vector",
      resultLabel: "Estimated COG and SOG",
      calculate(values) {
        const heading = Number(values.heading);
        const speed = Number(values.speed);
        const set = Number(values.set);
        const drift = Number(values.drift);

        if (
          !Number.isFinite(heading) ||
          !Number.isFinite(set) ||
          !(speed >= 0) ||
          !(drift >= 0) ||
          heading < 0 ||
          heading >= 360 ||
          set < 0 ||
          set >= 360
        ) {
          throw new Error("Check angles and non-negative speed values.");
        }

        const toRadians = angle => angle * Math.PI / 180;

        const east =
          speed * Math.sin(toRadians(heading)) +
          drift * Math.sin(toRadians(set));

        const north =
          speed * Math.cos(toRadians(heading)) +
          drift * Math.cos(toRadians(set));

        const sog = Math.sqrt(east ** 2 + north ** 2);

        let cog = Math.atan2(east, north) * 180 / Math.PI;
        cog = (cog + 360) % 360;

        return `COG ${cog.toFixed(1)}° T · SOG ${sog.toFixed(2)} kn`;
      }
    },
    {
      id: "cross-track",
      icon: "move-horizontal",
      title: "Cross-Track Distance",
      subtitle: "Approximate lateral deviation from a planned track",
      fields: [
        {
          name: "distance",
          label: "Along-track distance (NM)",
          placeholder: "Enter along-track distance",
          min: "0"
        },
        {
          name: "angle",
          label: "Angular difference (degrees)",
          placeholder: "Enter angular difference",
          min: "-89",
          max: "89"
        }
      ],
      button: "Calculate Cross-Track",
      resultLabel: "Approximate lateral displacement",
      calculate(values) {
        const distance = Number(values.distance);
        const angle = Number(values.angle);

        if (
          !(distance >= 0) ||
          !Number.isFinite(angle) ||
          Math.abs(angle) >= 90
        ) {
          throw new Error("Enter valid distance and angle values.");
        }

        const crossTrack = distance * Math.sin(angle * Math.PI / 180);

        return `${Math.abs(crossTrack).toFixed(3)} NM (${crossTrack < 0 ? "Port" : "Starboard"} by sign convention)`;
      }
    }
  ];

  function renderCalculators() {
    if (!elements.calculatorGrid) return;

    elements.calculatorGrid.innerHTML = calculators.map(calculator => {
      const fields = calculator.fields.map(field => `
        <div class="en-calculator-field">
          <label for="en-${calculator.id}-${field.name}">
            ${escapeHTML(field.label)}
          </label>

          <input
            id="en-${calculator.id}-${field.name}"
            name="${escapeHTML(field.name)}"
            type="number"
            step="any"
            min="${field.min ?? ""}"
            max="${field.max ?? ""}"
            placeholder="${escapeHTML(field.placeholder)}"
            required
          >
        </div>
      `).join("");

      return `
        <article class="en-calculator-card">

          <div class="en-calculator-header">

            <span class="en-calculator-header-icon">
              ${icon(calculator.icon)}
            </span>

            <div>
              <h3>${escapeHTML(calculator.title)}</h3>
              <p>${escapeHTML(calculator.subtitle)}</p>
            </div>

          </div>

          <form
            class="en-calculator-form"
            data-calculator="${calculator.id}"
          >

            ${fields}

            <button type="submit" class="en-calculator-submit">
              ${escapeHTML(calculator.button)}
            </button>

          </form>

          <div
            class="en-calculator-result"
            id="en-result-${calculator.id}"
            aria-live="polite"
          >
            <span>${escapeHTML(calculator.resultLabel)}</span>
            <strong>Awaiting calculation</strong>
          </div>

        </article>
      `;
    }).join("");

    refreshIcons();
  }

  function handleCalculatorSubmit(event) {
    const form = event.target.closest("[data-calculator]");

    if (!form) return;

    event.preventDefault();

    const calculator = calculators.find(
      item => item.id === form.dataset.calculator
    );

    if (!calculator) return;

    const values = Object.fromEntries(
      new FormData(form).entries()
    );

    const resultElement = $(`#en-result-${calculator.id}`);

    if (!resultElement) return;

    const resultText = $("strong", resultElement);

    try {
      const result = calculator.calculate(values);
      resultText.textContent = result;
      resultElement.dataset.status = "success";
    } catch (error) {
      resultText.textContent = error.message;
      resultElement.dataset.status = "error";
    }
  }

  /* =======================================================
     11. ADVANCED MARITIME CASE STUDIES
  ======================================================= */

  const caseStudies = [
    {
      icon: "satellite",
      category: "POSITION INTEGRITY",
      title: "GNSS Position Disagreement",
      description:
        "Analyze a situation in which the displayed electronic position differs from independent navigational observations.",
      investigation: [
        "Identify the position source and receiver status.",
        "Check the availability and quality of independent observations.",
        "Consider datum, configuration and sensor-input issues.",
        "Assess environmental interference and possible signal anomalies.",
        "Apply the vessel's approved procedures and maintain safe navigation."
      ]
    },
    {
      icon: "map",
      category: "CHART MANAGEMENT",
      title: "ENC Update and Route Review",
      description:
        "Examine how incomplete or outdated chart information may affect route assessment and navigational awareness.",
      investigation: [
        "Establish the chart edition and update status.",
        "Check cell coverage and relevant chart information.",
        "Identify any missing or rejected updates.",
        "Review the route against the currently available official information.",
        "Follow the applicable chart-management procedures."
      ]
    },
    {
      icon: "radar",
      category: "SENSOR INTEGRATION",
      title: "Radar Overlay Misalignment",
      description:
        "Investigate a mismatch between radar information and charted geographic features.",
      investigation: [
        "Check radar and chart display configuration.",
        "Verify position and heading inputs.",
        "Consider timing, alignment and antenna reference offsets.",
        "Compare the display with independent observations.",
        "Avoid relying on a misleading overlay until the discrepancy is understood."
      ]
    },
    {
      icon: "route",
      category: "PASSAGE PLANNING",
      title: "Route Safety Assessment",
      description:
        "Analyze the limitations of route checking and the importance of human review of planned tracks.",
      investigation: [
        "Review the intended route and waypoint geometry.",
        "Check chart availability and relevant navigational information.",
        "Assess safety settings and their assumptions.",
        "Consider environmental and operational restrictions.",
        "Complete the required independent route review."
      ]
    },
    {
      icon: "shield-alert",
      category: "CYBERSECURITY",
      title: "Suspected Navigation Data Manipulation",
      description:
        "Explore the operational implications of suspected interference with navigation information.",
      investigation: [
        "Recognize inconsistencies and unusual system behaviour.",
        "Preserve relevant observations and system status information.",
        "Use independent information sources as appropriate.",
        "Follow the vessel's cyber incident and safety procedures.",
        "Do not assume that a displayed position or identity is authentic solely because it appears on screen."
      ]
    },
    {
      icon: "power",
      category: "SYSTEM RELIABILITY",
      title: "Loss of a Navigation Sensor",
      description:
        "Consider how a bridge team should understand and manage degraded navigation information after a sensor failure.",
      investigation: [
        "Identify the failed sensor and affected information.",
        "Determine whether other systems share the same data source.",
        "Assess the available independent alternatives.",
        "Follow the approved equipment and vessel procedures.",
        "Reassess the vessel's navigational risk and operating condition."
      ]
    }
  ];

  function renderCaseStudies() {
    if (!elements.caseGrid) return;

    elements.caseGrid.innerHTML = caseStudies.map((study, index) => `
      <article class="en-case-card">

        <div class="en-case-visual">
          ${icon(study.icon)}
        </div>

        <div class="en-case-content">

          <span class="en-case-category">
            ${escapeHTML(study.category)}
          </span>

          <h3>${escapeHTML(study.title)}</h3>

          <p>${escapeHTML(study.description)}</p>

          <details class="en-case-details">
            <summary class="en-case-open">
              Explore scenario analysis
              ${icon("chevron-down")}
            </summary>

            <div class="en-case-investigation">
              <strong>Investigation Framework</strong>
              <ol>
                ${study.investigation.map(item =>
                  `<li>${escapeHTML(item)}</li>`
                ).join("")}
              </ol>
            </div>
          </details>

        </div>

      </article>
    `).join("");
  }

  /* =======================================================
     12. EXTERNAL LEARNING PLATFORMS
  ======================================================= */

  const platforms = [
    {
      icon: "globe",
      title: "International Maritime Organization",
      type: "INTERNATIONAL MARITIME ORGANIZATION",
      description:
        "International maritime regulations, conventions, resolutions and selected learning resources.",
      url: "https://www.imo.org/"
    },
    {
      icon: "graduation-cap",
      title: "World Maritime University",
      type: "MARITIME HIGHER EDUCATION",
      description:
        "Postgraduate maritime education, research and professional development.",
      url: "https://www.wmu.se/"
    },
    {
      icon: "ship",
      title: "Mintra",
      type: "MARITIME TRAINING PROVIDER",
      description:
        "Maritime and offshore training services and digital learning solutions.",
      url: "https://www.mintra.com/"
    },
    {
      icon: "building-2",
      title: "DNV",
      type: "MARITIME AND TECHNICAL TRAINING",
      description:
        "Maritime industry knowledge, technical services, training and professional resources.",
      url: "https://www.dnv.com/"
    },
    {
      icon: "anchor",
      title: "Nautical Institute",
      type: "MARITIME PROFESSIONAL ORGANIZATION",
      description:
        "Professional maritime publications, guidance and development resources.",
      url: "https://www.nautinst.org/"
    },
    {
      icon: "map",
      title: "International Hydrographic Organization",
      type: "HYDROGRAPHIC STANDARDS",
      description:
        "Hydrographic standards, chart specifications and authoritative publications.",
      url: "https://iho.int/"
    }
  ];

  function renderPlatforms() {
    if (!elements.platformGrid) return;

    elements.platformGrid.innerHTML = platforms.map(platform => `
      <article class="en-platform-card">

        <div class="en-platform-card-header">

          <span class="en-platform-logo">
            ${icon(platform.icon)}
          </span>

          <div>
            <h3>${escapeHTML(platform.title)}</h3>
            <span class="en-platform-type">
              ${escapeHTML(platform.type)}
            </span>
          </div>

        </div>

        <p>${escapeHTML(platform.description)}</p>

        <a
          href="${escapeHTML(platform.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit official website
          ${icon("external-link")}
        </a>

      </article>
    `).join("");

    refreshIcons();
  }

  /* =======================================================
     13. GENERAL ACADEMIC REFERENCES
  ======================================================= */

  const references = [
    {
      icon: "globe",
      title: "International Maritime Organization",
      description:
        "International maritime conventions, resolutions, safety requirements and ECDIS-related performance standards.",
      url: "https://www.imo.org/"
    },
    {
      icon: "map",
      title: "International Hydrographic Organization",
      description:
        "Hydrographic standards, electronic chart specifications, data models and chart presentation publications.",
      url: "https://iho.int/"
    },
    {
      icon: "radio-tower",
      title: "International Association of Marine Aids to Navigation and Lighthouse Authorities",
      description:
        "Maritime aids to navigation, radio navigation and related technical guidance.",
      url: "https://www.iala.int/"
    },
    {
      icon: "satellite",
      title: "GPS.gov",
      description:
        "Official information about the Global Positioning System, its operation and performance.",
      url: "https://www.gps.gov/"
    },
    {
      icon: "navigation",
      title: "International GNSS Service",
      description:
        "Scientific GNSS products, precise positioning resources and geodetic information.",
      url: "https://igs.org/"
    },
    {
      icon: "book-open",
      title: "The American Practical Navigator",
      description:
        "A recognized navigational reference covering piloting, navigation principles and maritime practice.",
      url: "https://msi.nga.mil/Publications/APN"
    }
  ];

  function renderReferences() {
    if (!elements.referenceGrid) return;

    elements.referenceGrid.innerHTML = references.map(reference => `
      <article class="en-reference-card">

        <span class="en-reference-card-icon">
          ${icon(reference.icon)}
        </span>

        <h3>${escapeHTML(reference.title)}</h3>

        <p>${escapeHTML(reference.description)}</p>

        <a
          href="${escapeHTML(reference.url)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open official source
          ${icon("external-link")}
        </a>

      </article>
    `).join("");

    refreshIcons();
  }

  /* =======================================================
     14. ASSESSMENT — 20 QUESTIONS
  ======================================================= */

  const quizQuestions = [
    {
      category: "NAVIGATION FUNDAMENTALS",
      difficulty: "FOUNDATIONAL",
      question:
        "Which statement best describes the difference between heading and Course Over Ground (COG)?",
      options: [
        "Heading is the vessel's bow direction; COG is its direction of movement over the ground.",
        "Heading and COG always have the same value.",
        "COG is measured only by the magnetic compass.",
        "Heading describes speed while COG describes distance."
      ],
      answer: 0,
      explanation:
        "Heading describes vessel orientation. COG describes the direction of actual movement over the Earth's surface. Current, wind and other influences may cause the two to differ."
    },
    {
      category: "NAVIGATION FUNDAMENTALS",
      difficulty: "FOUNDATIONAL",
      question:
        "What does Speed Over Ground (SOG) represent?",
      options: [
        "The vessel's speed relative to the surrounding water only.",
        "The rate of the vessel's movement over the Earth's surface.",
        "The speed of the main engine.",
        "The speed of current alone."
      ],
      answer: 1,
      explanation:
        "SOG is the vessel's speed over the ground. It is different from speed through water, which describes motion relative to the surrounding water."
    },
    {
      category: "ELECTRONIC CHARTS",
      difficulty: "INTERMEDIATE",
      question:
        "What is the primary distinction between an ENC and a raster chart?",
      options: [
        "An ENC is a vector dataset containing chart objects and attributes, while a raster chart is image-based.",
        "An ENC is always a scanned paper chart.",
        "A raster chart contains no geographic information.",
        "An ENC cannot be updated."
      ],
      answer: 0,
      explanation:
        "ENC data is structured as geographic objects with attributes. Raster charts represent chart information as image data. Their display and information-handling characteristics differ."
    },
    {
      category: "ECDIS",
      difficulty: "INTERMEDIATE",
      question:
        "What does SENC refer to in the ECDIS context?",
      options: [
        "A satellite navigation constellation.",
        "The System Electronic Navigational Chart database used by the ECDIS.",
        "A radar target tracking mode.",
        "A magnetic compass correction."
      ],
      answer: 1,
      explanation:
        "SENC refers to the system electronic navigational chart database produced or used within the ECDIS environment according to the applicable standards and implementation."
    },
    {
      category: "CHART DATUMS",
      difficulty: "INTERMEDIATE",
      question:
        "Why is a chart datum important when interpreting geographic positions?",
      options: [
        "It determines the vessel's engine speed.",
        "It defines a reference framework for geographic coordinates.",
        "It replaces the need for longitude.",
        "It measures radar range."
      ],
      answer: 1,
      explanation:
        "A datum defines the reference framework to which geographic coordinates relate. Incompatible reference systems can produce apparent positional differences."
    },
    {
      category: "NAVIGATION MEASUREMENTS",
      difficulty: "FOUNDATIONAL",
      question:
        "Which statement correctly describes measurement accuracy?",
      options: [
        "The number of decimal places displayed.",
        "The closeness of a measurement to an accepted reference or true value.",
        "The frequency at which a screen refreshes.",
        "The size of a chart symbol."
      ],
      answer: 1,
      explanation:
        "Accuracy concerns closeness to the reference value. A display can show many digits without the underlying measurement being highly accurate."
    },
    {
      category: "NAVIGATION MEASUREMENTS",
      difficulty: "INTERMEDIATE",
      question:
        "What is measurement precision most closely associated with?",
      options: [
        "Consistency or repeatability of measurements.",
        "The vessel's geographic datum.",
        "The chart's colour palette.",
        "The number of navigation sensors."
      ],
      answer: 0,
      explanation:
        "Precision concerns the consistency of repeated measurements. It is distinct from accuracy: measurements may be precise but biased."
    },
    {
      category: "POSITIONING",
      difficulty: "INTERMEDIATE",
      question:
        "What is the basic purpose of GNSS satellite ranging?",
      options: [
        "To measure the vessel's hull thickness.",
        "To estimate receiver position using signal timing and satellite information.",
        "To determine cargo weight.",
        "To calculate water depth directly."
      ],
      answer: 1,
      explanation:
        "GNSS receivers use satellite signals and timing measurements to estimate position and receiver clock offset. Solution quality depends on geometry, signal conditions and processing."
    },
    {
      category: "SENSOR INTEGRATION",
      difficulty: "INTERMEDIATE",
      question:
        "Why should the navigator understand the source of data shown on an integrated bridge display?",
      options: [
        "All sensors measure the same physical quantity.",
        "The display removes every possible sensor error.",
        "Different sensors measure different quantities and have different limitations.",
        "The source of data has no effect on interpretation."
      ],
      answer: 2,
      explanation:
        "Position, heading, speed, depth and target information originate from different measurement systems. Their sources, references and limitations must be understood."
    },
    {
      category: "NAVIGATION ERRORS",
      difficulty: "INTERMEDIATE",
      question:
        "Which is an example of a systematic measurement error?",
      options: [
        "A consistent bias caused by an instrument calibration problem.",
        "An unpredictable variation in every observation.",
        "A random change in weather.",
        "A correctly measured position."
      ],
      answer: 0,
      explanation:
        "A systematic error introduces a consistent bias under defined conditions. Random errors vary unpredictably."
    },
    {
      category: "VECTOR NAVIGATION",
      difficulty: "ADVANCED",
      question:
        "A vessel's heading is north, but a current sets it east. What may happen to its COG?",
      options: [
        "It must remain exactly north.",
        "It may shift east of north.",
        "It becomes equal to the current set in all cases.",
        "It cannot be calculated."
      ],
      answer: 1,
      explanation:
        "The ground-velocity vector combines vessel motion through the water with current motion. An eastward current component can shift COG east of the heading direction."
    },
    {
      category: "ECDIS OPERATION",
      difficulty: "ADVANCED",
      question:
        "What is a key reason for checking ENC update status?",
      options: [
        "To change the vessel's heading automatically.",
        "To ensure chart information reflects the available official updates.",
        "To increase the GNSS satellite count.",
        "To remove all navigational hazards."
      ],
      answer: 1,
      explanation:
        "Chart update status is important because outdated or incomplete chart information can affect the navigator's understanding of navigational conditions."
    },
    {
      category: "ECDIS DISPLAY",
      difficulty: "INTERMEDIATE",
      question:
        "Does a more detailed display scale automatically mean the underlying chart data is more accurate?",
      options: [
        "Yes, always.",
        "No. Display scale and source-data quality are different concepts.",
        "Only when radar is active.",
        "Only when the vessel is stationary."
      ],
      answer: 1,
      explanation:
        "Display scale does not create additional source information or improve the underlying survey quality. Over-scaling and compilation-scale limitations must be understood."
    },
    {
      category: "ROUTE PLANNING",
      difficulty: "ADVANCED",
      question:
        "Why should automated route checking not replace human review?",
      options: [
        "Because route checking has no technical function.",
        "Because automated checks may not capture every operational, environmental or contextual restriction.",
        "Because electronic charts cannot display routes.",
        "Because waypoints cannot be edited."
      ],
      answer: 1,
      explanation:
        "Automated route checks depend on chart data, configuration and defined rules. They do not replace comprehensive passage planning and professional assessment."
    },
    {
      category: "SAFETY SETTINGS",
      difficulty: "ADVANCED",
      question:
        "What is an important limitation of a safety contour setting?",
      options: [
        "It guarantees that every route is safe.",
        "It replaces under-keel clearance assessment.",
        "It depends on charted information and appropriate configuration and does not independently guarantee safe navigation.",
        "It removes the need for tide information."
      ],
      answer: 2,
      explanation:
        "Safety settings are aids to interpretation and route monitoring. They depend on correct inputs, chart information and operational assumptions. They do not guarantee safety by themselves."
    },
    {
      category: "RADAR INTEGRATION",
      difficulty: "ADVANCED",
      question:
        "What can cause radar overlay misalignment on an electronic chart?",
      options: [
        "Only the colour of the display.",
        "Position, heading, alignment, timing or configuration errors.",
        "The number of chart labels.",
        "The vessel's name."
      ],
      answer: 1,
      explanation:
        "Radar overlay depends on multiple inputs and alignment parameters. Inconsistent sensor data, timing or configuration can produce apparent misalignment."
    },
    {
      category: "AIS",
      difficulty: "INTERMEDIATE",
      question:
        "Why should AIS information not be treated as a complete substitute for radar observation?",
      options: [
        "AIS never transmits vessel identity.",
        "AIS data may be unavailable, delayed, incorrect or incomplete and does not replace independent observation.",
        "Radar cannot detect vessels.",
        "AIS measures water depth."
      ],
      answer: 1,
      explanation:
        "AIS is a valuable information source but depends on transmitted and received data. It may be absent or erroneous and should be interpreted alongside other available information."
    },
    {
      category: "HUMAN FACTORS",
      difficulty: "ADVANCED",
      question:
        "What is automation over-reliance in navigation?",
      options: [
        "A condition in which the operator depends excessively on automated information and may fail to recognize its limitations.",
        "The correct use of independent checks.",
        "The routine maintenance of sensors.",
        "The use of paper charts."
      ],
      answer: 0,
      explanation:
        "Automation over-reliance can reduce active monitoring and critical evaluation. The navigator must maintain situational awareness and understand system limitations."
    },
    {
      category: "CYBERSECURITY",
      difficulty: "ADVANCED",
      question:
        "What is a possible consequence of GNSS spoofing?",
      options: [
        "The receiver may calculate or present a misleading position.",
        "The vessel's draft automatically decreases.",
        "The radar antenna stops rotating in every case.",
        "The magnetic compass becomes calibrated."
      ],
      answer: 0,
      explanation:
        "Spoofing involves deceptive signals that may cause a receiver to produce misleading information. Independent verification and approved cyber and navigational procedures are important."
    },
    {
      category: "SYSTEM RELIABILITY",
      difficulty: "ADVANCED",
      question:
        "Why does having two displays not always guarantee independent redundancy?",
      options: [
        "Displays cannot be connected to sensors.",
        "Both displays may depend on the same power supply, sensor or data network.",
        "Two displays always use different GNSS constellations.",
        "Redundancy is unrelated to system architecture."
      ],
      answer: 1,
      explanation:
        "Redundancy depends on independence of the relevant components and dependencies. Shared sensors, power or networks can create common-mode failure."
    }
  ];

  /* =======================================================
     15. QUIZ ENGINE
  ======================================================= */

  function createQuizState() {
    return {
      index: 0,
      answers: Array(quizQuestions.length).fill(null),
      submitted: false
    };
  }

  function startQuiz() {
    quizState = createQuizState();

    elements.quizIntro.hidden = true;
    elements.quizResult.hidden = true;
    elements.quizContent.hidden = false;

    renderQuizQuestion();

    elements.quizContent.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    refreshIcons();
  }

  function renderQuizQuestion() {
    if (!quizState) return;

    const index = quizState.index;
    const question = quizQuestions[index];
    const selectedAnswer = quizState.answers[index];

    const answeredCount = quizState.answers.filter(
      answer => answer !== null
    ).length;

    const percentage = Math.round(
      ((index + 1) / quizQuestions.length) * 100
    );

    elements.quizQuestionCounter.textContent =
      `QUESTION ${String(index + 1).padStart(2, "0")} / ${quizQuestions.length}`;

    elements.quizQuestionCategory.textContent = question.category;
    elements.quizQuestionDifficulty.textContent = question.difficulty;
    elements.quizQuestion.textContent = question.question;

    elements.quizProgressPercentage.textContent = `${percentage}%`;
    elements.quizProgressBar.style.width = `${percentage}%`;
    elements.quizProgressTrack.setAttribute("aria-valuenow", percentage);

    elements.quizOptions.innerHTML = question.options.map((option, optionIndex) => {
      const letters = ["A", "B", "C", "D"];
      const selected = selectedAnswer === optionIndex;

      return `
        <button
          type="button"
          class="en-quiz-option ${selected ? "selected" : ""}"
          data-option-index="${optionIndex}"
          aria-pressed="${selected}"
          ${quizState.submitted ? "disabled" : ""}
        >
          <span class="en-quiz-option-letter">
            ${letters[optionIndex]}
          </span>

          <span class="en-quiz-option-text">
            ${escapeHTML(option)}
          </span>
        </button>
      `;
    }).join("");

    elements.quizFeedback.hidden = true;
    elements.quizFeedback.className = "en-quiz-feedback";
    elements.quizFeedback.innerHTML = "";

    if (selectedAnswer !== null) {
      renderQuizFeedback(question, selectedAnswer);
    }

    elements.quizPrevious.disabled = index === 0;

    const isLast = index === quizQuestions.length - 1;

    elements.quizNext.hidden = isLast;
    elements.quizSubmit.hidden = !isLast;

    elements.quizNext.disabled = selectedAnswer === null;

    elements.quizSubmit.disabled =
      answeredCount !== quizQuestions.length;

    refreshIcons();
  }

  function renderQuizFeedback(question, selectedAnswer) {
    const correct = selectedAnswer === question.answer;

    elements.quizFeedback.hidden = false;
    elements.quizFeedback.className =
      `en-quiz-feedback ${correct ? "is-correct" : "is-incorrect"}`;

    elements.quizFeedback.innerHTML = `
      <strong>
        ${correct ? "Correct Answer" : "Not Quite — Review the Explanation"}
      </strong>

      <p>
        ${escapeHTML(question.explanation)}
      </p>

      ${!correct ? `
        <p>
          <strong>Correct answer:</strong>
          ${escapeHTML(question.options[question.answer])}
        </p>
      ` : ""}
    `;
  }

  function chooseQuizAnswer(optionIndex) {
    if (!quizState || quizState.submitted) return;

    const question = quizQuestions[quizState.index];

    if (
      !Number.isInteger(optionIndex) ||
      optionIndex < 0 ||
      optionIndex >= question.options.length
    ) {
      return;
    }

    quizState.answers[quizState.index] = optionIndex;

    renderQuizQuestion();
  }

  function moveQuizQuestion(direction) {
    if (!quizState) return;

    const nextIndex = quizState.index + direction;

    if (nextIndex < 0 || nextIndex >= quizQuestions.length) {
      return;
    }

    quizState.index = nextIndex;
    renderQuizQuestion();
  }

  function submitQuiz() {
    if (!quizState) return;

    const unanswered = quizState.answers.some(
      answer => answer === null
    );

    if (unanswered) {
      window.alert("Please answer all questions before submitting.");
      return;
    }

    quizState.submitted = true;

    const correctCount = quizQuestions.reduce(
      (total, question, index) =>
        total + (quizState.answers[index] === question.answer ? 1 : 0),
      0
    );

    const percentage = Math.round(
      (correctCount / quizQuestions.length) * 100
    );

    showQuizResult(correctCount, percentage);
  }

  function showQuizResult(correctCount, percentage) {
    elements.quizContent.hidden = true;
    elements.quizIntro.hidden = true;
    elements.quizResult.hidden = false;

    elements.quizScore.textContent = `${percentage}%`;

    elements.quizScoreDetails.textContent =
      `${correctCount} / ${quizQuestions.length} Correct Answers`;

    let title = "Keep Developing Your Knowledge";
    let summary =
      "Review the explanations and revisit the relevant academic chapters to strengthen your understanding.";

    if (percentage >= 90) {
      title = "Excellent Academic Performance";
      summary =
        "You demonstrated a strong understanding of the assessed electronic navigation concepts. Continue with advanced technical study and independent reference reading.";
    } else if (percentage >= 75) {
      title = "Strong Understanding";
      summary =
        "Your result indicates a good grasp of the assessed concepts. Review the questions you missed to improve technical precision.";
    } else if (percentage >= 60) {
      title = "Developing Understanding";
      summary =
        "You have established a foundation, but some concepts require further study. Revisit the relevant topics and explanations.";
    }

    elements.quizResultTitle.textContent = title;
    elements.quizResultSummary.textContent = summary;

    elements.quizReviewList.innerHTML = quizQuestions.map((question, index) => {
      const selected = quizState.answers[index];
      const correct = selected === question.answer;

      return `
        <article class="en-review-item">

          <h5>
            ${String(index + 1).padStart(2, "0")}.
            ${escapeHTML(question.question)}
          </h5>

          <p class="${correct ? "en-review-correct" : "en-review-wrong"}">
            ${correct ? "Correct" : "Incorrect"}
          </p>

          <p>
            <strong>Your answer:</strong>
            ${escapeHTML(question.options[selected])}
          </p>

          <p>
            <strong>Correct answer:</strong>
            ${escapeHTML(question.options[question.answer])}
          </p>

          <p>
            <strong>Explanation:</strong>
            ${escapeHTML(question.explanation)}
          </p>

        </article>
      `;
    }).join("");

    elements.quizResult.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    refreshIcons();
  }

  function restartQuiz() {
    quizState = null;

    elements.quizResult.hidden = true;
    elements.quizContent.hidden = true;
    elements.quizIntro.hidden = false;

    elements.quizIntro.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  /* =======================================================
     16. READING TOOLS
  ======================================================= */

  function updateLessonFontSize() {
    if (!elements.lessonBody) return;

    elements.lessonBody.style.fontSize = `${currentFontSize}em`;
  }

  function changeFontSize(direction) {
    currentFontSize = Math.max(
      0.85,
      Math.min(1.2, currentFontSize + direction * 0.05)
    );

    updateLessonFontSize();
  }

  /* =======================================================
     17. MOBILE NAVIGATION
  ======================================================= */

  function toggleMobileMenu() {
    const isOpen = elements.mobileMenu.classList.toggle("is-open");

    elements.mobileMenuButton.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    elements.mobileMenuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    elements.mobileMenuButton.innerHTML = isOpen
      ? icon("x")
      : icon("menu");

    refreshIcons();
  }

  /* =======================================================
     18. EVENT DELEGATION
  ======================================================= */

  function bindEvents() {

    elements.moduleList?.addEventListener("click", event => {
      const button = event.target.closest("[data-chapter-index]");

      if (!button) return;

      const index = Number(button.dataset.chapterIndex);

      selectChapter(index);
    });

    elements.lessonBody?.addEventListener("click", event => {
      const anchor = event.target.closest('a[href^="#topic-"]');

      if (!anchor) return;

      const target = $(anchor.getAttribute("href"));

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });

    elements.systemsGrid?.addEventListener("click", event => {
      const button = event.target.closest("[data-open-chapter]");

      if (!button) return;

      const chapterId = Number(button.dataset.openChapter);
      const index = chapters.findIndex(chapter => chapter.id === chapterId);

      if (index !== -1) {
        selectChapter(index);

        $("#enLearningCenter")?.scrollIntoView({
          behavior: "smooth"
        });
      }
    });

    elements.startExploring?.addEventListener("click", () => {
      selectChapter(0);
    });

    elements.previousChapter?.addEventListener("click", () => {
      selectChapter(currentChapterIndex - 1);
    });

    elements.nextChapter?.addEventListener("click", () => {
      selectChapter(currentChapterIndex + 1);
    });

    elements.markComplete?.addEventListener("click", toggleChapterComplete);

    elements.bookmarkButton?.addEventListener("click", toggleBookmark);

    elements.progressReset?.addEventListener("click", resetProgress);

    elements.sidebarToggle?.addEventListener("click", openSidebar);
    elements.sidebarClose?.addEventListener("click", closeSidebar);
    elements.sidebarBackdrop?.addEventListener("click", closeSidebar);

    elements.mobileMenuButton?.addEventListener("click", toggleMobileMenu);

    elements.mobileMenu?.addEventListener("click", event => {
      if (event.target.closest("a")) {
        elements.mobileMenu.classList.remove("is-open");
        elements.mobileMenuButton.setAttribute("aria-expanded", "false");
        elements.mobileMenuButton.innerHTML = icon("menu");
        refreshIcons();
      }
    });

    elements.fontDecrease?.addEventListener("click", () => {
      changeFontSize(-1);
    });

    elements.fontIncrease?.addEventListener("click", () => {
      changeFontSize(1);
    });

    elements.calculatorGrid?.addEventListener("submit", handleCalculatorSubmit);

    elements.caseGrid?.addEventListener("toggle", event => {
      const details = event.target;

      if (
        details.tagName === "DETAILS" &&
        details.open
      ) {
        $$("#enCaseGrid details[open]").forEach(other => {
          if (other !== details) other.open = false;
        });
      }
    }, true);

    elements.startQuiz?.addEventListener("click", startQuiz);

    elements.quizOptions?.addEventListener("click", event => {
      const option = event.target.closest("[data-option-index]");

      if (!option) return;

      chooseQuizAnswer(Number(option.dataset.optionIndex));
    });

    elements.quizPrevious?.addEventListener("click", () => {
      moveQuizQuestion(-1);
    });

    elements.quizNext?.addEventListener("click", () => {
      moveQuizQuestion(1);
    });

    elements.quizSubmit?.addEventListener("click", submitQuiz);

    elements.quizRestart?.addEventListener("click", restartQuiz);

    elements.backToTop?.addEventListener("click", event => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeSidebar();

        elements.mobileMenu?.classList.remove("is-open");

        elements.mobileMenuButton?.setAttribute(
          "aria-expanded",
          "false"
        );

        if (elements.mobileMenuButton) {
          elements.mobileMenuButton.innerHTML = icon("menu");
          refreshIcons();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        closeSidebar();
      }
    });
  }

  /* =======================================================
     19. INITIALIZATION
  ======================================================= */

  function initializePage() {

    if (elements.currentYear) {
      elements.currentYear.textContent = new Date().getFullYear();
    }

    renderPartsGrid();
    renderModuleList();
    renderSystems();
    renderDiagrams();
    renderCalculators();
    renderCaseStudies();
    renderPlatforms();
    renderReferences();

    updateProgress();

    bindEvents();

    refreshIcons();

    const initialChapter = new URLSearchParams(window.location.search)
      .get("chapter");

    if (initialChapter) {
      const chapterId = Number(initialChapter);
      const index = chapters.findIndex(chapter => chapter.id === chapterId);

      if (index !== -1) {
        selectChapter(index, { scroll: false });
      }
    }

    window.setTimeout(() => {
      elements.loader?.classList.add("is-hidden");
    }, 450);
  }

  initializePage();

});