
(() => {
  "use strict";

  /* ==========================================================
     MARITERRA — HYDROGRAPHY & OCEAN SURVEYING
     Professional Academic Reference
     File: hydrography.js
     ========================================================== */

  const STORAGE = {
    completed: "mariterra_hydro_completed_v1",
    bookmarks: "mariterra_hydro_bookmarks_v1",
    fontSize: "mariterra_hydro_font_size_v1"
  };

  const PASS_MARK = 70;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function readStorage(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (error) { console.warn("MARITERRA storage unavailable:", error); }
  }

  const completedModules = new Set(readStorage(STORAGE.completed, []));
  const bookmarks = new Set(readStorage(STORAGE.bookmarks, []));
  let currentModule = 0;
  let fontSize = Number(readStorage(STORAGE.fontSize, 13)) || 13;

  const modules = [
    {
      title: "Hydrographic Survey Planning & Standards",
      intro: "Designing a survey that produces fit-for-purpose, traceable and defensible hydrographic information.",
      sections: [
        {
          title: "1.1 The Scope of Hydrography",
          body: `
            <p>Hydrography is the applied science of measuring and describing the physical features of navigable waters and adjacent coastal areas. A hydrographic survey may determine water depth, seabed morphology, shoreline position, hazards, submerged infrastructure, water levels and the spatial relationships between these observations.</p>
            <p>The survey is not simply a process of collecting soundings. It is a controlled measurement system in which the observation, positioning, sensor offsets, timing, environmental corrections, datum realization, processing and uncertainty assessment must work together. A technically impressive bathymetric surface can still be unsuitable if its vertical datum is undefined, its position solution is unreliable or its coverage is incomplete.</p>
            <div class="topic-grid">
              <div class="topic-tile"><b>Safety of Navigation</b>Identification of shoals, obstructions, wrecks, channels and depth limitations.</div>
              <div class="topic-tile"><b>Port & Coastal Engineering</b>Baseline data for dredging, quay construction, breakwaters and shoreline studies.</div>
              <div class="topic-tile"><b>Offshore Operations</b>Route selection, cable corridors, pipelines, foundations and seabed hazards.</div>
              <div class="topic-tile"><b>Ocean Science</b>Seafloor morphology, habitat mapping, sediment studies and oceanographic research.</div>
            </div>`
        },
        {
          title: "1.2 Survey Design Before Mobilization",
          body: `
            <p>Survey design begins with the intended use of the deliverable. The client requirement should be converted into measurable acceptance criteria: area boundaries, required feature detection, depth range, horizontal and vertical reference systems, uncertainty limits, coverage expectations, deliverable formats and reporting requirements.</p>
            <h4>Core planning sequence</h4>
            <ol>
              <li><strong>Define the purpose:</strong> navigation, dredging, engineering design, inspection, scientific mapping or another application.</li>
              <li><strong>Define the survey area:</strong> boundary polygon, exclusions, access routes, safety zones and expected depth range.</li>
              <li><strong>Select the survey method:</strong> single-beam, multibeam, side-scan sonar, sub-bottom profiling, lidar or a combined approach.</li>
              <li><strong>Specify the reference framework:</strong> horizontal datum, projection, vertical datum, geoid or separation model where applicable, and tide or water-level strategy.</li>
              <li><strong>Plan line geometry:</strong> main lines, crosslines, line spacing, overlap, turns, speed and contingency coverage.</li>
              <li><strong>Plan quality control:</strong> calibration, patch tests, sound velocity observations, bar checks where relevant, independent checks and data review.</li>
              <li><strong>Define deliverables:</strong> raw observations, processed soundings, grids, feature reports, metadata, uncertainty evidence and final charts or surfaces.</li>
            </ol>
            <div class="field-note"><strong>Operational principle:</strong> Survey density is not the same as survey quality. Collecting more soundings cannot compensate for a poorly defined datum, an uncorrected sensor bias or an unsuitable measurement method.</div>`
        },
        {
          title: "1.3 IHO S-44 and Survey Orders",
          body: `
            <p>IHO S-44, <em>Standards for Hydrographic Surveys</em>, provides an internationally recognized framework for specifying hydrographic survey performance. Its requirements address matters such as uncertainty, feature detection and coverage according to the selected survey order and intended use.</p>
            <p>The appropriate order is selected from the project purpose and the risks associated with inadequate depth or feature information. A survey intended for a critical navigation area may require more stringent performance and feature-detection provisions than a reconnaissance survey intended for regional seabed understanding.</p>
            <p>Do not treat an order name as a universal equipment setting. A survey order does not, by itself, prescribe one fixed beam angle, one vessel speed or one line spacing for every depth and seabed condition. The survey design must demonstrate that the selected equipment and operating method can meet the applicable requirements.</p>
            <div class="warning-box"><strong>Version control:</strong> Always identify the S-44 edition and any project-specific interpretation in the survey specification. Do not copy numerical thresholds from an older edition without checking the current official publication.</div>`
        },
        {
          title: "1.4 Survey Deliverables and Traceability",
          body: `
            <p>A defensible survey preserves the relationship between raw observations and final products. The processing record should make it possible to identify the source data, corrections applied, rejected observations, software versions, gridding parameters, quality-control checks and the reason for important decisions.</p>
            <ul>
              <li>Raw sensor observations and navigation records.</li>
              <li>Calibration and system-offset records.</li>
              <li>Sound velocity profiles and water-level observations.</li>
              <li>Processing logs, rejected-data records and quality-control reports.</li>
              <li>Final bathymetric surface, feature data and metadata.</li>
              <li>Uncertainty statement and conformity evidence against the specification.</li>
            </ul>
            <p>Metadata is part of the product, not an administrative afterthought. A depth value without a known horizontal reference, vertical reference, time context and uncertainty description can be difficult or unsafe to reuse.</p>`
        }
      ],
      takeaway: "A survey is fit for purpose only when its measurements, reference systems, coverage, uncertainty and deliverables collectively satisfy the project specification."
    },

    {
      title: "Positioning, Geodesy & Reference Systems",
      intro: "Establishing where every sounding belongs in a consistent horizontal and vertical reference framework.",
      sections: [
        {
          title: "2.1 GNSS Positioning at Sea",
          body: `
            <p>Global Navigation Satellite Systems provide position and time observations using satellite signals. A hydrographic vessel commonly uses GNSS to estimate the position of a defined antenna reference point. That position is not automatically the position of the sonar transducer or the acoustic sounding footprint.</p>
            <p>Positioning methods include standalone GNSS, differential techniques, real-time kinematic positioning (RTK), precise point positioning (PPP) and post-processed solutions. Their suitability depends on the required accuracy, correction service, baseline or satellite geometry, communications, antenna environment and project specification.</p>
            <h4>Important GNSS error sources</h4>
            <ul>
              <li>Satellite orbit and clock errors.</li>
              <li>Ionospheric and tropospheric delay.</li>
              <li>Multipath and signal obstruction from vessel structures.</li>
              <li>Receiver noise, antenna calibration and phase-centre effects.</li>
              <li>Datum transformation, projection and geoid-model errors.</li>
              <li>Latency and synchronization between navigation and acoustic observations.</li>
            </ul>
            <div class="concept-box"><strong>Critical distinction:</strong> A receiver's displayed precision or a small coordinate variation is not proof of absolute accuracy. Quality indicators, correction status, residuals, independent checks and reference-system consistency must also be examined.</div>`
        },
        {
          title: "2.2 Coordinate Reference Systems",
          body: `
            <p>Geographic coordinates describe positions using latitude and longitude on a reference ellipsoid. Projected coordinate systems transform locations to a planar grid, often expressed in metres. A projection is useful for engineering calculations and local survey geometry, but it introduces scale and angular characteristics that must be understood.</p>
            <p>WGS 84 is widely used by GNSS, but the phrase “GPS coordinates” is not a complete datum specification for every engineering deliverable. The survey must state the reference frame, realization and coordinate epoch where relevant, the projection and its parameters, units, and any transformation applied.</p>
            <h4>Horizontal reference checklist</h4>
            <ul>
              <li>Datum or reference frame and realization.</li>
              <li>Coordinate epoch where required.</li>
              <li>Projection, zone, central meridian and scale factor.</li>
              <li>False easting and northing, units and axis order.</li>
              <li>Transformation method and stated accuracy.</li>
            </ul>`
        },
        {
          title: "2.3 Vessel Reference Points and Lever Arms",
          body: `
            <p>Hydrographic systems combine measurements from sensors mounted at different physical locations. The GNSS antenna, motion sensor, heading sensor and sonar transducer each have a reference point. Their three-dimensional offsets must be measured relative to a defined vessel reference frame.</p>
            <p>A lever-arm correction transforms the measured position at one sensor reference point to another point. This requires a consistent axis convention, sign convention, units and vessel attitude. Rotations matter: an offset measured in vessel coordinates changes its geographic contribution as the vessel heading, pitch and roll change.</p>
            <div class="equation-box"><strong>Conceptual rigid-body transformation</strong><span class="equation">P<sub>target</sub> = P<sub>reference</sub> + R · r</span><p>R is the rotation matrix describing vessel attitude and r is the lever-arm vector in the defined body frame. A production system may also account for timing, alignment and sensor-specific conventions.</p></div>
            <div class="warning-box">Never enter lever-arm values from memory or from an unrelated vessel. A sign error or incorrect reference point can create a systematic position or depth bias across the entire survey.</div>`
        },
        {
          title: "2.4 Time Synchronization",
          body: `
            <p>Navigation, attitude and sonar measurements must refer to compatible observation times. If a vessel moves while a measurement is delayed, the recorded position may not represent the vessel's actual location when the acoustic ping was transmitted or received.</p>
            <p>At speed v, a timing offset Δt can produce an along-track displacement approximately equal to v × Δt for straight-line motion. For example, a vessel moving at 5 m/s with a 0.10 s timing mismatch may have a 0.50 m along-track discrepancy, before considering other effects.</p>
            <p>Clock synchronization, latency measurement, timestamp conventions and correct interpolation are therefore part of positioning quality control.</p>`
        }
      ],
      takeaway: "A sounding's horizontal position depends on the complete reference chain: GNSS, datum, projection, lever arms, attitude, timing and processing."
    },

    {
      title: "Single-Beam Echo Sounding",
      intro: "Understanding vertical acoustic depth measurement, calibration, limitations and practical field procedures.",
      sections: [
        {
          title: "3.1 Operating Principle",
          body: `
            <p>A single-beam echo sounder (SBES) transmits an acoustic pulse toward the seabed and measures the elapsed time until the reflected echo is detected. The instrument estimates depth from the round-trip travel time and an assumed or measured sound speed along the acoustic path.</p>
            <div class="equation-box"><strong>Basic depth equation</strong><span class="equation">D = (c × t) / 2</span><p>D = transducer-to-reflector distance in metres; c = representative sound speed in metres per second; t = two-way travel time in seconds. The division by two accounts for the outgoing and returning path.</p></div>
            <p>The result is initially referenced to the transducer or the instrument's configured reference point. It is not automatically a chart-datum depth. Draft, heave, water level, transducer installation and other corrections may be needed.</p>`
        },
        {
          title: "3.2 Transducers and Acoustic Parameters",
          body: `
            <p>The transducer converts electrical energy into acoustic energy and receives returning echoes. Important characteristics include operating frequency, beam width, pulse length, power, sensitivity, ringing, detection method and acoustic footprint.</p>
            <p>Higher frequencies can provide finer resolution in many applications but may experience greater attenuation in water and are not always appropriate for deeper ranges. Lower frequencies may be useful for greater penetration or range but may produce a larger footprint or reduced small-feature discrimination, depending on the system.</p>
            <h4>Factors affecting the sounding</h4>
            <ul>
              <li>Sound speed along the acoustic path.</li>
              <li>Transducer draft and installation geometry.</li>
              <li>Vessel heave, pitch and roll.</li>
              <li>Bottom type, slope and acoustic reflectivity.</li>
              <li>Pulse length, gain, threshold and bottom-detection algorithm.</li>
              <li>Bubbles, aeration, noise and vessel manoeuvres.</li>
            </ul>`
        },
        {
          title: "3.3 Calibration and Field Checks",
          body: `
            <p>Calibration and verification procedures establish whether the system's depth observations are consistent with known or independently determined conditions. Depending on the equipment and project, procedures may include a bar check, comparison against a reference surface, transducer draft measurement, sound-speed verification and repeat-line analysis.</p>
            <p>A bar check uses a known physical target lowered beneath the transducer to compare the indicated depth with a known distance. Its usefulness depends on correct setup, water conditions, instrument configuration and the limitations of the method. It does not replace every calibration or uncertainty requirement.</p>
            <div class="field-note"><strong>Field practice:</strong> Record the transducer draft, vessel loading condition, equipment settings, calibration results, date and operator. If a setup changes during the survey, assess whether new checks are required.</div>`
        },
        {
          title: "3.4 Worked Depth Calculation",
          body: `
            <div class="worked-example">
              <strong>Problem:</strong> An echo sounder records a two-way travel time of 0.080 s. Assume a representative sound speed of 1,500 m/s. Estimate the acoustic range.
              <p><strong>Step 1 — Write the equation:</strong> D = (c × t) / 2.</p>
              <p><strong>Step 2 — Substitute:</strong> D = (1,500 × 0.080) / 2.</p>
              <p><strong>Step 3 — Calculate:</strong> D = 120 / 2 = 60 m.</p>
              <p><strong>Interpretation:</strong> The estimated transducer-to-reflector range is 60 m under the assumed sound-speed model. Further corrections are required before the result can be treated as a final datum-referenced sounding.</p>
            </div>
            <div class="warning-box">A single assumed sound-speed value is a simplification. In a stratified water column, the acoustic ray may bend and the travel-time-to-depth relationship may require a measured sound-velocity profile and appropriate ray tracing or system correction.</div>`
        },
        {
          title: "3.5 Strengths and Limitations",
          body: `
            <p>SBES is relatively simple to operate and can be effective for channel checks, shallow-water work, reconnaissance, monitoring and applications where dense full-bottom coverage is not required. It produces a narrow sounding line rather than a full swath.</p>
            <p>Its central limitation is spatial coverage: areas between survey lines are not directly measured. Line spacing must therefore be appropriate for the project purpose, seabed variability and required feature detection. A dense-looking profile cannot establish full-area coverage on its own.</p>`
        }
      ],
      takeaway: "Single-beam depth is an acoustic range estimate that must be corrected, referenced and assessed before it becomes a reliable hydrographic sounding."
    },

    {
      title: "Multibeam Echo Sounding",
      intro: "Swath bathymetry, beam geometry, coverage planning, calibration and interpretation of multibeam observations.",
      sections: [
        {
          title: "4.1 Multibeam System Architecture",
          body: `
            <p>A multibeam echo sounder (MBES) transmits and receives multiple acoustic beams across a swath beneath and to either side of the vessel. Each accepted beam provides a depth observation at a different across-track direction. The resulting soundings can support dense bathymetric surfaces when navigation, attitude, sound speed and system geometry are properly controlled.</p>
            <p>A typical survey installation includes transmit and receive arrays, GNSS positioning, heading, motion sensing, sound-speed measurements, timing, acquisition software and processing software. Depending on the system, the transducer arrangement and beamforming method may differ significantly.</p>
            <h4>Key system inputs</h4>
            <ul>
              <li>Position and heading.</li>
              <li>Roll, pitch and heave.</li>
              <li>Transducer alignment and lever arms.</li>
              <li>Water-column sound-speed profile.</li>
              <li>Surface sound speed and temperature or salinity information as appropriate.</li>
              <li>Transmit sector, pulse settings, frequency and detection mode.</li>
            </ul>`
        },
        {
          title: "4.2 Swath Width and Beam Footprint",
          body: `
            <p>For an idealized flat seabed and a symmetric total beam sector θ, a simple geometric estimate of swath width is:</p>
            <div class="equation-box"><span class="equation">W = 2 × D × tan(θ / 2)</span><p>W = idealized swath width; D = vertical depth; θ = total sector angle. The expression assumes straight rays, a flat bottom and a sector measured symmetrically from nadir.</p></div>
            <p>Real-world usable swath may be narrower because of bottom slope, outer-beam uncertainty, acoustic conditions, system limits, water depth, vessel motion and the required overlap. The beam footprint generally grows with range and beam width, so an outer-beam sounding may represent a larger seabed area than a near-nadir sounding.</p>
            <div class="worked-example">
              <strong>Worked example:</strong> At 40 m depth, assume a total sector of 120°.
              <p>W = 2 × 40 × tan(60°).</p>
              <p>tan(60°) ≈ 1.732, therefore W ≈ 80 × 1.732 = 138.6 m.</p>
              <p>This is an idealized geometric width, not a guaranteed accepted survey swath. Operational line spacing should be based on demonstrated usable coverage and required overlap.</p>
            </div>`
        },
        {
          title: "4.3 Line Spacing and Coverage",
          body: `
            <p>Main survey lines are commonly planned to provide continuous coverage over the required area. Crosslines are run in a different direction and are useful for evaluating consistency between intersecting observations. Their value depends on independence, geometry and the quality of the underlying observations.</p>
            <p>Overlap is not merely a percentage selected for convenience. It is a way to reduce gaps and provide redundancy. Required overlap depends on the survey specification, seabed morphology, depth, beam sector, outer-beam performance and operational conditions.</p>
            <p>For a simple rectangular area of width B and a selected line spacing S, an approximate number of parallel lines can be estimated as ceil(B / S) + 1 when both boundaries are to be covered. Actual planning must also account for line orientation, end turns, safety margins and boundary geometry.</p>`
        },
        {
          title: "4.4 Patch Test and System Alignment",
          body: `
            <p>A patch test estimates important angular and timing alignment parameters between the sonar and the vessel's positioning and motion systems. Commonly evaluated components include latency, roll, pitch and heading alignment. The exact test design depends on system configuration and suitable seabed geometry.</p>
            <ul>
              <li><strong>Latency:</strong> timing mismatch between positioning and acoustic observations.</li>
              <li><strong>Roll:</strong> angular misalignment affecting across-track depth and position.</li>
              <li><strong>Pitch:</strong> angular misalignment affecting along-track geometry.</li>
              <li><strong>Heading:</strong> alignment between vessel heading reference and sonar orientation.</li>
            </ul>
            <p>Patch-test results should be recorded and applied consistently. A change to the sensor installation, mounting, vessel configuration or relevant software setup may invalidate previous alignment values.</p>`
        },
        {
          title: "4.5 Data Interpretation",
          body: `
            <p>MBES data should be inspected in multiple views: plan view, across-track profiles, along-track profiles, uncertainty surfaces, beam-angle patterns and water-column imagery where available. Visual inspection helps identify motion artefacts, sound-speed refraction, poor bottom detection, systematic offsets, noise and coverage gaps.</p>
            <div class="field-note"><strong>Professional judgement:</strong> Do not remove an unusual sounding solely because it looks different from neighbouring points. Determine whether it represents a genuine seabed feature, a measurement artefact or a processing error, and preserve an auditable decision trail.</div>`
        }
      ],
      takeaway: "Multibeam density is valuable only when beam geometry, calibration, environmental corrections, coverage and uncertainty are controlled."
    },

    {
      title: "Side-Scan Sonar & Sub-bottom Profiling",
      intro: "Imaging seabed texture, identifying objects and investigating shallow subsurface structure.",
      sections: [
        {
          title: "5.1 Side-Scan Sonar Fundamentals",
          body: `
            <p>Side-scan sonar produces an acoustic image of the seabed by transmitting energy to either side of a towfish or vehicle and recording the returning backscatter. The display is generally organized by range and time along the survey track. Brightness depends on returned acoustic energy and is influenced by seabed material, roughness, grazing angle, frequency, system settings and processing.</p>
            <p>Unlike an echo sounder designed primarily to measure depth, side-scan sonar is particularly useful for recognizing seabed texture and detecting objects or features that create distinctive acoustic returns and shadows.</p>
            <h4>Image interpretation features</h4>
            <ul>
              <li>High-backscatter returns may indicate hard, rough or strongly reflecting surfaces.</li>
              <li>Low-backscatter areas may indicate softer or smoother seabed, depending on conditions.</li>
              <li>Acoustic shadows form where an object or seabed relief blocks the transmitted energy.</li>
              <li>Range and slant-range geometry influence the apparent position and size of targets.</li>
            </ul>`
        },
        {
          title: "5.2 Acoustic Shadows and Target Detection",
          body: `
            <p>An object can produce a strong echo followed by a darker region where acoustic energy is blocked. The shadow provides useful evidence of target relief and orientation, but it is not a direct measurement of target height unless geometry and system parameters are considered.</p>
            <p>Target investigation may require repeat passes, different headings, a suitable range scale, higher-resolution settings and independent bathymetric or visual confirmation. A target should be positioned using the towfish or vehicle navigation solution rather than assuming the ship's GNSS position is the target position.</p>
            <div class="warning-box">Towfish layback, cable-out, depth, catenary, vessel motion and navigation latency can produce substantial target-position errors if not properly modelled or measured.</div>`
        },
        {
          title: "5.3 Sub-bottom Profiling",
          body: `
            <p>Sub-bottom profilers transmit acoustic energy that can penetrate beneath the seabed and reflect from sediment layers or geological boundaries. The resulting records can reveal stratification, sediment thickness, buried channels, shallow gas indicators and other subsurface features, depending on the system frequency, energy, sediment type and water depth.</p>
            <p>Lower-frequency systems may provide greater penetration in some sediments but typically offer lower vertical resolution. Higher-frequency systems may resolve finer layering but may not penetrate as deeply. System selection is therefore a compromise between penetration, resolution, seabed conditions and the geological target.</p>`
        },
        {
          title: "5.4 Combining Acoustic Sensors",
          body: `
            <p>Side-scan sonar, multibeam bathymetry and sub-bottom profiling provide complementary information. Bathymetry describes seabed elevation; side-scan imagery helps characterize texture and detect objects; sub-bottom records provide evidence about shallow subsurface structure.</p>
            <p>Combining these sources requires consistent positioning, time references, coordinate systems and interpretation. A target detected in side-scan imagery should be correlated with bathymetry and, where appropriate, investigated by a second method.</p>`
        }
      ],
      takeaway: "Acoustic imagery is evidence that requires geometric correction, navigation control and careful interpretation—not an automatic identification of seabed material or object type."
    },

    {
      title: "Acoustic Principles & Sound Velocity Profiles",
      intro: "Understanding sound propagation, refraction, water-column structure and the role of sound velocity observations.",
      sections: [
        {
          title: "6.1 Sound Propagation in Seawater",
          body: `
            <p>Sound speed in seawater varies with temperature, salinity and pressure, and therefore with depth and location. A sounder converts acoustic travel time into range using a sound-speed model. If the assumed speed differs from the actual speed along the path, the estimated range and beam direction may be biased.</p>
            <p>Temperature often has a strong influence in the upper ocean; salinity also affects sound speed, while pressure becomes increasingly important with depth. The combined effect is not adequately represented by a single universal value for all marine environments.</p>
            <div class="concept-box"><strong>Key distinction:</strong> Surface sound speed is important for the transducer and beamforming interface in many multibeam systems, while the full water-column profile is needed to model propagation through the water column.</div>`
        },
        {
          title: "6.2 Refraction and Ray Bending",
          body: `
            <p>When sound speed changes with depth, an acoustic ray may bend as it travels through the water column. This phenomenon is acoustic refraction. The direction and magnitude of bending depend on the vertical sound-speed gradient and the ray's path through the water column.</p>
            <p>For a layered medium, Snell's law can be expressed conceptually as:</p>
            <div class="equation-box"><span class="equation">sin(θ₁) / c₁ = sin(θ₂) / c₂</span><p>θ is the ray angle measured from the normal to the layer boundary, and c is sound speed in each medium. The precise convention must be stated when applying the equation.</p></div>
            <p>Incorrect profiles can create systematic depth and horizontal-position errors, especially for outer multibeam beams. These effects may appear as frown-shaped or smile-shaped artefacts in across-track surfaces, depending on the profile error and geometry.</p>`
        },
        {
          title: "6.3 Sound Velocity Profiling",
          body: `
            <p>A sound velocity profiler measures sound speed at multiple depths. The instrument is deployed through the water column, and its observations are checked for sensor quality, depth coverage, time, location and plausibility. A profile should represent the water mass and conditions relevant to the survey area and time.</p>
            <p>Profiles may need to be repeated when the water column changes significantly because of tides, fronts, freshwater input, mixing, weather or movement into a different water mass. One profile collected at the beginning of a long survey may not remain representative for the entire operation.</p>
            <h4>Profile quality checks</h4>
            <ul>
              <li>Confirm instrument calibration and deployment procedure.</li>
              <li>Verify the profile reaches the required depth or beyond the deepest acoustic path.</li>
              <li>Check for spikes, gaps, unrealistic gradients and sensor instability.</li>
              <li>Record date, time, coordinates, instrument identity and metadata.</li>
              <li>Assess whether additional profiles are needed as conditions change.</li>
            </ul>`
        },
        {
          title: "6.4 Practical Refraction Diagnosis",
          body: `
            <p>Refraction-related errors may be suspected when outer beams show systematic vertical or horizontal patterns that are not supported by independent observations. Diagnosis should consider the sound-speed profile, surface sound speed, water depth, beam angle, vessel attitude, patch-test values and bottom morphology.</p>
            <p>Do not apply an arbitrary correction simply to make a surface look smoother. Reprocessing should be based on a defensible physical explanation and supported by appropriate observations.</p>`
        },
        {
          title: "6.5 Worked Travel-Time Example",
          body: `
            <div class="worked-example">
              <strong>Problem:</strong> A vertical acoustic path has a two-way travel time of 0.060 s. Use a simplified constant sound speed of 1,480 m/s.
              <p>Depth estimate = (1,480 × 0.060) / 2.</p>
              <p>= 88.8 / 2 = <strong>44.4 m</strong>.</p>
              <p>The result is a simplified range estimate. If the real water column is stratified, the appropriate profile and ray-path treatment must be considered.</p>
            </div>`
        }
      ],
      takeaway: "Sound velocity is a measured environmental input. An inaccurate profile can distort both depth and across-track positioning, especially in multibeam surveys."
    },

    {
      title: "Tides, Water Levels & Vertical Datums",
      intro: "Referencing observed depths to a defined vertical datum and understanding the limits of water-level reduction.",
      sections: [
        {
          title: "7.1 Why Vertical Datums Matter",
          body: `
            <p>A depth observation is meaningful only when its vertical reference is known. The transducer measures a distance from a physical reference point; the final sounding must be related to a defined vertical datum appropriate to the project. Different projects may use chart datum, a local engineering datum, a national height datum or another specified reference.</p>
            <p>Vertical datums are not interchangeable. A chart datum used for nautical charting is not automatically equivalent to a land-based orthometric height datum, mean sea level or an ellipsoidal height reference.</p>`
        },
        {
          title: "7.2 Water-Level Reduction",
          body: `
            <p>Water-level observations can be used to reduce measured depths to a selected datum. Under a simple sign convention where water level η is positive upward above the datum and observed depth D is positive downward from the water surface:</p>
            <div class="equation-box"><span class="equation">Ddatum = Dobserved − η</span><p>This simplified expression assumes the observed depth is already correctly referenced to the instantaneous water surface and all other relevant corrections are handled separately.</p></div>
            <div class="worked-example">
              <strong>Worked example:</strong> An observed depth is 18.4 m. Water level is 1.2 m above the selected datum.
              <p>Ddatum = 18.4 − 1.2 = <strong>17.2 m</strong>.</p>
              <p>The seabed is therefore 17.2 m below the selected datum under this convention.</p>
            </div>
            <p>If the water level is below the datum, η is negative; subtracting a negative value increases the reduced depth. The sign convention must be explicit in processing procedures.</p>`
        },
        {
          title: "7.3 Tide Gauges and Water-Level Sources",
          body: `
            <p>Water levels may be obtained from tide gauges, temporary gauges, accepted predictions, real-time services or other project-approved sources. Observed levels and predicted tides are not identical: predictions represent a model of tidal behaviour, while observed levels also reflect meteorological and other non-tidal effects.</p>
            <p>Gauge installation and operation require attention to benchmark connections, sensor stability, time synchronization, datum ties, sampling interval, gaps, outliers and quality control. A tide series without a defensible datum connection cannot reliably support datum reduction.</p>`
        },
        {
          title: "7.4 Spatial and Temporal Water-Level Effects",
          body: `
            <p>Water level can vary across a survey area and over time. In estuaries, rivers, ports and long coastal survey corridors, a single gauge may not represent the entire area. Tidal phase differences, river discharge, wind setup, atmospheric pressure and local hydrodynamics may be important.</p>
            <p>Where required by the project, water-level zoning, multiple gauges, hydrodynamic models or GNSS-derived water levels may be considered. The method must be justified and its uncertainty assessed.</p>`
        },
        {
          title: "7.5 Vertical Reference Chain",
          body: `
            <p>A robust vertical workflow documents the transducer reference, draft, vessel motion, observed range, water-level source, gauge datum, benchmark relationship and target datum. Where GNSS ellipsoidal heights are used to derive water levels or elevations, the geoid or separation model and transformation framework must be stated.</p>
            <div class="warning-box">Do not combine ellipsoidal heights, orthometric heights, chart-datum depths and tide-gauge readings without a documented transformation chain. A sign or datum mismatch can shift an entire bathymetric surface.</div>`
        }
      ],
      takeaway: "Water-level reduction is a datum transformation problem, not simply a subtraction. The datum, sign convention, gauge connection and spatial representativeness must be controlled."
    },

    {
      title: "Motion Sensors, Heading & Vessel Corrections",
      intro: "Correcting observations for vessel attitude, heave, heading, offsets and timing.",
      sections: [
        {
          title: "8.1 Vessel Motion Components",
          body: `
            <p>A survey vessel is not a stationary platform. It moves vertically and rotates as waves, wind, currents and manoeuvres act on the hull. Motion sensors estimate components such as roll, pitch and heave; a heading sensor or gyro provides vessel orientation.</p>
            <ul>
              <li><strong>Roll:</strong> rotation about the vessel's longitudinal axis.</li>
              <li><strong>Pitch:</strong> rotation about the transverse axis.</li>
              <li><strong>Yaw:</strong> rotation about the vertical axis.</li>
              <li><strong>Heave:</strong> vertical translation of the vessel reference point.</li>
              <li><strong>Heading:</strong> direction of the vessel's longitudinal axis relative to the chosen north reference.</li>
            </ul>
            <p>The exact sensor output convention and axis definition must be confirmed from the equipment documentation. Different systems may use different sign conventions and reference frames.</p>`
        },
        {
          title: "8.2 Heave and Vertical Sounding",
          body: `
            <p>Heave describes vertical vessel motion. If it is not measured or corrected adequately, depth observations may contain wave-related vertical variation. Heave compensation quality depends on sensor performance, latency, filtering, vessel dynamics and the relationship between the motion sensor and transducer.</p>
            <p>Some systems also distinguish delayed heave or use post-processed heave estimates. Processing must use the correct heave record and timing relationship for the survey data.</p>`
        },
        {
          title: "8.3 Roll, Pitch and Heading Effects",
          body: `
            <p>Roll affects the orientation of the multibeam swath across track; pitch affects its orientation along track; heading affects the orientation of the sounding footprint relative to geographic coordinates. Errors in these components can create systematic spatial patterns rather than random scatter.</p>
            <p>Motion correction requires correct sensor alignment, lever arms, time synchronization and calibration. A motion sensor can report internally consistent values while still being misaligned relative to the sonar.</p>`
        },
        {
          title: "8.4 Latency and Vessel Speed",
          body: `
            <p>Latency is a time offset between measurements or systems. During motion, a timing mismatch can translate into a spatial mismatch. For approximately straight-line motion:</p>
            <div class="equation-box"><span class="equation">Along-track error ≈ speed × time offset</span></div>
            <div class="worked-example">
              <strong>Example:</strong> A vessel travels at 4 m/s and the timing offset is 0.15 s.
              <p>Displacement ≈ 4 × 0.15 = <strong>0.60 m</strong>.</p>
              <p>This is a simple estimate. Turning, acceleration, heading changes and sensor-specific timing behaviour can make the actual effect more complex.</p>
            </div>`
        },
        {
          title: "8.5 Calibration Records",
          body: `
            <p>Record the motion-sensor model, serial number, installation orientation, mounting location, alignment values, lever arms, timing configuration and calibration date. Reassess the configuration after physical changes to the installation or vessel reference frame.</p>
            <div class="field-note"><strong>QC indicator:</strong> Compare reciprocal lines, crosslines and repeat surveys where appropriate. Look for patterns that may indicate roll bias, heading misalignment, latency, heave problems or incorrect offsets.</div>`
        }
      ],
      takeaway: "Motion compensation is a calibrated coordinate transformation over time. Correct sensor data with incorrect alignment or timing can still produce incorrect soundings."
    },

    {
      title: "Uncertainty Budget & Hydrographic Data Quality",
      intro: "Quantifying measurement uncertainty and evaluating whether observations meet their intended performance requirements.",
      sections: [
        {
          title: "9.1 Error, Uncertainty and Accuracy",
          body: `
            <p>An error is the difference between a measured value and a reference or true value. Uncertainty describes the dispersion or range of values reasonably attributable to the measurand under a stated measurement model. Accuracy is a qualitative concept and should not be treated as a numerical uncertainty by itself.</p>
            <p>Random effects may cause observations to vary. Systematic effects can shift many observations in a similar way. Repeating measurements may reduce the influence of some random effects, but repetition alone does not remove an uncorrected systematic bias.</p>`
        },
        {
          title: "9.2 Combining Independent Uncertainty Components",
          body: `
            <p>When uncertainty components are expressed as standard uncertainties and are independent, they may be combined using root-sum-square (RSS):</p>
            <div class="equation-box"><span class="equation">ucombined = √(u₁² + u₂² + ... + uₙ²)</span><p>All components must refer to compatible measurands, units and statistical interpretations. Correlations require additional covariance terms and cannot be ignored automatically.</p></div>
            <div class="worked-example">
              <strong>Worked example:</strong> Assume independent standard uncertainty components of 0.15 m, 0.20 m and 0.10 m.
              <p>u = √(0.15² + 0.20² + 0.10²).</p>
              <p>u = √(0.0225 + 0.0400 + 0.0100).</p>
              <p>u = √0.0725 ≈ <strong>0.269 m</strong>.</p>
              <p>This is the combined standard uncertainty under the stated independence assumption. It is not automatically a 95% confidence interval or a total propagated uncertainty at a specified confidence level.</p>
            </div>`
        },
        {
          title: "9.3 Total Propagated Uncertainty",
          body: `
            <p>Total propagated uncertainty (TPU) describes the propagated uncertainty in the final sounding or derived product, considering relevant measurement and geometry contributions. Horizontal and vertical uncertainty should be treated according to the applicable standard, specification and measurement model.</p>
            <p>Contributors can include positioning, heading, attitude, range, sound speed, draft, water level, sensor offsets, timing and processing. Not every component contributes equally in every geometry. Outer-beam observations may have different uncertainty behaviour from near-nadir observations.</p>
            <p>Uncertainty budgets should avoid double counting. If a correction model already incorporates a component, adding the same component again may overstate the result. Conversely, omitting a material source can understate uncertainty.</p>`
        },
        {
          title: "9.4 Quality Control Methods",
          body: `
            <ul>
              <li><strong>Crossline comparison:</strong> evaluate differences at intersections, considering geometry and independence.</li>
              <li><strong>Repeat-line analysis:</strong> examine consistency over repeated observations.</li>
              <li><strong>Check surfaces:</strong> compare against independent reference data where suitable.</li>
              <li><strong>Statistical review:</strong> inspect residuals, distributions, outliers and spatial patterns.</li>
              <li><strong>Coverage analysis:</strong> identify gaps and areas with insufficient density.</li>
              <li><strong>Uncertainty surfaces:</strong> map spatial variation in estimated quality.</li>
            </ul>
            <p>A global average can conceal local failures. QC should examine spatial patterns and critical areas, not just one summary statistic.</p>`
        },
        {
          title: "9.5 Outliers and Data Rejection",
          body: `
            <p>Outliers may arise from acoustic noise, multipath, poor bottom detection, aeration, vessel manoeuvres, incorrect sound velocity, sensor faults or genuine seabed features. Automated filters can identify suspicious observations, but a filter threshold is not a physical explanation.</p>
            <p>Use contextual evidence: neighbouring beams, adjacent lines, water-column data, imagery, seabed morphology, sensor status and independent observations. Keep a record of rejected data and the reason for rejection.</p>
            <div class="warning-box">Aggressive filtering can erase real hazards or geological features. Never equate a smooth surface with a correct surface.</div>`
        }
      ],
      takeaway: "Uncertainty must be modelled, combined with justified assumptions, checked spatially and reported in a way that matches the applicable specification."
    },

    {
      title: "Data Processing, Validation & Seabed Classification",
      intro: "Transforming raw sensor observations into validated bathymetric surfaces and interpretable seabed information.",
      sections: [
        {
          title: "10.1 Processing Workflow",
          body: `
            <p>Hydrographic processing transforms raw observations into a coherent dataset through navigation review, sensor corrections, sound-speed application, water-level or vertical referencing, sounding detection, editing, uncertainty assessment, gridding and product generation.</p>
            <ol>
              <li>Import and preserve raw observations and metadata.</li>
              <li>Check system configuration, offsets and calibration records.</li>
              <li>Review navigation, heading, attitude and time synchronization.</li>
              <li>Apply appropriate sound-speed and water-level corrections.</li>
              <li>Inspect and clean soundings using documented procedures.</li>
              <li>Assess coverage, uncertainty and crossline consistency.</li>
              <li>Generate bathymetric surfaces and derived products.</li>
              <li>Validate outputs and prepare metadata and reports.</li>
            </ol>`
        },
        {
          title: "10.2 Sounding Cleaning and Validation",
          body: `
            <p>Cleaning removes or flags observations that are demonstrably invalid or unsuitable under the project rules. Validation asks whether the resulting dataset is internally consistent, adequately supported and compliant with the intended use.</p>
            <p>Review data at multiple scales. A point cloud can appear acceptable at overview scale while hiding local artefacts. Inspect cross sections, line comparisons, uncertainty patterns, density, coverage and critical features.</p>
            <p>Maintain separate concepts for raw data, edited data and final accepted data. Do not overwrite the only copy of raw observations.</p>`
        },
        {
          title: "10.3 Bathymetric Gridding",
          body: `
            <p>A bathymetric grid represents seabed elevation or depth in a structured spatial format. The cell size should be selected with regard to sounding density, measurement uncertainty, seabed complexity, survey purpose and product specification.</p>
            <p>Interpolation or surface-generation methods may include minimum-depth selection, mean or weighted approaches, uncertainty-aware methods and other algorithms. The choice affects how the surface represents slopes, isolated shoals and irregular sampling.</p>
            <div class="field-note"><strong>Important:</strong> A fine grid cell size does not create additional measured information. It may simply represent the interpolation more finely than the observations justify.</div>`
        },
        {
          title: "10.4 Seabed Classification",
          body: `
            <p>Seabed classification attempts to group or describe bottom types using acoustic backscatter, texture, bathymetric derivatives, ground-truth samples and other observations. Acoustic response is influenced by several factors, so a backscatter class is not automatically a definitive sediment identification.</p>
            <p>Ground-truth information may include grab samples, cores, underwater video or other accepted observations. Classification methods should document input features, processing, class definitions, confidence and limitations.</p>`
        },
        {
          title: "10.5 Feature Detection and Reporting",
          body: `
            <p>Feature detection identifies objects or seabed forms relevant to the project, such as wrecks, obstructions, pipelines, cables, rock outcrops and isolated shoals. The detection method must be capable of resolving the target size and contrast required by the specification.</p>
            <p>For each feature, document its position, dimensions where measurable, depth or height information, detection method, confidence and supporting evidence. Avoid claiming a material or object identity from acoustic appearance alone unless supported by suitable evidence.</p>`
        }
      ],
      takeaway: "Processing is a documented measurement workflow. Gridding, cleaning and classification must preserve the evidence and limitations of the original observations."
    },

    {
      title: "Applied Marine Survey Operations",
      intro: "Applying hydrographic methods to ports, dredging, offshore routes and coastal engineering projects.",
      sections: [
        {
          title: "11.1 Port and Harbour Surveys",
          body: `
            <p>Port surveys support safe navigation, berth maintenance, dredging, quay construction and asset management. Survey design may require dense coverage around berths, turning basins, approach channels, underwater structures and known hazards.</p>
            <p>Operational constraints include vessel traffic, restricted manoeuvring space, shallow water, propeller wash, multipath, structures that obstruct GNSS and acoustic shadows. Coordination with port authorities and vessel traffic services is essential.</p>`
        },
        {
          title: "11.2 Dredging Surveys and Volume Estimation",
          body: `
            <p>Dredging projects commonly require pre-dredge, progress and post-dredge surveys. Comparisons are meaningful only when datasets use compatible horizontal and vertical references, appropriate surface methods and documented uncertainty.</p>
            <p>For a simplified uniform layer over area A with average thickness h, volume is V = A × h. Real dredging volumes are generally computed from differences between surfaces or design templates, with attention to boundaries, side slopes, over-dredge criteria and uncertainty.</p>
            <div class="worked-example">
              <strong>Illustrative volume example:</strong> A rectangular area is 100 m by 50 m and the average required cut thickness is 1.5 m.
              <p>Area = 100 × 50 = 5,000 m².</p>
              <p>Volume = 5,000 × 1.5 = <strong>7,500 m³</strong>.</p>
              <p>This simplified calculation assumes a uniform thickness. It is not a substitute for a validated surface-to-surface volume computation.</p>
            </div>`
        },
        {
          title: "11.3 Offshore Route and Cable Surveys",
          body: `
            <p>Offshore route surveys support the planning of pipelines, power cables, telecommunications cables and other seabed infrastructure. They may combine bathymetry, side-scan sonar, sub-bottom profiling, magnetometer observations, geotechnical information and environmental data.</p>
            <p>The survey corridor is designed to investigate route alternatives, seabed slopes, sediment conditions, obstructions, existing infrastructure, geohazards and installation constraints. Position accuracy, target detection and data integration are critical.</p>`
        },
        {
          title: "11.4 Coastal and Nearshore Surveys",
          body: `
            <p>Nearshore operations can be difficult because of shallow water, breaking waves, surf-zone turbulence, strong currents and limited vessel access. Survey platforms may include small boats, personal watercraft, amphibious systems, unmanned surface vehicles and airborne lidar.</p>
            <p>Bathymetric and topographic datasets may need to be joined across the shoreline. This requires compatible horizontal and vertical references and careful treatment of the transition zone.</p>`
        },
        {
          title: "11.5 Operational Risk and Field Management",
          body: `
            <ul>
              <li>Conduct a task-specific risk assessment and toolbox briefing.</li>
              <li>Check vessel suitability, weather, sea state and operational limits.</li>
              <li>Verify sensor installation, cable routing and equipment security.</li>
              <li>Plan communications, emergency response and exclusion zones.</li>
              <li>Protect raw data and maintain redundant backups.</li>
              <li>Record interruptions, equipment changes and environmental events.</li>
            </ul>
            <p>Data quality and operational safety are connected. Poor sea conditions can affect vessel control, sensor performance and crew safety simultaneously. Survey continuation decisions should follow defined operational limits rather than pressure to complete line kilometres.</p>`
        }
      ],
      takeaway: "The correct survey method depends on the engineering decision being supported, the seabed environment, the operational risk and the acceptance criteria."
    },

    {
      title: "Autonomous Hydrographic Surveying & Future Systems",
      intro: "Uncrewed platforms, integrated sensors, automated workflows and the evolving hydrographic data ecosystem.",
      sections: [
        {
          title: "12.1 Uncrewed Surface Vehicles",
          body: `
            <p>Uncrewed surface vehicles (USVs) can collect hydrographic data in locations where small size, endurance, reduced crew exposure or remote operation offers an advantage. They may carry single-beam or multibeam sonar, GNSS, motion sensors, cameras, environmental instruments and communications systems.</p>
            <p>USV survey quality still depends on calibration, positioning, attitude, sound velocity, timing, data review and reference control. A smaller platform does not eliminate the need for a full survey specification and uncertainty assessment.</p>`
        },
        {
          title: "12.2 Autonomous Underwater Vehicles",
          body: `
            <p>Autonomous underwater vehicles (AUVs) operate underwater along planned missions and may carry multibeam sonar, side-scan sonar, sub-bottom profilers, cameras and other payloads. Their navigation may combine inertial navigation, Doppler velocity logs, acoustic positioning, depth sensors and periodic GNSS fixes at the surface.</p>
            <p>Because GNSS signals do not normally provide direct positioning underwater, AUV navigation uncertainty can grow between external updates. Mission planning must consider navigation drift, terrain, acoustic conditions, endurance, recovery and emergency procedures.</p>`
        },
        {
          title: "12.3 ROVs and Inspection Surveys",
          body: `
            <p>Remotely operated vehicles (ROVs) are tethered underwater platforms controlled by an operator. They are commonly used for inspection, close-range imaging, asset surveys and targeted investigation. ROV observations can provide valuable visual context but require their own positioning and measurement strategy if accurate geospatial products are needed.</p>`
        },
        {
          title: "12.4 Integrated Data and S-100",
          body: `
            <p>The IHO S-100 framework is a modern universal hydrographic data model intended to support interoperable hydrographic information products. It provides a framework within which product specifications can define particular datasets and services.</p>
            <p>Examples of product specifications include S-101 for electronic navigational charts, S-102 for bathymetric surface information, S-104 for water level information for surface navigation and S-111 for surface currents. These product specifications serve different purposes and should not be confused with the survey performance requirements of S-44.</p>
            <div class="concept-box"><strong>Data ecosystem:</strong> Acquisition → validated observations → structured data → product specification → interoperable service → decision support.</div>`
        },
        {
          title: "12.5 Artificial Intelligence and Automated Processing",
          body: `
            <p>Machine-learning methods can assist with seabed classification, object detection, anomaly identification, point-cloud filtering and quality-control prioritization. Their outputs depend on training data, sensor characteristics, environmental conditions and the representativeness of validation samples.</p>
            <p>Automated classification should include confidence information, independent validation and a process for expert review. A model trained on one sonar, seabed type or geographic region may not generalize reliably to another.</p>`
        },
        {
          title: "12.6 Future Professional Competencies",
          body: `
            <p>Modern hydrographic professionals need more than equipment operation. They need measurement science, geodesy, acoustic principles, data engineering, programming literacy, uncertainty analysis, field safety and the ability to explain limitations to engineers and decision-makers.</p>
            <p>The strongest future workflows will combine autonomous acquisition with transparent processing, traceable quality control, interoperable data products and professional judgement.</p>`
        }
      ],
      takeaway: "Autonomy and automation can improve efficiency and access, but they do not remove the need for reference control, uncertainty evaluation, validation and professional accountability."
    }
  ];

  /* ==========================================================
     LESSON RENDERING
     ========================================================== */

  function renderModule(index) {
    if (index < 0 || index >= modules.length) return;

    currentModule = index;
    const module = modules[index];

    $("#hydro-module-index").textContent =
      `MODULE ${String(index + 1).padStart(2, "0")} / ${modules.length}`;
    $("#hydro-module-title").textContent = module.title;
    $("#hydro-module-intro").textContent = module.intro;
    $("#hydro-module-status").textContent =
      completedModules.has(index) ? "COMPLETED" : "IN PROGRESS";

    $("#hydro-lesson-content").innerHTML = `
      <div class="module-opening">
        <div class="section-kicker">TECHNICAL KNOWLEDGE / ${String(index + 1).padStart(2, "0")}</div>
        <p>${escapeHTML(module.intro)}</p>
      </div>
      ${module.sections.map((section, sectionIndex) => `
        <section class="lesson-section">
          <h3>${escapeHTML(section.title)}</h3>
          ${section.body}
        </section>
      `).join("")}
      <div class="concept-box">
        <strong>Module Learning Outcome</strong>
        <p>${escapeHTML(module.takeaway)}</p>
      </div>
      <div class="field-note">
        <strong>Professional reflection:</strong>
        Identify the measurement assumptions in this module. Which of them could become a systematic error if they were not verified in a real survey?
      </div>
    `;

    $$(".module-link").forEach(button => {
      const buttonIndex = Number(button.dataset.module);
      button.classList.toggle("active", buttonIndex === index);
      button.classList.toggle("completed", completedModules.has(buttonIndex));
      if (buttonIndex === index) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    $("#hydro-previous").disabled = index === 0;
    $("#hydro-next").disabled = index === modules.length - 1;
    $("#hydro-complete").textContent = completedModules.has(index)
      ? "Completed ✓"
      : "Mark as Completed ✓";

    $("#hydro-bookmark").textContent = bookmarks.has(index) ? "★" : "☆";
    $("#hydro-bookmark").setAttribute("aria-pressed", String(bookmarks.has(index)));

    updateProgress();
    applyFontSize();

    $("#hydro-lesson-content").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function updateProgress() {
    const completed = completedModules.size;
    const percentage = Math.round((completed / modules.length) * 100);

    $("#hydro-progress-number").textContent = `${percentage}%`;
    $("#hydro-progress-fill").style.width = `${percentage}%`;
    $("#hydro-completed-count").textContent = completed;
    $("#hydro-total-count").textContent = modules.length;
  }

  function markCurrentModuleComplete() {
    if (completedModules.has(currentModule)) {
      completedModules.delete(currentModule);
    } else {
      completedModules.add(currentModule);
    }

    writeStorage(STORAGE.completed, [...completedModules]);
    renderModule(currentModule);
  }

  function toggleBookmark() {
    if (bookmarks.has(currentModule)) bookmarks.delete(currentModule);
    else bookmarks.add(currentModule);

    writeStorage(STORAGE.bookmarks, [...bookmarks]);
    $("#hydro-bookmark").textContent = bookmarks.has(currentModule) ? "★" : "☆";
    $("#hydro-bookmark").setAttribute("aria-pressed", String(bookmarks.has(currentModule)));
  }

  function applyFontSize() {
    const content = $("#hydro-lesson-content");
    if (content) content.style.fontSize = `${fontSize}px`;
  }

  function changeFontSize(amount) {
    fontSize = Math.max(11, Math.min(19, fontSize + amount));
    writeStorage(STORAGE.fontSize, fontSize);
    applyFontSize();
  }

  /* ==========================================================
     SIDEBAR, SEARCH AND NAVIGATION
     ========================================================== */

  function openSidebar() {
    $("#hydro-sidebar").classList.add("open");
    $("#hydro-mobile-menu").setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    $("#hydro-sidebar").classList.remove("open");
    $("#hydro-mobile-menu").setAttribute("aria-expanded", "false");
  }

  function filterModules(query) {
    const normalized = query.trim().toLowerCase();

    $$(".module-link").forEach(button => {
      const title = button.textContent.toLowerCase();
      button.hidden = normalized !== "" && !title.includes(normalized);
    });
  }

  function bindNavigation() {
    $$(".module-link").forEach(button => {
      button.addEventListener("click", () => {
        renderModule(Number(button.dataset.module));
        closeSidebar();
      });
    });

    $("#hydro-previous").addEventListener("click", () => {
      if (currentModule > 0) renderModule(currentModule - 1);
    });

    $("#hydro-next").addEventListener("click", () => {
      if (currentModule < modules.length - 1) renderModule(currentModule + 1);
    });

    $("#hydro-complete").addEventListener("click", markCurrentModuleComplete);
    $("#hydro-bookmark").addEventListener("click", toggleBookmark);
    $("#hydro-font-down").addEventListener("click", () => changeFontSize(-1));
    $("#hydro-font-up").addEventListener("click", () => changeFontSize(1));

    $("#hydro-module-search").addEventListener("input", event => {
      filterModules(event.target.value);
    });

    $("#hydro-sidebar-toggle").addEventListener("click", openSidebar);
    $("#hydro-mobile-menu").addEventListener("click", () => {
      $("#hydro-sidebar").classList.contains("open") ? closeSidebar() : openSidebar();
    });
    $("#hydro-sidebar-close").addEventListener("click", closeSidebar);

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeSidebar();
    });
  }

  /* ==========================================================
     CALCULATOR HELPERS
     ========================================================== */

  function numberFrom(id) {
    const element = document.getElementById(id);
    if (!element) return NaN;
    const value = Number(element.value);
    return element.value.trim() === "" ? NaN : value;
  }

  function showResult(id, message, isError = false) {
    const output = document.getElementById(id);
    output.textContent = message;
    output.style.color = isError ? "#fca5a5" : "#c4b5fd";
  }

  function validateNumbers(values, labels, options = {}) {
    for (let i = 0; i < values.length; i++) {
      if (!Number.isFinite(values[i])) {
        return `${labels[i]} must be a valid number.`;
      }
      if (options.nonNegative && values[i] < 0) {
        return `${labels[i]} cannot be negative.`;
      }
      if (options.positive && values[i] <= 0) {
        return `${labels[i]} must be greater than zero.`;
      }
    }
    return "";
  }

  function bindCalculators() {
    $("#calc-depth-button").addEventListener("click", () => {
      const c = numberFrom("calc-sv");
      const t = numberFrom("calc-twt");
      const error = validateNumbers([c, t], ["Sound velocity", "Travel time"], { positive: true });

      if (error) return showResult("calc-depth-result", error, true);

      const depth = c * t / 2;
      showResult("calc-depth-result",
        `Estimated acoustic range: ${depth.toFixed(3)} m. This is transducer-referenced and requires the applicable survey corrections.`);
    });

    $("#calc-swath-button").addEventListener("click", () => {
      const depth = numberFrom("calc-swath-depth");
      const angle = numberFrom("calc-swath-angle");
      const error = validateNumbers([depth, angle], ["Depth", "Sector angle"], { nonNegative: true });

      if (error || angle <= 0 || angle >= 180) {
        return showResult("calc-swath-result", error || "Sector angle must be greater than 0° and less than 180°.", true);
      }

      const width = 2 * depth * Math.tan((angle * Math.PI / 180) / 2);
      showResult("calc-swath-result",
        `Idealized swath width: ${width.toFixed(2)} m. Flat-bottom geometric estimate only; usable coverage may be smaller.`);
    });

    $("#calc-reduction-button").addEventListener("click", () => {
      const observed = numberFrom("calc-observed-depth");
      const level = numberFrom("calc-water-level");
      const error = validateNumbers([observed, level], ["Observed depth", "Water level"], { nonNegative: false });

      if (error) return showResult("calc-reduction-result", error, true);
      if (observed < 0) return showResult("calc-reduction-result", "Observed depth must be zero or positive under this input convention.", true);

      const reduced = observed - level;
      showResult("calc-reduction-result",
        `Reduced depth: ${reduced.toFixed(3)} m below datum. Assumes water level is positive above datum and observed depth is positive downward.`);
    });

    $("#calc-unc-button").addEventListener("click", () => {
      const values = [
        numberFrom("calc-unc-position"),
        numberFrom("calc-unc-depth"),
        numberFrom("calc-unc-other")
      ];
      const error = validateNumbers(values,
        ["Position uncertainty", "Depth uncertainty", "Other uncertainty"],
        { nonNegative: true });

      if (error) return showResult("calc-unc-result", error, true);

      const combined = Math.sqrt(values.reduce((sum, value) => sum + value * value, 0));
      showResult("calc-unc-result",
        `Combined standard uncertainty (RSS): ${combined.toFixed(4)} m. Assumes independent components and compatible uncertainty definitions.`);
    });

    $("#calc-coverage-button").addEventListener("click", () => {
      const width = numberFrom("calc-area-width");
      const spacing = numberFrom("calc-line-spacing");
      const error = validateNumbers([width, spacing], ["Survey width", "Line spacing"], { positive: true });

      if (error) return showResult("calc-coverage-result", error, true);

      const lines = Math.ceil(width / spacing) + 1;
      showResult("calc-coverage-result",
        `Approximate parallel lines: ${lines}. Assumes both area boundaries are covered; excludes turns, margins and crosslines.`);
    });

    $("#calc-position-button").addEventListener("click", () => {
      const east = numberFrom("calc-east");
      const north = numberFrom("calc-north");
      const error = validateNumbers([east, north], ["East difference", "North difference"]);

      if (error) return showResult("calc-position-result", error, true);

      const offset = Math.hypot(east, north);
      const bearing = (Math.atan2(east, north) * 180 / Math.PI + 360) % 360;

      showResult("calc-position-result",
        `Horizontal offset: ${offset.toFixed(3)} m. Grid bearing from north: ${bearing.toFixed(2)}° (clockwise).`);
    });
  }

  /* ==========================================================
     INTERACTIVE SIMULATIONS
     ========================================================== */

  function updateSwathSimulation() {
    const depth = Number($("#sim-depth").value);
    const angle = Number($("#sim-angle").value);
    const width = 2 * depth * Math.tan((angle * Math.PI / 180) / 2);

    $("#sim-depth-value").textContent = `${depth} m`;
    $("#sim-angle-value").textContent = `${angle}°`;
    $("#sim-swath-result").textContent =
      `Idealized swath width: ${width.toFixed(1)} m`;
  }

  function updateCoverageSimulation() {
    const spacing = Number($("#sim-spacing").value);
    const width = Number($("#sim-width").value);
    const lines = Math.ceil(width / spacing) + 1;

    $("#sim-spacing-value").textContent = `${spacing} m`;
    $("#sim-width-value").textContent = `${width} m`;
    $("#sim-lines-result").textContent =
      `Estimated parallel lines: ${lines} · Nominal spacing: ${spacing} m`;

    const visual = $("#hydro-coverage-visual");
    const lineCount = Math.max(3, Math.min(15, Math.ceil(width / spacing)));
    visual.querySelector(".coverage-sea-grid").innerHTML =
      Array.from({ length: lineCount }, () => '<div class="coverage-line"></div>').join("");
  }

  function bindSimulations() {
    ["sim-depth", "sim-angle"].forEach(id => {
      $(`#${id}`).addEventListener("input", updateSwathSimulation);
    });
    ["sim-spacing", "sim-width"].forEach(id => {
      $(`#${id}`).addEventListener("input", updateCoverageSimulation);
    });
    updateSwathSimulation();
    updateCoverageSimulation();
  }

  /* ==========================================================
     ASSESSMENT — 20 QUESTIONS
     ========================================================== */

  const questions = [
    {
      question: "What is the primary purpose of defining survey acceptance criteria before mobilization?",
      options: [
        "To select the vessel paint colour",
        "To ensure the survey method and outputs meet the intended use",
        "To maximize the number of recorded soundings regardless of quality",
        "To avoid documenting equipment configuration"
      ],
      answer: 1,
      explanation: "Acceptance criteria translate the project purpose into measurable requirements for coverage, uncertainty, feature detection, reference systems and deliverables."
    },
    {
      question: "Which IHO publication is specifically titled Standards for Hydrographic Surveys?",
      options: ["IHO S-44", "IHO S-100", "IHO S-101", "IHO S-102"],
      answer: 0,
      explanation: "S-44 is the IHO standard for hydrographic surveys. S-100 is the universal hydrographic data model, while S-101 and S-102 are product specifications."
    },
    {
      question: "An echo sounder records a two-way travel time of 0.10 s. If sound speed is 1,500 m/s, what is the estimated range?",
      options: ["150 m", "75 m", "30 m", "15 m"],
      answer: 1,
      explanation: "D = c × t / 2 = 1,500 × 0.10 / 2 = 75 m. The division by two accounts for the outgoing and returning acoustic path."
    },
    {
      question: "Why is the GNSS antenna position not automatically the sonar sounding position?",
      options: [
        "GNSS only works on land",
        "The sonar has a different physical reference point and requires offsets and attitude corrections",
        "The antenna always moves independently of the vessel",
        "The sonar cannot be assigned coordinates"
      ],
      answer: 1,
      explanation: "The GNSS antenna and sonar are physically separated. Lever arms, vessel attitude, heading, timing and reference-frame transformations are needed to relate their positions."
    },
    {
      question: "Which parameter is most directly required to convert acoustic travel time into range?",
      options: ["Air temperature only", "Sound velocity along the acoustic path", "Vessel colour", "Satellite count alone"],
      answer: 1,
      explanation: "Acoustic range depends on travel time and sound speed. An inaccurate sound-speed model biases the range estimate."
    },
    {
      question: "A multibeam system has a total symmetric sector angle of 90° at a depth of 50 m. What is the idealized flat-bottom swath width?",
      options: ["50 m", "75 m", "100 m", "About 100 m"],
      answer: 2,
      explanation: "W = 2 × 50 × tan(45°) = 100 m. This is an idealized geometric estimate, not a guaranteed usable swath."
    },
    {
      question: "What is the main role of a multibeam patch test?",
      options: [
        "To determine sediment grain size",
        "To estimate timing and angular alignment parameters between system components",
        "To measure tidal range",
        "To replace all sound velocity profiles"
      ],
      answer: 1,
      explanation: "A patch test evaluates alignment and timing parameters such as latency, roll, pitch and heading misalignment."
    },
    {
      question: "What does a side-scan sonar acoustic shadow commonly indicate?",
      options: [
        "An area where acoustic energy is blocked by relief or an object",
        "A guaranteed sediment classification",
        "The exact vertical datum",
        "The vessel's GNSS error"
      ],
      answer: 0,
      explanation: "A target or seabed relief can block acoustic energy and create a shadow. Its appearance supports interpretation but does not alone prove target identity or exact height."
    },
    {
      question: "Why can an outdated sound velocity profile distort multibeam data?",
      options: [
        "It changes the vessel's hull shape",
        "It can cause incorrect acoustic ray modelling and refraction corrections",
        "It changes the GNSS datum automatically",
        "It removes all outer beams"
      ],
      answer: 1,
      explanation: "Sound-speed gradients affect acoustic ray paths. A profile that does not represent the water column can produce systematic depth and horizontal errors."
    },
    {
      question: "A measured depth is 16.0 m and the water level is 1.5 m above datum. Under the stated sign convention, what is the reduced depth?",
      options: ["17.5 m", "16.0 m", "14.5 m", "1.5 m"],
      answer: 2,
      explanation: "Ddatum = Dobserved − η = 16.0 − 1.5 = 14.5 m. The water level is positive above the datum."
    },
    {
      question: "Which statement about vertical datums is correct?",
      options: [
        "Chart datum always equals the ellipsoid",
        "All national height datums are identical",
        "A vertical reference must be explicitly defined and transformations documented",
        "A tide prediction automatically defines every project datum"
      ],
      answer: 2,
      explanation: "Vertical references are not interchangeable. The datum and transformation chain must be explicitly documented."
    },
    {
      question: "What does heave describe?",
      options: [
        "Rotation about the vessel's longitudinal axis",
        "Vertical translation of the vessel or motion reference point",
        "Vessel heading relative to north",
        "Horizontal translation only"
      ],
      answer: 1,
      explanation: "Heave is vertical translational motion. Roll and pitch are rotations about vessel axes."
    },
    {
      question: "A vessel travels at 5 m/s and a timing offset is 0.20 s. What is the approximate along-track displacement?",
      options: ["0.1 m", "1.0 m", "5.2 m", "25 m"],
      answer: 1,
      explanation: "Approximate displacement = speed × time offset = 5 × 0.20 = 1.0 m."
    },
    {
      question: "Which expression combines independent standard uncertainty components using RSS?",
      options: [
        "u = u1 + u2 + u3 in every case",
        "u = √(u1² + u2² + u3²)",
        "u = u1 × u2 × u3",
        "u = largest component only"
      ],
      answer: 1,
      explanation: "For independent standard uncertainty components, RSS is used. Correlations require covariance terms, and components must be statistically compatible."
    },
    {
      question: "Why is a very fine bathymetric grid cell size not proof of high survey resolution?",
      options: [
        "Grid size creates new measurements",
        "A grid may be interpolated more finely than the source observations justify",
        "All fine grids are invalid",
        "Cell size has no relation to sampling"
      ],
      answer: 1,
      explanation: "Interpolation cannot create measured information. Grid resolution must be appropriate to source density, uncertainty, seabed complexity and product purpose."
    },
    {
      question: "What is the main purpose of crosslines in a hydrographic survey?",
      options: [
        "To replace all main lines",
        "To provide intersecting observations that help evaluate consistency",
        "To measure vessel fuel consumption",
        "To avoid using a vertical datum"
      ],
      answer: 1,
      explanation: "Crosslines provide intersecting observations that can help identify systematic differences and evaluate consistency, subject to geometry and independence."
    },
    {
      question: "Which sensor combination is most complementary for bathymetry, seabed imagery and shallow subsurface investigation?",
      options: [
        "MBES, side-scan sonar and sub-bottom profiler",
        "GNSS receiver, compass and VHF radio only",
        "Tide gauge, barometer and anemometer only",
        "AIS, radar and echo sounder display only"
      ],
      answer: 0,
      explanation: "MBES measures bathymetry, side-scan sonar images seabed backscatter and targets, and sub-bottom profiling investigates shallow subsurface reflectors."
    },
    {
      question: "Why should a suspicious sounding not be deleted only because it differs from neighbouring points?",
      options: [
        "All outliers are always correct",
        "It may represent a genuine seabed feature and needs contextual investigation",
        "Processing software cannot reject data",
        "Neighbouring points are never useful"
      ],
      answer: 1,
      explanation: "A real shoal, obstruction or geological feature may look like an outlier. Review surrounding beams, lines, imagery and independent evidence before rejection."
    },
    {
      question: "Which statement about IHO S-100 is most accurate?",
      options: [
        "It is a tide-gauge calibration procedure",
        "It is the universal hydrographic data model framework",
        "It is a specific multibeam patch-test manual",
        "It replaces every national vertical datum"
      ],
      answer: 1,
      explanation: "S-100 is the universal hydrographic data model framework. Individual product specifications define particular data products and services."
    },
    {
      question: "What is an essential requirement when using AI to classify seabed data?",
      options: [
        "Accept every model output without review",
        "Use training data from any region without validation",
        "Evaluate performance on representative independent data and retain expert review",
        "Remove uncertainty reporting"
      ],
      answer: 2,
      explanation: "Automated models can fail when applied to different sensors, environments or seabed types. Independent validation, confidence assessment and professional review remain essential."
    }
  ];

  let quizState = {
    started: false,
    index: 0,
    answers: Array(questions.length).fill(null),
    submitted: false
  };

  function startQuiz() {
    quizState = {
      started: true,
      index: 0,
      answers: Array(questions.length).fill(null),
      submitted: false
    };

    $("#hydro-quiz-intro").hidden = true;
    $("#hydro-quiz-result").hidden = true;
    $("#hydro-quiz-interface").hidden = false;
    renderQuestion();
  }

  function renderQuestion() {
    const question = questions[quizState.index];
    const selected = quizState.answers[quizState.index];

    $("#hydro-quiz-counter").textContent =
      `QUESTION ${quizState.index + 1} / ${questions.length}`;

    const percentage = Math.round(((quizState.index + 1) / questions.length) * 100);
    $("#hydro-quiz-percent").textContent = `${percentage}%`;
    $("#hydro-quiz-progress-fill").style.width = `${percentage}%`;
    $("#hydro-question-text").textContent = question.question;

    $("#hydro-quiz-options").innerHTML = question.options.map((option, index) => `
      <button class="quiz-option ${selected === index ? "selected" : ""}"
        type="button" data-answer="${index}" aria-pressed="${selected === index}">
        <span class="option-letter">${String.fromCharCode(65 + index)}</span>
        <span>${escapeHTML(option)}</span>
      </button>
    `).join("");

    $$(".quiz-option").forEach(button => {
      button.addEventListener("click", () => {
        if (quizState.submitted) return;
        quizState.answers[quizState.index] = Number(button.dataset.answer);
        renderQuestion();
      });
    });

    $("#hydro-quiz-previous").disabled = quizState.index === 0;
    $("#hydro-quiz-next").hidden = quizState.index === questions.length - 1;
    $("#hydro-quiz-submit").hidden = quizState.index !== questions.length - 1;

    const feedback = $("#hydro-quiz-feedback");
    if (selected !== null) {
      feedback.hidden = false;
      feedback.textContent = `Selected: ${String.fromCharCode(65 + selected)}. Your answer has been saved for this assessment.`;
    } else {
      feedback.hidden = true;
      feedback.textContent = "";
    }
  }

  function showQuizResult() {
    const unanswered = quizState.answers.filter(answer => answer === null).length;
    if (unanswered > 0) {
      $("#hydro-quiz-feedback").hidden = false;
      $("#hydro-quiz-feedback").textContent =
        `You still have ${unanswered} unanswered question(s). Answer every question before submitting.`;
      return;
    }

    quizState.submitted = true;

    let correct = 0;
    questions.forEach((question, index) => {
      if (quizState.answers[index] === question.answer) correct++;
    });

    const score = Math.round((correct / questions.length) * 100);
    const passed = score >= PASS_MARK;

    $("#hydro-quiz-interface").hidden = true;
    $("#hydro-quiz-result").hidden = false;

    $("#hydro-result-symbol").textContent = passed ? "✓" : "↻";
    $("#hydro-result-title").textContent = passed ? "Assessment Passed" : "Further Study Recommended";
    $("#hydro-result-score").textContent = `${score}%`;
    $("#hydro-result-description").textContent = passed
      ? "You achieved the required pass mark. Review the explanations to consolidate your technical understanding."
      : `The pass mark is ${PASS_MARK}%. Review the explanations and revisit the related learning modules before attempting the assessment again.`;

    $("#hydro-result-breakdown").innerHTML = `
      <span><strong>${correct}</strong> Correct</span>
      <span><strong>${questions.length - correct}</strong> Incorrect</span>
      <span><strong>${questions.length}</strong> Total</span>
      <span><strong>${PASS_MARK}%</strong> Pass mark</span>
    `;

    $("#hydro-review-list").innerHTML = questions.map((question, index) => {
      const chosen = quizState.answers[index];
      const isCorrect = chosen === question.answer;

      return `
        <article class="review-item">
          <strong>Q${index + 1}. ${escapeHTML(question.question)}</strong>
          <p>Your answer: ${escapeHTML(question.options[chosen])}</p>
          <p class="correct-answer">Correct answer: ${escapeHTML(question.options[question.answer])}</p>
          <p>${escapeHTML(question.explanation)}</p>
          <span>${isCorrect ? "✓ Correct" : "✕ Incorrect"}</span>
        </article>
      `;
    }).join("");

    $("#hydro-quiz-result").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function bindQuiz() {
    $("#hydro-quiz-start").addEventListener("click", startQuiz);

    $("#hydro-quiz-previous").addEventListener("click", () => {
      if (quizState.index > 0) {
        quizState.index--;
        renderQuestion();
      }
    });

    $("#hydro-quiz-next").addEventListener("click", () => {
      if (quizState.index < questions.length - 1) {
        quizState.index++;
        renderQuestion();
      }
    });

    $("#hydro-quiz-submit").addEventListener("click", showQuizResult);

    $("#hydro-quiz-restart").addEventListener("click", () => {
      $("#hydro-quiz-result").hidden = true;
      $("#hydro-quiz-intro").hidden = false;
      $("#hydro-quiz-interface").hidden = true;
      quizState = {
        started: false,
        index: 0,
        answers: Array(questions.length).fill(null),
        submitted: false
      };
    });
  }

  /* ==========================================================
     BACK TO TOP
     ========================================================== */

  function bindBackToTop() {
    const button = $("#hydro-back-to-top");

    window.addEventListener("scroll", () => {
      button.classList.toggle("visible", window.scrollY > 500);
    }, { passive: true });

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ==========================================================
     INITIALIZATION
     ========================================================== */

  function initialize() {
    $("#hydro-total-count").textContent = modules.length;

    bindNavigation();
    bindCalculators();
    bindSimulations();
    bindQuiz();
    bindBackToTop();

    renderModule(0);
    updateProgress();
    applyFontSize();

    console.info("MARITERRA Hydrography initialized successfully.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();