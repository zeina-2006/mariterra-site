
(() => {
  "use strict";

  /* =========================================================
     MARITERRA — MARINE DIESEL ENGINES
     Academic Discipline 07
     ========================================================= */

  const STORAGE = {
    progress: "mariterra_mde_progress_v1",
    bookmarks: "mariterra_mde_bookmarks_v1"
  };

  const PASS_MARK = 70;

  const $ = (selector) => document.querySelector(selector);

  const escapeHTML = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn("MARITERRA storage read failed:", error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn("MARITERRA storage write failed:", error);
    }
  }

  /* =========================================================
     MODULE CONTENT
     Each lesson contains academic explanations, figures,
     equations, engineering applications and case studies.
     ========================================================= */

  const modules = [

    {
      id: "fundamentals",
      title: "Marine Diesel Engine Fundamentals & Classification",
      shortTitle: "Fundamentals & Classification",
      level: "FOUNDATION",
      duration: "45–60 min",
      summary:
        "Engine principles, compression ignition, classification, propulsion duties and the marine operating environment.",

      intro: `
        A marine diesel engine is an internal-combustion prime mover that
        converts the chemical energy of fuel into mechanical work through
        compression ignition. In a propulsion installation, this mechanical
        output is transmitted directly or indirectly to the propeller.
        The engine must operate under demanding conditions involving
        continuous loading, variable sea states, changing ambient
        conditions, vibration, salt contamination and strict reliability
        requirements.
      `,

      sections: [
        {
          heading: "1. The diesel engine as an energy-conversion system",
          paragraphs: [
            `The process begins with the admission of air into the cylinder.
            The air is compressed until its pressure and temperature become
            sufficiently high for injected fuel to ignite. Fuel is delivered
            through an injection system as a finely atomized spray. The
            resulting combustion releases heat and increases the pressure
            acting on the piston.`,

            `The piston converts gas pressure into reciprocating force.
            Through the connecting rod and crank mechanism, this force
            produces crankshaft torque and rotational motion. The useful
            output is then available to drive a propeller, generator or
            another driven machine.`,

            `The engine is not an isolated machine. Its performance depends
            on fuel supply, cooling-water circulation, lubricating oil,
            starting air, exhaust handling, charge-air supply, monitoring
            and protective systems. A defect in one supporting system may
            reduce output or require the engine to be stopped.`
          ]
        },
        {
          heading: "2. Compression ignition and spark ignition",
          paragraphs: [
            `A conventional marine diesel engine uses compression ignition.
            Air is compressed first; fuel is injected near the end of the
            compression process. The high-temperature compressed air
            initiates ignition after a short ignition delay.`,

            `A spark-ignition engine instead uses an ignition source such
            as a spark plug to initiate combustion of an air-fuel mixture.
            This is a fundamental difference in the method of ignition,
            fuel preparation and combustion control.`
          ],
          table: {
            headers: ["Feature", "Compression ignition", "Spark ignition"],
            rows: [
              ["Ignition source", "Heat of compressed air", "External spark"],
              ["Fuel introduction", "Normally injected into cylinder", "Depends on engine design"],
              ["Compression ratio", "Generally higher", "Generally lower"],
              ["Marine application", "Main propulsion and auxiliaries", "Limited specialized applications"]
            ]
          }
        },
        {
          heading: "3. Classification by operating speed and duty",
          paragraphs: [
            `Marine diesel engines are commonly classified by operating
            speed and their intended duty. Low-speed engines are commonly
            large, slow-running two-stroke crosshead engines used for direct
            propulsion of large merchant ships. Medium-speed engines are
            widely used in propulsion and generating installations. High-speed
            engines are found in smaller vessels and specialized duties.`,

            `These categories are engineering conventions rather than
            universal boundaries. Actual speed ranges depend on the engine
            manufacturer, engine family and application. Always use the
            relevant engine specification when identifying a particular
            machine.`
          ],
          table: {
            headers: ["Category", "Typical characteristics", "Common duty"],
            rows: [
              ["Low-speed", "Large bore, long stroke, low rpm", "Direct main propulsion"],
              ["Medium-speed", "Moderate rpm, compact installation", "Propulsion and generator sets"],
              ["High-speed", "Higher rpm, compact power density", "Fast craft and auxiliary duties"]
            ]
          }
        },
        {
          heading: "4. Two-stroke and four-stroke architecture",
          paragraphs: [
            `A two-stroke engine completes its operating cycle in one
            crankshaft revolution. A four-stroke engine completes its
            operating cycle in two crankshaft revolutions. This difference
            affects gas exchange, firing frequency, valve or port
            arrangement, engine dimensions and the relationship between
            speed and power.`,

            `Large low-speed marine propulsion engines are commonly
            two-stroke designs. Medium-speed marine engines are commonly
            four-stroke designs, although the final choice depends on
            vessel type, propeller speed, space, efficiency, redundancy
            and maintenance strategy.`
          ]
        },
        {
          heading: "5. Marine operating environment",
          paragraphs: [
            `Marine engines are exposed to a distinctive operating
            environment. Salt-laden air accelerates corrosion; seawater
            cooling introduces scaling and biological fouling risks;
            fuel quality may vary; and the machinery foundation experiences
            dynamic forces from the engine and ship motion.`,

            `A ship's propulsion engine may be required to operate for
            extended periods at a high fraction of its rated output.
            Load changes can occur during manoeuvring, heavy weather,
            restricted-water operation and changes in propeller demand.
            Engine selection and maintenance therefore require attention
            to both steady-state and transient behaviour.`
          ]
        }
      ],

      images: [
        {
          src: "images/twin-marine-engines.png",
          alt: "Twin marine diesel engines installed in a vessel",
          caption:
            "Twin-engine arrangement: compare the two propulsion units, their foundations, access routes, associated services and the potential operational advantages of propulsion redundancy.",
          analysis: [
            "Identify the engine output ends and the direction of power transmission.",
            "Compare the arrangement of the two engines and the available maintenance access.",
            "Trace the supporting services required by each engine.",
            "Assess how a failure in one propulsion train could affect vessel manoeuvrability."
          ]
        }
      ],

      equations: [
        {
          label: "Energy conversion",
          formula: "Fuel chemical energy → Heat release → Gas work → Crankshaft power",
          note: "This is a conceptual energy pathway, not a claim that all fuel energy becomes useful shaft output."
        },
        {
          label: "Engine speed and cycle frequency",
          formula: "Two-stroke: cycles/min = N   |   Four-stroke: cycles/min = N / 2",
          note: "N is crankshaft speed in revolutions per minute. This relationship assumes one working cycle per cylinder for each stated cycle interval."
        }
      ],

      caseStudy: {
        title: "Operational case study — selecting a propulsion arrangement",
        scenario:
          `A vessel designer is comparing a direct-drive low-speed engine
          with a medium-speed engine connected through a reduction gearbox.
          The vessel requires efficient operation at a relatively low
          propeller speed and has limited machinery-space height.`,
        analysis: [
          "The direct-drive option may avoid gearbox transmission losses and provide a suitable propeller speed directly.",
          "The geared option may offer greater flexibility in engine placement and multiple-engine arrangements.",
          "The final decision must compare propeller matching, total installed mass, machinery-space geometry, redundancy, lifecycle cost and maintenance access."
        ],
        conclusion:
          "There is no universally superior arrangement. Propulsion selection is a system-level engineering decision."
      },

      insight:
        "Engine type cannot be selected by power rating alone. Propeller speed, hull resistance, operating profile, space, redundancy and lifecycle maintenance all influence the correct solution."
    },

    {
      id: "operating-cycles",
      title: "Two-Stroke and Four-Stroke Operating Cycles",
      shortTitle: "Operating Cycles",
      level: "CORE ENGINEERING",
      duration: "50–65 min",
      summary:
        "The four processes of the diesel cycle, valve events, scavenging and gas exchange.",

      intro: `
        The operating cycle describes how the engine cylinder admits air,
        compresses it, releases fuel energy and removes combustion products.
        Understanding the cycle is essential to interpreting indicator
        diagrams, valve timing, scavenging quality, exhaust temperature
        and engine performance.
      `,

      sections: [
        {
          heading: "1. The four thermodynamic processes",
          paragraphs: [
            `In a simplified diesel-engine cycle, compression raises the
            pressure and temperature of the trapped air. Fuel injection
            then initiates combustion. The expanding gases perform work on
            the piston, and the exhaust process removes combustion products
            before the next charge of air is admitted.`,

            `Real engines do not follow an ideal cycle exactly. Heat transfer
            to cylinder walls, finite combustion duration, pressure losses,
            leakage, gas-exchange restrictions and mechanical friction
            influence the actual pressure-volume diagram.`
          ],
          table: {
            headers: ["Process", "Physical event", "Engineering significance"],
            rows: [
              ["Compression", "Cylinder volume decreases", "Raises air pressure and temperature"],
              ["Combustion", "Injected fuel releases chemical energy", "Increases cylinder gas energy and pressure"],
              ["Expansion", "High-pressure gas drives piston downward", "Produces indicated work"],
              ["Gas exchange", "Exhaust leaves and fresh air enters", "Prepares cylinder for the next cycle"]
            ]
          }
        },
        {
          heading: "2. Four-stroke operating sequence",
          paragraphs: [
            `The four-stroke cycle consists of intake, compression, power
            and exhaust strokes. Each stroke corresponds approximately
            to 180 degrees of crankshaft rotation, giving a complete
            cycle over 720 degrees.`,

            `During intake, the inlet valve opens and air enters the
            cylinder. During compression, the valves are normally closed.
            Fuel is injected near the end of compression. Expansion follows
            combustion and produces useful work. During exhaust, the
            exhaust valve opens and the piston displaces combustion gases.`
          ]
        },
        {
          heading: "3. Two-stroke operating sequence",
          paragraphs: [
            `A two-stroke engine combines the required events into one
            crankshaft revolution. In a typical uniflow-scavenged marine
            engine, exhaust gas leaves through an exhaust valve in the
            cylinder cover while fresh air enters through scavenge ports
            in the lower cylinder liner.`,

            `As the piston approaches bottom dead centre, the scavenge
            ports are uncovered and pressurized air enters the cylinder.
            The exhaust valve is also open during the gas-exchange period.
            Fresh air displaces much of the remaining exhaust gas.
            As the piston rises, the ports close and the exhaust valve
            closes, allowing compression to begin.`,

            `The exact timing, overlap and sequence vary with engine
            design. Manufacturer timing diagrams must be used for
            specific engines.`
          ]
        },
        {
          heading: "4. Scavenging and charge-air quality",
          paragraphs: [
            `Scavenging is the process of removing residual exhaust gas
            and supplying fresh air to the cylinder. Poor scavenging can
            reduce oxygen availability, increase residual-gas fraction,
            disturb combustion and increase thermal loading.`,

            `Scavenging performance depends on scavenge pressure,
            port geometry, exhaust-valve timing, receiver arrangement,
            gas temperature, engine speed and the flow pattern within
            the cylinder. The objective is not merely to admit air,
            but to achieve effective cylinder clearing and charge renewal.`
          ]
        },
        {
          heading: "5. Valve timing and port timing",
          paragraphs: [
            `Valve timing defines when the inlet and exhaust valves open
            and close relative to crankshaft angle. Port timing defines
            when piston movement exposes or covers the scavenge and
            exhaust ports in port-controlled arrangements.`,

            `Early exhaust opening can provide more time for blowdown
            before scavenging begins, but it also reduces the expansion
            period available for useful work. Timing is therefore a
            compromise between work extraction, gas exchange and
            thermal constraints.`
          ]
        }
      ],

      images: [
        {
          src: "images/two-stroke-engine-installation.png",
          alt: "Two-stroke marine engine installation",
          caption:
            "Two-stroke engine installation: use the image to relate the cylinder structure and machinery arrangement to the operating sequence, exhaust path and scavenge-air supply.",
          analysis: [
            "Locate the cylinder units and identify the engine's overall configuration.",
            "Trace the scavenge-air route from the air receiver towards the cylinder ports.",
            "Identify the exhaust-gas route from the cylinder towards the exhaust receiver and turbocharger.",
            "Relate the large engine dimensions to its low-speed, high-torque propulsion duty."
          ]
        }
      ],

      equations: [
        {
          label: "Cycle duration",
          formula: "Two-stroke cycle = 360° crank angle",
          note: "One complete operating cycle occurs during one crankshaft revolution."
        },
        {
          label: "Four-stroke cycle",
          formula: "Four-stroke cycle = 720° crank angle",
          note: "One complete operating cycle requires two crankshaft revolutions."
        },
        {
          label: "Mean piston speed",
          formula: "Cₘ = 2 × L × N / 60",
          note: "Cₘ is mean piston speed in m/s, L is stroke in metres, and N is crankshaft speed in rpm."
        }
      ],

      caseStudy: {
        title: "Case study — poor scavenging performance",
        scenario:
          `A two-stroke engine shows rising exhaust temperatures and
          reduced performance. Scavenge-air pressure is lower than its
          normal value at a comparable load.`,
        analysis: [
          "Check the turbocharger compressor and turbine condition.",
          "Inspect air filters, charge-air cooler fouling and air-side pressure losses.",
          "Compare scavenge pressure across cylinders and review exhaust temperatures.",
          "Inspect scavenge ports and exhaust-valve operation according to the engine manual."
        ],
        conclusion:
          "Low scavenge pressure is a symptom, not a complete diagnosis. The investigation must distinguish an air-supply fault from a cylinder-specific combustion or gas-exchange problem."
      },

      insight:
        "A two-stroke engine does not simply perform the four strokes faster. Its gas-exchange architecture is fundamentally different and must be understood through crank-angle timing."
    },

    {
      id: "construction",
      title: "Engine Construction & Major Components",
      shortTitle: "Construction & Components",
      level: "CORE ENGINEERING",
      duration: "60–75 min",
      summary:
        "Cylinder structures, piston assemblies, crossheads, crankshafts, bearings and engine foundations.",

      intro: `
        The mechanical structure of a marine diesel engine must withstand
        high gas pressure, alternating mechanical loads, thermal gradients,
        vibration and long operating periods. Each major component has
        a defined mechanical function and contributes to the engine's
        structural integrity and reliability.
      `,

      sections: [
        {
          heading: "1. Main structural components",
          paragraphs: [
            `The bedplate forms the lower structural foundation of many
            large marine engines. It supports the crankshaft bearings
            and transfers engine loads to the ship's foundation.
            The frame box or column structure connects the upper engine
            structure to the bedplate.`,

            `The cylinder frame and cylinder cover contain the combustion
            space and support the associated gas-exchange and fuel-injection
            equipment. The cylinder liner provides the working surface
            against which the piston rings move.`,

            `Structural alignment is essential. Distortion, poor seating,
            incorrect bearing clearances or foundation movement may
            affect crankshaft alignment, bearing loading and component life.`
          ]
        },
        {
          heading: "2. Piston assembly",
          paragraphs: [
            `The piston receives the force generated by combustion pressure.
            Its crown is exposed to high temperatures and pressure.
            The piston rings provide gas sealing, help control lubricating
            oil and transfer heat from the piston to the liner.`,

            `Ring condition affects blow-by, compression performance,
            oil consumption and liner wear. Ring sticking, broken rings,
            excessive wear and incorrect clearances can cause serious
            operating problems.`
          ]
        },
        {
          heading: "3. Crosshead mechanism",
          paragraphs: [
            `In a large crosshead engine, the piston rod connects the
            piston to a crosshead. The crosshead guides the reciprocating
            assembly and transfers force through the connecting rod
            to the crankshaft.`,

            `The crosshead arrangement separates the piston movement
            from the angular motion of the connecting rod. It also
            allows the use of a dedicated cylinder lubrication arrangement
            in many designs, separate from the crankcase system.`,

            `Crosshead guides and bearings require correct lubrication,
            alignment and inspection. Abnormal guide-shoe wear or
            bearing temperature may indicate loading, lubrication
            or alignment problems.`
          ]
        },
        {
          heading: "4. Crankshaft and main bearings",
          paragraphs: [
            `The crankshaft converts reciprocating piston force into
            rotational torque. Its journals are supported by main
            bearings, while crankpins connect to the connecting rods
            or crosshead assemblies depending on engine design.`,

            `Crankshaft deflection measurements help assess alignment
            and bearing condition. The measurements must be taken
            using the maker's prescribed procedure and interpreted
            against the relevant engine limits.`,

            `Main bearings operate under high cyclic loads. Oil-film
            formation separates moving surfaces under normal
            hydrodynamic lubrication conditions. Loss of oil supply,
            contamination, excessive temperature or incorrect clearance
            can damage the bearing surface.`
          ]
        },
        {
          heading: "5. Connecting rod and load transmission",
          paragraphs: [
            `The connecting rod transmits force between the piston
            assembly and crankshaft. Its design must withstand
            alternating compression and tension loads, bending
            influences and dynamic forces.`,

            `The geometry of the crank mechanism determines the
            relationship between piston position and crank angle.
            This relationship influences piston velocity, acceleration
            and the instantaneous mechanical loading of the engine.`
          ]
        }
      ],

      images: [
        {
          src: "images/man-bw-5s50mc-engine.png",
          alt: "MAN B&W 5S50MC marine diesel engine",
          caption:
            "MAN B&W 5S50MC engine: identify the large low-speed engine architecture and relate the cylinder arrangement to the crankshaft, frame and propulsion duty.",
          analysis: [
            "Count and identify the cylinder units visible in the engine arrangement.",
            "Identify the structural frame and the lower crankshaft region.",
            "Consider how the engine's long stroke supports low-speed propulsion operation.",
            "Relate component access and lifting arrangements to maintenance planning."
          ]
        },
        {
          src: "images/marine-diesel-engine-cross-section.png",
          alt: "Marine diesel engine cross-section diagram",
          caption:
            "Cross-section reference: use the internal cutaway to trace the piston, liner, combustion chamber, connecting mechanism, crankshaft and gas-exchange spaces. Confirm exact component geometry against the engine maker's sectional drawing.",
          analysis: [
            "Locate the cylinder cover and combustion chamber.",
            "Trace the piston movement through the cylinder liner.",
            "Follow the force path from the piston through the connecting mechanism to the crankshaft.",
            "Identify the boundaries between combustion space, scavenge space and crankcase.",
            "Distinguish the lubricating-oil regions from the cooling-water passages."
          ]
        },
        {
          src: "images/piston-crosshead-crankshaft.png",
          alt: "Piston crosshead and crankshaft arrangement",
          caption:
            "Piston, crosshead and crankshaft: the image supports the study of reciprocating motion, crosshead guidance and the conversion of linear piston force into crankshaft torque.",
          analysis: [
            "Identify the piston and piston rod as the reciprocating assembly.",
            "Locate the crosshead and its guide surfaces.",
            "Follow the connecting rod towards the crankpin.",
            "Explain why the crankshaft converts linear force into rotary motion.",
            "Relate guide-shoe and bearing lubrication to wear prevention."
          ]
        }
      ],

      equations: [
        {
          label: "Crankshaft torque and power",
          formula: "P = 2πNT / 60",
          note: "P is power in watts, N is speed in rpm and T is torque in newton-metres."
        },
        {
          label: "Mean piston speed",
          formula: "Cₘ = 2LN / 60",
          note: "For a conventional slider-crank engine, the piston travels approximately twice the stroke per crankshaft revolution."
        }
      ],

      caseStudy: {
        title: "Case study — abnormal crosshead guide wear",
        scenario:
          `Inspection reveals uneven wear on one side of a crosshead
          guide shoe. The wear is more pronounced than on the opposite
          side and has increased since the previous inspection.`,
        analysis: [
          "Review guide clearance and the maker's wear limits.",
          "Check alignment and inspect the crosshead guide surfaces.",
          "Review lubrication supply, oil condition and possible contamination.",
          "Compare the findings with crankshaft deflection and bearing records.",
          "Inspect for abnormal loading, structural distortion or incorrect adjustment."
        ],
        conclusion:
          "Uneven wear should not be corrected by simply removing material. The underlying cause must be identified before adjustment or component replacement."
      },

      insight:
        "A sectional drawing is an engineering tool. The correct study method is to trace forces, fluids, heat and motion through the machine—not merely memorize component names."
    },

    {
      id: "fuel-injection",
      title: "Fuel Injection Systems & Fuel Quality",
      shortTitle: "Fuel Injection & Quality",
      level: "SYSTEM ENGINEERING",
      duration: "55–70 min",
      summary:
        "Fuel preparation, injection pumps, common-rail arrangements, atomization, timing and fuel conditioning.",

      intro: `
        The fuel system must deliver the correct quantity of fuel to each
        cylinder at the required pressure and timing. The quality of
        injection influences ignition delay, combustion duration, exhaust
        emissions, thermal loading and engine efficiency.
      `,

      sections: [
        {
          heading: "1. Fuel treatment and conditioning",
          paragraphs: [
            `Marine fuel may require heating, settling, centrifuging,
            filtration and viscosity control before reaching the engine.
            The required treatment depends on fuel grade, engine design,
            fuel-system arrangement and the applicable fuel specification.`,

            `Water, catalytic fines, sediment and incompatible fuel
            mixtures can damage injection equipment and increase
            wear. Fuel treatment must therefore be designed around
            representative fuel analysis and the engine manufacturer's
            requirements.`,

            `Viscosity at the injection equipment is important because
            it affects leakage, lubrication, pumping behaviour and
            atomization. Excessive heating can create other problems,
            including loss of viscosity and fuel-system instability.`
          ]
        },
        {
          heading: "2. Fuel injection pump",
          paragraphs: [
            `A conventional jerk-type injection pump meters and pressurizes
            fuel for delivery to the injector. Its operation is linked
            to engine timing and the required fuel quantity.`,

            `Pump wear, delivery-valve leakage, incorrect timing,
            sticking control elements or contamination may change
            the delivered quantity and injection characteristics.`
          ]
        },
        {
          heading: "3. Fuel injector and atomization",
          paragraphs: [
            `The injector introduces fuel into the combustion chamber
            through one or more nozzle holes. The spray breaks into
            droplets, interacts with the compressed air and evaporates
            before or during combustion.`,

            `Atomization depends on injection pressure, nozzle geometry,
            fuel properties, chamber density and temperature. Poor
            spray formation can cause incomplete combustion, local
            hot spots, smoke and deposits.`,

            `Nozzle-hole erosion, coking, needle sticking and poor
            sealing can alter spray shape and injection quantity.`
          ]
        },
        {
          heading: "4. Common-rail fuel systems",
          paragraphs: [
            `In a common-rail arrangement, high-pressure fuel is stored
            in a shared rail or accumulator. Electronically controlled
            injection valves determine the timing and quantity of fuel
            delivered to the cylinder.`,

            `Depending on the design, the system can support flexible
            injection patterns and precise control. The rail pressure,
            electronic control logic, sensors and injectors must operate
            as a coordinated system.`,

            `Common-rail systems introduce additional requirements for
            high-pressure integrity, electronic diagnostics, sensor
            validation and safe isolation procedures.`
          ]
        },
        {
          heading: "5. Fuel quality and engine reliability",
          paragraphs: [
            `Fuel analysis should be interpreted using the relevant
            specification and engine guidance. Density, viscosity,
            sulphur content, water, ash, sediment, ignition quality
            and catalytic fines may affect handling and combustion.`,

            `A fuel changeover procedure must consider compatibility,
            temperature, viscosity, mixing behaviour and the maker's
            instructions. Rapid temperature changes can cause thermal
            stress or leakage problems in some fuel-system components.`
          ]
        }
      ],

      images: [
        {
          src: "images/sulzer-rt-flex-engine-room.png",
          alt: "Sulzer RT-flex engine room installation",
          caption:
            "RT-flex engine-room reference: examine the relationship between the engine, fuel equipment, control equipment, access arrangements and supporting machinery. The precise location of individual components varies by vessel and engine version.",
          analysis: [
            "Identify the main engine and its surrounding service equipment.",
            "Look for the fuel supply and conditioning arrangement.",
            "Consider how high-pressure fuel equipment is isolated and maintained.",
            "Relate electronic control equipment to engine monitoring and injection control."
          ]
        }
      ],

      equations: [
        {
          label: "Fuel mass flow",
          formula: "ṁf = mf × n",
          note: "For a defined repeating event, mf is fuel mass per event and n is the number of events per second. Total engine flow requires summing all cylinders and events."
        },
        {
          label: "Brake-specific fuel consumption",
          formula: "BSFC = ṁf / Pb",
          note: "BSFC is commonly expressed in g/kWh when fuel mass flow is converted to g/h and brake power is in kW."
        }
      ],

      caseStudy: {
        title: "Case study — poor combustion after a fuel change",
        scenario:
          `Following a fuel changeover, the engine develops unstable
          running and increased exhaust-temperature differences between
          cylinders.`,
        analysis: [
          "Verify the fuel-changeover record, compatibility and temperature history.",
          "Check viscosity at the engine inlet against the maker's requirement.",
          "Review filters, separators, differential pressure and fuel-system contamination.",
          "Compare cylinder exhaust temperatures and inspect injection equipment using approved procedures.",
          "Review load, injection timing and engine monitoring records before concluding that the fuel alone is responsible."
        ],
        conclusion:
          "A change in fuel quality can expose weaknesses in fuel treatment or injection condition. Diagnosis requires evidence from both the fuel system and cylinder performance."
      },

      insight:
        "High injection pressure alone does not guarantee good combustion. Spray geometry, fuel properties, chamber air motion and injection timing must work together."
    },

    {
      id: "combustion",
      title: "Diesel Combustion & Heat Release",
      shortTitle: "Combustion & Heat Release",
      level: "THERMODYNAMICS",
      duration: "55–70 min",
      summary:
        "Ignition delay, premixed and diffusion combustion, pressure development, heat release and abnormal combustion.",

      intro: `
        Combustion in a diesel engine is a time-dependent process involving
        fuel injection, atomization, evaporation, chemical reactions and
        heat release. The resulting pressure development determines the
        force acting on the piston and has a major influence on efficiency,
        mechanical loading and emissions.
      `,

      sections: [
        {
          heading: "1. Ignition delay",
          paragraphs: [
            `Ignition delay is the interval between the start of fuel
            injection and the detectable start of combustion. It includes
            physical processes such as atomization and evaporation,
            as well as chemical preparation and pre-reaction processes.`,

            `A longer ignition delay can allow more fuel to accumulate
            before significant combustion begins. This may produce
            a stronger initial premixed combustion phase and a rapid
            pressure rise, depending on operating conditions.`,

            `Ignition delay is affected by air temperature, pressure,
            fuel properties, injection timing, spray characteristics
            and engine load.`
          ]
        },
        {
          heading: "2. Stages of diesel combustion",
          paragraphs: [
            `A simplified diesel combustion model commonly describes
            an initial premixed phase, a mixing-controlled or diffusion
            phase and a late combustion phase.`,

            `During premixed combustion, fuel prepared during the
            ignition-delay period burns rapidly. During mixing-controlled
            combustion, the rate is strongly influenced by the rate
            at which fuel and oxygen mix. Late combustion may involve
            remaining fuel, slower-burning regions and post-flame
            oxidation.`,

            `The relative importance and duration of these stages
            vary with engine design, load, speed, injection strategy
            and fuel characteristics.`
          ]
        },
        {
          heading: "3. Pressure rise and mechanical loading",
          paragraphs: [
            `The cylinder pressure trace reveals how pressure changes
            with crank angle. Excessively rapid pressure rise may
            increase mechanical stress, noise and vibration. A delayed
            or weak pressure development may indicate poor combustion
            or a problem with fuel delivery or air supply.`,

            `The maximum cylinder pressure and the crank angle at which
            it occurs are important indicators, but neither should
            be interpreted alone. Indicator diagrams, exhaust
            temperatures, load and the maker's operating limits
            should be assessed together.`
          ]
        },
        {
          heading: "4. Heat release analysis",
          paragraphs: [
            `Heat-release analysis estimates the apparent rate at which
            chemical energy is transferred to the cylinder gas.
            It is often derived from cylinder pressure and volume
            data using a thermodynamic model.`,

            `The result depends on assumptions about the working gas,
            specific heat ratio, heat transfer and measurement quality.
            It should be treated as an analytical estimate rather
            than a direct measurement of every chemical reaction.`
          ]
        }
      ],

      equations: [
        {
          label: "Ideal-gas relation",
          formula: "pV = mRT",
          note: "p is absolute pressure, V is gas volume, m is gas mass, R is the specific gas constant and T is absolute temperature."
        },
        {
          label: "Simplified apparent heat-release relation",
          formula: "dQ ≈ [γ/(γ−1)]p dV + [1/(γ−1)]V dp",
          note: "This simplified expression assumes a constant specific-heat ratio γ and neglects or simplifies heat-transfer and other effects. It is not a complete engine heat-release model."
        }
      ],

      images: [
        {
          src: "images/marine-diesel-engine-cross-section.png",
          alt: "Marine diesel engine combustion chamber cross-section",
          caption:
            "Use the sectional view to identify the combustion space, injector position, piston crown and cylinder liner. The image is a structural reference; actual spray and flame development require specialized combustion visualization or simulation.",
          analysis: [
            "Locate the fuel injector in relation to the combustion chamber.",
            "Explain how the piston crown and chamber geometry influence air motion.",
            "Describe why injector condition affects spray distribution.",
            "Identify surfaces exposed to high combustion temperatures."
          ]
        }
      ],

      caseStudy: {
        title: "Case study — unusually high cylinder pressure",
        scenario:
          `A cylinder shows a higher maximum firing pressure than
          comparable cylinders at a similar engine load.`,
        analysis: [
          "Confirm the indicator instrument calibration and measurement procedure.",
          "Compare injection timing and fuel index with the other cylinders.",
          "Review the cylinder pressure curve, not only the maximum value.",
          "Check fuel injector condition and the relevant combustion parameters.",
          "Apply the maker's adjustment limits and approved balancing procedure."
        ],
        conclusion:
          "A high pressure reading may arise from combustion differences or measurement error. No adjustment should be made until the reading and its cause are verified."
      },

      insight:
        "Maximum cylinder pressure, pressure-rise rate and indicated work describe different aspects of combustion. They should never be treated as interchangeable performance indicators."
    },

    {
      id: "starting-control",
      title: "Starting, Reversing & Engine Control",
      shortTitle: "Starting & Engine Control",
      level: "CONTROL SYSTEMS",
      duration: "45–60 min",
      summary:
        "Starting-air systems, interlocks, turning gear, reversing logic, control stations and safety protections.",

      intro: `
        Starting and reversing systems coordinate mechanical, pneumatic,
        hydraulic and electronic functions. Their purpose is to bring
        the engine safely into operation, establish the correct direction
        of rotation where required, and prevent unsafe starting conditions.
      `,

      sections: [
        {
          heading: "1. Starting-air principle",
          paragraphs: [
            `Many large marine diesel engines use compressed air to
            initiate rotation. Starting air is admitted to selected
            cylinders through starting valves according to the engine
            starting sequence.`,

            `The compressed air acts on the piston and creates crankshaft
            torque. Once the engine reaches sufficient speed and the
            combustion process becomes self-sustaining, the starting-air
            supply is cut off.`,

            `The system commonly includes air compressors, air receivers,
            drains, non-return arrangements, pressure regulation,
            starting valves and control equipment. Exact architecture
            differs between engine designs.`
          ]
        },
        {
          heading: "2. Starting interlocks and protections",
          paragraphs: [
            `Starting interlocks prevent the engine from starting
            under prohibited conditions. Typical checks may include
            turning-gear disengagement, control-air availability,
            starting-air pressure, lubricating-oil readiness and
            correct control position.`,

            `The actual interlock list is engine-specific. Operators
            must use the approved starting checklist and the vessel's
            safety management procedures rather than relying on a
            generic list.`
          ]
        },
        {
          heading: "3. Reversing systems",
          paragraphs: [
            `A reversible engine changes the relationship between
            fuel injection, exhaust-valve events and crankshaft
            rotation so that the engine can operate in the opposite
            direction.`,

            `Mechanical, hydraulic or electronically controlled
            arrangements may be used depending on the engine design.
            Some installations use controllable-pitch propellers
            and do not require the main engine itself to reverse.`,

            `The reversing sequence must be completed and verified
            before starting in the opposite direction.`
          ]
        },
        {
          heading: "4. Remote control and engine-room control",
          paragraphs: [
            `Modern installations may provide control from the bridge,
            engine control room and local engine-side station.
            Control transfer must follow defined procedures and
            include positive confirmation of which station has authority.`,

            `Control systems monitor speed, load, pressures,
            temperatures, alarms and safety conditions. Control
            commands and protective actions must be distinguishable
            from ordinary monitoring functions.`
          ]
        }
      ],

      images: [
        {
          src: "images/sulzer-rt-flex-engine-room.png",
          alt: "Marine engine room with RT-flex engine installation",
          caption:
            "Engine-room arrangement reference: consider where local controls, engine-side access, service equipment and monitoring interfaces may be located. The exact control architecture must be confirmed from the ship's approved drawings.",
          analysis: [
            "Identify likely local operating and inspection positions.",
            "Consider the operator's access to emergency stopping arrangements.",
            "Relate control stations to the engine's pneumatic and electronic systems.",
            "Explain why control transfer and command authority must be unambiguous."
          ]
        }
      ],

      equations: [
        {
          label: "Ideal gas relation for receiver analysis",
          formula: "pV = mRT",
          note: "Useful for understanding the relationship between receiver pressure, volume, gas mass and temperature. Real receiver calculations must account for heat transfer and the actual charging or discharging process."
        }
      ],

      caseStudy: {
        title: "Case study — engine fails to start",
        scenario:
          `The main engine does not rotate when a start command
          is given. The starting-air receiver pressure appears
          normal.`,
        analysis: [
          "Confirm that the turning gear is fully disengaged and its interlock is satisfied.",
          "Verify the active control station and the starting command path.",
          "Check the control-air supply and relevant pneumatic valves.",
          "Review the starting-air distributor or electronic starting sequence as applicable.",
          "Check alarms and maker-specific fault indications before attempting another start."
        ],
        conclusion:
          "Normal receiver pressure does not prove that starting air reaches the cylinders. The fault may exist in the control, distribution, interlock or valve system."
      },

      insight:
        "A start command is not the same as a successful start. Starting is a sequence of verified conditions, not simply the opening of an air valve."
    },

    {
      id: "lubrication-cooling",
      title: "Lubrication Systems & Thermal Management",
      shortTitle: "Lubrication & Cooling",
      level: "SUPPORTING SYSTEMS",
      duration: "65–80 min",
      summary:
        "Lubricating-oil circuits, bearing films, cylinder lubrication, cooling circuits, heat exchangers and temperature control.",

      intro: `
        Lubrication and cooling systems protect the engine against
        friction, wear and excessive temperature. They also help
        maintain clearances, remove contaminants and control the
        thermal environment in which combustion and mechanical
        operation take place.
      `,

      sections: [
        {
          heading: "1. Functions of lubricating oil",
          paragraphs: [
            `Lubricating oil reduces friction between moving surfaces,
            helps remove heat, carries contaminants towards filtration
            equipment, protects against corrosion and can contribute
            to sealing in certain interfaces.`,

            `The oil must maintain suitable viscosity and film strength
            under the relevant temperature, pressure, load and speed
            conditions. Contamination by water, fuel, combustion
            products or metallic particles may reduce its protective
            performance.`,

            `Oil analysis can provide evidence about wear metals,
            water contamination, oxidation, viscosity change and
            additive condition. Sampling technique and laboratory
            interpretation are important to avoid misleading conclusions.`
          ]
        },
        {
          heading: "2. Hydrodynamic lubrication",
          paragraphs: [
            `In a hydrodynamic bearing, relative motion and bearing
            geometry create a pressurized oil film that separates
            the moving surfaces. The load is supported by pressure
            developed within the lubricant film.`,

            `The condition of the oil film depends on viscosity,
            speed, bearing clearance, load, temperature, alignment
            and oil supply. A reduction in film thickness can increase
            the risk of metal-to-metal contact.`,

            `Boundary and mixed lubrication may occur during start-up,
            shutdown or abnormal operating conditions. This is why
            pre-lubrication and correct starting procedures matter.`
          ]
        },
        {
          heading: "3. Cylinder lubrication",
          paragraphs: [
            `Large crosshead engines may use a dedicated cylinder
            lubrication system. Its purpose includes lubrication
            of the liner-piston-ring interface, neutralization
            of acidic combustion products where applicable and
            management of deposits.`,

            `Cylinder-oil feed rate and oil grade must follow
            manufacturer guidance and be adjusted only using
            approved procedures and operating evidence.`
          ]
        },
        {
          heading: "4. Cooling-water systems",
          paragraphs: [
            `Marine engines commonly use a combination of fresh-water
            and seawater circuits. A fresh-water circuit may circulate
            through engine jackets and transfer heat through a
            heat exchanger to a seawater circuit.`,

            `Central cooling arrangements may use a central cooler
            to cool several fresh-water circuits. The actual system
            may include high-temperature and low-temperature
            circuits, temperature-control valves, pumps, expansion
            tanks and monitoring points.`,

            `Seawater-side fouling, corrosion, leakage or restricted
            flow can reduce heat-transfer performance. Fresh-water
            leakage or poor chemical treatment can also damage
            internal cooling passages.`
          ]
        },
        {
          heading: "5. Heat exchangers and thermal control",
          paragraphs: [
            `A heat exchanger transfers thermal energy between
            fluids without intentionally mixing them. Marine
            installations may use plate or shell-and-tube designs.`,

            `Heat-transfer performance is affected by flow rate,
            temperature difference, surface area, fouling and
            fluid properties. A rising outlet temperature may
            indicate increased heat load, reduced flow or degraded
            heat-transfer performance.`
          ]
        }
      ],

      images: [
        {
          src: "images/marine-engine-room.png",
          alt: "Marine engine room with propulsion and auxiliary machinery",
          caption:
            "Marine engine-room view: use the installation to understand why the main engine depends on pumps, coolers, filters, tanks, pipework and auxiliary equipment. Individual system routes must be confirmed using the vessel's piping diagrams.",
          analysis: [
            "Identify the main engine and surrounding auxiliary machinery.",
            "Look for pump and heat-exchanger groups where visible.",
            "Trace how service systems occupy the machinery space.",
            "Explain why access, isolation and maintenance clearance are important.",
            "Relate the machinery arrangement to safe operation and emergency response."
          ]
        }
      ],

      equations: [
        {
          label: "Heat transfer rate",
          formula: "Q̇ = ṁ × cp × ΔT",
          note: "Q̇ is heat-transfer rate in watts, ṁ is mass flow rate in kg/s, cp is specific heat capacity in J/(kg·K), and ΔT is temperature change in kelvin."
        },
        {
          label: "Hydrodynamic bearing concept",
          formula: "Oil-film pressure supports the applied bearing load",
          note: "Actual bearing analysis requires geometry, clearance, viscosity, speed, load and boundary conditions. There is no single universal formula for all marine engine bearings."
        }
      ],

      caseStudy: {
        title: "Case study — rising jacket-water temperature",
        scenario:
          `The engine jacket-water outlet temperature rises above
          its normal operating trend while engine load remains
          approximately steady.`,
        analysis: [
          "Verify the temperature measurement and compare it with independent readings.",
          "Check fresh-water pump operation, flow indication and relevant valve positions.",
          "Review cooler inlet and outlet temperatures on both fluid sides.",
          "Investigate seawater flow restriction, cooler fouling and abnormal pressure drop.",
          "Check expansion-tank level, leakage and the approved cooling-water treatment condition."
        ],
        conclusion:
          "Temperature rise is an observed symptom. The investigation must establish whether the cause is increased heat generation, reduced coolant flow or impaired heat transfer."
      },

      insight:
        "Cooling and lubrication are not independent conveniences. Their condition directly affects component clearances, bearing-film integrity, wear rate and the engine's ability to sustain load."
    },

    {
      id: "turbocharging",
      title: "Turbocharging, Scavenging & Exhaust Gas",
      shortTitle: "Turbocharging & Exhaust",
      level: "AIR & GAS SYSTEMS",
      duration: "55–70 min",
      summary:
        "Turbocharger operation, compressor and turbine behaviour, charge-air cooling, exhaust receivers and system losses.",

      intro: `
        Turbocharging increases the mass of air supplied to the engine
        by using energy from the exhaust gas to drive a compressor.
        Greater air availability supports the combustion of more fuel
        within the engine's operating limits and can improve power
        density and efficiency.
      `,

      sections: [
        {
          heading: "1. Turbocharger operating principle",
          paragraphs: [
            `Exhaust gas leaving the engine enters the turbine and
            expands across the turbine wheel. The turbine extracts
            part of the exhaust-gas energy and transmits it through
            a shaft to the compressor wheel.`,

            `The compressor draws in ambient air and raises its
            pressure. The compressed air is then cooled in a
            charge-air cooler before entering the scavenge receiver
            or intake manifold, depending on the engine arrangement.`,

            `The turbine and compressor must operate as a matched
            rotating system. Fouling, damage, leakage, poor gas
            flow or incorrect clearances can affect turbocharger
            performance.`
          ]
        },
        {
          heading: "2. Compressor and turbine",
          paragraphs: [
            `The compressor raises air pressure but also raises
            air temperature. Cooling the charge air increases
            its density and can improve the mass of oxygen supplied
            to the cylinder.`,

            `The turbine converts part of the exhaust-gas energy
            into shaft work. Turbine performance depends on
            exhaust mass flow, temperature, pressure ratio,
            gas properties and turbine condition.`,

            `Compressor surge is an unstable flow condition that
            may involve flow oscillations and pressure fluctuations.
            It is not the same as normal changes in engine load.
            Turbocharger operating limits and maker guidance
            must be followed.`
          ]
        },
        {
          heading: "3. Charge-air cooling",
          paragraphs: [
            `The charge-air cooler removes heat from compressed
            air. Its performance depends on cooling-water conditions,
            air-side and water-side fouling, flow rates and
            temperature difference.`,

            `A fouled cooler may reduce heat transfer and increase
            charge-air temperature. This can reduce air density
            and influence combustion and exhaust temperatures.`,

            `Excessive condensation in the charge-air system
            may require effective drainage and inspection
            according to the engine design.`
          ]
        },
        {
          heading: "4. Exhaust-gas system",
          paragraphs: [
            `The exhaust system collects and directs combustion
            products through exhaust valves, receivers, turbocharger
            turbines and downstream piping.`,

            `Exhaust back pressure and flow resistance influence
            engine gas exchange. Deposits, restrictions and
            leakage can alter system performance and temperature
            distribution.`,

            `Exhaust temperature is an important monitoring
            parameter, but it must be interpreted in relation
            to load, cylinder balance, ambient conditions and
            engine-specific operating limits.`
          ]
        }
      ],

      images: [
        {
          src: "images/marine-engine-room.png",
          alt: "Marine engine room arrangement",
          caption:
            "Engine-room context for air and exhaust systems: identify the space available for exhaust receivers, turbochargers, charge-air coolers and their associated pipework. Exact routing is installation-specific.",
          analysis: [
            "Locate the main engine exhaust-side region where visible.",
            "Consider the physical route from engine exhaust to turbocharger turbine.",
            "Relate compressor discharge to charge-air cooling and the scavenge receiver.",
            "Identify access and insulation considerations around hot exhaust equipment."
          ]
        }
      ],

      equations: [
        {
          label: "Ideal-gas density",
          formula: "ρ = p / (RT)",
          note: "For a given gas composition, increasing absolute pressure or reducing absolute temperature increases density."
        },
        {
          label: "Compressor pressure ratio",
          formula: "πc = p₂ / p₁",
          note: "Use absolute pressures at compressor discharge and inlet, not gauge pressure."
        },
        {
          label: "Charge-air heat removal",
          formula: "Q̇ = ṁair × cp × (T₁ − T₂)",
          note: "T₁ and T₂ are charge-air temperatures before and after cooling, respectively, under the stated flow direction."
        }
      ],

      caseStudy: {
        title: "Case study — rising exhaust temperature and low air pressure",
        scenario:
          `At a comparable engine load, the scavenge-air pressure
          decreases and exhaust temperature rises across several
          cylinders.`,
        analysis: [
          "Check the air filter and compressor inlet for restriction.",
          "Review compressor condition and charge-air cooler pressure drop.",
          "Inspect cooler fouling and cooling-water performance.",
          "Review exhaust-side restrictions and turbine condition.",
          "Compare the trend with fuel index, engine speed and cylinder-specific temperatures."
        ],
        conclusion:
          "The combined trend suggests an air-system or turbocharger issue, but the diagnosis must be supported by pressure, temperature and inspection evidence."
      },

      insight:
        "A turbocharger is an energy-recovery machine, not a free source of air. Its output depends on exhaust energy, compressor demand and the matching of both sides."
    },

    {
      id: "performance-maintenance",
      title: "Engine Performance, Monitoring & Maintenance",
      shortTitle: "Performance & Maintenance",
      level: "ADVANCED APPLICATION",
      duration: "70–90 min",
      summary:
        "Indicated and brake power, efficiency, fuel consumption, condition monitoring, maintenance and failure diagnosis.",

      intro: `
        Engine performance analysis connects thermodynamic behaviour
        with the actual condition of the propulsion plant. It uses
        pressure, temperature, speed, torque, fuel consumption and
        exhaust measurements to evaluate output, efficiency and
        developing faults.
      `,

      sections: [
        {
          heading: "1. Indicated power and brake power",
          paragraphs: [
            `Indicated power is the power developed by gas pressure
            acting on the pistons. It is estimated from cylinder
            pressure-volume behaviour and engine geometry.`,

            `Brake power is the useful mechanical power available
            at the engine output shaft. The difference between
            indicated and brake power represents mechanical losses
            within the engine.`,

            `Shaft power measured elsewhere in the propulsion train
            may differ from engine brake power because of gearbox,
            coupling and shaft-line losses. Measurement location
            must always be stated.`
          ]
        },
        {
          heading: "2. Mean effective pressure",
          paragraphs: [
            `Mean effective pressure is a hypothetical constant
            pressure that would produce the same net work over
            the cycle as the actual varying cylinder pressure.`,

            `Indicated mean effective pressure relates to indicated
            work. Brake mean effective pressure relates to brake
            output. They must not be confused when comparing
            calculated engine power.`
          ]
        },
        {
          heading: "3. Specific fuel consumption",
          paragraphs: [
            `Specific fuel consumption expresses the mass of fuel
            consumed per unit of useful energy output. Brake-specific
            fuel consumption is commonly expressed in grams
            per kilowatt-hour.`,

            `The value must be compared at a stated load and
            under defined measurement conditions. Fuel flow
            measurement, fuel density correction, engine load,
            auxiliary consumption and test conditions can affect
            the result.`,

            `A lower BSFC generally indicates better fuel economy
            at the measurement point, but it does not alone
            establish total vessel efficiency or emissions performance.`
          ]
        },
        {
          heading: "4. Engine monitoring and trend analysis",
          paragraphs: [
            `Useful monitoring parameters include cylinder
            exhaust temperature, scavenge pressure, cooling-water
            temperature, lubricating-oil pressure, bearing
            temperature, turbocharger speed and fuel consumption.`,

            `A trend is often more informative than a single
            reading. A gradual rise may reveal fouling or wear,
            while a sudden deviation may indicate a developing
            fault or a failed sensor.`,

            `Measurements should be checked for sensor accuracy,
            consistent load conditions, correct units and
            appropriate comparison baselines.`
          ]
        },
        {
          heading: "5. Indicator diagrams",
          paragraphs: [
            `An indicator diagram plots cylinder pressure against
            cylinder volume or crank angle. It can reveal
            compression behaviour, combustion development,
            maximum pressure and expansion characteristics.`,

            `An indicator diagram must be interpreted using
            the correct engine reference data and measurement
            procedure. Incorrect sensor calibration, phasing
            or data acquisition can lead to false conclusions.`
          ]
        },
        {
          heading: "6. Maintenance and overhauling",
          paragraphs: [
            `Planned maintenance combines routine inspection,
            condition monitoring, lubrication management,
            adjustment, cleaning and component replacement
            according to the engine maker's instructions.`,

            `Overhauling may involve cylinder-cover inspection,
            piston withdrawal, liner measurement, ring inspection,
            bearing checks, fuel equipment testing and crankshaft
            condition assessment.`,

            `The work scope depends on running hours, measured
            condition, operating history, maker limits and
            applicable safety procedures.`
          ]
        },
        {
          heading: "7. Failure analysis and troubleshooting",
          paragraphs: [
            `A structured investigation begins by defining the
            symptom and operating conditions. The engineer
            gathers alarm history, trends, inspection findings
            and measurement data before forming possible causes.`,

            `Each hypothesis should be tested using safe,
            controlled checks. The investigation should
            distinguish root cause from secondary damage
            and document corrective action and verification.`,

            `Never bypass protective devices or change
            engine settings outside approved procedures
            as a shortcut to troubleshooting.`
          ]
        }
      ],

      images: [
        {
          src: "images/piston-crosshead-crankshaft.png",
          alt: "Piston crosshead and crankshaft mechanism",
          caption:
            "Mechanical power path: relate cylinder pressure to piston force, crosshead movement, connecting-rod force and crankshaft torque.",
          analysis: [
            "Identify the mechanical interfaces that transfer gas force.",
            "Explain how bearing condition affects mechanical losses.",
            "Relate friction and lubrication to the difference between indicated and brake power.",
            "Discuss how alignment and wear can influence vibration and reliability."
          ]
        },
        {
          src: "images/sulzer-rt-flex-engine-room.png",
          alt: "Sulzer RT-flex engine room",
          caption:
            "Operational monitoring context: engine-room measurements and inspection records should be interpreted together with engine load, speed, fuel condition and maker-specific limits.",
          analysis: [
            "Identify possible locations for monitoring and inspection.",
            "Explain why trend records should be compared at similar loads.",
            "Relate abnormal exhaust temperatures to possible cylinder and air-system issues.",
            "Describe why maintenance records are part of technical diagnosis."
          ]
        }
      ],

      equations: [
        {
          label: "Indicated power — two-stroke engine",
          formula: "IP = pₘ × L × A × N × z / 60",
          note: "IP in watts; pₘ is indicated mean effective pressure in Pa; L is stroke in metres; A is piston area in m²; N is rpm; z is cylinder count. Assumes one working cycle per cylinder per revolution."
        },
        {
          label: "Indicated power — four-stroke engine",
          formula: "IP = pₘ × L × A × N × z / 120",
          note: "The factor 120 accounts for one working cycle every two crankshaft revolutions. All other units are as stated above."
        },
        {
          label: "Brake power",
          formula: "BP = 2πNT / 60",
          note: "BP in watts, N in rpm and T in N·m."
        },
        {
          label: "Mechanical efficiency",
          formula: "ηm = BP / IP",
          note: "Use brake and indicated power from compatible measurement conditions."
        },
        {
          label: "Brake-specific fuel consumption",
          formula: "BSFC = fuel mass flow / brake power",
          note: "Convert the final units consistently, commonly to g/kWh."
        }
      ],

      caseStudy: {
        title: "Case study — cylinder performance imbalance",
        scenario:
          `One cylinder shows a higher exhaust temperature,
          while the engine maintains approximately constant
          total load. The other cylinders remain closer to
          their normal operating trends.`,
        analysis: [
          "Verify the temperature sensor and compare the reading with an independent measurement if available.",
          "Review cylinder fuel index and injection timing data.",
          "Compare indicator diagrams and compression behaviour.",
          "Check injector condition and the cylinder's air supply.",
          "Inspect for exhaust-valve leakage, deposits or other mechanical causes using approved procedures.",
          "Record the diagnosis, corrective action and post-maintenance verification."
        ],
        conclusion:
          "A single high exhaust-temperature reading does not identify a failed injector by itself. Several combustion, air-flow, valve and measurement faults can produce similar symptoms."
      },

      insight:
        "Performance analysis is strongest when independent measurements agree. A single parameter rarely identifies the root cause of a marine engine fault."
    },

    {
      id: "emissions",
      title: "Emissions, Efficiency & Modern Engine Technologies",
      shortTitle: "Emissions & Modern Technologies",
      level: "FUTURE TECHNOLOGY",
      duration: "55–70 min",
      summary:
        "NOx, SOx, particulate matter, greenhouse gases, energy efficiency and emerging marine engine technologies.",

      intro: `
        Modern marine diesel engineering must balance propulsion
        performance, reliability, fuel economy and environmental
        requirements. Emissions depend on fuel properties,
        combustion conditions, engine design and exhaust treatment.
      `,

      sections: [
        {
          heading: "1. Main exhaust emissions",
          paragraphs: [
            `Nitrogen oxides form through high-temperature combustion
            processes involving nitrogen and oxygen. Their formation
            is influenced by combustion temperature, oxygen
            availability, residence time and engine strategy.`,

            `Sulphur oxides are primarily associated with sulphur
            in the fuel. Fuel sulphur limits and applicable
            emission-control requirements influence fuel selection
            and exhaust-treatment arrangements.`,

            `Particulate matter includes solid and liquid particles
            formed through combustion and other processes.
            Its composition and quantity depend on fuel,
            combustion quality and engine operation.`,

            `Carbon dioxide is directly linked to the carbon
            content of fuel and the amount consumed. Improving
            fuel efficiency can reduce carbon dioxide emissions
            per unit of useful work, although total emissions
            also depend on operating profile and energy source.`
          ]
        },
        {
          heading: "2. Emission-control approaches",
          paragraphs: [
            `NOx-control approaches may include combustion
            optimization, exhaust-gas recirculation, water-based
            techniques or selective catalytic reduction,
            depending on engine design and regulatory context.`,

            `SOx control may involve compliant fuel or approved
            exhaust-gas cleaning systems. Particulate reduction
            can involve fuel-quality management, combustion
            optimization and exhaust after-treatment technologies.`,

            `Technology selection must consider certification,
            operating area, maintenance, consumables, waste
            handling, safety and the applicable regulatory regime.`
          ]
        },
        {
          heading: "3. Engine efficiency and waste-heat recovery",
          paragraphs: [
            `Fuel energy is distributed among useful mechanical
            output, exhaust-gas energy, cooling losses,
            radiation and other losses. Waste-heat recovery
            systems may use exhaust energy to generate steam
            or provide other useful energy services.`,

            `The benefit of waste-heat recovery depends on
            engine load profile, exhaust conditions, system
            design, heat demand and maintenance condition.`
          ]
        },
        {
          heading: "4. Alternative fuels and dual-fuel engines",
          paragraphs: [
            `Marine engine development includes dual-fuel
            systems and engines designed for fuels such as
            LNG, methanol and other emerging energy carriers.
            Each fuel has distinct storage, handling,
            combustion, safety and lifecycle-emissions
            considerations.`,

            `A fuel cannot be judged only by its combustion
            emissions at the engine. A complete assessment
            considers production, transport, storage,
            conversion efficiency, methane slip where relevant,
            and lifecycle greenhouse-gas emissions.`
          ]
        },
        {
          heading: "5. Digitalization and condition-based maintenance",
          paragraphs: [
            `Modern engine installations increasingly use
            electronic control, remote monitoring, sensor
            networks, performance analytics and condition-based
            maintenance.`,

            `Digital systems can improve fault detection and
            maintenance planning, but their output depends
            on sensor quality, data integrity, model validation
            and engineering interpretation.`,

            `A predictive-maintenance alert is an indication
            requiring investigation, not proof that a component
            has failed.`
          ]
        }
      ],

      images: [
        {
          src: "images/marine-engine-room.png",
          alt: "Marine engine room machinery installation",
          caption:
            "Modern engine-room context: efficiency and emissions technologies are integrated into a larger propulsion and auxiliary plant. System boundaries must be defined before comparing energy or emissions performance.",
          analysis: [
            "Identify where additional exhaust-treatment equipment could be integrated.",
            "Consider the space and access requirements of emission-control systems.",
            "Relate energy efficiency to the complete machinery installation.",
            "Explain why operational data is needed to evaluate real-world performance."
          ]
        }
      ],

      equations: [
        {
          label: "Specific carbon dioxide emissions",
          formula: "CO₂ per kWh = fuel consumption per kWh × fuel carbon factor",
          note: "The carbon factor depends on fuel composition and the accounting method. Regulatory reporting may require prescribed factors and boundaries."
        },
        {
          label: "Thermal efficiency",
          formula: "ηth = useful energy output / fuel energy input",
          note: "The system boundary must be defined: indicated, brake, shaft or electrical output are not interchangeable."
        }
      ],

      caseStudy: {
        title: "Case study — evaluating an emissions retrofit",
        scenario:
          `A vessel operator is considering an exhaust-treatment
          retrofit to meet requirements in a particular
          operating area.`,
        analysis: [
          "Identify the exact regulatory requirements and vessel operating areas.",
          "Establish the engine type, fuel strategy and existing certification.",
          "Compare approved retrofit technologies and their operating constraints.",
          "Assess installation space, back pressure, power demand and maintenance.",
          "Evaluate waste streams, consumables, safety and crew training.",
          "Confirm compliance through the applicable approval and verification process."
        ],
        conclusion:
          "A retrofit is not selected by emissions performance alone. Compliance, vessel integration, lifecycle cost, safety and operational practicality must all be evaluated."
      },

      insight:
        "The lowest engine-level emission figure does not automatically mean the lowest lifecycle climate impact. Fuel production and the complete energy pathway matter."
    }

  ];

  /* =========================================================
     PROGRESS AND BOOKMARKS
     ========================================================= */

  let completedModules = readStorage(STORAGE.progress, []);
  let bookmarks = readStorage(STORAGE.bookmarks, []);
  let activeModuleIndex = -1;

  if (!Array.isArray(completedModules)) completedModules = [];
  if (!Array.isArray(bookmarks)) bookmarks = [];

  const moduleList = $("#module-list");
  const lessonContent = $("#lesson-content");

  function updateProgress() {
    const total = modules.length;
    const completed = modules.filter((module) =>
      completedModules.includes(module.id)
    ).length;

    const percentage = total ? Math.round((completed / total) * 100) : 0;

    $("#progress-percentage").textContent = `${percentage}%`;
    $("#overall-progress-bar").style.width = `${percentage}%`;
    $("#module-counter").textContent = String(total).padStart(2, "0");
  }

  function renderModuleList(filter = "") {
    const query = filter.trim().toLowerCase();

    const filtered = modules
      .map((module, index) => ({ module, index }))
      .filter(({ module }) =>
        `${module.title} ${module.summary} ${module.level}`
          .toLowerCase()
          .includes(query)
      );

    moduleList.innerHTML = filtered.length
      ? filtered.map(({ module, index }) => {
          const isCompleted = completedModules.includes(module.id);
          const isActive = index === activeModuleIndex;

          return `
            <button
              type="button"
              class="module-button ${isActive ? "active" : ""} ${isCompleted ? "completed" : ""}"
              data-module-index="${index}"
              aria-current="${isActive ? "page" : "false"}"
            >
              <span class="module-number">${String(index + 1).padStart(2, "0")}</span>
              <span class="module-name">${escapeHTML(module.shortTitle)}</span>
              <span class="module-status">${isCompleted ? "✓" : "›"}</span>
            </button>
          `;
        }).join("")
      : `<p class="quiz-loading">No matching modules found.</p>`;
  }

  function renderParagraphs(paragraphs = []) {
    return paragraphs.map((paragraph) =>
      `<p>${escapeHTML(paragraph).replace(/\n/g, "<br>")}</p>`
    ).join("");
  }

  function renderTable(table) {
    if (!table) return "";

    return `
      <div class="lesson-table-wrap">
        <table class="lesson-table">
          <thead>
            <tr>
              ${table.headers.map((header) =>
                `<th>${escapeHTML(header)}</th>`
              ).join("")}
            </tr>
          </thead>
          <tbody>
            ${table.rows.map((row) => `
              <tr>
                ${row.map((cell) =>
                  `<td>${escapeHTML(cell)}</td>`
                ).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderImage(image) {
    return `
      <figure class="lesson-image-card">
        <img
          src="${escapeHTML(image.src)}"
          alt="${escapeHTML(image.alt)}"
          loading="lazy"
          onerror="this.closest('figure').classList.add('image-missing'); this.alt='Image file not found: ${escapeHTML(image.src)}';"
        >
        <figcaption>
          <strong>${escapeHTML(image.alt)}</strong><br>
          ${escapeHTML(image.caption)}
          <ul>
            ${image.analysis.map((item) =>
              `<li>${escapeHTML(item)}</li>`
            ).join("")}
          </ul>
        </figcaption>
      </figure>
    `;
  }

  function renderEquation(equation) {
    return `
      <div class="equation-card">
        <span class="equation-label">${escapeHTML(equation.label)}</span>
        <strong class="equation">${escapeHTML(equation.formula)}</strong>
        <p class="equation-note">${escapeHTML(equation.note)}</p>
      </div>
    `;
  }

  function renderCaseStudy(study) {
    return `
      <div class="case-study">
        <strong>${escapeHTML(study.title)}</strong>
        <p>${escapeHTML(study.scenario)}</p>
        <ol>
          ${study.analysis.map((item) =>
            `<li>${escapeHTML(item)}</li>`
          ).join("")}
        </ol>
        <p><strong>Engineering conclusion:</strong> ${escapeHTML(study.conclusion)}</p>
      </div>
    `;
  }

  function renderModule(index) {
    if (index < 0 || index >= modules.length) return;

    activeModuleIndex = index;

    const module = modules[index];
    const isBookmarked = bookmarks.includes(module.id);
    const isCompleted = completedModules.includes(module.id);

    const sectionsHTML = module.sections.map((section) => `
      <section class="lesson-block">
        <h3>${escapeHTML(section.heading)}</h3>
        ${renderParagraphs(section.paragraphs || [])}
        ${renderTable(section.table)}
      </section>
    `).join("");

    const imagesHTML = (module.images || []).map(renderImage).join("");

    const equationsHTML = (module.equations || []).map(renderEquation).join("");

    lessonContent.innerHTML = `
      <div class="lesson-eyebrow">
        MODULE ${String(index + 1).padStart(2, "0")}
        / ${escapeHTML(module.level)}
      </div>

      <h2 class="lesson-title">${escapeHTML(module.title)}</h2>

      <p class="lesson-intro">${escapeHTML(module.intro)}</p>

      <div class="lesson-block">
        <h3>Module Learning Objectives</h3>
        <p>
          By studying this module, you should be able to explain its
          engineering principles, identify relevant components and
          systems, interpret the associated technical relationships,
          and apply the knowledge to a marine-engineering context.
        </p>
      </div>

      ${sectionsHTML}

      ${imagesHTML ? `
        <section class="lesson-block">
          <h3>Engineering Images & Technical Interpretation</h3>
          <p>
            The following visual references are study material.
            Read each image together with its caption and analysis.
            Component identification must be checked against the
            appropriate engine drawings where exact geometry matters.
          </p>
          ${imagesHTML}
        </section>
      ` : ""}

      ${equationsHTML ? `
        <section class="lesson-block">
          <h3>Engineering Equations & Relationships</h3>
          <p>
            These equations support engineering interpretation.
            Always check the units, assumptions and system boundaries
            before applying a formula to a real engine.
          </p>
          ${equationsHTML}
        </section>
      ` : ""}

      ${module.caseStudy ? `
        <section class="lesson-block">
          <h3>Applied Engineering Case Study</h3>
          ${renderCaseStudy(module.caseStudy)}
        </section>
      ` : ""}

      <div class="engineering-insight">
        <strong>MARITERRA Engineering Insight</strong>
        <p>${escapeHTML(module.insight || "")}</p>
      </div>

      <div class="lesson-block">
        <h3>Study & Verification</h3>
        <p>
          Compare this module with the relevant engine manufacturer's
          documentation, approved technical drawings, maintenance
          instructions and applicable maritime requirements. Do not
          use generalized educational content as a substitute for
          engine-specific operating procedures.
        </p>
      </div>
    `;

    $("#bookmark-button").classList.toggle("is-active", isBookmarked);
    $("#bookmark-button").innerHTML = isBookmarked
      ? "★ <span>Bookmarked</span>"
      : "☆ <span>Bookmark</span>";

    $("#complete-button").classList.toggle("is-active", isCompleted);
    $("#complete-button").innerHTML = isCompleted
      ? "✓ <span>Completed</span>"
      : "✓ <span>Mark Complete</span>";

    $("#previous-lesson").disabled = index === 0;
    $("#next-lesson").disabled = index === modules.length - 1;

    renderModuleList($("#module-search").value);
    updateProgress();

    if (window.innerWidth < 760) {
      $(".lesson-workspace").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }

  moduleList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-module-index]");
    if (!button) return;

    renderModule(Number(button.dataset.moduleIndex));
  });

  $("#module-search").addEventListener("input", (event) => {
    renderModuleList(event.target.value);
  });

  $("#previous-lesson").addEventListener("click", () => {
    if (activeModuleIndex > 0) {
      renderModule(activeModuleIndex - 1);
    }
  });

  $("#next-lesson").addEventListener("click", () => {
    if (activeModuleIndex < modules.length - 1) {
      renderModule(activeModuleIndex + 1);
    }
  });

  $("#bookmark-button").addEventListener("click", () => {
    if (activeModuleIndex < 0) return;

    const id = modules[activeModuleIndex].id;

    if (bookmarks.includes(id)) {
      bookmarks = bookmarks.filter((item) => item !== id);
    } else {
      bookmarks.push(id);
    }

    writeStorage(STORAGE.bookmarks, bookmarks);
    renderModule(activeModuleIndex);
  });

  $("#complete-button").addEventListener("click", () => {
    if (activeModuleIndex < 0) return;

    const id = modules[activeModuleIndex].id;

    if (completedModules.includes(id)) {
      completedModules = completedModules.filter((item) => item !== id);
    } else {
      completedModules.push(id);
    }

    writeStorage(STORAGE.progress, completedModules);
    renderModule(activeModuleIndex);
  });

  /* =========================================================
     ENGINEERING CALCULATOR
     ========================================================= */

  function calculateIndicatedPower() {
    const mepBar = Number($("#calc-mep").value);
    const boreMM = Number($("#calc-bore").value);
    const strokeMM = Number($("#calc-stroke").value);
    const rpm = Number($("#calc-rpm").value);
    const cylinders = Number($("#calc-cylinders").value);
    const cycle = Number($("#calc-cycle").value);

    const inputs = [mepBar, boreMM, strokeMM, rpm, cylinders, cycle];

    if (
      inputs.some((value) => !Number.isFinite(value) || value <= 0) ||
      ![2, 4].includes(cycle) ||
      !Number.isInteger(cylinders)
    ) {
      $("#power-result").textContent = "Invalid";
      $("#power-explanation").textContent =
        "Enter positive valid values. Cylinder count must be a whole number.";
      return;
    }

    const mep = mepBar * 100000;
    const bore = boreMM / 1000;
    const stroke = strokeMM / 1000;
    const area = Math.PI * bore * bore / 4;

    const cyclesPerSecond = cycle === 2
      ? rpm / 60
      : rpm / 120;

    const powerW =
      mep * stroke * area * cyclesPerSecond * cylinders;

    const powerKW = powerW / 1000;

    $("#power-result").textContent =
      powerKW.toLocaleString(undefined, {
        maximumFractionDigits: 1
      });

    $("#power-explanation").textContent =
      `Calculated using ${cycle}-stroke cycle, ${cylinders} cylinders, ` +
      `${mepBar} bar mean effective pressure and ${rpm} rpm. ` +
      `Piston area = ${area.toFixed(4)} m².`;
  }

  $("#calculate-power").addEventListener("click", calculateIndicatedPower);

  /* =========================================================
     TECHNICAL KNOWLEDGE ASSESSMENT
     20 QUESTIONS — PASS MARK 70%
     ========================================================= */

  const questions = [
    {
      question: "What is the fundamental ignition principle of a conventional diesel engine?",
      options: [
        "A spark plug ignites a premixed charge",
        "Fuel ignites in hot compressed air",
        "A glow plug continuously ignites the fuel",
        "Fuel burns only after the exhaust valve opens"
      ],
      answer: 1,
      explanation:
        "Diesel combustion is based on compression ignition. Air is compressed to a high temperature, and injected fuel ignites under suitable conditions. A spark plug is not the normal ignition source."
    },
    {
      question: "How many crankshaft revolutions are required for one complete four-stroke cycle?",
      options: ["One revolution", "Two revolutions", "Three revolutions", "Four revolutions"],
      answer: 1,
      explanation:
        "A four-stroke cycle consists of intake, compression, power and exhaust. Each stroke is approximately 180 degrees, giving 720 degrees or two crankshaft revolutions."
    },
    {
      question: "How many crankshaft revolutions are required for one complete two-stroke cycle?",
      options: ["Half a revolution", "One revolution", "Two revolutions", "Four revolutions"],
      answer: 1,
      explanation:
        "A two-stroke engine completes its operating cycle in one crankshaft revolution, or 360 degrees."
    },
    {
      question: "What is the main function of a turbocharger turbine?",
      options: [
        "To cool lubricating oil",
        "To extract energy from exhaust gas",
        "To pressurize fuel",
        "To rotate the propeller directly"
      ],
      answer: 1,
      explanation:
        "The turbine extracts energy from exhaust gas and transmits it through a shaft to drive the compressor."
    },
    {
      question: "What is the main purpose of a charge-air cooler?",
      options: [
        "To increase fuel viscosity",
        "To reduce compressed-air temperature",
        "To heat the exhaust gas",
        "To lubricate the turbocharger shaft"
      ],
      answer: 1,
      explanation:
        "Cooling compressed air increases its density for a given pressure, helping increase the mass of air available for combustion."
    },
    {
      question: "What does the crosshead mechanism do in a large crosshead engine?",
      options: [
        "Controls seawater salinity",
        "Guides reciprocating motion and transfers force",
        "Separates fuel from water",
        "Regulates exhaust back pressure"
      ],
      answer: 1,
      explanation:
        "The crosshead guides the piston-rod assembly and transfers force through the connecting rod to the crankshaft."
    },
    {
      question: "What is the principal purpose of piston rings?",
      options: [
        "To control gas sealing and oil behaviour",
        "To drive the fuel pump",
        "To support the crankshaft",
        "To open the exhaust valve"
      ],
      answer: 0,
      explanation:
        "Piston rings provide gas sealing, help control lubricating oil and transfer heat from the piston to the cylinder liner."
    },
    {
      question: "What does mean effective pressure represent?",
      options: [
        "The maximum instantaneous cylinder pressure",
        "A hypothetical constant pressure producing equivalent cycle work",
        "The pressure in the fuel tank",
        "The turbocharger outlet pressure"
      ],
      answer: 1,
      explanation:
        "Mean effective pressure is a theoretical constant pressure that would produce the same net work over the cycle as the actual varying cylinder pressure."
    },
    {
      question: "Which relationship calculates brake power from torque and rotational speed?",
      options: [
        "P = m × cp × ΔT",
        "P = 2πNT / 60",
        "P = pV",
        "P = ρgQH"
      ],
      answer: 1,
      explanation:
        "For torque T in N·m and rotational speed N in rpm, brake power in watts is 2πNT/60."
    },
    {
      question: "What does a high exhaust temperature in one cylinder indicate?",
      options: [
        "It always proves injector failure",
        "It may indicate a combustion, air-flow, valve or measurement issue",
        "It always proves low lubricating-oil pressure",
        "It confirms the turbocharger is operating correctly"
      ],
      answer: 1,
      explanation:
        "High exhaust temperature is a symptom, not a unique diagnosis. Possible causes include injection faults, air-supply problems, exhaust-valve leakage, load imbalance or sensor error."
    },
    {
      question: "What is the purpose of a fuel injector nozzle?",
      options: [
        "To atomize and distribute fuel into the combustion chamber",
        "To cool the crankcase",
        "To filter seawater",
        "To measure crankshaft deflection"
      ],
      answer: 0,
      explanation:
        "The injector nozzle meters and distributes fuel through its orifices, creating a spray suitable for mixing with compressed air."
    },
    {
      question: "Why is fuel viscosity controlled before injection?",
      options: [
        "It affects fuel handling, leakage, lubrication and atomization",
        "It determines propeller pitch directly",
        "It controls the engine-room ventilation rate",
        "It changes the crankshaft stroke"
      ],
      answer: 0,
      explanation:
        "Viscosity influences the behaviour of fuel in pumps and injectors, including leakage, lubrication and spray formation. The required value is engine-specific."
    },
    {
      question: "What is the primary function of the main bearing?",
      options: [
        "To support the crankshaft journals",
        "To inject fuel",
        "To control the starting-air distributor",
        "To cool the exhaust receiver"
      ],
      answer: 0,
      explanation:
        "Main bearings support the crankshaft journals and maintain the required running clearance and oil-film conditions."
    },
    {
      question: "Which expression represents heat-transfer rate in a flowing fluid under a simple steady-flow approximation?",
      options: [
        "Q̇ = ṁ × cp × ΔT",
        "P = 2πNT / 60",
        "η = BP / IP",
        "ρ = p / RT"
      ],
      answer: 0,
      explanation:
        "The sensible heat-transfer rate is approximated by mass flow rate multiplied by specific heat capacity and temperature change."
    },
    {
      question: "What is the purpose of scavenging in a two-stroke engine?",
      options: [
        "To remove exhaust gas and supply fresh air",
        "To increase crankcase oil level",
        "To reverse the propeller shaft",
        "To heat the fuel tank"
      ],
      answer: 0,
      explanation:
        "Scavenging clears residual exhaust gas and supplies fresh charge air for the next combustion cycle."
    },
    {
      question: "What does brake-specific fuel consumption measure?",
      options: [
        "Fuel mass consumed per unit of brake energy output",
        "Fuel temperature per cylinder",
        "Fuel pressure divided by engine speed",
        "Total lubricating-oil volume"
      ],
      answer: 0,
      explanation:
        "BSFC expresses fuel mass flow relative to useful brake power, commonly in g/kWh. The measurement conditions must be defined."
    },
    {
      question: "Why is a turning-gear interlock important before engine starting?",
      options: [
        "It confirms the turning gear is disengaged",
        "It increases fuel pressure",
        "It opens the seawater cooler",
        "It increases turbocharger speed"
      ],
      answer: 0,
      explanation:
        "The turning gear must be disengaged before starting. The interlock helps prevent an unsafe attempt to rotate the engine while the turning gear remains engaged."
    },
    {
      question: "Which factor can reduce charge-air cooler performance?",
      options: [
        "Heat-transfer surface fouling",
        "Correct drain operation",
        "Proper cooling-water flow",
        "Correct sensor calibration"
      ],
      answer: 0,
      explanation:
        "Fouling adds thermal resistance and can restrict flow, reducing heat transfer. Flow rate, temperatures and pressure drop should also be checked."
    },
    {
      question: "What is the purpose of an indicator diagram?",
      options: [
        "To show cylinder pressure in relation to volume or crank angle",
        "To show the vessel's route",
        "To measure fuel-tank capacity",
        "To display seawater salinity"
      ],
      answer: 0,
      explanation:
        "An indicator diagram provides information about cylinder pressure development and can support analysis of compression, combustion and indicated work."
    },
    {
      question: "Why should an engine fault diagnosis use several independent measurements?",
      options: [
        "Because one symptom can have multiple possible causes",
        "Because measurements are never useful",
        "Because engine alarms are always incorrect",
        "Because all cylinders must have identical readings under every condition"
      ],
      answer: 0,
      explanation:
        "A symptom such as high exhaust temperature can have several causes. Comparing trends, cylinder data, pressure, temperature and inspection findings reduces the risk of an incorrect diagnosis."
    }
  ];

  let currentQuestion = 0;
  let answers = new Array(questions.length).fill(null);
  let quizSubmitted = false;

  const questionContainer = $("#quiz-question-container");
  const quizResult = $("#quiz-result");

  function renderQuestion() {
    const question = questions[currentQuestion];

    $("#quiz-progress-text").textContent =
      `Question ${currentQuestion + 1} / ${questions.length}`;

    $("#quiz-progress-bar").style.width =
      `${((currentQuestion + 1) / questions.length) * 100}%`;

    questionContainer.innerHTML = `
      <div class="quiz-question">
        <span class="section-kicker">
          QUESTION ${String(currentQuestion + 1).padStart(2, "0")}
        </span>

        <h4>${escapeHTML(question.question)}</h4>

        <div class="quiz-options">
          ${question.options.map((option, index) => `
            <button
              type="button"
              class="quiz-option ${answers[currentQuestion] === index ? "selected" : ""}"
              data-answer-index="${index}"
              ${quizSubmitted ? "disabled" : ""}
            >
              <span class="option-letter">${String.fromCharCode(65 + index)}</span>
              <span class="quiz-option-text">${escapeHTML(option)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;

    $("#quiz-previous").disabled = currentQuestion === 0;

    $("#quiz-next").hidden =
      currentQuestion === questions.length - 1 || quizSubmitted;

    $("#quiz-submit").hidden =
      currentQuestion !== questions.length - 1 || quizSubmitted;
  }

  questionContainer.addEventListener("click", (event) => {
    const option = event.target.closest("[data-answer-index]");

    if (!option || quizSubmitted) return;

    answers[currentQuestion] = Number(option.dataset.answerIndex);
    renderQuestion();
  });

  $("#quiz-previous").addEventListener("click", () => {
    if (currentQuestion > 0) {
      currentQuestion--;
      renderQuestion();
    }
  });

  $("#quiz-next").addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
      currentQuestion++;
      renderQuestion();
    }
  });

  function submitQuiz() {
    if (answers.some((answer) => answer === null)) {
      const unanswered = answers.filter((answer) => answer === null).length;

      quizResult.innerHTML = `
        <div class="warning-panel">
          <strong>Assessment incomplete</strong>
          <p>
            You still have ${unanswered} unanswered question(s).
            Answer every question before submitting.
          </p>
        </div>
      `;
      return;
    }

    quizSubmitted = true;

    let score = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) score++;
    });

    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= PASS_MARK;

    renderQuestion();

    quizResult.innerHTML = `
      <div class="quiz-feedback ${passed ? "correct" : "incorrect"}">
        <strong>
          ${passed ? "Assessment Passed" : "Assessment Not Passed"}
        </strong>
        <p>
          Your score: ${score} / ${questions.length}
          (${percentage}%).
          Required pass mark: ${PASS_MARK}%.
        </p>
        <p>
          ${passed
            ? "You achieved the required assessment score. Review the explanations to strengthen your understanding."
            : "Review the technical explanations, then restart the assessment to try again."}
        </p>
      </div>

      <h3 style="margin-top:25px;">Answer Review & Explanations</h3>

      ${questions.map((question, index) => {
        const correct = answers[index] === question.answer;

        return `
          <div class="quiz-feedback ${correct ? "correct" : "incorrect"}">
            <strong>
              ${index + 1}. ${correct ? "Correct" : "Incorrect"}
            </strong>

            <p>${escapeHTML(question.question)}</p>

            <p>
              <strong>Correct answer:</strong>
              ${escapeHTML(question.options[question.answer])}
            </p>

            ${!correct ? `
              <p>
                <strong>Your answer:</strong>
                ${escapeHTML(question.options[answers[index]])}
              </p>
            ` : ""}

            <p><strong>Explanation:</strong> ${escapeHTML(question.explanation)}</p>
          </div>
        `;
      }).join("")}

      <button type="button" id="quiz-restart" class="primary-action" style="margin-top:20px;">
        Restart Assessment
      </button>
    `;

    $("#quiz-submit").hidden = true;

    $("#quiz-restart").addEventListener("click", restartQuiz);

    quizResult.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function restartQuiz() {
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    quizSubmitted = false;
    quizResult.innerHTML = "";
    renderQuestion();
  }

  $("#quiz-submit").addEventListener("click", submitQuiz);

  /* =========================================================
     PAGE UTILITIES
     ========================================================= */

  $("#current-year").textContent = new Date().getFullYear();

  const backToTop = $("#back-to-top");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  /* =========================================================
     INITIALIZATION
     ========================================================= */

  renderModuleList();
  updateProgress();
  renderQuestion();

  // Open the first module automatically.
  renderModule(0);

  // Hide the loading screen after the page is initialized.
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      $("#page-loader").classList.add("is-hidden");
    }, 350);
  });

  // Fallback in case the load event has already fired.
  if (document.readyState === "complete") {
    $("#page-loader").classList.add("is-hidden");
  }

})();