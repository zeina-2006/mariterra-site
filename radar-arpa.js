
(() => {
  "use strict";

  /* =========================================================
     MARITERRA — RADAR & ARPA SYSTEMS
     File: radar-arpa.js
     Academic Reference Edition
     22 Units | 5 Parts | 20-Question Assessment
     ========================================================= */

  const STORAGE = {
    completed: "mariterra_radar_arpa_completed_v1",
    bookmarks: "mariterra_radar_arpa_bookmarks_v1",
    notes: "mariterra_radar_arpa_notes_v1",
    fontSize: "mariterra_radar_arpa_font_v1",
    assessment: "mariterra_radar_arpa_assessment_v1"
  };

  const PASS_MARK = 70;
  const TOTAL_UNITS = 22;
  const C = 299792458;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const safeRead = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  };

  const safeWrite = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  const parts = [
    { id: 1, name: "RADAR FUNDAMENTALS", range: "01–04" },
    { id: 2, name: "RADAR OPERATION & INTERPRETATION", range: "05–09" },
    { id: 3, name: "RADAR PLOTTING & RELATIVE MOTION", range: "10–13" },
    { id: 4, name: "ARPA & TARGET TRACKING", range: "14–18" },
    { id: 5, name: "INTEGRATION & PROFESSIONAL PRACTICE", range: "19–22" }
  ];

  /* =========================================================
     01 — ACADEMIC UNIT DATABASE
     ========================================================= */

  const units = [
    {
      id: 1,
      part: 1,
      title: "Radar Principles & Fundamentals",
      category: "RADAR ENGINEERING",
      duration: "35–45 min",
      level: "Technical foundation",
      description: "The physical principles, operational purpose and fundamental architecture of marine radar as an active navigational sensing system.",
      objectives: [
        "Explain the operating principle of marine radar.",
        "Distinguish transmitted energy from returned echoes.",
        "Describe how range and bearing are derived.",
        "Recognize the limits of radar observations."
      ],
      sections: [
        {
          title: "1.1 Radar as an active sensing system",
          body: `
            <p><strong>RADAR</strong> means <em>Radio Detection and Ranging</em>.
            A marine radar transmits electromagnetic energy, receives a portion
            of the energy scattered back by objects, and processes the returned
            signal to estimate the object's range and direction.</p>
            <p>Unlike passive visual observation, radar supplies its own
            illumination. It can therefore provide useful information at night
            and in conditions where visibility is restricted. However, it is
            not independent of weather, propagation, target characteristics,
            installation or operator performance.</p>
            <div class="technical-callout">
              <strong>Core measurement principle</strong>
              <p>Range is derived from the time taken for a pulse to travel
              from the antenna to the target and back. Bearing is associated
              with the antenna's direction at the time of the relevant echo.</p>
            </div>`
        },
        {
          title: "1.2 The radar measurement cycle",
          body: `
            <ol>
              <li>A timing system initiates a transmission cycle.</li>
              <li>The transmitter generates a radio-frequency pulse.</li>
              <li>The antenna radiates the pulse into space.</li>
              <li>A target scatters part of the incident electromagnetic energy.</li>
              <li>The antenna receives a fraction of the returned energy.</li>
              <li>The receiver and processor extract useful information.</li>
              <li>The display presents the processed return at a corresponding
              range and bearing.</li>
            </ol>
            <p>The returned echo is usually much weaker than the transmitted
            pulse. Receiver sensitivity, noise, gain, signal processing and
            target radar cross-section therefore matter significantly.</p>`
        },
        {
          title: "1.3 Radar range equation",
          body: `
            <div class="equation-box">
              <strong>R = c × t / 2</strong>
              <p>R = target range in metres; c = propagation speed in m/s;
              t = round-trip time in seconds.</p>
            </div>
            <p>The division by two is essential: the measured time includes
            both the outward and return journeys. Forgetting this factor
            doubles the calculated range.</p>
            <p><strong>Example:</strong> If the round-trip time is 100 μs:</p>
            <div class="equation-box">
              <strong>R = 299,792,458 × 0.0001 / 2</strong>
              <strong>R ≈ 14,990 m ≈ 8.09 NM</strong>
            </div>`
        },
        {
          title: "1.4 Radar is not an identity system",
          body: `
            <p>A radar echo indicates a detectable reflecting object, not
            necessarily a vessel with a known name or identity. Radar alone
            does not establish the target's intentions, navigational status
            or identity.</p>
            <p>Identity may be investigated through visual observation,
            AIS information, communications and other available sources.
            These sources must be cross-checked rather than assumed to refer
            to the same object merely because their symbols appear close.</p>`
        }
      ],
      key: [
        "Radar is an active electromagnetic sensing system.",
        "Range uses round-trip time and therefore includes a factor of one-half.",
        "Bearing depends on antenna direction and the selected reference system.",
        "An echo is evidence of a reflecting object, not proof of vessel identity."
      ],
      references: ["IMO — SOLAS, Chapter V", "IMO — Performance Standards for Shipborne Radar Equipment", "Manufacturer radar operating manual"],
      check: {
        question: "Why is measured radar echo time divided by two when calculating range?",
        options: [
          "Because the pulse travels to the target and back",
          "Because radar operates at half frequency",
          "Because the antenna rotates at half speed",
          "Because the target reflects only half the pulse"
        ],
        answer: 0,
        explanation: "The measured interval is the round-trip travel time. Dividing by two gives the one-way distance."
      }
    },
    {
      id: 2,
      part: 1,
      title: "Electromagnetic Waves & Frequency Bands",
      category: "ELECTROMAGNETIC ENGINEERING",
      duration: "40–50 min",
      level: "Engineering principles",
      description: "Frequency, wavelength, propagation and the operational characteristics of marine radar frequency bands.",
      objectives: [
        "Relate frequency to wavelength.",
        "Distinguish X-band and S-band characteristics.",
        "Explain propagation and attenuation.",
        "Recognize why frequency selection affects target presentation."
      ],
      sections: [
        {
          title: "2.1 Frequency and wavelength",
          body: `
            <p>Radar operates in the microwave region of the electromagnetic
            spectrum. Frequency describes the number of oscillations per second,
            while wavelength is the spatial distance between successive points
            of equal phase.</p>
            <div class="equation-box">
              <strong>λ = c / f</strong>
              <p>λ = wavelength (m), c = propagation speed (m/s),
              f = frequency (Hz).</p>
            </div>
            <p>For a frequency of 9.4 GHz, the free-space wavelength is
            approximately 0.0319 m, or 3.19 cm.</p>`
        },
        {
          title: "2.2 X-band and S-band",
          body: `
            <div class="comparison-table-wrap">
              <table class="comparison-table">
                <thead><tr><th>Characteristic</th><th>X-band</th><th>S-band</th></tr></thead>
                <tbody>
                  <tr><th>Typical frequency region</th><td>About 9 GHz</td><td>About 3 GHz</td></tr>
                  <tr><th>Approximate wavelength</th><td>3 cm</td><td>10 cm</td></tr>
                  <tr><th>Typical use</th><td>Detailed target presentation</td><td>Complementary detection capability</td></tr>
                  <tr><th>Rain effects</th><td>Generally more affected</td><td>Generally less affected</td></tr>
                </tbody>
              </table>
            </div>
            <p>These are broad engineering comparisons, not a guarantee
            of performance. Actual detection depends on the complete radar
            installation, antenna, pulse modes, receiver, processing,
            environment and target characteristics.</p>`
        },
        {
          title: "2.3 Propagation and attenuation",
          body: `
            <p>Radar propagation is influenced by atmospheric refractivity,
            precipitation, sea conditions and the height of the antenna.
            Refraction may extend or reduce the expected radar horizon.
            Rain and atmospheric attenuation can reduce the returned signal,
            while sea-surface reflections can obscure small contacts.</p>
            <p>The radar horizon is not identical to the visual horizon.
            Standard propagation assumptions are approximations and may not
            represent unusual atmospheric conditions.</p>`
        },
        {
          title: "2.4 Radar cross-section",
          body: `
            <p><strong>Radar cross-section (RCS)</strong> describes how
            effectively an object scatters electromagnetic energy back
            toward the radar. It is affected by physical size, shape,
            material, orientation, wavelength and surface characteristics.</p>
            <p>A large vessel is not necessarily detectable at every aspect,
            and a small vessel may produce a useful echo under favorable
            conditions. Detection range cannot be inferred from physical
            length alone.</p>`
        }
      ],
      key: [
        "Wavelength and frequency are inversely proportional.",
        "X-band generally offers finer angular detail for comparable antenna dimensions.",
        "S-band is generally less affected by precipitation attenuation.",
        "Target RCS and environmental conditions influence echo strength."
      ],
      references: ["ITU Radio Regulations", "IMO radar performance standards", "Radar manufacturer technical documentation"],
      check: {
        question: "If radar frequency increases while propagation speed remains approximately constant, what happens to wavelength?",
        options: ["It increases", "It decreases", "It remains constant", "It becomes zero"],
        answer: 1,
        explanation: "From λ = c/f, wavelength decreases as frequency increases."
      }
    },
    {
      id: 3,
      part: 1,
      title: "Pulse Technology, PRF & Resolution",
      category: "RADAR SIGNAL ENGINEERING",
      duration: "45–55 min",
      level: "Technical analysis",
      description: "Pulse duration, pulse repetition frequency, duty cycle, range discrimination and the operational trade-offs of radar pulse design.",
      objectives: [
        "Define pulse duration and PRF.",
        "Calculate pulse-limited range resolution.",
        "Explain the relationship between PRF and unambiguous range.",
        "Identify the trade-offs in pulse selection."
      ],
      sections: [
        {
          title: "3.1 Pulse duration and pulse repetition frequency",
          body: `
            <p>Marine pulse radar transmits short bursts of radio-frequency
            energy separated by listening intervals. Pulse duration, τ,
            is the time for which a pulse is transmitted. Pulse repetition
            frequency (PRF) is the number of pulses transmitted per second.</p>
            <div class="equation-box">
              <strong>PRF = 1 / PRI</strong>
              <p>PRI = pulse repetition interval.</p>
            </div>
            <p>For a PRF of 1,000 Hz, the pulse repetition interval is
            1 ms. The transmitter must allow sufficient listening time
            for echoes from the required range to return.</p>`
        },
        {
          title: "3.2 Theoretical range resolution",
          body: `
            <div class="equation-box">
              <strong>ΔR = cτ / 2</strong>
              <p>τ is pulse duration in seconds.</p>
            </div>
            <p>For a 0.1 μs pulse:</p>
            <div class="equation-box">
              <strong>ΔR = 299,792,458 × 0.0000001 / 2</strong>
              <strong>ΔR ≈ 15 m</strong>
            </div>
            <p>This is a simplified pulse-limited relationship. Real target
            separation depends on receiver bandwidth, signal processing,
            display characteristics and the relative strengths of the echoes.</p>`
        },
        {
          title: "3.3 Unambiguous range",
          body: `
            <div class="equation-box">
              <strong>Rᵤ ≈ c / (2 × PRF)</strong>
            </div>
            <p>This simplified expression represents the maximum range
            before the next pulse is transmitted, assuming a basic
            single-PRF pulse scheme. Modern radars may use more complex
            pulse scheduling and processing.</p>
            <p>Increasing PRF can improve update behavior but reduces
            the simple unambiguous range. Pulse selection is therefore
            an engineering compromise.</p>`
        },
        {
          title: "3.4 Duty cycle and energy",
          body: `
            <div class="equation-box">
              <strong>Duty cycle ≈ pulse duration × PRF</strong>
            </div>
            <p>For pulsed transmission, average transmitted power is
            related to peak power and duty cycle. A short pulse may
            improve range discrimination, but energy, receiver sensitivity
            and processing also influence detection performance.</p>`
        }
      ],
      key: [
        "PRF is the number of transmitted pulses per second.",
        "Shorter pulse duration generally improves theoretical range resolution.",
        "Higher PRF reduces the basic unambiguous range.",
        "Actual radar performance depends on more than pulse duration alone."
      ],
      references: ["Radar engineering textbooks", "IMO radar performance standards", "Manufacturer pulse-mode documentation"],
      check: {
        question: "A shorter transmitted pulse generally produces which effect?",
        options: [
          "Poorer theoretical range resolution",
          "Better theoretical range resolution",
          "No effect on range resolution",
          "An increase in target identity information"
        ],
        answer: 1,
        explanation: "The simplified relationship ΔR = cτ/2 shows that reducing pulse duration reduces the theoretical minimum range separation."
      }
    },
    {
      id: 4,
      part: 1,
      title: "Antenna, Transmitter & Receiver Architecture",
      category: "RADAR SYSTEM ARCHITECTURE",
      duration: "45–55 min",
      level: "System engineering",
      description: "The principal hardware subsystems and their roles in generating, radiating, receiving and processing radar signals.",
      objectives: [
        "Identify the principal radar subsystems.",
        "Explain antenna beamwidth and rotation.",
        "Describe receiver sensitivity and noise.",
        "Trace the radar signal path."
      ],
      sections: [
        {
          title: "4.1 Transmitter and timing system",
          body: `
            <p>The transmitter generates the radio-frequency energy used
            for detection. A synchronizer or timing subsystem coordinates
            pulse generation, antenna rotation, receiver timing and display
            updates. The exact implementation differs between radar designs.</p>
            <p>Solid-state and magnetron-based transmitters have different
            design and maintenance characteristics. It is incorrect to
            assume that all modern marine radars use the same transmitter
            architecture.</p>`
        },
        {
          title: "4.2 Antenna and beam characteristics",
          body: `
            <p>The antenna concentrates transmitted energy into a directional
            beam and receives returning echoes. Horizontal beamwidth influences
            angular discrimination: a narrower beam can help separate targets
            close in bearing, subject to antenna design and signal processing.</p>
            <p>Antenna rotation provides successive bearing observations.
            Antenna height, mounting location, obstruction and vibration
            affect the practical observation environment.</p>`
        },
        {
          title: "4.3 Receiver and signal processing",
          body: `
            <p>The receiver handles weak returned signals in the presence
            of thermal noise, interference and clutter. Processing may include
            amplification, filtering, detection, thresholding and display
            enhancement.</p>
            <p>Excessive filtering or suppression may remove useful weak
            target information along with unwanted returns. A cleaner-looking
            screen is not automatically a more accurate screen.</p>`
        },
        {
          title: "4.4 Functional signal chain",
          body: `
            <ol>
              <li>Timing and synchronization.</li>
              <li>Pulse generation and transmission.</li>
              <li>Antenna radiation and reception.</li>
              <li>Propagation and target scattering.</li>
              <li>Receiver amplification and processing.</li>
              <li>Detection, tracking interfaces and display.</li>
            </ol>
            <p>Failure or degradation at any stage can affect the final
            presentation. Troubleshooting must consider the complete chain.</p>`
        }
      ],
      key: [
        "The antenna transmits energy and receives returned echoes.",
        "Beamwidth affects angular discrimination.",
        "Receiver processing balances sensitivity and clutter suppression.",
        "The radar display is the final result of a multi-stage signal chain."
      ],
      references: ["Manufacturer installation and service manuals", "IMO radar performance standards"],
      check: {
        question: "What is the main significance of antenna horizontal beamwidth?",
        options: [
          "It determines vessel identity",
          "It affects angular discrimination between targets",
          "It determines AIS message frequency",
          "It replaces range measurement"
        ],
        answer: 1,
        explanation: "A narrower horizontal beam can improve the ability to distinguish targets close together in bearing."
      }
    },
    {
      id: 5,
      part: 2,
      title: "Controls, Setup & Operational Tuning",
      category: "RADAR OPERATION",
      duration: "40–50 min",
      level: "Operational competence",
      description: "Correct radar setup, control functions, tuning discipline and the relationship between display settings and target detection.",
      objectives: [
        "Explain gain, sea clutter and rain clutter controls.",
        "Describe tuning and performance monitoring.",
        "Recognize over-suppression of weak echoes.",
        "Develop a systematic setup routine."
      ],
      sections: [
        {
          title: "5.1 Initial setup and range selection",
          body: `
            <p>Radar setup begins with the manufacturer's operating procedure,
            correct sensor inputs and a range scale suitable for the navigational
            situation. A long range can support early awareness; shorter ranges
            provide more detail in the immediate vicinity.</p>
            <p>Range scale selection should not be confused with actual
            detection capability. Selecting a range scale does not guarantee
            that every target within that distance will be detected.</p>`
        },
        {
          title: "5.2 Gain and receiver sensitivity",
          body: `
            <p>Gain controls the amplification or sensitivity of the received
            signal chain, depending on the equipment design. Excessive gain
            can produce a noisy presentation; insufficient gain can suppress
            weak target echoes.</p>
            <p>Adjustment should aim for a useful balance between background
            noise and target visibility, not simply the darkest or cleanest
            display.</p>`
        },
        {
          title: "5.3 Sea and rain clutter",
          body: `
            <p>Sea-clutter controls reduce near-range returns caused by waves.
            Rain-clutter controls reduce precipitation-related returns.
            Both can improve interpretability, but excessive suppression
            can remove small or weak targets.</p>
            <div class="technical-callout">
              <strong>Operational warning</strong>
              <p>Do not use clutter controls to make the display visually
              attractive at the expense of target detection.</p>
            </div>`
        },
        {
          title: "5.4 Systematic tuning routine",
          body: `
            <ol>
              <li>Confirm correct operating mode and antenna status.</li>
              <li>Select a suitable range scale.</li>
              <li>Set gain to reveal useful background noise and targets.</li>
              <li>Adjust sea and rain clutter conservatively.</li>
              <li>Check heading, speed and position inputs.</li>
              <li>Compare the presentation with visual and other sensor information.</li>
              <li>Monitor performance and reassess settings as conditions change.</li>
            </ol>`
        }
      ],
      key: [
        "Gain affects the visibility of weak echoes and noise.",
        "Clutter suppression can hide small targets if overused.",
        "Range scale is not a guarantee of detection range.",
        "Setup must be reassessed as environmental conditions change."
      ],
      references: ["Manufacturer radar operator manual", "IMO radar operational guidance"],
      check: {
        question: "What is a major risk of excessive sea-clutter suppression?",
        options: [
          "It may suppress small targets near the sea surface",
          "It increases antenna height",
          "It changes the target's actual course",
          "It creates AIS identity data"
        ],
        answer: 0,
        explanation: "Small low-RCS targets may be embedded in sea returns and can be lost when suppression is excessive."
      }
    },
    {
      id: 6,
      part: 2,
      title: "Range and Bearing Measurement",
      category: "RADAR MEASUREMENTS",
      duration: "35–45 min",
      level: "Applied navigation",
      description: "Range rings, electronic bearing lines, cursor measurements and the distinction between relative and true bearings.",
      objectives: [
        "Measure range and bearing using radar tools.",
        "Distinguish relative and true bearing.",
        "Explain heading reference and stabilization.",
        "Identify measurement errors."
      ],
      sections: [
        {
          title: "6.1 Range measurement",
          body: `
            <p>Range may be estimated using fixed range rings, variable range
            markers or electronic measurement tools. Measurement accuracy
            depends on display resolution, echo shape, calibration and
            correct placement of the measurement cursor.</p>
            <p>When measuring an extended echo, the selected point on the
            echo matters. A consistent reference point is needed when
            comparing observations over time.</p>`
        },
        {
          title: "6.2 Bearing reference systems",
          body: `
            <p>A relative bearing is measured from the vessel's heading
            reference. A true bearing is measured clockwise from true north.
            The relationship depends on heading information and the selected
            display mode.</p>
            <div class="equation-box">
              <strong>True bearing = Heading + Relative bearing</strong>
              <p>Normalize the result to 000°–359°.</p>
            </div>
            <p>Example: heading 070° and relative bearing 040° gives
            true bearing 110°.</p>`
        },
        {
          title: "6.3 Stabilization and heading input",
          body: `
            <p>Head-up, course-up and north-up presentations use different
            reference arrangements. Ground-stabilized and sea-stabilized
            motion information also differ. A wrong or delayed heading
            input can affect bearing presentation and tracking.</p>
            <p>Always confirm the display reference before interpreting
            a bearing or comparing measurements from different systems.</p>`
        },
        {
          title: "6.4 Measurement uncertainty",
          body: `
            <p>Sources of uncertainty include antenna alignment, heading
            sensor error, own-ship motion, target extent, cursor placement,
            display resolution and processing latency.</p>
            <p>Repeated measurements and cross-checks are more reliable
            than a single isolated reading.</p>`
        }
      ],
      key: [
        "Relative bearing is referenced to own-ship heading.",
        "True bearing is referenced to true north.",
        "Heading input and stabilization affect displayed information.",
        "Measurement uncertainty must be considered during plotting."
      ],
      references: ["IMO radar performance standards", "Manufacturer measurement and display manual"],
      check: {
        question: "Own-ship heading is 070° and a target's relative bearing is 040°. What is its true bearing?",
        options: ["030°", "110°", "250°", "290°"],
        answer: 1,
        explanation: "070° + 040° = 110° true bearing."
      }
    },
    {
      id: 7,
      part: 2,
      title: "Target Detection & Echo Interpretation",
      category: "TARGET DETECTION",
      duration: "40–50 min",
      level: "Operational analysis",
      description: "Echo strength, target characteristics, detection thresholds and the interpretation of radar returns.",
      objectives: [
        "Explain factors affecting echo strength.",
        "Distinguish target echoes from clutter.",
        "Understand detection thresholds.",
        "Recognize intermittent and weak contacts."
      ],
      sections: [
        {
          title: "7.1 Echo strength and target characteristics",
          body: `
            <p>The received echo depends on transmitted energy, antenna
            characteristics, range, propagation, target RCS and receiver
            processing. A target's aspect may change its effective
            backscatter as it changes orientation.</p>
            <p>Small craft, buoys and low-profile objects may produce
            weak or intermittent echoes, especially in rough sea conditions.</p>`
        },
        {
          title: "7.2 Detection threshold",
          body: `
            <p>A radar processor must distinguish useful echoes from
            noise and unwanted returns. Detection thresholds influence
            the balance between missed detections and false alarms.</p>
            <p>A threshold set too high can suppress weak targets.
            A threshold set too low can produce excessive false detections.
            Modern detection processing may adapt thresholds to local
            background conditions.</p>`
        },
        {
          title: "7.3 Echo interpretation",
          body: `
            <p>Echo shape and intensity are influenced by range, aspect,
            target structure and display processing. An elongated echo
            may represent an extended structure or multiple close objects.
            A single echo should not automatically be interpreted as
            a specific vessel type.</p>`
        },
        {
          title: "7.4 Intermittent contacts",
          body: `
            <p>Intermittent detection can result from shadow sectors,
            wave masking, aspect changes, low RCS, multipath effects or
            marginal signal-to-noise ratio. Loss of an echo does not prove
            that the target has disappeared.</p>
            <p>Maintain systematic observation and consider other
            available sources before changing the navigational assessment.</p>`
        }
      ],
      key: [
        "Echo strength depends on target, range, propagation and equipment.",
        "Detection thresholds trade missed detections against false alarms.",
        "Echo shape alone does not establish target identity.",
        "Intermittent detection does not prove that a contact is absent."
      ],
      references: ["Radar signal-processing references", "IMO radar performance standards"],
      check: {
        question: "What may happen if a radar detection threshold is set too high?",
        options: [
          "Weak target echoes may be missed",
          "All targets become larger",
          "Bearing becomes true automatically",
          "The antenna stops rotating"
        ],
        answer: 0,
        explanation: "A high threshold may reject weak returns that could represent genuine targets."
      }
    },
    {
      id: 8,
      part: 2,
      title: "Clutter, Interference & False Echoes",
      category: "RADAR ENVIRONMENT",
      duration: "45–55 min",
      level: "Operational diagnosis",
      description: "Sea clutter, rain clutter, sidelobes, multiple reflections, mutual interference and false echo patterns.",
      objectives: [
        "Identify common clutter sources.",
        "Explain sidelobe and multiple-reflection effects.",
        "Distinguish interference from genuine echoes.",
        "Apply conservative clutter-control practices."
      ],
      sections: [
        {
          title: "8.1 Sea and rain clutter",
          body: `
            <p>Sea clutter originates from reflections from waves and spray.
            Rain clutter results from precipitation scattering. Both may
            occupy significant areas of the radar display and reduce
            target contrast.</p>
            <p>The correct response is not always maximum suppression.
            The operator must preserve the possibility of detecting small
            contacts within or near the clutter field.</p>`
        },
        {
          title: "8.2 Sidelobes",
          body: `
            <p>A real antenna radiates energy outside its main beam.
            Sidelobes may illuminate strong nearby objects and produce
            additional echoes at bearings where no separate object exists.
            Their appearance depends on antenna design and target strength.</p>`
        },
        {
          title: "8.3 Multiple and indirect echoes",
          body: `
            <p>Strong targets and surrounding structures may create
            multiple-reflection patterns. False echoes may appear at
            misleading ranges or bearings. Consistency across range,
            bearing, time and other observations helps identify them.</p>`
        },
        {
          title: "8.4 Mutual radar interference",
          body: `
            <p>Other radars operating in nearby frequency regions may
            produce interference patterns. These can appear as spokes,
            arcs or other transient marks depending on the equipment.</p>
            <p>Interference should be assessed without assuming that
            every unusual mark is false. A real contact may coexist
            with interference.</p>`
        }
      ],
      key: [
        "Clutter is unwanted return energy that can obscure real contacts.",
        "Sidelobes can create secondary echoes.",
        "Multiple reflections may produce misleading target presentations.",
        "Clutter suppression should be conservative and continuously reassessed."
      ],
      references: ["Manufacturer radar troubleshooting manuals", "Radar engineering references"],
      check: {
        question: "What is a sidelobe echo most closely associated with?",
        options: [
          "Energy radiated outside the antenna's main beam",
          "An AIS identity mismatch",
          "A GNSS position error",
          "A target's actual manoeuvre"
        ],
        answer: 0,
        explanation: "Antenna sidelobes can illuminate strong objects and produce secondary echoes."
      }
    },
    {
      id: 9,
      part: 2,
      title: "Radar Performance & Limitations",
      category: "RADAR PERFORMANCE",
      duration: "40–50 min",
      level: "Technical evaluation",
      description: "Radar horizon, shadow sectors, blind arcs, propagation, target limitations and performance monitoring.",
      objectives: [
        "Explain radar horizon limitations.",
        "Identify blind and shadow sectors.",
        "Evaluate environmental effects.",
        "Understand performance monitoring."
      ],
      sections: [
        {
          title: "9.1 Radar horizon",
          body: `
            <p>Radar detection is affected by antenna height, target height,
            atmospheric refraction and propagation conditions. A common
            approximate radio-horizon relationship under standard
            atmospheric assumptions is:</p>
            <div class="equation-box">
              <strong>d (NM) ≈ 2.23 × (√h₁ + √h₂)</strong>
              <p>Heights h₁ and h₂ are in metres. This is an approximate
              planning relationship, not a guarantee of detection.</p>
            </div>`
        },
        {
          title: "9.2 Shadow sectors and blind arcs",
          body: `
            <p>Masts, funnels, cranes, deck structures and other obstructions
            may block or attenuate the radar beam in particular directions.
            These areas are known as shadow sectors or blind arcs depending
            on their nature and extent.</p>
            <p>They should be identified during installation and understood
            by operators. A target entering a shadow sector may disappear
            from the display without changing its actual motion.</p>`
        },
        {
          title: "9.3 Environmental and installation effects",
          body: `
            <p>Performance may be reduced by heavy precipitation, sea state,
            ducting or unusual refraction, antenna contamination, vibration,
            poor alignment, cable faults and equipment degradation.</p>
            <p>Performance monitoring should include both equipment checks
            and observation of the actual navigational environment.</p>`
        },
        {
          title: "9.4 Performance monitoring",
          body: `
            <p>Use available performance-monitoring facilities in accordance
            with the equipment manual. Compare expected and observed
            performance using known targets where appropriate.</p>
            <p>A performance monitor does not prove that every part of
            the radar installation is functioning correctly. It is one
            diagnostic element within a broader maintenance process.</p>`
        }
      ],
      key: [
        "Radar horizon depends on antenna and target height and propagation.",
        "Ship structures can create shadow sectors.",
        "Unusual propagation can alter expected detection behavior.",
        "Performance monitoring does not replace operational cross-checking."
      ],
      references: ["IMO radar performance standards", "Manufacturer installation and maintenance manuals"],
      check: {
        question: "What is a radar shadow sector?",
        options: [
          "A direction where ship structure obstructs or attenuates radar energy",
          "A region with no AIS coverage",
          "A target's predicted CPA",
          "A radar range ring"
        ],
        answer: 0,
        explanation: "Structures such as masts and funnels can obstruct the antenna beam in specific directions."
      }
    },
    {
      id: 10,
      part: 3,
      title: "Relative Motion & Vector Analysis",
      category: "KINEMATICS",
      duration: "50–60 min",
      level: "Mathematical navigation",
      description: "Vector representation of own-ship and target motion, relative velocity and the geometry of radar plotting.",
      objectives: [
        "Define relative position and relative velocity.",
        "Resolve course and speed into Cartesian components.",
        "Calculate relative motion.",
        "Interpret vector direction and magnitude."
      ],
      sections: [
        {
          title: "10.1 Vector representation",
          body: `
            <p>Motion at sea can be represented by a velocity vector.
            A vector contains both magnitude (speed) and direction (course).
            Relative motion describes the target's motion as observed
            from own ship.</p>
            <div class="equation-box">
              <strong>Vᵣ = Vₜ − Vₒ</strong>
              <p>Vᵣ = relative velocity; Vₜ = target velocity;
              Vₒ = own-ship velocity.</p>
            </div>`
        },
        {
          title: "10.2 Resolving course and speed",
          body: `
            <p>For a course measured clockwise from north, east and north
            components are:</p>
            <div class="equation-box">
              <strong>Vₑ = V sin C</strong>
              <strong>Vₙ = V cos C</strong>
            </div>
            <p>Here C is course in degrees and V is speed in knots.
            This convention assumes a Cartesian frame with east positive
            and north positive.</p>`
        },
        {
          title: "10.3 Relative velocity example",
          body: `
            <p>Own ship travels north at 12 kn. A target travels east
            at 8 kn.</p>
            <p>Own-ship components: (0, 12). Target components: (8, 0).</p>
            <div class="equation-box">
              <strong>Vᵣ = (8 − 0, 0 − 12)</strong>
              <strong>Vᵣ = (8, −12) kn</strong>
              <strong>|Vᵣ| = √(8² + 12²) ≈ 14.42 kn</strong>
            </div>
            <p>The relative vector describes how the target's position
            changes with respect to own ship.</p>`
        },
        {
          title: "10.4 Plotting convention",
          body: `
            <p>When plotting relative motion, keep the chosen origin,
            time scale, direction convention and vector definitions
            consistent. Confusing target velocity with relative velocity
            is a common source of incorrect CPA predictions.</p>`
        }
      ],
      key: [
        "Relative velocity equals target velocity minus own-ship velocity.",
        "Course and speed must be resolved using a consistent reference frame.",
        "The relative vector describes target motion as observed from own ship.",
        "Sign conventions must remain consistent throughout a calculation."
      ],
      references: ["Nautical radar plotting textbooks", "Bridge watchkeeping training references"],
      check: {
        question: "Which expression defines target relative velocity?",
        options: ["Vₜ + Vₒ", "Vₜ − Vₒ", "Vₒ − Vₜ²", "Vₜ × Vₒ"],
        answer: 1,
        explanation: "Relative velocity is the target velocity minus own-ship velocity."
      }
    },
    {
      id: 11,
      part: 3,
      title: "Manual Radar Plotting",
      category: "RADAR PLOTTING",
      duration: "45–60 min",
      level: "Applied navigation",
      description: "Timed observations, plotting sheets, relative tracks and the derivation of target motion from successive radar measurements.",
      objectives: [
        "Describe a manual plotting sequence.",
        "Use timed observations consistently.",
        "Construct a relative track.",
        "Recognize plotting uncertainty."
      ],
      sections: [
        {
          title: "11.1 Observation sequence",
          body: `
            <p>Manual plotting requires successive observations of the same
            target at known times. Each observation should include range,
            bearing and the time of measurement. The target must be
            identified consistently between observations.</p>
            <p>Observation intervals should be suitable for the encounter
            and the expected motion. Long intervals may conceal manoeuvres;
            short intervals may amplify measurement noise.</p>`
        },
        {
          title: "11.2 Plotting relative positions",
          body: `
            <p>Plot each observed target position relative to own ship.
            Use a consistent scale and bearing reference. The line joining
            successive relative positions indicates the observed relative
            track over the plotting interval.</p>
            <p>Do not join observations from different targets or assume
            that a changing echo shape is a new target without checking.</p>`
        },
        {
          title: "11.3 Estimating relative motion",
          body: `
            <p>The relative track direction and displacement over a known
            time interval provide an estimate of relative velocity.
            The resulting vector can be used to assess whether the target
            is approaching, receding or maintaining a nearly constant
            relative bearing.</p>`
        },
        {
          title: "11.4 Plotting limitations",
          body: `
            <p>Errors arise from range and bearing measurement, timing,
            plotting scale, own-ship speed and course inputs, target
            manoeuvres and inconsistent target identification.</p>
            <p>Repeat observations and compare the plot with ARPA output,
            visual bearings and other available information.</p>`
        }
      ],
      key: [
        "Manual plotting depends on timed, consistent observations.",
        "The relative track is derived from successive relative positions.",
        "Target identity must remain consistent between observations.",
        "A plot is an estimate and should be checked against other information."
      ],
      references: ["Nautical radar plotting manuals", "IMO collision-prevention guidance"],
      check: {
        question: "What is essential when constructing a manual radar plot?",
        options: [
          "Successive observations with known times",
          "AIS data only",
          "A single bearing measurement",
          "An assumed constant target identity without checking"
        ],
        answer: 0,
        explanation: "A relative-motion plot requires successive, time-referenced observations of the same target."
      }
    },
    {
      id: 12,
      part: 3,
      title: "CPA, TCPA & Solved Problems",
      category: "COLLISION ASSESSMENT MATHEMATICS",
      duration: "55–65 min",
      level: "Advanced applied mathematics",
      description: "Closest point of approach, time to CPA, vector projection and interpretation of collision-related estimates.",
      objectives: [
        "Derive CPA and TCPA from relative position and velocity.",
        "Interpret positive and negative TCPA.",
        "Solve relative-motion examples.",
        "Identify the limitations of constant-velocity prediction."
      ],
      sections: [
        {
          title: "12.1 Mathematical model",
          body: `
            <p>Let relative position be r = (x, y), and relative velocity
            be v = (vₓ, vᵧ). The future relative position after time t
            hours is:</p>
            <div class="equation-box">
              <strong>r(t) = r + vt</strong>
            </div>
            <p>The squared separation is minimized when the derivative
            of |r + vt|² with respect to time is zero.</p>
            <div class="equation-box">
              <strong>tCPA = −(r · v) / |v|²</strong>
              <strong>dCPA = |r + v × tCPA|</strong>
            </div>`
        },
        {
          title: "12.2 Solved example",
          body: `
            <p>Assume relative position r = (5, 3) NM and relative
            velocity v = (−10, −2) kn.</p>
            <p>Dot product: r · v = (5 × −10) + (3 × −2) = −56.</p>
            <p>Squared relative speed: |v|² = 100 + 4 = 104.</p>
            <div class="equation-box">
              <strong>tCPA = −(−56) / 104 = 0.5385 h</strong>
              <strong>tCPA ≈ 32.3 minutes</strong>
            </div>
            <p>Relative position at CPA:</p>
            <div class="equation-box">
              <strong>x = 5 − 10(0.5385) ≈ −0.385 NM</strong>
              <strong>y = 3 − 2(0.5385) ≈ 1.923 NM</strong>
              <strong>dCPA ≈ 1.96 NM</strong>
            </div>`
        },
        {
          title: "12.3 Interpretation",
          body: `
            <p>A positive TCPA indicates a future closest approach under
            the model. A negative value indicates the mathematical point
            of closest approach lies in the past. If relative speed is
            zero, the formula cannot determine a unique time to CPA.</p>
            <p>A low CPA estimate does not by itself determine the legal
            status of an encounter. The complete situation, COLREGs,
            visibility, traffic and navigational context must be assessed.</p>`
        },
        {
          title: "12.4 Constant-velocity limitation",
          body: `
            <p>The calculation assumes that both vessels maintain their
            current velocity vectors. A course or speed alteration changes
            the relative vector and invalidates the previous prediction.
            Recalculate continuously and do not treat CPA as a guarantee.</p>`
        }
      ],
      key: [
        "TCPA is measured in hours when position is in NM and velocity in knots.",
        "CPA is the minimum predicted relative separation.",
        "Negative TCPA means the closest approach lies in the past.",
        "The model assumes constant relative velocity."
      ],
      references: ["Nautical radar plotting references", "IMO COLREG Convention", "ARPA manufacturer manuals"],
      check: {
        question: "What does a negative TCPA indicate in the constant-velocity model?",
        options: [
          "The CPA lies in the past",
          "A collision is certain",
          "The target is stationary",
          "The CPA distance is negative"
        ],
        answer: 0,
        explanation: "A negative time indicates that the mathematical point of closest approach occurred before the observation time."
      }
    },
    {
      id: 13,
      part: 3,
      title: "Parallel Indexing & Radar Navigation",
      category: "RADAR NAVIGATION TECHNIQUES",
      duration: "40–50 min",
      level: "Bridge application",
      description: "Parallel indexing, fixed radar references, coastal navigation and monitoring of cross-track position.",
      objectives: [
        "Explain the purpose of parallel indexing.",
        "Construct a parallel index line.",
        "Use fixed radar objects as references.",
        "Recognize limitations and unsafe assumptions."
      ],
      sections: [
        {
          title: "13.1 Principle of parallel indexing",
          body: `
            <p>Parallel indexing is a radar navigation technique in which
            a line parallel to the planned track is monitored at a selected
            offset from a fixed radar reference object. It helps the
            navigator monitor the vessel's lateral position relative
            to the intended track.</p>`
        },
        {
          title: "13.2 Selecting a suitable reference",
          body: `
            <p>A suitable reference should be fixed, identifiable and
            reliably detectable. Its range and bearing should be appropriate
            for the planned track and the local radar presentation.</p>
            <p>Moving targets are unsuitable as fixed references. The
            selected coastline or structure must be interpreted carefully
            because the radar echo may represent an extended object.</p>`
        },
        {
          title: "13.3 Operational application",
          body: `
            <ol>
              <li>Identify the planned track and a suitable fixed object.</li>
              <li>Determine the required lateral clearance.</li>
              <li>Establish the parallel index line or equivalent reference.</li>
              <li>Monitor the object's movement relative to the index.</li>
              <li>Investigate deviations and verify with other navigation methods.</li>
            </ol>`
        },
        {
          title: "13.4 Limitations",
          body: `
            <p>Parallel indexing does not replace position fixing,
            passage planning, visual lookout or cross-checking with
            electronic navigation systems. It is sensitive to incorrect
            reference selection, display orientation and changes in
            the radar presentation.</p>`
        }
      ],
      key: [
        "Parallel indexing monitors lateral position relative to a planned track.",
        "Use fixed and identifiable radar references.",
        "A moving target is not a reliable fixed index reference.",
        "Parallel indexing supplements, rather than replaces, position fixing."
      ],
      references: ["Bridge procedures and radar navigation manuals", "IMO bridge watchkeeping guidance"],
      check: {
        question: "What type of object is most suitable for parallel indexing?",
        options: [
          "A fixed, identifiable radar reference",
          "A fast-moving vessel",
          "An unverified AIS target",
          "A transient rain cell"
        ],
        answer: 0,
        explanation: "The technique requires a stable reference whose radar position can be monitored relative to the planned track."
      }
    },
    {
      id: 14,
      part: 4,
      title: "ARPA Architecture & Target Acquisition",
      category: "ARPA ENGINEERING",
      duration: "45–55 min",
      level: "Advanced system operation",
      description: "Automatic radar plotting aids, target acquisition, measurement history and the development of stable target tracks.",
      objectives: [
        "Explain ARPA functions and architecture.",
        "Distinguish detection from acquisition.",
        "Describe tracking data accumulation.",
        "Recognize acquisition and tracking limitations."
      ],
      sections: [
        {
          title: "14.1 What ARPA does",
          body: `
            <p>Automatic Radar Plotting Aid (ARPA) processes radar
            measurements over time to estimate target motion and
            provide collision-related information. Depending on
            equipment configuration, it can acquire targets automatically
            or through operator selection.</p>`
        },
        {
          title: "14.2 Detection, acquisition and tracking",
          body: `
            <ol>
              <li><strong>Detection:</strong> A radar return is identified.</li>
              <li><strong>Acquisition:</strong> The system begins processing
              measurements associated with a selected target.</li>
              <li><strong>Tracking:</strong> Successive measurements are
              associated over time to estimate target motion.</li>
              <li><strong>Prediction:</strong> Motion estimates support
              CPA and TCPA calculations.</li>
            </ol>
            <p>These stages are not interchangeable. A detected echo is
            not necessarily an acquired target, and a newly acquired
            target may require time to produce a stable estimate.</p>`
        },
        {
          title: "14.3 Tracking filters and estimation",
          body: `
            <p>Tracking systems must distinguish genuine target motion
            from noisy measurements. Filtering and estimation techniques
            may smooth position changes and estimate course and speed.
            Filtering introduces a trade-off between stability and
            responsiveness to manoeuvres.</p>
            <p>Strong smoothing can delay recognition of a manoeuvre,
            while highly responsive processing may produce unstable
            estimates in noisy conditions.</p>`
        },
        {
          title: "14.4 Acquisition quality",
          body: `
            <p>Acquisition quality depends on target separation, echo
            strength, clutter, update rate, sensor alignment and the
            tracking algorithm. Closely spaced targets may be confused,
            merged or exchanged during tracking.</p>`
        }
      ],
      key: [
        "ARPA derives target motion from successive radar measurements.",
        "Detection, acquisition and tracking are distinct stages.",
        "Tracking filters balance stability against manoeuvre response.",
        "A newly acquired target may not yet have a reliable motion estimate."
      ],
      references: ["IMO ARPA performance standards", "ARPA manufacturer manuals"],
      check: {
        question: "Which statement correctly distinguishes detection from acquisition?",
        options: [
          "Detection is an echo; acquisition initiates target tracking processing",
          "They are always identical",
          "Acquisition proves vessel identity",
          "Detection calculates AIS voyage data"
        ],
        answer: 0,
        explanation: "Detection identifies a return, while acquisition begins the process of associating and tracking target measurements."
      }
    },
    {
      id: 15,
      part: 4,
      title: "Vectors, Motion Modes & Stabilization",
      category: "ARPA MOTION PRESENTATION",
      duration: "45–55 min",
      level: "Advanced interpretation",
      description: "True and relative vectors, sea and ground stabilization, motion presentation and sensor dependency.",
      objectives: [
        "Distinguish true and relative vectors.",
        "Explain stabilization sources.",
        "Interpret vector display settings.",
        "Recognize sensor-input errors."
      ],
      sections: [
        {
          title: "15.1 Relative and true vectors",
          body: `
            <p>A relative vector represents the target's motion relative
            to own ship. A true vector represents estimated motion over
            the earth or water reference according to the selected
            stabilization mode and sensor inputs.</p>
            <p>These vectors answer different questions. Relative motion
            helps assess collision geometry; true motion helps interpret
            the movement of vessels in the wider environment.</p>`
        },
        {
          title: "15.2 Sea and ground stabilization",
          body: `
            <p>Sea stabilization uses own-ship motion through the water
            as a reference. Ground stabilization uses motion over the
            ground, typically derived from suitable speed and position
            sources. The distinction matters when current and set/drift
            are significant.</p>
            <p>Do not assume that speed through water and speed over ground
            are interchangeable.</p>`
        },
        {
          title: "15.3 Sensor dependencies",
          body: `
            <p>ARPA performance may depend on heading, speed, position
            and stabilization inputs. Errors, delays or mismatches in
            these inputs can distort true vectors and collision estimates.</p>
            <p>Check sensor status, selected source and any alarms
            before relying on a calculated track.</p>`
        },
        {
          title: "15.4 Vector time",
          body: `
            <p>Vector length depends on the selected vector time.
            A longer vector makes projected motion more visible but
            may exaggerate uncertainty when a target manoeuvres.
            A shorter vector emphasizes immediate movement but may
            hide longer-term trends.</p>`
        }
      ],
      key: [
        "Relative and true vectors have different reference frames.",
        "Sea stabilization and ground stabilization use different motion references.",
        "Sensor input errors affect ARPA estimates.",
        "Vector time changes the display projection, not the target's actual motion."
      ],
      references: ["IMO ARPA performance standards", "Manufacturer ARPA operating manuals"],
      check: {
        question: "What is the principal difference between relative and true vectors?",
        options: [
          "Relative vectors show motion relative to own ship; true vectors show motion in a selected earth/water reference",
          "Relative vectors are always AIS data",
          "True vectors show only range",
          "There is no difference"
        ],
        answer: 0,
        explanation: "The two vector modes use different reference frames and support different aspects of motion interpretation."
      }
    },
    {
      id: 16,
      part: 4,
      title: "ARPA CPA/TCPA & Alarms",
      category: "ARPA COLLISION ASSESSMENT",
      duration: "45–55 min",
      level: "Advanced operational analysis",
      description: "ARPA collision parameters, guard zones, CPA/TCPA alarms, alarm thresholds and the need for continuous assessment.",
      objectives: [
        "Interpret ARPA CPA and TCPA.",
        "Explain alarm threshold configuration.",
        "Understand guard zones and acquisition areas.",
        "Recognize alarm-management risks."
      ],
      sections: [
        {
          title: "16.1 CPA and TCPA outputs",
          body: `
            <p>ARPA calculates CPA and TCPA from its estimated relative
            motion. The values are only as reliable as the measurements,
            tracking history, sensor inputs and assumptions behind the
            estimate.</p>
            <p>A target manoeuvre can rapidly change both values.
            A stable-looking number is not proof that the underlying
            motion estimate is accurate.</p>`
        },
        {
          title: "16.2 Alarm thresholds",
          body: `
            <p>CPA and TCPA alarm thresholds can be configured to alert
            the operator when selected limits are reached. Thresholds
            should reflect the vessel, navigational context, traffic
            density, operating procedures and equipment guidance.</p>
            <p>Alarm settings are not a substitute for a proper
            navigational risk assessment.</p>`
        },
        {
          title: "16.3 Guard zones and acquisition zones",
          body: `
            <p>Guard zones can alert the operator to contacts entering
            a defined area, subject to equipment capabilities and settings.
            Automatic acquisition zones may initiate tracking for selected
            contacts.</p>
            <p>Zone configuration can create nuisance alarms or miss
            relevant targets if poorly configured.</p>`
        },
        {
          title: "16.4 Alarm management",
          body: `
            <p>Frequent nuisance alarms can lead to alarm fatigue.
            Operators may become less responsive if alerts are poorly
            configured or not understood. Alarm acknowledgement does
            not resolve the underlying navigational risk.</p>`
        }
      ],
      key: [
        "ARPA CPA/TCPA are estimates derived from tracked motion.",
        "Alarm thresholds should be appropriate to the operational context.",
        "Guard zones depend on correct configuration.",
        "Alarm fatigue can undermine effective watchkeeping."
      ],
      references: ["IMO ARPA performance standards", "Manufacturer alarm-management guidance"],
      check: {
        question: "What is a key risk of poorly configured CPA/TCPA alarms?",
        options: [
          "Alarm fatigue and missed attention to important warnings",
          "Automatic correction of target course",
          "Guaranteed collision prevention",
          "Improved radar horizon"
        ],
        answer: 0,
        explanation: "Excessive nuisance alarms can reduce the operator's attention to meaningful alerts."
      }
    },
    {
      id: 17,
      part: 4,
      title: "Trial Manoeuvre & Collision Prediction",
      category: "MANOEUVRE ANALYSIS",
      duration: "50–60 min",
      level: "Advanced bridge application",
      description: "Trial manoeuvre functions, hypothetical course and speed changes, predicted CPA and the limits of simulation.",
      objectives: [
        "Explain the purpose of trial manoeuvre.",
        "Interpret hypothetical motion changes.",
        "Compare alternative manoeuvre outcomes.",
        "Recognize the assumptions behind predictions."
      ],
      sections: [
        {
          title: "17.1 Purpose of trial manoeuvre",
          body: `
            <p>A trial manoeuvre function allows the operator to examine
            the predicted effect of a hypothetical own-ship course or
            speed change on tracked targets. It supports analysis but
            does not execute the manoeuvre automatically.</p>`
        },
        {
          title: "17.2 Evaluating alternatives",
          body: `
            <p>Different course and speed options can be compared using
            predicted CPA and TCPA. The operator should also consider
            nearby traffic, navigable water, visibility, vessel
            manoeuvring characteristics and COLREGs obligations.</p>`
        },
        {
          title: "17.3 Limitations of prediction",
          body: `
            <p>Trial manoeuvre results depend on current target tracks,
            own-ship sensor inputs and assumptions about target behavior.
            A target may manoeuvre independently, and the prediction
            may become obsolete immediately after new information arrives.</p>`
        },
        {
          title: "17.4 Decision-making sequence",
          body: `
            <ol>
              <li>Identify the developing risk and verify the target track.</li>
              <li>Review the applicable COLREGs situation.</li>
              <li>Consider navigational constraints and available sea room.</li>
              <li>Compare appropriate manoeuvre options.</li>
              <li>Make a clear and timely decision under bridge procedures.</li>
              <li>Monitor the result and verify that the action is effective.</li>
            </ol>
            <p>Trial manoeuvre is an aid to judgment, not a replacement
            for the officer's responsibility.</p>`
        }
      ],
      key: [
        "Trial manoeuvre tests hypothetical changes in own-ship motion.",
        "It does not automatically carry out the proposed manoeuvre.",
        "Predictions depend on the quality of current target tracks.",
        "COLREGs and navigational constraints remain central."
      ],
      references: ["IMO ARPA performance standards", "IMO COLREG Convention", "Manufacturer trial manoeuvre manuals"],
      check: {
        question: "What does a trial manoeuvre function normally provide?",
        options: [
          "A prediction of the effect of a hypothetical manoeuvre",
          "Automatic control of the vessel",
          "A guarantee that targets will maintain course",
          "A replacement for COLREGs"
        ],
        answer: 0,
        explanation: "Trial manoeuvre evaluates hypothetical changes; it does not execute them or guarantee target behavior."
      }
    },
    {
      id: 18,
      part: 4,
      title: "Tracking Errors & System Reliability",
      category: "ARPA RELIABILITY",
      duration: "45–55 min",
      level: "System diagnosis",
      description: "Target swap, lost tracks, manoeuvre lag, sensor errors, latency and systematic verification of ARPA performance.",
      objectives: [
        "Identify common ARPA tracking errors.",
        "Explain target swap and lost targets.",
        "Assess the effect of latency.",
        "Apply a verification routine."
      ],
      sections: [
        {
          title: "18.1 Target swap and track association",
          body: `
            <p>Target swap occurs when the system associates a track
            with the wrong radar return. It can occur when targets pass
            close together, merge in the display, cross or produce
            intermittent echoes.</p>
            <p>A sudden unexplained change in course, speed or position
            should trigger verification rather than blind acceptance.</p>`
        },
        {
          title: "18.2 Lost targets",
          body: `
            <p>Tracks may be lost because of weak echoes, clutter,
            shadow sectors, target maneuvers, interference or changes
            in target presentation. A lost tracking symbol does not
            prove that the physical target is no longer present.</p>`
        },
        {
          title: "18.3 Manoeuvre lag and latency",
          body: `
            <p>Tracking filters require time to identify changes in
            target motion. This can create lag after a manoeuvre.
            Processing and sensor delays add further uncertainty.
            The displayed vector may therefore represent an earlier
            motion state.</p>`
        },
        {
          title: "18.4 Reliability verification",
          body: `
            <ol>
              <li>Check the radar echo associated with the track.</li>
              <li>Compare target range and bearing over successive scans.</li>
              <li>Check heading and speed inputs.</li>
              <li>Compare with visual and AIS information where available.</li>
              <li>Monitor changes in CPA/TCPA and tracking status.</li>
              <li>Use manual plotting or alternative observations when necessary.</li>
            </ol>`
        }
      ],
      key: [
        "Target swap can associate a track with the wrong echo.",
        "A lost track does not mean the target has disappeared.",
        "Filtering and latency can delay recognition of manoeuvres.",
        "ARPA tracks must be verified against the underlying radar presentation."
      ],
      references: ["IMO ARPA performance standards", "Manufacturer troubleshooting manuals"],
      check: {
        question: "What should an operator do when a target's course suddenly changes without a clear explanation?",
        options: [
          "Verify the radar echo, track association and sensor inputs",
          "Assume the new course is correct",
          "Delete all nearby tracks",
          "Ignore the change"
        ],
        answer: 0,
        explanation: "Unexpected track changes may indicate a manoeuvre, target swap or measurement problem and require verification."
      }
    },
    {
      id: 19,
      part: 5,
      title: "AIS Integration & System Comparison",
      category: "MULTI-SENSOR NAVIGATION",
      duration: "40–50 min",
      level: "Integrated interpretation",
      description: "AIS data, radar correlation, sensor association and the different measurement principles of radar, ARPA and AIS.",
      objectives: [
        "Distinguish radar, ARPA and AIS.",
        "Explain AIS data limitations.",
        "Understand target correlation.",
        "Avoid false sensor association."
      ],
      sections: [
        {
          title: "19.1 Radar and AIS are different sensors",
          body: `
            <p>Radar detects returned electromagnetic energy. AIS receives
            digital transmissions from participating stations. ARPA
            processes radar measurements to estimate target motion.
            Their outputs are complementary, not interchangeable.</p>`
        },
        {
          title: "19.2 AIS information",
          body: `
            <p>AIS may provide identity, position, course, speed, navigation
            status and voyage-related data, depending on message type
            and availability. Some information is manually entered
            and may be outdated or incorrect.</p>
            <p>AIS carriage and transmission are not universal for every
            object that may be relevant to navigation.</p>`
        },
        {
          title: "19.3 Target correlation",
          body: `
            <p>Systems may associate AIS information with radar tracks.
            Correlation depends on proximity, motion, timing and system
            logic. Two objects close together may be incorrectly associated.
            An AIS symbol near an echo is not sufficient proof that they
            represent the same physical vessel.</p>`
        },
        {
          title: "19.4 Practical cross-check",
          body: `
            <p>Compare position, course, speed, time stamps and observed
            movement. Investigate inconsistencies. Maintain awareness
            of non-AIS targets and never assume that all relevant
            contacts transmit valid information.</p>`
        }
      ],
      key: [
        "Radar detects reflected energy; AIS receives transmitted digital reports.",
        "ARPA derives motion from radar tracking.",
        "AIS data may be absent, delayed, incorrect or manually entered.",
        "Sensor correlation must be verified."
      ],
      references: ["IMO SOLAS Chapter V", "IMO AIS performance standards", "IALA AIS guidance"],
      check: {
        question: "Which statement is correct?",
        options: [
          "An AIS symbol proves that radar has detected the vessel",
          "Radar and AIS use different detection and information principles",
          "AIS always provides correct voyage data",
          "ARPA directly receives AIS identity from every target"
        ],
        answer: 1,
        explanation: "Radar detects reflected energy, while AIS receives digital reports. Neither source proves the presence or correctness of the other."
      }
    },
    {
      id: 20,
      part: 5,
      title: "Radar, ECDIS, GNSS & IBS",
      category: "INTEGRATED BRIDGE SYSTEMS",
      duration: "45–55 min",
      level: "Integrated bridge operations",
      description: "Radar overlays, electronic charts, positioning sources, heading sensors, integrated bridge systems and data integrity.",
      objectives: [
        "Explain radar and ECDIS integration.",
        "Identify key navigation sensor inputs.",
        "Recognize overlay alignment errors.",
        "Understand common-mode sensor risks."
      ],
      sections: [
        {
          title: "20.1 Radar overlay on ECDIS",
          body: `
            <p>A radar overlay can help compare observed radar returns
            with charted information. Correct alignment depends on
            heading, position, timing, antenna offset, sensor configuration
            and chart reference information.</p>
            <p>An apparently aligned overlay does not prove that every
            charted feature is correct or that the sensor inputs are valid.</p>`
        },
        {
          title: "20.2 GNSS and heading inputs",
          body: `
            <p>GNSS provides position and may provide speed over ground.
            Heading sensors provide vessel heading. Speed logs may
            provide speed through water or another configured reference.
            These measurements describe different quantities.</p>`
        },
        {
          title: "20.3 Integrated Bridge Systems",
          body: `
            <p>An IBS may combine navigation, sensor, display and
            control functions. Integration improves information access
            but creates dependencies on network communication, sensor
            quality, configuration and system availability.</p>`
        },
        {
          title: "20.4 Data integrity and cross-checking",
          body: `
            <p>Incorrect offsets, delayed data, wrong sensor selection
            or common-source failures can create a consistent-looking
            but inaccurate display. Cross-check independent information
            sources and investigate disagreements.</p>`
        }
      ],
      key: [
        "Radar overlay alignment depends on multiple sensor inputs.",
        "GNSS position, heading and speed are different measurements.",
        "Integration creates both operational benefits and dependencies.",
        "Independent cross-checking helps detect common-source errors."
      ],
      references: ["IMO ECDIS performance standards", "IMO IBS guidance", "Manufacturer integration manuals"],
      check: {
        question: "Why can a radar overlay be misaligned with chart information?",
        options: [
          "Incorrect position, heading, timing or sensor configuration",
          "Because radar does not use electromagnetic waves",
          "Because AIS always controls ECDIS",
          "Because chart scale has no effect"
        ],
        answer: 0,
        explanation: "Overlay alignment depends on the accuracy and configuration of several connected inputs."
      }
    },
    {
      id: 21,
      part: 5,
      title: "COLREGs & Collision Avoidance",
      category: "MARITIME REGULATIONS",
      duration: "50–60 min",
      level: "Professional judgment",
      description: "The relationship between radar/ARPA observations, collision regulations, risk assessment and the responsibilities of the bridge watch.",
      objectives: [
        "Relate radar information to COLREGs.",
        "Explain the importance of proper lookout.",
        "Recognize the limitations of CPA thresholds.",
        "Understand that equipment does not replace judgment."
      ],
      sections: [
        {
          title: "21.1 Radar and the Rules",
          body: `
            <p>Radar and ARPA provide information that can assist in
            determining risk of collision. They do not determine the
            legal status of an encounter automatically. The applicable
            COLREGs rules depend on the actual circumstances, visibility,
            vessel status and navigational situation.</p>`
        },
        {
          title: "21.2 Proper lookout",
          body: `
            <p>Rule 5 requires every vessel to maintain a proper lookout
            by sight and hearing as well as by all available means
            appropriate to the prevailing circumstances and conditions.
            Radar use does not remove the need for a proper lookout.</p>`
        },
        {
          title: "21.3 Safe speed and risk assessment",
          body: `
            <p>Radar information may support assessment of traffic,
            visibility and risk. Safe speed is a broader judgment
            considering visibility, traffic density, manoeuvrability,
            background lighting, wind, sea and current, and the
            characteristics and limitations of radar equipment.</p>`
        },
        {
          title: "21.4 Action and monitoring",
          body: `
            <p>Actions to avoid collision must be made in accordance
            with the applicable Rules and the actual circumstances.
            A change in CPA after an action must be monitored, and
            the result must be verified. Avoid assuming that another
            vessel will behave as predicted by a previous track.</p>`
        },
        {
          title: "21.5 Professional responsibility",
          body: `
            <p>Equipment provides information; the navigator evaluates
            it. Alarm thresholds, automated tracking and trial manoeuvre
            functions do not transfer the officer's responsibility
            for safe navigation.</p>`
        }
      ],
      key: [
        "Radar and ARPA support, but do not replace, COLREGs judgment.",
        "Rule 5 requires a proper lookout by all appropriate means.",
        "CPA thresholds alone do not determine whether a situation is safe.",
        "Actions must be monitored and their effectiveness verified."
      ],
      references: ["IMO COLREG Convention, Rules 5, 6, 7 and 8", "IMO SOLAS Chapter V"],
      check: {
        question: "Does using radar remove the requirement to maintain a proper lookout?",
        options: [
          "Yes, in all visibility conditions",
          "No, radar is one of the available means and does not replace the lookout",
          "Only when ARPA is operating",
          "Only when AIS is available"
        ],
        answer: 1,
        explanation: "COLREGs Rule 5 requires a proper lookout by sight, hearing and all appropriate available means."
      }
    },
    {
      id: 22,
      part: 5,
      title: "Case Studies & Professional Applications",
      category: "PROFESSIONAL PRACTICE",
      duration: "55–65 min",
      level: "Integrated professional analysis",
      description: "Operational case analysis, evidence evaluation, system failure recognition and professional bridge decision-making.",
      objectives: [
        "Analyze radar performance scenarios.",
        "Evaluate unreliable tracking information.",
        "Resolve sensor disagreements systematically.",
        "Develop a defensible navigational assessment."
      ],
      sections: [
        {
          title: "22.1 Case: small target in heavy sea clutter",
          body: `
            <p>A small contact appears intermittently near the sea surface.
            The display contains strong wave returns and the target is
            difficult to distinguish.</p>
            <p><strong>Analysis:</strong> Consider target RCS, sea state,
            antenna height, range, gain and clutter suppression. Avoid
            excessive suppression. Reassess using successive observations
            and other appropriate means.</p>`
        },
        {
          title: "22.2 Case: unstable ARPA track",
          body: `
            <p>A tracked contact displays rapidly changing course and speed.
            CPA changes despite no obvious corresponding movement.</p>
            <p><strong>Analysis:</strong> Check the radar echo, target
            association, sensor inputs, stabilization, tracking history
            and possible target swap. Do not accept unstable estimates
            without verification.</p>`
        },
        {
          title: "22.3 Case: radar and AIS disagreement",
          body: `
            <p>An AIS symbol appears close to a radar echo, but the
            reported position or motion differs.</p>
            <p><strong>Analysis:</strong> Check timestamps, position
            sources, heading, speed, antenna offsets and target
            correlation. Consider the possibility that the AIS
            symbol and echo represent different objects.</p>`
        },
        {
          title: "22.4 Case: changing CPA",
          body: `
            <p>A target changes course during an encounter. The previous
            CPA and TCPA values no longer describe the new situation.</p>
            <p><strong>Analysis:</strong> Recognize that the constant-motion
            model has been invalidated. Obtain new observations, reassess
            risk and evaluate the situation under the applicable COLREGs.</p>`
        },
        {
          title: "22.5 Professional analysis framework",
          body: `
            <ol>
              <li>Identify the observation and its source.</li>
              <li>Check whether the data is current and correctly referenced.</li>
              <li>Separate measured facts from estimated or inferred information.</li>
              <li>Identify uncertainties and possible failure modes.</li>
              <li>Cross-check independent observations.</li>
              <li>Assess navigational risk and applicable regulations.</li>
              <li>Act in accordance with bridge procedures and monitor the outcome.</li>
            </ol>
            <div class="technical-callout">
              <strong>Professional principle</strong>
              <p>Reliable navigation depends not only on receiving data,
              but on understanding its origin, uncertainty, limitations
              and operational meaning.</p>
            </div>`
        }
      ],
      key: [
        "Separate measured observations from estimated conclusions.",
        "Verify unstable tracks and sensor disagreements.",
        "A target manoeuvre invalidates a constant-velocity prediction.",
        "Documented reasoning and continuous monitoring support professional decisions."
      ],
      references: ["IMO COLREG Convention", "IMO ARPA performance standards", "Manufacturer operating manuals", "Bridge procedures"],
      check: {
        question: "A target manoeuvres and its previously calculated CPA changes. What is the correct interpretation?",
        options: [
          "The previous constant-velocity prediction may no longer be valid",
          "The earlier CPA remains guaranteed",
          "The target must have disappeared",
          "AIS automatically corrects every radar estimate"
        ],
        answer: 0,
        explanation: "A target manoeuvre changes relative velocity, so the earlier constant-velocity prediction must be reassessed."
      }
    }
  ];

  /* =========================================================
     02 — ASSESSMENT QUESTION BANK
     ========================================================= */

  const assessmentQuestions = [
    {
      q: "A radar measures a round-trip echo time of 80 μs. Approximately what range does this represent?",
      a: ["6.48 NM", "12.96 NM", "3.24 NM", "16.18 NM"],
      c: 0,
      e: "R = ct/2. For 80 μs, the range is approximately 11,992 m or 6.48 NM."
    },
    {
      q: "What is the approximate wavelength of a 9.4 GHz radar signal?",
      a: ["10 cm", "3.2 cm", "30 cm", "1 m"],
      c: 1,
      e: "λ = c/f, giving approximately 0.0319 m or 3.19 cm."
    },
    {
      q: "A pulse duration of 0.2 μs gives a theoretical pulse-limited range resolution of approximately:",
      a: ["3 m", "15 m", "30 m", "60 m"],
      c: 2,
      e: "ΔR = cτ/2. For 0.2 μs, the result is approximately 30 m."
    },
    {
      q: "Which adjustment can suppress weak target echoes if used excessively?",
      a: ["Sea-clutter suppression", "Heading alignment", "Range-ring selection", "Display brightness only"],
      c: 0,
      e: "Excessive sea-clutter suppression can also remove weak contacts embedded in sea returns."
    },
    {
      q: "Own-ship heading is 125° and relative bearing is 035°. The true bearing is:",
      a: ["090°", "160°", "200°", "250°"],
      c: 1,
      e: "125° + 035° = 160°."
    },
    {
      q: "Which factor can create a radar shadow sector?",
      a: ["AIS transmission", "Ship structure obstructing the beam", "A target's MMSI", "A chart datum"],
      c: 1,
      e: "Masts, funnels and other structures can obstruct or attenuate radar energy."
    },
    {
      q: "The target velocity is (8, 0) kn and own-ship velocity is (0, 12) kn. Relative velocity is:",
      a: ["(8, 12)", "(−8, 12)", "(8, −12)", "(−8, −12)"],
      c: 2,
      e: "Vᵣ = Vₜ − Vₒ = (8,0) − (0,12) = (8,−12)."
    },
    {
      q: "What is essential for manual radar plotting?",
      a: ["One isolated observation", "Timed successive observations", "AIS identity only", "A fixed CPA alarm"],
      c: 1,
      e: "Manual plotting requires successive observations at known times."
    },
    {
      q: "A negative TCPA means:",
      a: ["The target is certainly dangerous", "CPA is zero", "The mathematical CPA occurred in the past", "The target is stationary"],
      c: 2,
      e: "A negative TCPA places the closest point of approach before the observation time under the model."
    },
    {
      q: "Parallel indexing is primarily used to:",
      a: ["Identify vessel names", "Monitor lateral position relative to a planned track", "Measure AIS message delay", "Calculate transmitter power"],
      c: 1,
      e: "Parallel indexing uses a fixed radar reference and a parallel line to monitor cross-track position."
    },
    {
      q: "Which statement about ARPA acquisition is correct?",
      a: ["It proves the target's identity", "It is the same as visual lookout", "It begins processing a target for tracking", "It guarantees stable tracking immediately"],
      c: 2,
      e: "Acquisition initiates target processing; stable tracking requires sufficient reliable measurements."
    },
    {
      q: "Relative vectors represent:",
      a: ["Target motion relative to own ship", "Only target motion over ground", "AIS message direction", "The antenna rotation direction"],
      c: 0,
      e: "Relative vectors describe the target's motion in the own-ship reference frame."
    },
    {
      q: "What is a principal limitation of ARPA CPA/TCPA?",
      a: ["They are based on estimated motion and assumptions", "They always use visual measurements", "They guarantee future target behavior", "They cannot change after acquisition"],
      c: 0,
      e: "CPA/TCPA depend on tracking and sensor quality and generally assume current motion continues."
    },
    {
      q: "A trial manoeuvre function:",
      a: ["Automatically turns the ship", "Evaluates hypothetical manoeuvre outcomes", "Replaces COLREGs", "Guarantees a safe CPA"],
      c: 1,
      e: "Trial manoeuvre provides a prediction for hypothetical changes; it does not execute them."
    },
    {
      q: "Target swap means:",
      a: ["A radar changes frequency", "A track becomes associated with the wrong echo", "The vessel changes AIS identity", "The range scale changes"],
      c: 1,
      e: "Target swap is a track-association error."
    },
    {
      q: "Which statement about AIS is correct?",
      a: ["Every radar echo must have an AIS identity", "AIS always contains accurate manually entered data", "AIS receives digital reports from participating stations", "AIS is a radar transmitter"],
      c: 2,
      e: "AIS is a digital reporting system and is not the same as radar echo detection."
    },
    {
      q: "A radar overlay may be misaligned due to:",
      a: ["Incorrect heading or position inputs", "The vessel's name", "A correctly selected chart scale alone", "The target's cargo"],
      c: 0,
      e: "Overlay alignment depends on correct position, heading, timing, offsets and sensor configuration."
    },
    {
      q: "COLREGs Rule 5 requires:",
      a: ["Radar-only navigation", "A proper lookout by sight, hearing and all appropriate available means", "AIS transmission by every object", "A fixed CPA of one mile"],
      c: 1,
      e: "Rule 5 requires a proper lookout using all appropriate means, including sight and hearing."
    },
    {
      q: "If a target manoeuvres, the previous CPA/TCPA prediction:",
      a: ["Remains guaranteed", "May no longer be valid", "Becomes a true bearing", "Automatically becomes zero"],
      c: 1,
      e: "A manoeuvre changes relative velocity and requires a new assessment."
    },
    {
      q: "Which is the strongest professional approach to an unstable ARPA track?",
      a: ["Accept it without checking", "Delete all targets", "Verify the echo, track association and sensor inputs", "Rely on AIS alone"],
      c: 2,
      e: "An unstable track should be verified against radar observations and sensor status."
    }
  ];

  /* =========================================================
     03 — CASE STUDY DATABASE
     ========================================================= */

  const cases = {
    "sea-clutter": {
      category: "RADAR PERFORMANCE",
      title: "Small Target in Heavy Sea Clutter",
      content: `
        <h4>Situation</h4>
        <p>A small contact appears intermittently at short range while
        strong sea returns obscure part of the radar display.</p>
        <h4>Technical analysis</h4>
        <ul>
          <li>Small target RCS may produce a weak returned signal.</li>
          <li>Wave returns can mask the target.</li>
          <li>Excessive sea-clutter suppression may remove the contact.</li>
          <li>Aspect changes and intermittent propagation can affect detection.</li>
        </ul>
        <h4>Recommended reasoning</h4>
        <p>Adjust controls conservatively, maintain systematic observation,
        examine successive scans and use other appropriate means of lookout.
        Do not interpret disappearance from the display as proof of absence.</p>
        <div class="technical-callout"><strong>Key lesson</strong>
        <p>A clean display is not necessarily a complete display.</p></div>`
    },
    "unstable-track": {
      category: "ARPA TRACKING",
      title: "Unstable Target Track",
      content: `
        <h4>Situation</h4>
        <p>A tracked contact shows sudden changes in course, speed and CPA.</p>
        <h4>Possible causes</h4>
        <ul>
          <li>Target manoeuvre.</li>
          <li>Target swap or incorrect association.</li>
          <li>Intermittent or weak radar echo.</li>
          <li>Incorrect heading or speed input.</li>
          <li>Tracking filter delay or sensor latency.</li>
        </ul>
        <h4>Recommended reasoning</h4>
        <p>Compare the track with the actual echo over successive scans.
        Verify own-ship inputs and stabilization. Reassess the target
        manually if necessary.</p>
        <div class="technical-callout"><strong>Key lesson</strong>
        <p>Never confuse a displayed track with unquestionable truth.</p></div>`
    },
    "ais-disagreement": {
      category: "SENSOR INTEGRATION",
      title: "Radar Echo and AIS Disagreement",
      content: `
        <h4>Situation</h4>
        <p>An AIS symbol appears close to a radar echo, but their positions
        or motion information disagree.</p>
        <h4>Possible explanations</h4>
        <ul>
          <li>Incorrect or delayed AIS data.</li>
          <li>Wrong target correlation.</li>
          <li>Antenna offset or heading error.</li>
          <li>Different update intervals.</li>
          <li>Two separate objects close together.</li>
        </ul>
        <h4>Recommended reasoning</h4>
        <p>Compare timestamps, positions, courses and speeds. Verify
        the echo and do not assume that nearby symbols represent the
        same physical object.</p>
        <div class="technical-callout"><strong>Key lesson</strong>
        <p>Sensor agreement must be established, not assumed.</p></div>`
    },
    "changing-cpa": {
      category: "COLLISION ASSESSMENT",
      title: "Changing CPA During an Encounter",
      content: `
        <h4>Situation</h4>
        <p>A target alters course, causing the previously calculated
        CPA and TCPA to change.</p>
        <h4>Technical analysis</h4>
        <p>The original prediction used an earlier relative velocity.
        Once the target manoeuvres, the constant-velocity assumption
        is no longer valid.</p>
        <h4>Recommended reasoning</h4>
        <ul>
          <li>Obtain fresh observations.</li>
          <li>Verify the new track.</li>
          <li>Recalculate relative motion.</li>
          <li>Reassess risk under the applicable COLREGs.</li>
          <li>Monitor the outcome of any action.</li>
        </ul>
        <div class="technical-callout"><strong>Key lesson</strong>
        <p>CPA is a time-dependent prediction, not a permanent property
        of the encounter.</p></div>`
    }
  };

  /* =========================================================
     04 — STATE
     ========================================================= */

  let currentUnit = 1;
  let completed = new Set(safeRead(STORAGE.completed, []));
  let bookmarks = new Set(safeRead(STORAGE.bookmarks, []));
  let notes = safeRead(STORAGE.notes, {});
  let currentKnowledgeAnswered = false;
  let assessmentIndex = 0;
  let assessmentAnswers = {};
  let assessmentSubmitted = false;
  let currentFontSize = Number(safeRead(STORAGE.fontSize, 100)) || 100;

  /* =========================================================
     05 — GENERAL UTILITIES
     ========================================================= */

  function showLoader() {
    const loader = $("#page-loader");
    if (!loader) return;

    window.setTimeout(() => {
      loader.classList.add("is-hidden");
      window.setTimeout(() => {
        loader.hidden = true;
      }, 650);
    }, 450);
  }

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
  }

  function updateYear() {
    setText("#current-year", new Date().getFullYear());
  }

  function updateProgress() {
    const count = completed.size;
    const percentage = Math.round((count / TOTAL_UNITS) * 100);

    setText("#learning-progress-label", `${percentage}%`);
    setText("#completed-units-label", `${count} of ${TOTAL_UNITS} units completed`);

    const bar = $("#learning-progress-bar");
    if (bar) bar.style.width = `${percentage}%`;

    $$(".unit-nav-item").forEach(button => {
      const id = Number(button.dataset.unit);
      button.classList.toggle("is-completed", completed.has(id));
      const number = button.querySelector("span:first-child");

      if (number) {
        number.textContent = completed.has(id)
          ? "✓"
          : String(id).padStart(2, "0");
      }
    });

    safeWrite(STORAGE.completed, [...completed]);
  }

  function updateBookmarkButtons() {
    const saved = bookmarks.has(currentUnit);

    const sidebarButton = $("#bookmark-current-unit");
    const lessonButton = $("#lesson-bookmark");

    if (sidebarButton) {
      sidebarButton.innerHTML = saved
        ? "<span>★</span> Remove bookmark"
        : "<span>☆</span> Bookmark current unit";
    }

    if (lessonButton) {
      lessonButton.textContent = saved ? "★" : "☆";
      lessonButton.setAttribute("aria-pressed", String(saved));
    }
  }

  function toggleBookmark(id = currentUnit) {
    if (bookmarks.has(id)) bookmarks.delete(id);
    else bookmarks.add(id);

    safeWrite(STORAGE.bookmarks, [...bookmarks]);
    updateBookmarkButtons();
  }

  function renderBookmarks() {
    const list = [...bookmarks].sort((a, b) => a - b);

    if (!list.length) {
      window.alert("You have no bookmarked learning units yet.");
      return;
    }

    const message = list.map(id => {
      const unit = units[id - 1];
      return `${String(id).padStart(2, "0")} — ${unit.title}`;
    }).join("\n");

    window.alert(`YOUR BOOKMARKS\n\n${message}`);
  }

  function updateUnitNavigation() {
    $$(".unit-nav-item").forEach(button => {
      const active = Number(button.dataset.unit) === currentUnit;
      button.classList.toggle("active", active);

      if (active) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });

    const unit = units[currentUnit - 1];
    const part = parts.find(item => item.id === unit.part);

    setText("#lesson-part-label", `PART ${["I", "II", "III", "IV", "V"][unit.part - 1]} — ${part.name}`);
    setText("#lesson-unit-label", `UNIT ${String(currentUnit).padStart(2, "0")}`);
    setText("#mobile-unit-position", `Unit ${String(currentUnit).padStart(2, "0")} / ${TOTAL_UNITS}`);

    const previous = $("#previous-unit");
    const next = $("#next-unit");

    if (previous) previous.disabled = currentUnit === 1;

    if (next) {
      next.disabled = currentUnit === TOTAL_UNITS;
      const strong = next.querySelector("strong");
      if (strong) {
        strong.textContent = currentUnit === TOTAL_UNITS
          ? "End of learning units"
          : "Continue learning";
      }
    }
  }

  /* =========================================================
     06 — LESSON RENDERING
     ========================================================= */

  function renderUnit(id, options = {}) {
    if (!Number.isInteger(id) || id < 1 || id > TOTAL_UNITS) return;

    currentUnit = id;
    const unit = units[id - 1];

    setText("#lesson-category", unit.category);
    setText("#lesson-title", unit.title);
    setText("#lesson-description", unit.description);
    setText("#lesson-duration", `Estimated study time: ${unit.duration}`);
    setText("#lesson-level", unit.level);

    const objectives = $("#objectives-list");
    if (objectives) {
      objectives.innerHTML = unit.objectives
        .map(item => `<li>${escapeHTML(item)}</li>`)
        .join("");
    }

    const content = $("#lesson-content");
    if (content) {
      content.innerHTML = unit.sections.map((section, index) => `
        <section class="lesson-topic-block">
          <div class="lesson-topic-heading">
            <span class="topic-index">${String(index + 1).padStart(2, "0")}</span>
            <h3>${escapeHTML(section.title)}</h3>
          </div>
          <div class="lesson-topic-body">${section.body}</div>
        </section>
      `).join("");
    }

    const keyPoints = $("#key-points-container");
    if (keyPoints) {
      keyPoints.innerHTML = unit.key.map(item => `
        <div class="key-point-item">
          <span class="key-point-icon">✦</span>
          <p>${escapeHTML(item)}</p>
        </div>
      `).join("");
    }

    const references = $("#unit-references-container");
    if (references) {
      references.innerHTML = unit.references.map(item => `
        <div class="unit-reference-item">
          <span>↗</span><p>${escapeHTML(item)}</p>
        </div>
      `).join("");
    }

    const completion = $("#mark-unit-complete");
    if (completion) completion.checked = completed.has(id);

    loadUnitNotes(id);
    updateUnitNavigation();
    updateBookmarkButtons();
    loadKnowledgeCheck();
    closeMobileSidebar();

    if (options.scroll !== false) {
      $("#lesson-card")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }

  /* =========================================================
     07 — NOTES
     ========================================================= */

  function loadUnitNotes(id) {
    const input = $("#unit-notes-input");
    if (input) input.value = notes[id] || "";
    setText("#notes-save-status", "Notes are stored on this device.");
  }

  function saveUnitNotes() {
    const input = $("#unit-notes-input");
    if (!input) return;

    notes[currentUnit] = input.value;
    const saved = safeWrite(STORAGE.notes, notes);

    setText(
      "#notes-save-status",
      saved ? "Notes saved successfully." : "Unable to save notes on this device."
    );
  }

  /* =========================================================
     08 — KNOWLEDGE CHECK
     ========================================================= */

  function loadKnowledgeCheck() {
    const unit = units[currentUnit - 1];
    const container = $("#knowledge-question-container");
    const feedback = $("#knowledge-feedback");
    const checkButton = $("#check-knowledge-answer");
    const nextButton = $("#next-knowledge-question");

    if (!container) return;

    currentKnowledgeAnswered = false;

    setText("#knowledge-unit-label",
      `Unit ${String(unit.id).padStart(2, "0")} — ${unit.title}`);

    if (feedback) {
      feedback.hidden = true;
      feedback.innerHTML = "";
    }

    if (nextButton) nextButton.hidden = true;
    if (checkButton) checkButton.disabled = true;

    container.innerHTML = `
      <div class="knowledge-question">
        <h4>${escapeHTML(unit.check.question)}</h4>
        <div class="knowledge-options">
          ${unit.check.options.map((option, index) => `
            <label class="knowledge-option">
              <input type="radio" name="knowledge-answer" value="${index}">
              <span class="knowledge-option-marker">${String.fromCharCode(65 + index)}</span>
              <span>${escapeHTML(option)}</span>
            </label>
          `).join("")}
        </div>
      </div>
    `;

    $$('input[name="knowledge-answer"]', container).forEach(input => {
      input.addEventListener("change", () => {
        if (checkButton) checkButton.disabled = false;
      });
    });
  }

  function checkKnowledgeAnswer() {
    if (currentKnowledgeAnswered) return;

    const selected = $('input[name="knowledge-answer"]:checked');
    if (!selected) return;

    const unit = units[currentUnit - 1];
    const chosen = Number(selected.value);
    const correct = chosen === unit.check.answer;

    currentKnowledgeAnswered = true;

    $$(".knowledge-option").forEach((option, index) => {
      option.classList.toggle("is-correct", index === unit.check.answer);
      option.classList.toggle("is-incorrect", index === chosen && !correct);

      const input = $("input", option);
      if (input) input.disabled = true;
    });

    const feedback = $("#knowledge-feedback");
    if (feedback) {
      feedback.hidden = false;
      feedback.innerHTML = `
        <strong>${correct ? "Correct answer" : "Not quite — review the explanation"}</strong>
        <p>${escapeHTML(unit.check.explanation)}</p>
      `;
      feedback.classList.toggle("is-correct", correct);
      feedback.classList.toggle("is-incorrect", !correct);
    }

    const nextButton = $("#next-knowledge-question");
    if (nextButton) {
      nextButton.hidden = false;
      nextButton.textContent = currentUnit === TOTAL_UNITS
        ? "Return to Unit 01"
        : "Next Learning Unit";
    }

    const checkButton = $("#check-knowledge-answer");
    if (checkButton) checkButton.disabled = true;
  }

  /* =========================================================
     09 — DIAGRAM TABS
     ========================================================= */

  function initializeDiagramTabs() {
    $$(".diagram-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.diagram;

        $$(".diagram-tab").forEach(item => {
          const active = item === tab;
          item.classList.toggle("active", active);
          item.setAttribute("aria-selected", String(active));
        });

        $$("[data-diagram-panel]").forEach(panel => {
          const active = panel.dataset.diagramPanel === id;
          panel.classList.toggle("active", active);
          panel.hidden = !active;
        });
      });
    });
  }

  /* =========================================================
     10 — CALCULATOR UTILITIES
     ========================================================= */

  function showCalculatorResult(selector, title, main, detail, error = false) {
    const result = $(selector);
    if (!result) return;

    result.classList.toggle("is-error", error);
    result.innerHTML = `
      <span>${escapeHTML(title)}</span>
      <strong>${escapeHTML(main)}</strong>
      <small>${escapeHTML(detail)}</small>
    `;
  }

  function readNumber(selector) {
    const input = $(selector);
    if (!input || input.value.trim() === "") return NaN;
    return Number(input.value);
  }

  function calculateRange() {
    const microseconds = readNumber("#range-time");

    if (!Number.isFinite(microseconds) || microseconds <= 0) {
      showCalculatorResult(
        "#range-result", "Input error", "Invalid value",
        "Enter a positive round-trip time.", true
      );
      return;
    }

    const metres = C * (microseconds * 1e-6) / 2;
    const nm = metres / 1852;

    showCalculatorResult(
      "#range-result",
      "Calculated one-way range",
      `${nm.toFixed(3)} NM`,
      `${metres.toFixed(1)} metres · Round-trip time divided by two`
    );
  }

  function calculateResolution() {
    const microseconds = readNumber("#pulse-duration");

    if (!Number.isFinite(microseconds) || microseconds <= 0) {
      showCalculatorResult(
        "#resolution-result", "Input error", "Invalid value",
        "Enter a positive pulse duration.", true
      );
      return;
    }

    const metres = C * (microseconds * 1e-6) / 2;

    showCalculatorResult(
      "#resolution-result",
      "Theoretical pulse-limited range separation",
      `${metres.toFixed(2)} m`,
      "Simplified result; practical performance also depends on receiver and processing characteristics."
    );
  }

  function calculateCPA() {
    const rx = readNumber("#cpa-rx");
    const ry = readNumber("#cpa-ry");
    const vx = readNumber("#cpa-vx");
    const vy = readNumber("#cpa-vy");

    if (![rx, ry, vx, vy].every(Number.isFinite)) {
      showCalculatorResult(
        "#cpa-result", "Input error", "Invalid values",
        "Complete all four numeric inputs.", true
      );
      return;
    }

    const speedSquared = vx * vx + vy * vy;

    if (speedSquared < 1e-12) {
      showCalculatorResult(
        "#cpa-result", "Relative motion",
        "Zero relative velocity",
        "The relative position remains constant in this model; TCPA is undefined."
      );
      return;
    }

    const tcpa = -((rx * vx) + (ry * vy)) / speedSquared;
    const closestX = rx + vx * tcpa;
    const closestY = ry + vy * tcpa;
    const dcpa = Math.hypot(closestX, closestY);

    const direction = tcpa < 0
      ? "CPA occurred in the past"
      : tcpa === 0
        ? "Current position is the CPA"
        : "Future closest approach";

    const timeMinutes = tcpa * 60;

    showCalculatorResult(
      "#cpa-result",
      direction,
      `${dcpa.toFixed(3)} NM`,
      `TCPA: ${timeMinutes.toFixed(1)} min · Relative position at CPA: (${closestX.toFixed(3)}, ${closestY.toFixed(3)}) NM`
    );
  }

  function initializeCalculatorTabs() {
    $$(".calculator-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const id = tab.dataset.calculator;

        $$(".calculator-tab").forEach(item => {
          const active = item === tab;
          item.classList.toggle("active", active);
          item.setAttribute("aria-selected", String(active));
        });

        $$("[data-calculator-panel]").forEach(panel => {
          const active = panel.dataset.calculatorPanel === id;
          panel.classList.toggle("active", active);
          panel.hidden = !active;
        });
      });
    });

    $("#calculate-range")?.addEventListener("click", calculateRange);
    $("#calculate-resolution")?.addEventListener("click", calculateResolution);
    $("#calculate-cpa")?.addEventListener("click", calculateCPA);
  }

  /* =========================================================
     11 — CASE STUDIES
     ========================================================= */

  function openCase(id) {
    const item = cases[id];
    if (!item) return;

    const detail = $("#case-detail");
    if (!detail) return;

    setText("#case-category", item.category);
    setText("#case-title", item.title);

    const content = $("#case-content");
    if (content) content.innerHTML = item.content;

    detail.hidden = false;
    detail.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function closeCase() {
    const detail = $("#case-detail");
    if (detail) detail.hidden = true;
  }

  function initializeCases() {
    $$(".case-open").forEach(button => {
      button.addEventListener("click", () => openCase(button.dataset.case));
    });

    $("#case-close")?.addEventListener("click", closeCase);

    $$(".case-open").forEach(button => {
      button.addEventListener("keydown", event => {
        if (event.key === "Escape") closeCase();
      });
    });
  }

  /* =========================================================
     12 — ASSESSMENT
     ========================================================= */

  function startAssessment() {
    assessmentIndex = 0;
    assessmentAnswers = {};
    assessmentSubmitted = false;

    const start = $("#assessment-start");
    const form = $("#assessment-form");
    const results = $("#assessment-results");

    if (start) start.hidden = true;
    if (results) results.hidden = true;
    if (form) form.hidden = false;

    renderAssessmentQuestion();
    $("#assessment")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderAssessmentQuestion() {
    const container = $("#assessment-questions");
    if (!container) return;

    const question = assessmentQuestions[assessmentIndex];
    const selected = assessmentAnswers[assessmentIndex];

    setText("#assessment-progress-text",
      `Question ${assessmentIndex + 1} of ${assessmentQuestions.length}`);

    const percentage = Math.round(
      ((assessmentIndex + 1) / assessmentQuestions.length) * 100
    );

    setText("#assessment-progress-percent", `${percentage}%`);

    const progressBar = $("#assessment-progress-bar");
    if (progressBar) progressBar.style.width = `${percentage}%`;

    container.innerHTML = `
      <article class="assessment-question-card">
        <span class="assessment-question-number">
          QUESTION ${String(assessmentIndex + 1).padStart(2, "0")}
        </span>
        <h3>${escapeHTML(question.q)}</h3>
        <div class="assessment-options">
          ${question.a.map((option, index) => `
            <label class="assessment-option ${selected === index ? "is-selected" : ""}">
              <input type="radio" name="assessment-answer"
                     value="${index}" ${selected === index ? "checked" : ""}>
              <span class="assessment-option-letter">${String.fromCharCode(65 + index)}</span>
              <span>${escapeHTML(option)}</span>
            </label>
          `).join("")}
        </div>
      </article>
    `;

    $$('input[name="assessment-answer"]', container).forEach(input => {
      input.addEventListener("change", () => {
        assessmentAnswers[assessmentIndex] = Number(input.value);
        $$(".assessment-option", container).forEach(option => {
          option.classList.toggle(
            "is-selected",
            $("input", option)?.checked === true
          );
        });
      });
    });

    const previous = $("#previous-assessment-question");
    const next = $("#next-assessment-question");
    const submit = $("#submit-assessment");

    if (previous) previous.disabled = assessmentIndex === 0;

    if (next) {
      next.hidden = assessmentIndex === assessmentQuestions.length - 1;
    }

    if (submit) {
      submit.hidden = assessmentIndex !== assessmentQuestions.length - 1;
    }
  }

  function nextAssessmentQuestion() {
    if (assessmentIndex >= assessmentQuestions.length - 1) return;
    assessmentIndex++;
    renderAssessmentQuestion();
  }

  function previousAssessmentQuestion() {
    if (assessmentIndex <= 0) return;
    assessmentIndex--;
    renderAssessmentQuestion();
  }

  function submitAssessment(event) {
    event?.preventDefault();

    if (assessmentSubmitted) return;

    assessmentSubmitted = true;

    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    assessmentQuestions.forEach((question, index) => {
      const answer = assessmentAnswers[index];

      if (answer === undefined) {
        unanswered++;
      } else if (answer === question.c) {
        correct++;
      } else {
        incorrect++;
      }
    });

    const score = Math.round((correct / assessmentQuestions.length) * 100);
    const passed = score >= PASS_MARK;

    setText("#assessment-score", `${score}%`);
    setText("#assessment-result-title", passed ? "Assessment Passed" : "Assessment Not Passed");
    setText(
      "#assessment-result-message",
      passed
        ? "You achieved the required pass mark. Review the explanations to strengthen your technical understanding."
        : "The required pass mark was not reached. Review the explanations and retry after revising the relevant units."
    );

    setText("#correct-answers-count", correct);
    setText("#incorrect-answers-count", incorrect);
    setText("#unanswered-count", unanswered);

    const review = $("#assessment-review");

    if (review) {
      review.innerHTML = assessmentQuestions.map((question, index) => {
        const answer = assessmentAnswers[index];
        const isCorrect = answer === question.c;
        const status = answer === undefined
          ? "Unanswered"
          : isCorrect ? "Correct" : "Incorrect";

        return `
          <article class="review-question ${isCorrect ? "review-correct" : "review-incorrect"}">
            <div class="review-question-heading">
              <span>Q${String(index + 1).padStart(2, "0")}</span>
              <strong>${status}</strong>
            </div>
            <h4>${escapeHTML(question.q)}</h4>
            <p><strong>Your answer:</strong>
              ${answer === undefined
                ? "Not answered"
                : escapeHTML(question.a[answer])}
            </p>
            <p><strong>Correct answer:</strong>
              ${escapeHTML(question.a[question.c])}
            </p>
            <p class="review-explanation">${escapeHTML(question.e)}</p>
          </article>
        `;
      }).join("");
    }

    const form = $("#assessment-form");
    const results = $("#assessment-results");

    if (form) form.hidden = true;
    if (results) results.hidden = false;

    safeWrite(STORAGE.assessment, {
      score,
      correct,
      incorrect,
      unanswered,
      passed,
      date: new Date().toISOString()
    });

    results?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function restartAssessment() {
    assessmentIndex = 0;
    assessmentAnswers = {};
    assessmentSubmitted = false;

    const results = $("#assessment-results");
    const start = $("#assessment-start");
    const form = $("#assessment-form");

    if (results) results.hidden = true;
    if (start) start.hidden = true;
    if (form) form.hidden = false;

    renderAssessmentQuestion();
    $("#assessment")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function initializeAssessment() {
    $("#start-assessment")?.addEventListener("click", startAssessment);
    $("#previous-assessment-question")?.addEventListener("click", previousAssessmentQuestion);
    $("#next-assessment-question")?.addEventListener("click", nextAssessmentQuestion);
    $("#assessment-form")?.addEventListener("submit", submitAssessment);
    $("#restart-assessment")?.addEventListener("click", restartAssessment);
  }

  /* =========================================================
     13 — SIDEBAR, SEARCH AND NAVIGATION
     ========================================================= */

  function openMobileSidebar() {
    const sidebar = $("#learning-sidebar");
    if (sidebar) sidebar.classList.add("is-open");

    $("#sidebar-open")?.setAttribute("aria-expanded", "true");
  }

  function closeMobileSidebar() {
    const sidebar = $("#learning-sidebar");
    if (sidebar) sidebar.classList.remove("is-open");

    $("#sidebar-open")?.setAttribute("aria-expanded", "false");
  }

  function initializeSidebar() {
    $$(".unit-nav-item").forEach(button => {
      button.addEventListener("click", () => {
        renderUnit(Number(button.dataset.unit));
      });
    });

    $$(".part-toggle").forEach(button => {
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));

        const list = button.nextElementSibling;
        if (list) list.hidden = expanded;
      });
    });

    $("#unit-search")?.addEventListener("input", event => {
      const query = event.target.value.trim().toLowerCase();

      $$(".unit-nav-item").forEach(button => {
        const visible = button.textContent.toLowerCase().includes(query);
        button.hidden = !visible;
      });

      $$(".unit-part").forEach(part => {
        const visibleItems = $$(".unit-nav-item", part)
          .some(button => !button.hidden);

        part.hidden = !visibleItems;

        if (query && visibleItems) {
          const toggle = $(".part-toggle", part);
          const list = $(".part-unit-list", part);

          toggle?.setAttribute("aria-expanded", "true");
          if (list) list.hidden = false;
        }
      });
    });

    $("#sidebar-open")?.addEventListener("click", openMobileSidebar);
    $("#sidebar-close")?.addEventListener("click", closeMobileSidebar);

    $("#previous-unit")?.addEventListener("click", () => {
      if (currentUnit > 1) renderUnit(currentUnit - 1);
    });

    $("#next-unit")?.addEventListener("click", () => {
      if (currentUnit < TOTAL_UNITS) renderUnit(currentUnit + 1);
    });

    $("#bookmark-current-unit")?.addEventListener("click", () => toggleBookmark());
    $("#lesson-bookmark")?.addEventListener("click", () => toggleBookmark());
    $("#show-bookmarks")?.addEventListener("click", renderBookmarks);

    $("#mark-unit-complete")?.addEventListener("change", event => {
      if (event.target.checked) completed.add(currentUnit);
      else completed.delete(currentUnit);

      safeWrite(STORAGE.completed, [...completed]);
      updateProgress();
    });

    $("#check-knowledge-answer")?.addEventListener("click", checkKnowledgeAnswer);

    $("#next-knowledge-question")?.addEventListener("click", () => {
      renderUnit(currentUnit === TOTAL_UNITS ? 1 : currentUnit + 1);
    });
  }

  /* =========================================================
     14 — FONT SIZE
     ========================================================= */

  function applyFontSize() {
    const content = $("#lesson-content");
    if (content) content.style.fontSize = `${currentFontSize}%`;
    safeWrite(STORAGE.fontSize, currentFontSize);
  }

  function initializeFontControls() {
    $("#lesson-font-increase")?.addEventListener("click", () => {
      currentFontSize = Math.min(130, currentFontSize + 5);
      applyFontSize();
    });

    $("#lesson-font-decrease")?.addEventListener("click", () => {
      currentFontSize = Math.max(85, currentFontSize - 5);
      applyFontSize();
    });

    applyFontSize();
  }

  /* =========================================================
     15 — MOBILE HEADER
     ========================================================= */

  function initializeMobileMenu() {
    const toggle = $("#mobile-menu-toggle");
    const menu = $("#header-nav-mobile");

    if (!toggle || !menu) return;

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";

      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.classList.toggle("is-open", !expanded);
      toggle.classList.toggle("is-active", !expanded);
    });

    $$("a", menu).forEach(link => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.classList.remove("is-active");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* =========================================================
     16 — BACK TO TOP AND HEADER
     ========================================================= */

  function initializeScrollControls() {
    const button = $("#back-to-top");
    const header = $("#site-header");

    const update = () => {
      const y = window.scrollY;

      if (button) {
        button.classList.toggle("is-visible", y > 450);
      }

      if (header) {
        header.classList.toggle("is-scrolled", y > 30);
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    button?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* =========================================================
     17 — MODAL SUPPORT
     ========================================================= */

  function closeModal() {
    const modal = $("#case-modal");
    if (modal) modal.hidden = true;
  }

  function initializeModal() {
    $("#modal-close")?.addEventListener("click", closeModal);

    $("#case-modal")?.addEventListener("click", event => {
      if (event.target.id === "case-modal") closeModal();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeModal();
        closeCase();
        closeMobileSidebar();
      }
    });
  }

  /* =========================================================
     18 — NOTES AND BOOKMARK EVENTS
     ========================================================= */

  function initializeStudyTools() {
    $("#save-unit-notes")?.addEventListener("click", saveUnitNotes);

    $("#unit-notes-input")?.addEventListener("input", () => {
      setText("#notes-save-status", "Unsaved changes");
    });
  }

  /* =========================================================
     19 — INITIALIZATION
     ========================================================= */

  function initialize() {
    updateYear();
    initializeMobileMenu();
    initializeSidebar();
    initializeDiagramTabs();
    initializeCalculatorTabs();
    initializeCases();
    initializeAssessment();
    initializeFontControls();
    initializeScrollControls();
    initializeModal();
    initializeStudyTools();

    updateProgress();
    renderUnit(1, { scroll: false });
    showLoader();

    document.body.classList.add("radar-arpa-ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }

})();