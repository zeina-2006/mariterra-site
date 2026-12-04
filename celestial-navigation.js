
"use strict";

/* =========================================================
   MARITERRA — CELESTIAL NAVIGATION
   File: celestial-navigation.js
   Independent Academic Learning System
   18 Academic Modules | 20 Questions
   ========================================================= */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", init);

  /* =======================================================
     01. CONFIGURATION
  ======================================================= */

  const CONFIG = {
    root: "#cn-app",
    loader: "#cnLoader",
    passMark: 70,
    storageKey: "mariterra-celestial-navigation-v1",
    totalModules: 18
  };

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const app = $(CONFIG.root);

  if (!app) {
    console.error("MARITERRA: #cn-app was not found.");
    return;
  }

  /* =======================================================
     02. ACADEMIC MODULE DATA
  ======================================================= */

  const modules = [

    {
      id: 1,
      title: "Fundamentals of Celestial Navigation",
      category: "FOUNDATIONS",
      icon: "orbit",
      description:
        "Understand how celestial bodies provide independent information for determining a vessel's position at sea.",
      objectives: [
        "Explain the principles of celestial navigation.",
        "Distinguish celestial navigation from terrestrial and electronic methods.",
        "Understand the relationship between an observer, the Earth and celestial bodies.",
        "Explain why accurate time and angular measurement are essential."
      ],
      sections: [
        {
          title: "1. What is Celestial Navigation?",
          text: "Celestial navigation is the process of determining position and direction by observing celestial bodies such as the Sun, Moon, planets and stars. The observer measures the altitude and sometimes the bearing of a celestial body, then combines the observation with astronomical data and time."
        },
        {
          title: "2. The Fundamental Principle",
          text: "Every celestial body has a geographical position on Earth: the point where it would appear directly overhead. The angular distance between this geographical position and the observer is related to the observed altitude of the body. This relationship allows a navigator to construct a circle of equal altitude and, with suitable additional information, a position line."
        },
        {
          title: "3. Why It Still Matters",
          text: "GNSS is highly useful, but celestial navigation provides an independent positioning technique. It is valuable for traditional navigation training, checking navigation practice and understanding astronomical positioning. It does not replace proper bridge procedures or other required navigation systems."
        }
      ],
      keyPoints: [
        "Celestial observations are angular measurements.",
        "Accurate time is essential for longitude-related calculations.",
        "A single altitude normally produces a circle of equal altitude, not a unique position.",
        "A practical fix generally requires multiple suitable position lines."
      ],
      application:
        "A vessel on an ocean passage takes a morning Sun sight. The navigator compares the observed altitude with the calculated altitude at an assumed position to establish a line of position."
    },

    {
      id: 2,
      title: "The Earth and Geographic Coordinates",
      category: "EARTH SCIENCE",
      icon: "globe",
      description:
        "Explore latitude, longitude, meridians, parallels and the geometry used in astronomical navigation.",
      objectives: [
        "Define latitude and longitude.",
        "Identify the Equator, poles and meridians.",
        "Understand angular measurement on Earth.",
        "Convert angular units correctly."
      ],
      sections: [
        {
          title: "1. Latitude",
          text: "Latitude is the angular distance of a point north or south of the Equator. It ranges from 0° at the Equator to 90° N or 90° S at the poles."
        },
        {
          title: "2. Longitude",
          text: "Longitude is the angular distance east or west of the Greenwich meridian. It ranges from 0° to 180° east or west."
        },
        {
          title: "3. Angular Units",
          text: "One degree contains 60 minutes of arc, and one minute contains 60 seconds of arc. At the Earth's surface, one minute of latitude is approximately one nautical mile, subject to the Earth's actual shape and measurement conventions."
        }
      ],
      formulas: [
        {
          title: "Angular conversion",
          equation: "1° = 60′ = 3600″",
          explanation: "A degree contains 60 minutes, and a minute contains 60 seconds."
        },
        {
          title: "Approximate latitude distance",
          equation: "Distance (NM) ≈ Latitude difference (minutes)",
          explanation: "This approximation applies to north-south distance along a meridian."
        }
      ],
      keyPoints: [
        "Latitude is measured north or south.",
        "Longitude is measured east or west.",
        "A nautical mile is based on angular measurement.",
        "Longitude differences must be handled with correct east-west conventions."
      ]
    },

    {
      id: 3,
      title: "The Celestial Sphere",
      category: "NAUTICAL ASTRONOMY",
      icon: "orbit",
      description:
        "Understand the apparent celestial sphere, celestial poles, equator and horizon system.",
      objectives: [
        "Describe the celestial sphere model.",
        "Identify the celestial poles and celestial equator.",
        "Explain the observer's horizon and zenith.",
        "Distinguish equatorial and horizon coordinates."
      ],
      sections: [
        {
          title: "1. The Celestial Sphere Model",
          text: "The celestial sphere is an imaginary sphere surrounding the observer. Celestial bodies are represented as if projected onto this sphere. It is a geometrical model used to describe directions in the sky."
        },
        {
          title: "2. Important Reference Points",
          text: "The celestial poles are extensions of Earth's rotational axis. The celestial equator is the projection of Earth's Equator. The zenith is directly overhead, while the nadir is directly below the observer."
        },
        {
          title: "3. The Horizon System",
          text: "The observer's horizon divides the visible sky from the part below the horizon. Altitude is measured vertically above the horizon, while azimuth describes direction around the horizon."
        }
      ],
      keyPoints: [
        "Zenith is directly overhead.",
        "The celestial equator is the projection of Earth's Equator.",
        "Altitude is measured from the horizon.",
        "Azimuth is a horizontal direction measured around the observer."
      ]
    },

    {
      id: 4,
      title: "Astronomical Coordinate Systems",
      category: "NAUTICAL ASTRONOMY",
      icon: "crosshair",
      description:
        "Study declination, Greenwich Hour Angle, Local Hour Angle and celestial coordinate relationships.",
      objectives: [
        "Define declination.",
        "Explain GHA and LHA.",
        "Understand the relationship between longitude and hour angle.",
        "Identify the correct east-west sign convention."
      ],
      sections: [
        {
          title: "1. Declination",
          text: "Declination is the angular distance of a celestial body north or south of the celestial equator. It is analogous to latitude on Earth."
        },
        {
          title: "2. Greenwich Hour Angle",
          text: "GHA is the angular distance westward from the Greenwich meridian to the hour circle of the celestial body. It is commonly expressed from 000° through 360°."
        },
        {
          title: "3. Local Hour Angle",
          text: "LHA is the angular distance westward from the observer's local meridian to the hour circle of the body. The longitude convention must be applied consistently."
        }
      ],
      formulas: [
        {
          title: "Local Hour Angle",
          equation: "LHA = GHA + West Longitude",
          explanation: "For east longitude, subtract east longitude from GHA. Normalize the result into the 000°–360° range."
        }
      ],
      keyPoints: [
        "Declination is analogous to latitude.",
        "GHA is referenced to Greenwich.",
        "LHA is referenced to the observer's meridian.",
        "Always normalize angular values into the required range."
      ]
    },

    {
      id: 5,
      title: "Nautical Almanac and Astronomical Data",
      category: "REFERENCE DATA",
      icon: "book-open",
      description:
        "Learn to use astronomical tables and the Nautical Almanac for celestial observations.",
      objectives: [
        "Understand the purpose of the Nautical Almanac.",
        "Identify daily astronomical data.",
        "Interpret GHA and declination entries.",
        "Understand interpolation and time increments."
      ],
      sections: [
        {
          title: "1. The Nautical Almanac",
          text: "The Nautical Almanac provides predicted astronomical data for selected celestial bodies and times. It includes information needed to determine GHA, declination and other quantities used in sight reduction."
        },
        {
          title: "2. Daily Pages",
          text: "Daily pages commonly provide data for the Sun, Moon, planets and Aries. The exact layout and correction procedures depend on the edition being used."
        },
        {
          title: "3. Interpolation",
          text: "Astronomical quantities change with time. When an observation occurs between tabulated times, interpolation may be required. The correct increment and sign depend on the quantity and the almanac procedure."
        }
      ],
      keyPoints: [
        "Use the correct year and date.",
        "Use the correct time reference.",
        "Check the edition's instructions and correction tables.",
        "Do not treat every astronomical quantity as changing at the same rate."
      ]
    },

    {
      id: 6,
      title: "Time, UTC and Marine Chronometers",
      category: "TIMEKEEPING",
      icon: "clock",
      description:
        "Explore UTC, chronometer error, time conversion and the relationship between time and longitude.",
      objectives: [
        "Explain UTC and timekeeping at sea.",
        "Define chronometer error and rate.",
        "Understand the relationship between time and Earth rotation.",
        "Apply time conversions carefully."
      ],
      sections: [
        {
          title: "1. Time in Celestial Navigation",
          text: "Accurate time is essential because the apparent hour angle of celestial bodies changes with time. An error in time can create a significant error in the calculated longitude-related geometry."
        },
        {
          title: "2. Chronometer Error",
          text: "Chronometer error is the difference between the chronometer reading and the reference time. The sign convention must be stated explicitly. A chronometer may also gain or lose time at a measurable daily rate."
        },
        {
          title: "3. Earth Rotation",
          text: "Earth rotates approximately 360 degrees in 24 hours. This corresponds to approximately 15 degrees per hour, or 15 minutes of arc per minute of time."
        }
      ],
      formulas: [
        {
          title: "Earth rotation rate",
          equation: "360° / 24 h = 15° per hour",
          explanation: "The approximate angular rotation rate used in time-angle relationships."
        },
        {
          title: "Longitude-time relationship",
          equation: "1 hour of time ≈ 15° longitude",
          explanation: "This is a geometric relationship. Accurate navigation still requires the correct astronomical time and almanac data."
        }
      ],
      keyPoints: [
        "UTC is the standard time reference used in modern navigation.",
        "Chronometer error must have a clearly defined sign.",
        "Time errors can cause longitude-related position errors.",
        "Always record the actual observation time."
      ]
    },

    {
      id: 7,
      title: "The Marine Sextant",
      category: "INSTRUMENTATION",
      icon: "scan",
      description:
        "Study sextant components, optical principles, adjustment and safe observation techniques.",
      objectives: [
        "Identify the principal sextant components.",
        "Explain the double-reflection principle.",
        "Understand index error.",
        "Apply proper handling and observation techniques."
      ],
      sections: [
        {
          title: "1. Main Components",
          text: "A marine sextant includes a frame, graduated arc, index arm, index mirror, horizon mirror, telescope or sighting tube, micrometer drum and shades. The arrangement permits the observer to bring the reflected image of a celestial body into alignment with the visible horizon."
        },
        {
          title: "2. Double Reflection",
          text: "The sextant uses two reflections to measure the angular separation between a celestial body and the horizon. Because the optical arrangement uses double reflection, the movement of the index mirror produces twice that angular change in the reflected ray."
        },
        {
          title: "3. Index Error",
          text: "Index error is determined by checking the sextant against a known reference condition, commonly the horizon or a distant object. The correction is applied with the opposite sign to the observed index error."
        },
        {
          title: "4. Handling",
          text: "Hold the instrument steadily, use suitable shades, bring the body down to the horizon and rock the sextant gently to identify the lowest point of the arc for a lower-limb Sun observation."
        }
      ],
      formulas: [
        {
          title: "Index correction",
          equation: "IC = − Index Error",
          explanation: "The correction is equal in magnitude and opposite in sign to the measured index error."
        }
      ],
      keyPoints: [
        "The sextant measures angles, not distances.",
        "Index correction has the opposite sign to index error.",
        "Apply dip and other required corrections after the observation.",
        "Protect mirrors and optical surfaces from damage."
      ]
    },

    {
      id: 8,
      title: "Sextant Errors and Altitude Corrections",
      category: "OBSERVATION CORRECTIONS",
      icon: "sliders-horizontal",
      description:
        "Understand index correction, dip, refraction, semidiameter and parallax.",
      objectives: [
        "Identify the principal sextant and observation corrections.",
        "Distinguish instrument errors from astronomical corrections.",
        "Understand apparent and true altitude.",
        "Apply corrections in the correct sequence."
      ],
      sections: [
        {
          title: "1. Observed Altitude",
          text: "The sextant altitude is the angle measured by the instrument. It is not automatically equal to the true altitude of the celestial body's centre."
        },
        {
          title: "2. Dip",
          text: "Dip corrects for the observer's height above the sea surface. The visible sea horizon is below the observer's horizontal plane. Dip depends mainly on height of eye and the adopted correction model."
        },
        {
          title: "3. Refraction",
          text: "Atmospheric refraction bends light as it passes through the atmosphere. For a body above the horizon, the apparent altitude is generally greater than its true geometric altitude, so refraction is normally subtracted."
        },
        {
          title: "4. Semidiameter and Parallax",
          text: "For bodies with an appreciable apparent disk, such as the Sun and Moon, the observation may need semidiameter correction to obtain the centre's altitude. Parallax is especially significant for the Moon and is handled using the appropriate tables."
        }
      ],
      keyPoints: [
        "Do not confuse index error with index correction.",
        "Dip depends on height of eye.",
        "Refraction depends on altitude and atmospheric conditions.",
        "The limb selected determines the semidiameter correction sign."
      ]
    },

    {
      id: 9,
      title: "The Sun: Daily Observations",
      category: "SOLAR NAVIGATION",
      icon: "sun",
      description:
        "Learn Sun sights, upper and lower limb observations and daily celestial navigation practice.",
      objectives: [
        "Explain the Sun's apparent daily motion.",
        "Understand upper and lower limb observations.",
        "Describe morning and afternoon Sun sights.",
        "Recognize the role of the Nautical Almanac."
      ],
      sections: [
        {
          title: "1. Sun Observation",
          text: "The Sun is commonly observed using a sextant because it is bright and visible during daylight. The lower or upper limb can be measured, with the appropriate semidiameter correction applied."
        },
        {
          title: "2. Noon Sight",
          text: "Near meridian passage, the Sun reaches its greatest altitude for the day at the observer's location. A carefully timed meridian altitude observation can be used to calculate latitude when the correct declination and corrections are applied."
        },
        {
          title: "3. Time and Geometry",
          text: "The Sun's declination changes during the year, and its hour angle changes with time. Both quantities are needed for accurate sight reduction."
        }
      ],
      keyPoints: [
        "Record UTC at the instant of observation.",
        "Identify which limb was observed.",
        "Use the correct declination for the observation time.",
        "Apply the appropriate altitude corrections."
      ]
    },

    {
      id: 10,
      title: "Latitude by Meridian Altitude",
      category: "LATITUDE METHODS",
      icon: "compass",
      description:
        "Determine latitude from a celestial body's altitude at meridian passage.",
      objectives: [
        "Understand meridian passage.",
        "Distinguish zenith distance from altitude.",
        "Use declination and zenith distance.",
        "Identify the body's side of the zenith."
      ],
      sections: [
        {
          title: "1. Meridian Passage",
          text: "Meridian passage occurs when a celestial body's hour circle crosses the observer's meridian. For the Sun, this is commonly associated with local apparent noon."
        },
        {
          title: "2. Zenith Distance",
          text: "Zenith distance is the angular distance between the celestial body and the observer's zenith. It is equal to 90 degrees minus the corrected altitude."
        },
        {
          title: "3. Latitude Determination",
          text: "Latitude is determined from the body's declination and zenith distance, taking account of whether the body is north or south of the observer's zenith. A simple unsigned subtraction is not sufficient for every configuration."
        }
      ],
      formulas: [
        {
          title: "Zenith distance",
          equation: "z = 90° − Ho",
          explanation: "Ho is the corrected altitude of the body's centre."
        },
        {
          title: "Meridian latitude",
          equation: "Latitude = Declination ± Zenith Distance",
          explanation: "The correct sign depends on the relative position of the body and observer. Determine the body's side of the zenith before selecting the sign."
        }
      ],
      keyPoints: [
        "Use corrected altitude, not raw sextant altitude.",
        "Confirm that the observation was taken at meridian passage.",
        "Check the body's declination and north-south relationship.",
        "A timing error near noon can affect the result."
      ]
    },

    {
      id: 11,
      title: "Latitude by Polaris",
      category: "LATITUDE METHODS",
      icon: "star",
      description:
        "Understand how Polaris provides an approximate indication of latitude in the Northern Hemisphere.",
      objectives: [
        "Explain the relationship between Polaris and the north celestial pole.",
        "Understand why Polaris is not exactly at the pole.",
        "Identify the need for correction.",
        "Recognize the geographical limitations of the method."
      ],
      sections: [
        {
          title: "1. Polaris and the North Celestial Pole",
          text: "Polaris lies close to the north celestial pole. Its altitude is therefore approximately equal to the observer's latitude in the Northern Hemisphere."
        },
        {
          title: "2. Why a Correction is Needed",
          text: "Polaris is not exactly at the north celestial pole. Its position changes relative to the pole, so an accurate result requires the appropriate Polaris correction tables or current astronomical data."
        },
        {
          title: "3. Practical Limitations",
          text: "Polaris is not suitable for determining latitude in the Southern Hemisphere. Visibility, horizon quality and observation accuracy also affect the result."
        }
      ],
      keyPoints: [
        "Polaris altitude is approximately equal to north latitude.",
        "Use the correct correction tables for precision.",
        "The method is intended for Northern Hemisphere observations.",
        "It does not replace a complete position fix."
      ]
    },

    {
      id: 12,
      title: "Longitude by Time and Hour Angle",
      category: "LONGITUDE METHODS",
      icon: "clock",
      description:
        "Explore longitude determination through timekeeping, GHA and local hour angle.",
      objectives: [
        "Explain the relationship between longitude and hour angle.",
        "Calculate LHA from GHA and longitude.",
        "Understand the importance of accurate time.",
        "Recognize angular wraparound."
      ],
      sections: [
        {
          title: "1. Longitude and Earth Rotation",
          text: "Because Earth rotates, the local hour angle of a celestial body depends on the observer's longitude. Accurate time allows the navigator to determine the Greenwich hour angle from astronomical data."
        },
        {
          title: "2. Longitude Relationship",
          text: "Using west longitude as positive for this relationship, LHA equals GHA plus west longitude. East longitude is subtracted from GHA. The result is normalized into the 000°–360° range."
        },
        {
          title: "3. Time Error",
          text: "A time error produces an error in the calculated hour angle. Since the Earth rotates approximately 15 minutes of arc per minute of time, even a small time error can be significant."
        }
      ],
      formulas: [
        {
          title: "Hour angle relationship",
          equation: "LHA = GHA + West Longitude",
          explanation: "For east longitude, subtract east longitude from GHA. Normalize the result."
        },
        {
          title: "Time-angle conversion",
          equation: "1 min time ≈ 15′ of longitude",
          explanation: "Approximate Earth-rotation relationship."
        }
      ],
      keyPoints: [
        "Record observation time precisely.",
        "Apply the correct chronometer correction.",
        "Use the proper east-west convention.",
        "Normalize angles to the required range."
      ]
    },

    {
      id: 13,
      title: "Moon, Planets and Stars",
      category: "CELESTIAL BODIES",
      icon: "stars",
      description:
        "Study the use of the Moon, navigational planets and selected stars for celestial observations.",
      objectives: [
        "Identify common navigational stars and planets.",
        "Understand why the Moon needs special corrections.",
        "Use astronomical identification references.",
        "Recognize the importance of observation planning."
      ],
      sections: [
        {
          title: "1. Navigational Stars",
          text: "Selected stars are used because their identities and astronomical positions are available in navigational references. The navigator must correctly identify the star before taking the sight."
        },
        {
          title: "2. Planets",
          text: "The navigational planets include Venus, Mars, Jupiter and Saturn. Their apparent positions change against the background stars and must be obtained from the appropriate almanac data."
        },
        {
          title: "3. The Moon",
          text: "The Moon has significant horizontal parallax and a measurable apparent disk. Its altitude reduction therefore requires careful use of the relevant corrections and tables."
        }
      ],
      keyPoints: [
        "Correct celestial-body identification is essential.",
        "Use current almanac data.",
        "The Moon needs particular attention to parallax.",
        "Plan observations according to visibility and twilight."
      ]
    },

    {
      id: 14,
      title: "Sight Reduction Methods",
      category: "POSITION COMPUTATION",
      icon: "calculator",
      description:
        "Learn how observed altitude is compared with calculated altitude to obtain a position line.",
      objectives: [
        "Define observed and calculated altitude.",
        "Understand assumed position.",
        "Explain the intercept method.",
        "Interpret toward and away intercepts."
      ],
      sections: [
        {
          title: "1. Observed Altitude",
          text: "Observed altitude is the corrected altitude derived from the sextant observation. It is commonly represented by Ho."
        },
        {
          title: "2. Calculated Altitude",
          text: "Calculated altitude is the altitude predicted for a selected assumed position and observation time using the body's declination and local hour angle."
        },
        {
          title: "3. Intercept",
          text: "The difference between observed altitude and calculated altitude is the intercept. If Ho is greater than Hc, the observer is closer to the body's geographical position than the assumed position predicts, and the intercept is plotted toward the body."
        }
      ],
      formulas: [
        {
          title: "Intercept",
          equation: "a = Ho − Hc",
          explanation: "A positive intercept means toward the body; a negative intercept means away. One minute of arc corresponds to one nautical mile."
        }
      ],
      keyPoints: [
        "Use the same observation time for Ho and Hc.",
        "A positive intercept is toward the body.",
        "A negative intercept is away from the body.",
        "The intercept is plotted along the azimuth line."
      ]
    },

    {
      id: 15,
      title: "The Intercept Method",
      category: "POSITION COMPUTATION",
      icon: "route",
      description:
        "Apply the Marcq St. Hilaire method to construct a celestial line of position.",
      objectives: [
        "Understand the intercept method workflow.",
        "Calculate the altitude difference.",
        "Plot the intercept in the correct direction.",
        "Construct a position line."
      ],
      sections: [
        {
          title: "1. Assumed Position",
          text: "Select an assumed position near the estimated position. The assumed position is used to calculate the predicted altitude and azimuth."
        },
        {
          title: "2. Altitude Difference",
          text: "Subtract calculated altitude from observed altitude. Convert the difference in minutes of arc to nautical miles."
        },
        {
          title: "3. Plotting",
          text: "From the assumed position, plot the intercept toward or away from the celestial body along the azimuth direction. Draw a line perpendicular to the azimuth through the intercept point. This is the position line."
        }
      ],
      keyPoints: [
        "The assumed position should be near the estimated position.",
        "The azimuth determines the direction of the intercept.",
        "The position line is perpendicular to the azimuth.",
        "Multiple position lines can produce a fix."
      ]
    },

    {
      id: 16,
      title: "Position Lines and Celestial Fixes",
      category: "POSITION COMPUTATION",
      icon: "map-pinned",
      description:
        "Combine multiple celestial observations to determine a position fix and assess its quality.",
      objectives: [
        "Explain a line of position.",
        "Understand a running fix.",
        "Combine observations from multiple bodies.",
        "Assess fix geometry and uncertainty."
      ],
      sections: [
        {
          title: "1. Line of Position",
          text: "A line of position represents possible observer locations consistent with a particular observation. A single altitude observation does not normally identify one unique location."
        },
        {
          title: "2. Celestial Fix",
          text: "Two or more position lines taken at suitably separated azimuths can intersect to produce a fix. The geometry of the intersection affects the quality of the fix."
        },
        {
          title: "3. Running Fix",
          text: "A running fix transfers an earlier position line to a later time using the vessel's movement. Course, speed, elapsed time and steering accuracy affect the result."
        }
      ],
      keyPoints: [
        "A single altitude normally gives a circle of equal altitude.",
        "Position lines are local approximations to that circle.",
        "Poor intersection angles create weaker fixes.",
        "A running fix depends on accurate course and speed information."
      ]
    },

    {
      id: 17,
      title: "Practical Celestial Navigation at Sea",
      category: "BRIDGE PRACTICE",
      icon: "ship",
      description:
        "Connect astronomical calculations with bridge procedures, observation planning and navigational safety.",
      objectives: [
        "Prepare for a celestial observation.",
        "Record observations systematically.",
        "Cross-check results with other navigation information.",
        "Understand bridge team responsibilities."
      ],
      sections: [
        {
          title: "1. Observation Preparation",
          text: "Check visibility, horizon quality, sextant condition, time source, almanac date and the intended celestial body. Prepare the observation sheet before taking the sight."
        },
        {
          title: "2. Observation Record",
          text: "Record the body's identity, UTC, sextant altitude, limb observed, height of eye, index error and relevant environmental information."
        },
        {
          title: "3. Safety and Cross-Checking",
          text: "Celestial navigation should be integrated with the vessel's passage plan, lookout, bridge procedures and available navigation systems. An unexpected result should be investigated rather than accepted without question."
        }
      ],
      keyPoints: [
        "Prepare instruments and references before observation.",
        "Record UTC at the instant of sight.",
        "Keep the bridge team informed.",
        "Cross-check unusual position results."
      ]
    },

    {
      id: 18,
      title: "Advanced Applications and Professional Practice",
      category: "PROFESSIONAL PRACTICE",
      icon: "award",
      description:
        "Integrate celestial navigation with modern bridge operations, uncertainty assessment and professional seamanship.",
      objectives: [
        "Evaluate the quality of celestial observations.",
        "Recognize sources of uncertainty.",
        "Compare independent navigation information.",
        "Apply professional judgment to navigation decisions."
      ],
      sections: [
        {
          title: "1. Error Sources",
          text: "Errors may arise from instrument adjustment, horizon definition, observer technique, refraction, timekeeping, almanac use, plotting and vessel movement."
        },
        {
          title: "2. Independent Verification",
          text: "A celestial position should be compared with the vessel's estimated position and other available information. Large discrepancies require investigation of the observation, calculation and data sources."
        },
        {
          title: "3. Professional Judgment",
          text: "A navigator must understand the assumptions behind each calculation. A mathematically precise answer can still be wrong if the observation, time, correction or sign convention is incorrect."
        }
      ],
      keyPoints: [
        "Accuracy depends on the complete observation chain.",
        "Record assumptions and corrections.",
        "Investigate inconsistent fixes.",
        "Maintain professional bridge procedures."
      ]
    }

  ];


  /* =======================================================
     03. QUIZ — 20 QUESTIONS
  ======================================================= */

  const quizQuestions = [

    {
      q: "What is the primary purpose of celestial navigation?",
      options: [
        "To measure engine performance",
        "To determine position using celestial observations",
        "To calculate cargo weight",
        "To measure sea temperature"
      ],
      answer: 1,
      explanation: "Celestial navigation uses observations of celestial bodies and astronomical data to determine position.",
      wrong: "The other options concern different maritime or engineering activities."
    },

    {
      q: "What is the angular distance north or south of the Equator called?",
      options: ["Longitude", "Azimuth", "Latitude", "Declination"],
      answer: 2,
      explanation: "Latitude measures angular distance north or south of the Equator.",
      wrong: "Longitude is east-west position, azimuth is a direction, and declination describes a celestial body's position relative to the celestial equator."
    },

    {
      q: "What is the zenith?",
      options: [
        "The point directly overhead",
        "The point on the western horizon",
        "The north celestial pole",
        "The point directly below the observer"
      ],
      answer: 0,
      explanation: "The zenith is the point directly above the observer.",
      wrong: "The point directly below is the nadir. The horizon and celestial pole are different reference points."
    },

    {
      q: "Declination is measured from which reference?",
      options: [
        "The observer's horizon",
        "The celestial equator",
        "The Greenwich meridian",
        "The local vertical only"
      ],
      answer: 1,
      explanation: "Declination is the angular distance north or south of the celestial equator.",
      wrong: "The horizon system uses altitude and azimuth, while Greenwich is used as a longitude reference."
    },

    {
      q: "What does GHA stand for?",
      options: [
        "General Horizon Altitude",
        "Geographical Height Angle",
        "Greenwich Hour Angle",
        "Global Heading Adjustment"
      ],
      answer: 2,
      explanation: "GHA means Greenwich Hour Angle.",
      wrong: "The other options are not the standard nautical astronomy term."
    },

    {
      q: "Approximately how many degrees does Earth rotate in one hour?",
      options: ["5°", "10°", "15°", "30°"],
      answer: 2,
      explanation: "Earth rotates approximately 360° in 24 hours, giving 15° per hour.",
      wrong: "The other values do not represent the approximate hourly rotation rate."
    },

    {
      q: "What is the main function of a marine sextant?",
      options: [
        "Measure angular altitude",
        "Measure water depth",
        "Measure ship speed",
        "Measure atmospheric pressure"
      ],
      answer: 0,
      explanation: "A sextant measures the angular separation between a celestial body and the horizon.",
      wrong: "Depth, speed and pressure require different instruments."
    },

    {
      q: "What is the relationship between index correction and index error?",
      options: [
        "They always have the same sign",
        "Index correction is twice the error",
        "Index correction is the negative of index error",
        "They are unrelated"
      ],
      answer: 2,
      explanation: "Index correction is equal in magnitude and opposite in sign to index error.",
      wrong: "The correction is not doubled and is directly related to the measured error."
    },

    {
      q: "What does dip correct for?",
      options: [
        "The observer's height above the sea",
        "The Sun's declination",
        "Chronometer rate",
        "Longitude difference"
      ],
      answer: 0,
      explanation: "Dip accounts for the depressed visible sea horizon caused by the observer's height of eye.",
      wrong: "The other quantities require different corrections or calculations."
    },

    {
      q: "For a celestial body above the horizon, atmospheric refraction generally makes its apparent altitude:",
      options: [
        "Lower than its true altitude",
        "Higher than its true altitude",
        "Exactly zero",
        "Independent of altitude"
      ],
      answer: 1,
      explanation: "Atmospheric refraction generally raises the apparent altitude, so the refraction correction is normally subtracted.",
      wrong: "Refraction does not generally lower the apparent altitude of a body above the horizon."
    },

    {
      q: "What is zenith distance?",
      options: [
        "90° + altitude",
        "180° − altitude",
        "90° − corrected altitude",
        "Declination minus longitude"
      ],
      answer: 2,
      explanation: "Zenith distance equals 90° minus the corrected altitude.",
      wrong: "The other expressions do not define zenith distance."
    },

    {
      q: "Polaris is useful for approximate latitude determination mainly in which hemisphere?",
      options: [
        "Southern Hemisphere",
        "Northern Hemisphere",
        "Both hemispheres equally",
        "Only at the Equator"
      ],
      answer: 1,
      explanation: "Polaris lies close to the north celestial pole and is useful for approximate latitude in the Northern Hemisphere.",
      wrong: "It is not a suitable latitude reference for the Southern Hemisphere."
    },

    {
      q: "What is the main purpose of the Nautical Almanac?",
      options: [
        "Provide astronomical data",
        "Provide engine maintenance schedules",
        "Provide cargo manifests",
        "Provide port tariffs"
      ],
      answer: 0,
      explanation: "The Nautical Almanac provides astronomical information used in celestial navigation.",
      wrong: "The other options are unrelated operational documents."
    },

    {
      q: "What does a positive intercept indicate in the intercept method?",
      options: [
        "Away from the body",
        "Toward the body",
        "Due south",
        "No movement"
      ],
      answer: 1,
      explanation: "A positive intercept, where Ho exceeds Hc, is plotted toward the celestial body.",
      wrong: "A negative intercept is plotted away from the body."
    },

    {
      q: "One minute of altitude difference corresponds approximately to:",
      options: [
        "One nautical mile",
        "One kilometre",
        "One degree",
        "One cable"
      ],
      answer: 0,
      explanation: "One minute of arc along a great-circle direction corresponds to one nautical mile.",
      wrong: "The other units do not represent this standard angular-distance relationship."
    },

    {
      q: "What is the purpose of an assumed position in sight reduction?",
      options: [
        "To replace the actual observation",
        "To calculate predicted altitude and azimuth",
        "To determine engine speed",
        "To eliminate all corrections"
      ],
      answer: 1,
      explanation: "The assumed position is used to calculate Hc and azimuth for the observation.",
      wrong: "It does not replace the observation or remove the need for corrections."
    },

    {
      q: "A position line is normally drawn:",
      options: [
        "Parallel to the azimuth",
        "Perpendicular to the azimuth",
        "Along the ship's heading",
        "Along the Equator"
      ],
      answer: 1,
      explanation: "The position line is drawn perpendicular to the azimuth at the intercept point.",
      wrong: "The other directions do not describe the standard intercept plotting method."
    },

    {
      q: "Why is the Moon's altitude reduction particularly sensitive to parallax?",
      options: [
        "Because the Moon is very close to Earth compared with stars",
        "Because it has no apparent disk",
        "Because it does not move",
        "Because it is always at the zenith"
      ],
      answer: 0,
      explanation: "The Moon is much closer to Earth than stars, so its horizontal parallax is significant.",
      wrong: "The Moon has an apparent disk, moves across the sky and is not always at the zenith."
    },

    {
      q: "What is a running fix?",
      options: [
        "A fix obtained by transferring an earlier position line using vessel movement",
        "A fix from engine revolutions",
        "A position based only on a compass bearing",
        "A fix that does not require time"
      ],
      answer: 0,
      explanation: "A running fix transfers an earlier line of position using course, speed and elapsed time.",
      wrong: "It depends on movement and time information."
    },

    {
      q: "What should a navigator do when a celestial fix differs significantly from the estimated position?",
      options: [
        "Ignore the difference",
        "Accept the fix without checking",
        "Investigate observations, corrections, time and calculations",
        "Change the ship's course immediately"
      ],
      answer: 2,
      explanation: "A large discrepancy requires systematic checking of the complete observation and calculation process.",
      wrong: "Ignoring or blindly accepting a discrepancy is not sound navigation practice."
    }

  ];


  /* =======================================================
     04. MIND MAP DATA
  ======================================================= */

  const mindMap = [
    {
      title: "Celestial Bodies",
      icon: "sun",
      nodes: [
        "Sun",
        "Moon",
        "Planets",
        "Navigational Stars"
      ]
    },
    {
      title: "Astronomical Geometry",
      icon: "orbit",
      nodes: [
        "Celestial Sphere",
        "Declination",
        "GHA / LHA",
        "Altitude / Azimuth"
      ]
    },
    {
      title: "Observation",
      icon: "scan",
      nodes: [
        "Sextant",
        "UTC",
        "Horizon",
        "Index Error"
      ]
    },
    {
      title: "Corrections",
      icon: "sliders-horizontal",
      nodes: [
        "Index Correction",
        "Dip",
        "Refraction",
        "Parallax / Semidiameter"
      ]
    },
    {
      title: "Calculations",
      icon: "calculator",
      nodes: [
        "Ho",
        "Hc",
        "Intercept",
        "Azimuth"
      ]
    },
    {
      title: "Position Fixing",
      icon: "map-pinned",
      nodes: [
        "Position Lines",
        "Intercept Plot",
        "Running Fix",
        "Celestial Fix"
      ]
    }
  ];


  /* =======================================================
     05. CASE STUDIES
  ======================================================= */

  const cases = [
    {
      label: "CASE STUDY 01",
      title: "Morning Sun Observation",
      scenario:
        "A vessel is on an ocean passage. The navigator obtains a lower-limb Sun observation in the morning. The sextant altitude, UTC, height of eye and index error are recorded.",
      challenge:
        "Identify the corrections and data required before the observation can be used for sight reduction.",
      solution:
        "Apply index correction, dip, refraction and the appropriate Sun semidiameter correction. Obtain the correct astronomical data for the UTC of observation, then perform sight reduction using an assumed position."
    },
    {
      label: "CASE STUDY 02",
      title: "Chronometer Error",
      scenario:
        "A navigator discovers that the bridge time source differs from the reference time. A celestial observation has already been recorded.",
      challenge:
        "Explain why the time difference matters and what must be checked.",
      solution:
        "Determine the time error and its sign convention, verify the observation timestamp and correct the time used to obtain astronomical data. A time error changes the calculated hour angle and can affect the resulting position."
    },
    {
      label: "CASE STUDY 03",
      title: "Unexpected Intercept",
      scenario:
        "The corrected observed altitude is greater than the calculated altitude for the selected assumed position.",
      challenge:
        "Determine the intercept direction and explain how it is plotted.",
      solution:
        "The intercept is positive and is plotted toward the body. Plot the distance along the azimuth from the assumed position, then draw the position line perpendicular to the azimuth."
    },
    {
      label: "CASE STUDY 04",
      title: "Poor Position-Line Geometry",
      scenario:
        "Two celestial position lines intersect at a very acute angle.",
      challenge:
        "Explain why the resulting fix may be weak.",
      solution:
        "A small intersection angle can amplify the effect of observation errors. A better fix generally uses position lines with more favourable crossing angles, ideally approaching 90 degrees where practical."
    }
  ];


  /* =======================================================
     06. REFERENCES
  ======================================================= */

  const references = [
    {
      title: "The Nautical Almanac",
      publisher: "UK Hydrographic Office / US Naval Observatory",
      description: "Astronomical data and procedures for celestial navigation.",
      url: "https://www.thenauticalalmanac.com/"
    },
    {
      title: "Bowditch — The American Practical Navigator",
      publisher: "National Geospatial-Intelligence Agency",
      description: "A comprehensive reference for navigation, astronomy and seamanship.",
      url: "https://msi.nga.mil/Publications/APN"
    },
    {
      title: "US Naval Observatory",
      publisher: "United States Naval Observatory",
      description: "Astronomical information, timekeeping and celestial reference data.",
      url: "https://aa.usno.navy.mil/"
    },
    {
      title: "IHO — International Hydrographic Organization",
      publisher: "International Hydrographic Organization",
      description: "Hydrographic standards and authoritative maritime information.",
      url: "https://iho.int/"
    },
    {
      title: "Royal Museums Greenwich",
      publisher: "Royal Museums Greenwich",
      description: "Historical and educational material on navigation and astronomy.",
      url: "https://www.rmg.co.uk/"
    }
  ];


  /* =======================================================
     07. PROGRESS STORAGE
  ======================================================= */

  function loadProgress() {
    try {
      const saved = JSON.parse(
        localStorage.getItem(CONFIG.storageKey) || "{}"
      );

      return {
        completed: Array.isArray(saved.completed)
          ? saved.completed
          : [],
        bestScore: Number(saved.bestScore) || 0
      };

    } catch (error) {
      console.warn("MARITERRA: Progress could not be loaded.", error);

      return {
        completed: [],
        bestScore: 0
      };
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(
        CONFIG.storageKey,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.warn("MARITERRA: Progress could not be saved.", error);
    }
  }


  /* =======================================================
     08. ICONS AND UTILITIES
  ======================================================= */

  function refreshIcons() {
    if (window.lucide?.createIcons) {
      window.lucide.createIcons();
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function normalizeAngle(angle) {
    return ((angle % 360) + 360) % 360;
  }

  function formatAngle(value) {
    const sign = value < 0 ? "−" : "";
    const absolute = Math.abs(value);

    const degrees = Math.floor(absolute);
    const minutes = (absolute - degrees) * 60;

    return `${sign}${degrees}° ${minutes.toFixed(2)}′`;
  }

  function renderStars() {
    const field = $("#cnStarField");

    if (!field) return;

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < 95; i++) {
      const star = document.createElement("span");

      star.className = "cn-star";
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 5}s`;
      star.style.animationDuration = `${2 + Math.random() * 4}s`;

      fragment.appendChild(star);
    }

    field.replaceChildren(fragment);
  }


  /* =======================================================
     09. PAGE HERO
  ======================================================= */

  function renderHero() {
    return `
      <section class="cn-hero cn-fade-in">

        <div class="cn-hero-content">

          <span class="cn-eyebrow">
            MARITERRA · ASTRONOMICAL SCIENCES
          </span>

          <h1>
            Navigate by the
            <span class="cn-gradient-text">Stars.</span>
          </h1>

          <p class="cn-hero-description">
            Explore the science of celestial navigation through
            astronomical geometry, sextant observations, precise
            timekeeping, sight reduction and professional maritime
            position fixing.
          </p>

          <div class="cn-hero-actions">

            <button class="cn-btn cn-btn-primary"
              data-action="start-learning">
              <i data-lucide="rocket"></i>
              Start Learning
            </button>

            <button class="cn-btn"
              data-action="open-mindmap">
              <i data-lucide="network"></i>
              Explore Mind Map
            </button>

          </div>

          <div class="cn-stats">

            <div class="cn-stat">
              <strong>18</strong>
              <span>Academic Modules</span>
            </div>

            <div class="cn-stat">
              <strong>20</strong>
              <span>Assessment Questions</span>
            </div>

            <div class="cn-stat">
              <strong>06</strong>
              <span>Mind Map Branches</span>
            </div>

            <div class="cn-stat">
              <strong>04</strong>
              <span>Case Studies</span>
            </div>

          </div>

        </div>

        <div class="cn-hero-visual">

          <div class="cn-hero-orbit"></div>

          <svg viewBox="0 0 400 400"
            role="img"
            aria-label="Illustration of the celestial sphere">

            <defs>
              <radialGradient id="cnSphereGradient">
                <stop offset="0%" stop-color="#9333ea" stop-opacity=".38"/>
                <stop offset="75%" stop-color="#17112f" stop-opacity=".25"/>
                <stop offset="100%" stop-color="#070816" stop-opacity=".1"/>
              </radialGradient>

              <filter id="cnSphereGlow">
                <feGaussianBlur stdDeviation="4" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            <circle cx="200" cy="200" r="130"
              fill="url(#cnSphereGradient)"
              stroke="#c4b5fd"
              stroke-opacity=".75"
              stroke-width="1.4"/>

            <ellipse cx="200" cy="200" rx="130" ry="48"
              fill="none"
              stroke="#a855f7"
              stroke-opacity=".8"
              stroke-width="1.5"
              transform="rotate(-24 200 200)"/>

            <ellipse cx="200" cy="200" rx="65" ry="130"
              fill="none"
              stroke="#c4b5fd"
              stroke-opacity=".5"
              stroke-width="1.3"/>

            <ellipse cx="200" cy="200" rx="130" ry="75"
              fill="none"
              stroke="#38bdf8"
              stroke-opacity=".45"
              stroke-width="1"
              transform="rotate(55 200 200)"/>

            <path d="M200 48 L200 352"
              stroke="#c4b5fd"
              stroke-opacity=".55"
              stroke-dasharray="5 7"/>

            <path d="M50 200 L350 200"
              stroke="#c4b5fd"
              stroke-opacity=".35"
              stroke-dasharray="5 7"/>

            <circle cx="200" cy="200" r="5"
              fill="#ffffff"
              filter="url(#cnSphereGlow)"/>

            <circle cx="200" cy="70" r="5"
              fill="#ffffff"
              filter="url(#cnSphereGlow)"/>

            <circle cx="316" cy="146" r="4"
              fill="#38bdf8"
              filter="url(#cnSphereGlow)"/>

            <circle cx="105" cy="265" r="4"
              fill="#c4b5fd"
              filter="url(#cnSphereGlow)"/>

            <g fill="#c4b5fd" font-size="10"
              font-family="Inter, sans-serif">

              <text x="210" y="60">NCP</text>
              <text x="210" y="218">Observer</text>
              <text x="320" y="140">Star</text>
              <text x="48" y="280">Horizon</text>

            </g>

          </svg>

        </div>

      </section>
    `;
  }


  /* =======================================================
     10. PROGRESS OVERVIEW
  ======================================================= */

  function renderProgress() {
    const completed = progress.completed.length;

    const percentage = Math.round(
      completed / CONFIG.totalModules * 100
    );

    return `
      <section class="cn-progress-card cn-section">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">YOUR LEARNING JOURNEY</span>
          <h2>Academic Progress</h2>
          <p>Track your progress through the celestial navigation curriculum.</p>
        </div>

        <div class="cn-row-between">

          <div>
            <strong class="cn-gradient-text">
              ${completed} / ${CONFIG.totalModules}
            </strong>
            <p>Completed modules</p>
          </div>

          <strong>${percentage}%</strong>

        </div>

        <div class="cn-progress-track">
          <div class="cn-progress-fill"
            style="width:${percentage}%"></div>
        </div>

        <p style="margin-top:15px;font-size:12px">
          Best assessment score:
          <strong style="color:#c4b5fd">
            ${progress.bestScore}%
          </strong>
        </p>

      </section>
    `;
  }


  /* =======================================================
     11. MIND MAP RENDERER
  ======================================================= */

  function renderMindMap() {
    return `
      <section class="cn-section" id="cn-mindmap">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">KNOWLEDGE CONNECTIONS</span>
          <h2>Celestial Navigation Mind Map</h2>
          <p>
            Follow the relationships between astronomical bodies,
            coordinate systems, observations, corrections and position fixing.
          </p>
        </div>

        <div class="cn-mindmap">

          <h3 class="cn-mindmap-title">
            THE CELESTIAL NAVIGATION SYSTEM
          </h3>

          <div class="cn-mindmap-center">
            <i data-lucide="orbit"></i>
            <h3>Celestial Navigation</h3>
            <small>Scientific Position Fixing</small>
          </div>

          <div class="cn-mindmap-branches">

            ${mindMap.map(branch => `
              <div class="cn-mindmap-node">

                <div>
                  <i data-lucide="${branch.icon}"></i>
                  <strong>${escapeHTML(branch.title)}</strong>

                  <div class="cn-mindmap-subnodes">
                    ${branch.nodes.map(node => `
                      <span>${escapeHTML(node)}</span>
                    `).join("")}
                  </div>
                </div>

              </div>
            `).join("")}

          </div>

        </div>

      </section>
    `;
  }


  /* =======================================================
     12. CELESTIAL SPHERE DIAGRAM
  ======================================================= */

  function renderSphere() {
    return `
      <section class="cn-section" id="cn-sphere">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">ASTRONOMICAL GEOMETRY</span>
          <h2>Explore the Celestial Sphere</h2>
          <p>
            A conceptual diagram of the observer, celestial equator,
            horizon and celestial reference points.
          </p>
        </div>

        <div class="cn-celestial-visual">

          <div class="cn-celestial-sphere">

            <div class="cn-sphere-equator"></div>
            <div class="cn-sphere-meridian"></div>
            <div class="cn-sphere-axis"></div>

            <span class="cn-sphere-point"
              style="top:0;left:50%"></span>

            <span class="cn-sphere-point"
              style="top:50%;left:50%"></span>

            <span class="cn-sphere-point"
              style="top:50%;left:0"></span>

            <span class="cn-sphere-point"
              style="top:50%;right:0"></span>

            <span class="cn-sphere-label"
              style="top:-10%;left:54%">
              NCP
            </span>

            <span class="cn-sphere-label"
              style="top:47%;left:56%">
              Observer
            </span>

            <span class="cn-sphere-label"
              style="bottom:-10%;left:54%">
              SCP
            </span>

          </div>

        </div>

        <div class="cn-grid cn-grid-two">

          <article class="cn-card" style="padding:20px">
            <h3>Celestial Equator</h3>
            <p>
              The projection of Earth's Equator onto the celestial sphere.
            </p>
          </article>

          <article class="cn-card" style="padding:20px">
            <h3>Celestial Poles</h3>
            <p>
              The projected extensions of Earth's rotational axis.
            </p>
          </article>

          <article class="cn-card" style="padding:20px">
            <h3>Zenith</h3>
            <p>
              The point directly above the observer.
            </p>
          </article>

          <article class="cn-card" style="padding:20px">
            <h3>Horizon</h3>
            <p>
              The reference plane used for altitude and azimuth.
            </p>
          </article>

        </div>

      </section>
    `;
  }


  /* =======================================================
     13. MODULE DIRECTORY
  ======================================================= */

  function renderModules() {
    return `
      <section class="cn-section" id="cn-learning">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">ACADEMIC CURRICULUM</span>
          <h2>18 Learning Modules</h2>
          <p>
            Progress from astronomical foundations to professional
            celestial navigation practice.
          </p>
        </div>

        <div class="cn-modules-grid">

          ${modules.map(module => {
            const completed = progress.completed.includes(module.id);

            return `
              <article class="cn-module-card">

                <span class="cn-module-number">
                  MODULE ${String(module.id).padStart(2, "0")}
                </span>

                <div class="cn-icon-box">
                  <i data-lucide="${module.icon}"></i>
                </div>

                <small class="cn-module-category">
                  ${escapeHTML(module.category)}
                </small>

                <h3>${escapeHTML(module.title)}</h3>

                <p>${escapeHTML(module.description)}</p>

                <div class="cn-module-progress">
                  <span style="width:${completed ? 100 : 0}%"></span>
                </div>

                <button
                  class="cn-btn ${completed ? "" : "cn-btn-primary"}"
                  data-action="open-module"
                  data-id="${module.id}"
                  style="margin-top:18px">

                  <i data-lucide="${completed ? "check-circle" : "book-open"}"></i>

                  ${completed ? "Review Module" : "Study Module"}

                </button>

              </article>
            `;
          }).join("")}

        </div>

      </section>
    `;
  }


  /* =======================================================
     14. LESSON VIEW
  ======================================================= */

  function renderModule(moduleId) {
    const module = modules.find(item => item.id === moduleId);

    if (!module) return;

    const isCompleted = progress.completed.includes(module.id);

    app.innerHTML = `
      <section class="cn-lesson cn-fade-in">

        <button class="cn-btn"
          data-action="back-home">
          <i data-lucide="arrow-left"></i>
          Back to Academic Hub
        </button>

        <div class="cn-lesson-header" style="margin-top:25px">

          <span class="cn-eyebrow">
            MODULE ${String(module.id).padStart(2, "0")}
            · ${escapeHTML(module.category)}
          </span>

          <h2>${escapeHTML(module.title)}</h2>

          <p>${escapeHTML(module.description)}</p>

          <div class="cn-lesson-meta">
            <span>
              <i data-lucide="book-open"></i>
              Academic Learning
            </span>

            <span>
              <i data-lucide="target"></i>
              ${module.objectives.length} Learning Objectives
            </span>
          </div>

        </div>

        <section class="cn-lesson-section">

          <h3>Learning Objectives</h3>

          <ul>
            ${module.objectives.map(item => `
              <li>${escapeHTML(item)}</li>
            `).join("")}
          </ul>

        </section>

        ${module.sections.map((section, index) => `
          <section class="cn-lesson-section">

            <h3>${escapeHTML(section.title)}</h3>

            <p>${escapeHTML(section.text)}</p>

          </section>
        `).join("")}

        ${module.formulas?.length ? `
          <section class="cn-lesson-section">

            <h3>Mathematical Relationships</h3>

            ${module.formulas.map(formula => `
              <div class="cn-formula-card">

                <div class="cn-formula-title">
                  ${escapeHTML(formula.title)}
                </div>

                <div class="cn-equation">
                  ${escapeHTML(formula.equation)}
                </div>

                <p class="cn-formula-explanation">
                  ${escapeHTML(formula.explanation)}
                </p>

              </div>
            `).join("")}

          </section>
        ` : ""}

        <section class="cn-lesson-section">

          <h3>Key Academic Points</h3>

          <ul>
            ${module.keyPoints.map(point => `
              <li>${escapeHTML(point)}</li>
            `).join("")}
          </ul>

        </section>

        ${module.application ? `
          <div class="cn-highlight">
            <h3>Practical Maritime Application</h3>
            <p>${escapeHTML(module.application)}</p>
          </div>
        ` : ""}

        <div class="cn-lesson-actions">

          <button class="cn-btn cn-btn-primary"
            data-action="complete-module"
            data-id="${module.id}"
            ${isCompleted ? "disabled" : ""}>

            <i data-lucide="check-circle"></i>

            ${isCompleted ? "Module Completed" : "Mark as Completed"}

          </button>

          <button class="cn-btn"
            data-action="next-module"
            data-id="${module.id}">
            Next Module
            <i data-lucide="arrow-right"></i>
          </button>

        </div>

      </section>
    `;

    window.scrollTo({ top: 0, behavior: "smooth" });
    refreshIcons();
  }


  /* =======================================================
     15. FORMULA LIBRARY
  ======================================================= */

  const formulaLibrary = [
    {
      title: "Angular Conversion",
      formula: "1° = 60′ = 3600″",
      detail: "Angular measurement conversion."
    },
    {
      title: "Zenith Distance",
      formula: "z = 90° − Ho",
      detail: "Ho represents corrected altitude."
    },
    {
      title: "Intercept",
      formula: "a = Ho − Hc",
      detail: "Positive is toward the body; negative is away."
    },
    {
      title: "Hour Angle",
      formula: "LHA = GHA + West Longitude",
      detail: "Subtract east longitude; normalize the result."
    },
    {
      title: "Index Correction",
      formula: "IC = − Index Error",
      detail: "Correction has the opposite sign to the measured error."
    },
    {
      title: "Earth Rotation",
      formula: "15° per hour",
      detail: "Approximate rotation rate of Earth."
    },
    {
      title: "Latitude Distance",
      formula: "1′ latitude ≈ 1 NM",
      detail: "Approximate meridional distance."
    }
  ];

  function renderFormulaLibrary() {
    return `
      <section class="cn-section" id="cn-formulas">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">MATHEMATICAL TOOLKIT</span>
          <h2>Formula Library</h2>
          <p>
            Essential mathematical relationships used in celestial navigation.
          </p>
        </div>

        <div class="cn-grid cn-grid-two">

          ${formulaLibrary.map(item => `
            <article class="cn-formula-card">

              <div class="cn-formula-title">
                ${escapeHTML(item.title)}
              </div>

              <div class="cn-equation">
                ${escapeHTML(item.formula)}
              </div>

              <p class="cn-formula-explanation">
                ${escapeHTML(item.detail)}
              </p>

            </article>
          `).join("")}

        </div>

      </section>
    `;
  }


  /* =======================================================
     16. CALCULATORS
  ======================================================= */

  function renderCalculators() {
    return `
      <section class="cn-section" id="cn-calculators">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">INTERACTIVE MATHEMATICS</span>
          <h2>Celestial Navigation Calculators</h2>
          <p>
            Practice basic angular relationships and introductory
            celestial navigation calculations.
          </p>
        </div>

        <div class="cn-grid cn-grid-two">

          <!-- INTERCEPT CALCULATOR -->

          <div class="cn-calculator">

            <h3>
              <i data-lucide="crosshair"></i>
              Intercept Calculator
            </h3>

            <div class="cn-field">
              <label for="cnHo">Observed Altitude Ho (degrees)</label>
              <input id="cnHo" type="number"
                step="any" placeholder="Example: 35.25">
            </div>

            <div class="cn-field" style="margin-top:15px">
              <label for="cnHc">Calculated Altitude Hc (degrees)</label>
              <input id="cnHc" type="number"
                step="any" placeholder="Example: 35.10">
            </div>

            <button class="cn-btn cn-btn-primary"
              data-action="calculate-intercept"
              style="margin-top:18px">
              Calculate Intercept
            </button>

            <div class="cn-calculator-result"
              id="cnInterceptResult"
              aria-live="polite">
              <p>Enter Ho and Hc to calculate the intercept.</p>
            </div>

          </div>


          <!-- ZENITH DISTANCE -->

          <div class="cn-calculator">

            <h3>
              <i data-lucide="target"></i>
              Zenith Distance Calculator
            </h3>

            <div class="cn-field">
              <label for="cnAltitude">Corrected Altitude Ho (degrees)</label>
              <input id="cnAltitude" type="number"
                step="any" min="0" max="90"
                placeholder="Example: 42.5">
            </div>

            <button class="cn-btn cn-btn-primary"
              data-action="calculate-zenith"
              style="margin-top:18px">
              Calculate Zenith Distance
            </button>

            <div class="cn-calculator-result"
              id="cnZenithResult"
              aria-live="polite">
              <p>Enter a corrected altitude between 0° and 90°.</p>
            </div>

          </div>


          <!-- HOUR ANGLE -->

          <div class="cn-calculator">

            <h3>
              <i data-lucide="clock"></i>
              LHA Calculator
            </h3>

            <div class="cn-field">
              <label for="cnGha">Greenwich Hour Angle (degrees)</label>
              <input id="cnGha" type="number"
                step="any" placeholder="Example: 120">
            </div>

            <div class="cn-field" style="margin-top:15px">
              <label for="cnLongitude">Longitude (degrees)</label>
              <input id="cnLongitude" type="number"
                step="any" min="0" max="180"
                placeholder="Example: 30">
            </div>

            <div class="cn-field" style="margin-top:15px">
              <label for="cnLongitudeDirection">Longitude Direction</label>
              <select id="cnLongitudeDirection">
                <option value="E">East</option>
                <option value="W">West</option>
              </select>
            </div>

            <button class="cn-btn cn-btn-primary"
              data-action="calculate-lha"
              style="margin-top:18px">
              Calculate LHA
            </button>

            <div class="cn-calculator-result"
              id="cnLhaResult"
              aria-live="polite">
              <p>Enter GHA and longitude.</p>
            </div>

          </div>


          <!-- TIME ANGLE -->

          <div class="cn-calculator">

            <h3>
              <i data-lucide="timer"></i>
              Time–Angle Conversion
            </h3>

            <div class="cn-field">
              <label for="cnTimeMinutes">Time Difference (minutes)</label>
              <input id="cnTimeMinutes" type="number"
                step="any" placeholder="Example: 4">
            </div>

            <button class="cn-btn cn-btn-primary"
              data-action="calculate-time-angle"
              style="margin-top:18px">
              Convert to Angle
            </button>

            <div class="cn-calculator-result"
              id="cnTimeAngleResult"
              aria-live="polite">
              <p>Enter a time difference in minutes.</p>
            </div>

          </div>

        </div>

        <div class="cn-highlight">
          <p>
            <strong>Calculation limitation:</strong>
            These calculators demonstrate selected mathematical
            relationships. They do not perform a complete astronomical
            sight reduction, and they do not replace official tables,
            almanac procedures or a verified navigation solution.
          </p>
        </div>

      </section>
    `;
  }


  /* =======================================================
     17. CASE STUDY RENDERER
  ======================================================= */

  function renderCases() {
    return `
      <section class="cn-section" id="cn-cases">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">BRIDGE APPLICATION</span>
          <h2>Maritime Case Studies</h2>
          <p>
            Apply celestial navigation concepts to realistic bridge situations.
          </p>
        </div>

        <div class="cn-grid cn-grid-two">

          ${cases.map((item, index) => `
            <article class="cn-case-card">

              <span class="cn-case-label">
                ${escapeHTML(item.label)}
              </span>

              <h3>${escapeHTML(item.title)}</h3>

              <p>${escapeHTML(item.scenario)}</p>

              <div class="cn-case-challenge">
                <strong>Navigator's Challenge</strong>
                <p>${escapeHTML(item.challenge)}</p>
              </div>

              <button class="cn-btn"
                data-action="toggle-case"
                data-id="${index}">
                Reveal Analysis
                <i data-lucide="chevron-down"></i>
              </button>

              <div class="cn-case-solution"
                id="cnCaseSolution${index}"
                hidden>

                <h4>Professional Analysis</h4>

                <p>${escapeHTML(item.solution)}</p>

              </div>

            </article>
          `).join("")}

        </div>

      </section>
    `;
  }


  /* =======================================================
     18. QUIZ RENDERER
  ======================================================= */

  let quizState = {
    index: 0,
    answers: {},
    submitted: false
  };

  function renderQuiz() {
    quizState = {
      index: 0,
      answers: {},
      submitted: false
    };

    app.innerHTML = `
      <section class="cn-quiz cn-fade-in">

        <div class="cn-quiz-header">

          <div>
            <span class="cn-eyebrow">ACADEMIC ASSESSMENT</span>
            <h2 style="margin-top:10px">
              Celestial Navigation Examination
            </h2>
            <p>20 Questions · Multiple Choice · 70% Pass Mark</p>
          </div>

          <div class="cn-icon-box">
            <i data-lucide="graduation-cap"></i>
          </div>

        </div>

        <div id="cnQuizStage"></div>

      </section>
    `;

    renderQuizQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
    refreshIcons();
  }

  function renderQuizQuestion() {
    const stage = $("#cnQuizStage");

    if (!stage) return;

    if (quizState.submitted) {
      renderQuizResult();
      return;
    }

    const question = quizQuestions[quizState.index];
    const selected = quizState.answers[quizState.index];

    const percentage = (
      (quizState.index + 1) / quizQuestions.length
    ) * 100;

    stage.innerHTML = `
      <div class="cn-quiz-header">

        <strong>
          QUESTION ${quizState.index + 1}
          / ${quizQuestions.length}
        </strong>

        <span>${Math.round(percentage)}% completed</span>

      </div>

      <div class="cn-quiz-progress">
        <span style="width:${percentage}%"></span>
      </div>

      <h3 class="cn-question">
        ${escapeHTML(question.q)}
      </h3>

      <div class="cn-answers">

        ${question.options.map((option, index) => `
          <button
            class="cn-answer ${selected === index ? "selected" : ""}"
            data-action="select-answer"
            data-index="${index}">

            <span class="cn-answer-letter">
              ${String.fromCharCode(65 + index)}
            </span>

            <span>${escapeHTML(option)}</span>

          </button>
        `).join("")}

      </div>

      <div class="cn-quiz-navigation">

        <button class="cn-btn"
          data-action="previous-question"
          ${quizState.index === 0 ? "disabled" : ""}>
          <i data-lucide="arrow-left"></i>
          Previous
        </button>

        ${quizState.index < quizQuestions.length - 1 ? `
          <button class="cn-btn cn-btn-primary"
            data-action="next-question"
            ${selected === undefined ? "disabled" : ""}>
            Next Question
            <i data-lucide="arrow-right"></i>
          </button>
        ` : `
          <button class="cn-btn cn-btn-primary"
            data-action="submit-quiz"
            ${selected === undefined ? "disabled" : ""}>
            Submit Examination
            <i data-lucide="check-circle"></i>
          </button>
        `}

      </div>

    `;

    refreshIcons();
  }

  function renderQuizResult() {
    const stage = $("#cnQuizStage");

    const correct = quizQuestions.filter((question, index) =>
      quizState.answers[index] === question.answer
    ).length;

    const score = Math.round(
      correct / quizQuestions.length * 100
    );

    const passed = score >= CONFIG.passMark;

    progress.bestScore = Math.max(progress.bestScore, score);
    saveProgress();

    stage.innerHTML = `
      <div class="cn-quiz-result">

        <div class="cn-icon-box" style="margin:0 auto 20px">
          <i data-lucide="${passed ? "award" : "book-open"}"></i>
        </div>

        <span class="cn-eyebrow">
          EXAMINATION COMPLETED
        </span>

        <h2 style="margin:15px 0">
          ${passed ? "Congratulations!" : "Keep Learning"}
        </h2>

        <strong>${score}%</strong>

        <p>
          ${correct} correct answers out of ${quizQuestions.length}.
        </p>

        <p style="margin-top:10px">
          ${passed
            ? "You achieved the required pass mark."
            : `The pass mark is ${CONFIG.passMark}%. Review the explanations and try again.`}
        </p>

      </div>

      <div class="cn-section">

        <h3>Detailed Answer Review</h3>

        ${quizQuestions.map((question, index) => {
          const userAnswer = quizState.answers[index];
          const isCorrect = userAnswer === question.answer;

          return `
            <article class="cn-review-item">

              <h4>
                ${index + 1}. ${escapeHTML(question.q)}
              </h4>

              <p class="${isCorrect ? "cn-correct-text" : "cn-wrong-text"}">
                Your answer:
                ${userAnswer === undefined
                  ? "Not answered"
                  : escapeHTML(question.options[userAnswer])}
              </p>

              <p>
                Correct answer:
                <strong>
                  ${escapeHTML(question.options[question.answer])}
                </strong>
              </p>

              <div class="cn-explanation">

                <h4>Why this answer is correct</h4>
                <p>${escapeHTML(question.explanation)}</p>

                ${!isCorrect ? `
                  <p style="margin-top:10px">
                    <strong>Why your answer is incorrect:</strong>
                    ${userAnswer === undefined
                      ? "No option was selected."
                      : escapeHTML(question.wrong)}
                  </p>
                ` : ""}

              </div>

            </article>
          `;
        }).join("")}

      </div>

      <button class="cn-btn cn-btn-primary"
        data-action="restart-quiz">
        <i data-lucide="refresh-cw"></i>
        Retake Examination
      </button>

      <button class="cn-btn"
        data-action="back-home">
        Back to Learning Hub
      </button>
    `;

    refreshIcons();
  }


  /* =======================================================
     19. REFERENCES RENDERER
  ======================================================= */

  function renderReferences() {
    return `
      <section class="cn-section" id="cn-references">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">ACADEMIC SOURCES</span>
          <h2>References & Further Reading</h2>
          <p>
            Explore established navigation references and official
            astronomical and hydrographic resources.
          </p>
        </div>

        <div class="cn-reference-list">

          ${references.map(reference => `
            <article class="cn-reference-card">

              <div class="cn-icon-box">
                <i data-lucide="book-open"></i>
              </div>

              <div>
                <h4>${escapeHTML(reference.title)}</h4>
                <p>${escapeHTML(reference.publisher)}</p>
                <p>${escapeHTML(reference.description)}</p>
              </div>

              <a href="${escapeHTML(reference.url)}"
                target="_blank"
                rel="noopener noreferrer">
                Official Source ↗
              </a>

            </article>
          `).join("")}

        </div>

        <div class="cn-highlight">
          <p>
            Use the relevant edition of the Nautical Almanac and
            authoritative correction tables for actual navigation.
            This educational page is not an operational navigation system.
          </p>
        </div>

      </section>
    `;
  }


  /* =======================================================
     20. FULL HOME PAGE
  ======================================================= */

  function renderHome() {
    app.innerHTML = `
      ${renderHero()}

      ${renderProgress()}

      ${renderMindMap()}

      ${renderSphere()}

      ${renderModules()}

      ${renderFormulaLibrary()}

      ${renderCalculators()}

      ${renderCases()}

      <section class="cn-section" id="cn-assessment">

        <div class="cn-section-heading">
          <span class="cn-eyebrow">TEST YOUR KNOWLEDGE</span>
          <h2>Final Academic Assessment</h2>
          <p>
            Evaluate your understanding of astronomical navigation,
            observation corrections and position fixing.
          </p>
        </div>

        <div class="cn-card" style="padding:28px">

          <div class="cn-icon-box">
            <i data-lucide="graduation-cap"></i>
          </div>

          <h3 style="margin:18px 0 10px">
            20-Question Examination
          </h3>

          <p>
            Receive immediate scoring, correct answers,
            explanations and feedback on incorrect choices.
          </p>

          <button class="cn-btn cn-btn-primary"
            data-action="start-quiz"
            style="margin-top:20px">
            Start Examination
            <i data-lucide="arrow-right"></i>
          </button>

        </div>

      </section>

      ${renderReferences()}
    `;

    refreshIcons();
    initReveal();
  }


  /* =======================================================
     21. SCROLL REVEAL
  ======================================================= */

  function initReveal() {
    const elements = $$(".cn-section, .cn-card, .cn-module-card", app);

    if (!("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -30px 0px"
    });

    elements.forEach(element => {
      element.classList.add("cn-reveal");
      observer.observe(element);
    });
  }


  /* =======================================================
     22. ACTION HANDLER
  ======================================================= */

  app.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const id = Number(button.dataset.id);

    switch (action) {

      case "start-learning":
        $("#cn-learning")?.scrollIntoView({
          behavior: "smooth"
        });
        break;

      case "open-mindmap":
        $("#cn-mindmap")?.scrollIntoView({
          behavior: "smooth"
        });
        break;

      case "open-module":
        renderModule(id);
        break;

      case "back-home":
        renderHome();
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;

      case "complete-module":
        if (!progress.completed.includes(id)) {
          progress.completed.push(id);
          saveProgress();
        }

        renderHome();
        $("#cn-learning")?.scrollIntoView({
          behavior: "smooth"
        });
        break;

      case "next-module":
        if (id < modules.length) {
          renderModule(id + 1);
        } else {
          renderHome();
        }
        break;

      case "calculate-intercept":
        calculateIntercept();
        break;

      case "calculate-zenith":
        calculateZenith();
        break;

      case "calculate-lha":
        calculateLHA();
        break;

      case "calculate-time-angle":
        calculateTimeAngle();
        break;

      case "toggle-case": {
        const solution = $(`#cnCaseSolution${id}`);

        if (solution) {
          solution.hidden = !solution.hidden;

          button.innerHTML = solution.hidden
            ? 'Reveal Analysis <i data-lucide="chevron-down"></i>'
            : 'Hide Analysis <i data-lucide="chevron-up"></i>';

          refreshIcons();
        }

        break;
      }

      case "start-quiz":
        renderQuiz();
        break;

      case "select-answer":
        if (quizState.submitted) return;

        quizState.answers[quizState.index] =
          Number(button.dataset.index);

        renderQuizQuestion();
        break;

      case "previous-question":
        if (quizState.index > 0) {
          quizState.index--;
          renderQuizQuestion();
        }
        break;

      case "next-question":
        if (
          quizState.index < quizQuestions.length - 1 &&
          quizState.answers[quizState.index] !== undefined
        ) {
          quizState.index++;
          renderQuizQuestion();
        }
        break;

      case "submit-quiz":
        if (quizState.answers[quizState.index] === undefined) return;

        quizState.submitted = true;
        renderQuizQuestion();
        break;

      case "restart-quiz":
        renderQuiz();
        break;

    }
  });


  /* =======================================================
     23. CALCULATION FUNCTIONS
  ======================================================= */

  function calculateIntercept() {
    const ho = Number($("#cnHo")?.value);
    const hc = Number($("#cnHc")?.value);
    const result = $("#cnInterceptResult");

    if (!Number.isFinite(ho) || !Number.isFinite(hc)) {
      result.innerHTML = "<p>Please enter valid altitude values.</p>";
      return;
    }

    if (ho < 0 || ho > 90 || hc < 0 || hc > 90) {
      result.innerHTML = "<p>Altitude values must be between 0° and 90° for this exercise.</p>";
      return;
    }

    const differenceMinutes = (ho - hc) * 60;
    const direction = differenceMinutes > 0
      ? "TOWARD THE BODY"
      : differenceMinutes < 0
        ? "AWAY FROM THE BODY"
        : "ZERO INTERCEPT";

    result.innerHTML = `
      <p>Altitude difference</p>
      <strong>${formatAngle(Math.abs(ho - hc))}</strong>
      <p style="margin-top:10px">
        Intercept distance:
        <strong>${Math.abs(differenceMinutes).toFixed(2)} NM</strong>
      </p>
      <p style="margin-top:8px">
        Direction:
        <strong>${direction}</strong>
      </p>
      <p style="margin-top:8px">
        Formula: a = Ho − Hc
      </p>
    `;
  }


  function calculateZenith() {
    const altitude = Number($("#cnAltitude")?.value);
    const result = $("#cnZenithResult");

    if (!Number.isFinite(altitude) || altitude < 0 || altitude > 90) {
      result.innerHTML = "<p>Enter a valid corrected altitude between 0° and 90°.</p>";
      return;
    }

    const zenithDistance = 90 - altitude;

    result.innerHTML = `
      <p>Zenith Distance</p>
      <strong>${zenithDistance.toFixed(4)}°</strong>
      <p style="margin-top:10px">
        ${formatAngle(zenithDistance)}
      </p>
      <p style="margin-top:8px">
        Formula: z = 90° − Ho
      </p>
    `;
  }


  function calculateLHA() {
    const gha = Number($("#cnGha")?.value);
    const longitude = Number($("#cnLongitude")?.value);
    const direction = $("#cnLongitudeDirection")?.value;
    const result = $("#cnLhaResult");

    if (
      !Number.isFinite(gha) ||
      !Number.isFinite(longitude) ||
      longitude < 0 ||
      longitude > 180
    ) {
      result.innerHTML = "<p>Enter valid GHA and longitude values. Longitude must be between 0° and 180°.</p>";
      return;
    }

    const signedLongitude = direction === "W"
      ? longitude
      : -longitude;

    const rawLHA = gha + signedLongitude;
    const lha = normalizeAngle(rawLHA);

    result.innerHTML = `
      <p>Local Hour Angle</p>
      <strong>${lha.toFixed(3)}°</strong>
      <p style="margin-top:10px">
        Formula:
        ${direction === "W"
          ? "LHA = GHA + West Longitude"
          : "LHA = GHA − East Longitude"}
      </p>
      <p style="margin-top:8px">
        Normalized to the range 000°–360°.
      </p>
    `;
  }


  function calculateTimeAngle() {
    const minutes = Number($("#cnTimeMinutes")?.value);
    const result = $("#cnTimeAngleResult");

    if (!Number.isFinite(minutes)) {
      result.innerHTML = "<p>Enter a valid time difference.</p>";
      return;
    }

    const angleMinutes = minutes * 15;
    const degrees = angleMinutes / 60;

    result.innerHTML = `
      <p>Equivalent Earth Rotation</p>
      <strong>${degrees.toFixed(4)}°</strong>
      <p style="margin-top:10px">
        Equivalent angle:
        ${angleMinutes.toFixed(2)}′
      </p>
      <p style="margin-top:8px">
        Based on approximately 15′ of arc per minute of time.
      </p>
    `;
  }


  /* =======================================================
     24. MOBILE NAVIGATION
  ======================================================= */

  function initMobileMenu() {
    const toggle = $("#cnMenuToggle");
    const nav = $("#cnHeaderNav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");

      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

      toggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

      refreshIcons();
    });

    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");

        toggle.innerHTML = '<i data-lucide="menu"></i>';
        refreshIcons();
      }
    });

    document.addEventListener("click", event => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");

        toggle.innerHTML = '<i data-lucide="menu"></i>';
        refreshIcons();
      }
    });
  }


  /* =======================================================
     25. PAGE INITIALIZATION
  ======================================================= */

  function init() {

    renderStars();

    const year = $("#cnCurrentYear");

    if (year) {
      year.textContent = new Date().getFullYear();
    }

    initMobileMenu();

    renderHome();

    refreshIcons();

    const loader = $(CONFIG.loader);

    const hideLoader = () => {
      loader?.classList.add("loaded");
    };

    window.addEventListener("load", () => {
      setTimeout(hideLoader, 500);
    }, { once: true });

    setTimeout(hideLoader, 3000);

    console.info(
      "MARITERRA Celestial Navigation initialized successfully."
    );
  }

})();