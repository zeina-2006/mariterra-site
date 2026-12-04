
"use strict";

(() => {
  const STORAGE_KEY = "mariterra_automation_control_progress_v1";

  const units = [
    {
      title: "Automation & Control Systems Fundamentals",
      category: "FOUNDATIONS",
      intro: "Understand the architecture, purpose and engineering principles of automated systems.",
      overview: "Automation combines measurement, logic, decision-making and physical action. A typical automated installation receives information from a process, evaluates it against operating requirements and commands equipment to maintain a desired condition.",
      theory: "An automation system can be represented as an information path and an energy path. Sensors provide information about the process, a controller evaluates that information, and final control elements influence the process. The process response may then be measured again.",
      components: ["Sensors and transmitters", "Signal conditioning and input modules", "Controllers and logic processors", "Output modules and actuators", "Human-machine interfaces (HMI)", "Communication networks and power supplies"],
      operation: "A shipboard automation system may monitor engine temperature, pressure, tank levels, electrical loads and machinery status. The operator establishes permitted operating conditions, while automatic functions regulate selected variables and generate alarms when abnormal conditions occur.",
      engineering: "Automation architecture must consider operating environment, equipment criticality, response time, maintainability, redundancy, environmental protection, electromagnetic compatibility and failure consequences.",
      faults: "Common problems include missing sensor signals, incorrect scaling, communication loss, controller faults, actuator failure and incorrect configuration. Diagnosis begins by identifying whether the fault is in measurement, logic, communication or final action.",
      safety: "Automatic operation does not remove the need for safe isolation, approved procedures, operator awareness and independent protective systems. Never assume that an automatic stop or interlock has isolated hazardous energy.",
      case: "A cooling-water system experiences an abnormal temperature rise. The investigation should distinguish between a genuine process deviation, a failed temperature transmitter, a controller configuration issue and a valve that cannot respond.",
      equation: "System error: e(t) = SP(t) − PV(t)",
      example: "If a tank level setpoint is 70% and the measured level is 64%, the control error is +6 percentage points. The controller uses its configured control law to determine the required action.",
      diagram: "Sensor → Input processing → Controller → Output module → Actuator → Process → Sensor feedback.",
      references: ["ISA automation terminology and fundamentals", "IEC 61131 series — Programmable controllers", "Manufacturer automation system architecture manuals"]
    },
    {
      title: "Measurement Systems, Sensors & Transducers",
      category: "INSTRUMENTATION",
      intro: "Study the conversion of physical process conditions into usable engineering signals.",
      overview: "Measurement is the foundation of reliable automation. A control system can only make a meaningful decision when the measured process variable represents the actual physical condition with sufficient accuracy and reliability.",
      theory: "A sensor responds to a physical quantity such as temperature, pressure, level, flow, speed or position. A transducer converts one form of energy or information into another. A transmitter conditions the measurement and sends a standardized signal to the control system.",
      components: ["Temperature: RTD, thermocouple and thermistor", "Pressure: gauge, absolute and differential transmitters", "Level: hydrostatic, radar, ultrasonic and float devices", "Flow: differential-pressure, electromagnetic and ultrasonic meters", "Position: limit switches, encoders and proximity sensors"],
      operation: "A pressure transmitter measures process pressure, converts it into an electrical output and sends the signal to an input channel. The controller scales the signal into engineering units before displaying or using it.",
      engineering: "Instrument selection considers range, accuracy, repeatability, response time, process compatibility, installation location, vibration, moisture, salt exposure, hazardous-area requirements and maintenance access.",
      faults: "Typical faults include drift, blocked impulse lines, damaged sensing elements, incorrect range configuration, poor connections, electrical noise and incorrect installation orientation.",
      safety: "Process pressure, temperature and hazardous fluids can remain present during instrument maintenance. Isolation, depressurization and approved permits must be applied before removing process-connected instruments.",
      case: "An engine-room pressure indication remains constant while the actual process pressure changes. Check impulse-line blockage, transmitter condition, loop power, signal continuity and scaling before concluding that the process is stable.",
      equation: "Percentage of span = [(Measured value − LRV) / (URV − LRV)] × 100",
      example: "A 0–10 bar transmitter measures 6 bar. Its percentage of span is (6/10) × 100 = 60%. For a correctly configured 4–20 mA linear transmitter, the expected signal is 4 + (0.60 × 16) = 13.6 mA.",
      diagram: "Physical variable → Sensing element → Transducer → Signal conditioning → Transmitter → Controller input.",
      references: ["ISA-5.1 — Instrumentation symbols and identification", "IEC 60770 series — Transmitters for use in industrial-process control systems", "Instrument manufacturer calibration and installation manuals"]
    },
    {
      title: "Control System Signals & Industrial Communication",
      category: "SIGNALS & NETWORKS",
      intro: "Understand analog, digital and network-based communication in automation.",
      overview: "Control systems exchange information through electrical signals and digital communication networks. Signal integrity and correct interpretation are essential to safe process operation.",
      theory: "Analog signals represent continuously varying quantities. Digital signals represent discrete states or encoded data. Common industrial interfaces include 4–20 mA current loops, voltage signals, discrete inputs and outputs, and industrial Ethernet or fieldbus networks.",
      components: ["Analog input and output modules", "Digital input and output modules", "Signal isolators and converters", "Industrial Ethernet switches", "Fieldbus interfaces", "Communication gateways and remote I/O"],
      operation: "A transmitter may communicate a pressure value through a 4–20 mA loop, while a smart instrument may also provide diagnostic information over a digital protocol. The control system must interpret both according to the configured interface.",
      engineering: "Signal design must consider cable length, grounding, shielding, isolation, electrical noise, update rate, network loading, protocol compatibility and failure behavior.",
      faults: "Investigate open circuits, short circuits, incorrect polarity, communication timeouts, duplicate network addresses, damaged shielding, incorrect baud rate and incompatible data mapping.",
      safety: "Never bypass safety-related communications or protective signals without an authorized risk assessment and approved procedure. Cybersecurity and physical safety are connected in networked control systems.",
      case: "Several remote sensors show intermittent bad-quality values. Compare local instrument readings with controller values, inspect network diagnostics, verify power quality and investigate common communication paths.",
      equation: "For a linear 4–20 mA signal: I = 4 + 16 × [(PV − LRV) / (URV − LRV)] mA",
      example: "A 0–100°C temperature transmitter represents 75°C. I = 4 + 16 × 0.75 = 16 mA.",
      diagram: "Field instrument → Analog/digital interface → Remote I/O or PLC → Industrial network → HMI/SCADA.",
      references: ["IEC 61158 — Industrial communication networks", "IEC 61784 — Industrial communication profiles", "ISA-100 and relevant field instrumentation documentation"]
    },
    {
      title: "Open-Loop & Closed-Loop Control",
      category: "CONTROL THEORY",
      intro: "Distinguish between control architectures and understand the importance of feedback.",
      overview: "Open-loop systems act without using a measured output to correct their action. Closed-loop systems measure the output and use feedback to reduce the difference between the desired and actual conditions.",
      theory: "A closed-loop controller compares setpoint (SP) with process variable (PV). The difference is the error signal. The controller processes this error and generates a manipulated control action. Disturbances can still affect the process, so feedback does not guarantee perfect regulation.",
      components: ["Setpoint source", "Comparator or summing junction", "Controller", "Final control element", "Controlled process", "Feedback sensor"],
      operation: "In a temperature-control loop, the operator selects a target temperature. A sensor measures actual temperature. The controller compares the two values and adjusts a heating or cooling element.",
      engineering: "Closed-loop performance depends on process dynamics, sensor delay, controller tuning, actuator limits, disturbances, dead time and stability margins.",
      faults: "Incorrect feedback polarity, failed sensors, excessive delay, actuator saturation and poor tuning can produce oscillation, slow response or runaway deviation.",
      safety: "A feedback loop is not automatically a safety instrumented function. Safety functions require appropriate independence, architecture, validation and lifecycle management.",
      case: "A ventilation fan operates for a fixed time regardless of room temperature in an open-loop arrangement. A closed-loop arrangement uses temperature feedback to adjust fan operation according to a defined control strategy.",
      equation: "e(t) = SP(t) − PV(t)",
      example: "For a pressure setpoint of 5.0 bar and measured pressure of 4.6 bar, error = +0.4 bar. The controller responds according to its configured action and control law.",
      diagram: "Open loop: Command → Controller → Process. Closed loop: SP → Comparator → Controller → Process → Sensor → Feedback.",
      references: ["Åström & Murray — Feedback Systems", "ISA process-control fundamentals", "IEC 60050 electrotechnical vocabulary"]
    },
    {
      title: "Mathematical Models & Dynamic Process Response",
      category: "CONTROL THEORY",
      intro: "Explore process behavior through mathematical models and time-domain response.",
      overview: "A process model describes how an engineering system responds to changes in inputs and disturbances. Models help engineers predict behavior and select appropriate controller settings.",
      theory: "Many industrial processes can be approximated by first-order or higher-order dynamic models. A first-order process is often represented by a gain and time constant. Dead time may also be important in long pipelines, transport processes and thermal systems.",
      components: ["Process gain", "Time constant", "Dead time", "Initial and final steady states", "Disturbance input", "Measured response"],
      operation: "A step change in a valve command may cause a delayed and gradual change in tank level, pressure or temperature. Recording the response allows engineers to estimate the process dynamics.",
      engineering: "A simplified model is useful only within its assumptions. Nonlinearities, changing operating points, saturation, interactions and unmeasured disturbances can limit model accuracy.",
      faults: "An inaccurate model may cause poor tuning or misleading predictions. Compare model predictions with actual operating data and check instrument calibration and process conditions.",
      safety: "Do not perform uncontrolled step tests on critical machinery. Process tests must be authorized, bounded and carried out under an approved operating plan.",
      case: "A cooling system responds slowly to valve movement. The engineer evaluates the process time constant and transport delay before changing controller tuning.",
      equation: "First-order response: y(t) = y₀ + KΔu[1 − e^(−t/τ)]",
      example: "For a process gain K = 2°C per % input, an input step of 5% produces a steady-state change of 10°C. At one time constant, the ideal first-order response reaches approximately 63.2% of that change, or 6.32°C.",
      diagram: "Input step → Dynamic process → Gradual output response → Steady-state value.",
      references: ["Seborg et al. — Process Dynamics and Control", "Åström & Murray — Feedback Systems", "Process equipment manufacturer dynamic data"]
    },
    {
      title: "PID Controllers & Controller Tuning",
      category: "CONTROL THEORY",
      intro: "Understand proportional, integral and derivative control actions.",
      overview: "PID control is widely used in process automation. It combines proportional response to present error, integral action to address accumulated error and derivative action to respond to the rate of error change.",
      theory: "The ideal PID expression is u(t) = Kp[e(t) + (1/Ti)∫e(t)dt + Td(de(t)/dt)]. Actual controller implementations vary and may use derivative filtering, anti-windup and different parameter conventions.",
      components: ["Proportional gain Kp", "Integral time Ti", "Derivative time Td", "Output limits", "Manual/automatic mode", "Setpoint and process-variable tracking"],
      operation: "Proportional action responds to current error. Integral action accumulates error over time and can eliminate steady-state offset in suitable systems. Derivative action anticipates error movement but can amplify measurement noise.",
      engineering: "Tuning requires understanding process gain, time constant, dead time, actuator limits and acceptable overshoot. Controller settings must be expressed in the correct convention because manufacturers may use gain, proportional band, integral time or reset rate.",
      faults: "Oscillation may indicate excessive gain or aggressive integral action. Slow response may result from conservative tuning. Integral windup can occur when the output is saturated and the integrator continues accumulating error.",
      safety: "Controller tuning on operating machinery must follow approved procedures. Avoid disabling trips or protective functions to obtain a desired response.",
      case: "A temperature loop repeatedly overshoots its target. Investigate sensor location, thermal lag, valve sizing, controller action and tuning before making parameter changes.",
      equation: "Ideal PID: u(t) = Kp[e(t) + (1/Ti)∫e(t)dt + Td × de(t)/dt]",
      example: "If Kp = 2 and instantaneous error is 3 units, the proportional contribution is 6 output units, assuming zero bias and no contribution from integral or derivative terms at that instant.",
      diagram: "Error → P action + I action + D action → Summation → Output limits → Final control element.",
      references: ["ISA PID controller tuning resources", "Åström & Hägglund — Advanced PID Control", "Manufacturer PID implementation manuals"]
    },
    {
      title: "Final Control Elements, Valves & Actuators",
      category: "ACTUATION",
      intro: "Study the devices that convert controller commands into physical process changes.",
      overview: "The final control element is the part of the control loop that directly influences the process. A correct controller cannot achieve its intended result if the actuator or controlled device cannot respond correctly.",
      theory: "Control valves regulate flow by changing effective flow area. Actuators may be pneumatic, electric or hydraulic. Other final elements include variable-speed drives, dampers, motorized valves and positioning mechanisms.",
      components: ["Valve body and trim", "Pneumatic diaphragm or piston actuator", "Electric actuator", "Positioner", "Solenoid valve", "Limit switches and feedback devices"],
      operation: "A controller sends a command to a positioner. The positioner compares the requested position with actual valve position and drives the actuator to reduce the position error.",
      engineering: "Valve sizing, flow characteristic, pressure drop, cavitation, flashing, actuator thrust, fail position, response time and material compatibility all affect performance.",
      faults: "Common issues include sticking, excessive friction, air-supply failure, leakage, damaged trim, incorrect positioner calibration and actuator feedback mismatch.",
      safety: "Fail-open and fail-closed behavior must be selected through process hazard analysis. Do not assume a valve's failure position from its appearance or actuator type.",
      case: "A cooling-water valve receives a changing command but remains nearly stationary. Compare command signal and position feedback, then assess actuator supply, mechanical binding and valve condition.",
      equation: "Valve travel error = Commanded position − Measured position",
      example: "A valve command is 65% while position feedback is 52%. Position error = 13 percentage points. The discrepancy warrants investigation of the positioner, actuator and mechanical valve condition.",
      diagram: "Controller output → Positioner → Actuator → Valve stem → Flow change → Process response.",
      references: ["IEC 60534 series — Industrial-process control valves", "ISA control valve technical guidance", "Valve and actuator manufacturer sizing manuals"]
    },
    {
      title: "Programmable Logic Controllers (PLC)",
      category: "PLC SYSTEMS",
      intro: "Understand PLC architecture, scan cycles, logic execution and industrial applications.",
      overview: "A PLC is an industrial controller designed to execute programmed logic and control discrete or continuous processes. It is widely used for machinery sequencing, auxiliary systems and automated plant control.",
      theory: "A traditional PLC scan includes input acquisition, program execution, output update and internal diagnostics. Actual architectures may use tasks, interrupts, distributed I/O and different scheduling methods.",
      components: ["CPU and memory", "Power supply", "Digital and analog I/O", "Communication modules", "Programming software", "Remote I/O and distributed stations"],
      operation: "A pump-start sequence may check permissive conditions, confirm valve readiness, energize a starter command and monitor running feedback. If a required condition disappears, the logic follows the configured response.",
      engineering: "PLC design requires clear I/O lists, functional descriptions, state logic, alarm handling, fail-state definitions, version control, testing and documented change management.",
      faults: "Typical faults include CPU stop, I/O module failure, power-supply problems, program errors, incorrect addressing and communication loss with remote stations.",
      safety: "A standard PLC must not be treated as a safety PLC unless it is specifically designed, certified and engineered for the required safety application. Never force I/O or bypass interlocks without formal authorization.",
      case: "A bilge pump fails to start automatically. Investigate the automatic-mode selection, level-switch input, permissive logic, overload status, starter feedback and PLC diagnostics.",
      equation: "Scan time = Input processing + Program execution + Output update + System overhead",
      example: "If input processing takes 2 ms, logic execution 5 ms, output update 2 ms and overhead 1 ms, the illustrative scan time is 10 ms.",
      diagram: "Field I/O → PLC input image → Logic execution → Output image → Output modules → Machinery.",
      references: ["IEC 61131-1 and IEC 61131-3 — Programmable controllers", "PLC manufacturer programming and hardware manuals", "ISA automation engineering practices"]
    },
    {
      title: "PLC Programming & Sequential Control",
      category: "PLC SYSTEMS",
      intro: "Explore industrial programming structures, logic design and sequence control.",
      overview: "PLC programs implement control requirements through logic, function blocks, sequences and data handling. Program structure should be readable, testable and maintainable.",
      theory: "IEC 61131-3 identifies programming languages including Ladder Diagram (LD), Function Block Diagram (FBD), Structured Text (ST) and Sequential Function Chart (SFC). The most appropriate language depends on the application and engineering standard.",
      components: ["Boolean logic and memory bits", "Timers and counters", "Function blocks", "State machines", "Permissives and interlocks", "Alarm and event logic"],
      operation: "A sequential process may move through stopped, starting, running and stopping states. Each transition is permitted only when the required conditions are satisfied.",
      engineering: "Use explicit state definitions, safe default states, clear alarm handling, timeouts, restart behavior and traceable variable naming. Separate operator commands from equipment permissives and protective trips.",
      faults: "Sequence faults include missing transition conditions, incorrect timer settings, retained states after power loss and race conditions between tasks or devices.",
      safety: "Program changes must follow authorization, backup, review, validation and commissioning procedures. Online edits can affect live machinery and must be risk assessed.",
      case: "A standby pump is commanded to start after a duty-pump failure. The sequence must verify standby availability, issue the start command, monitor feedback and generate an alarm if confirmation is not received within the defined time.",
      equation: "Boolean example: START_PERMIT = AUTO_MODE AND READY AND NOT TRIP",
      example: "If AUTO_MODE = 1, READY = 1 and TRIP = 0, then START_PERMIT = 1 AND 1 AND NOT 0 = 1.",
      diagram: "Idle → Start request → Permissive check → Starting → Running confirmation → Normal operation.",
      references: ["IEC 61131-3 — Programming languages", "PLC manufacturer programming manuals", "ISA-5.1 instrumentation identification"]
    },
    {
      title: "HMI, SCADA & Industrial Monitoring",
      category: "SUPERVISORY CONTROL",
      intro: "Understand operator interfaces, supervisory control and process data management.",
      overview: "HMI and SCADA systems help operators supervise equipment, understand process conditions, acknowledge alarms and issue authorized commands. They provide visibility but do not replace local protective devices.",
      theory: "An HMI typically presents equipment status and operator controls. SCADA systems collect data from controllers and remote sites, provide supervisory functions and may archive trends, events and alarms.",
      components: ["Operator stations", "SCADA servers", "Historical databases", "Alarm and event systems", "Communication drivers", "Engineering workstations"],
      operation: "An operator may review a tank-level trend, acknowledge a high-level alarm and request a pump start. The controller remains responsible for evaluating the local permissives and equipment logic.",
      engineering: "Screen design should prioritize clarity, alarm hierarchy, consistent symbols, readable trends, access control and accurate indication of data quality.",
      faults: "Investigate stale values, communication loss, incorrect timestamps, alarm floods, server failures, display scaling errors and inconsistent tag mapping.",
      safety: "Operator displays may be delayed or unavailable. Critical protection must not depend solely on a supervisory screen or network connection.",
      case: "A control-room display shows a pump as running while local inspection indicates it is stopped. Verify feedback source, signal quality, tag mapping and communication status.",
      equation: "Data availability (%) = Valid received samples / Expected samples × 100",
      example: "If 990 valid samples arrive from 1,000 expected samples, data availability is 99%. This does not by itself prove that the data is accurate.",
      diagram: "Sensors and PLCs → Industrial network → SCADA server → HMI and historian → Operator.",
      references: ["ISA-101 — Human-machine interfaces", "ISA-18.2 — Management of alarm systems", "IEC 62443 series — Industrial communication networks and cybersecurity"]
    },
    {
      title: "Marine Automation & Integrated Ship Control",
      category: "MARINE AUTOMATION",
      intro: "Explore the integration of automation systems across shipboard machinery and services.",
      overview: "Marine automation coordinates machinery and ship services under demanding operating conditions. The architecture must account for vessel safety, environmental exposure, machinery availability, watchkeeping and regulatory requirements.",
      theory: "Shipboard systems may include machinery automation, alarm monitoring, propulsion control, power management, tank monitoring, ballast control and integrated bridge systems. These systems may exchange data but should retain clearly defined operational boundaries.",
      components: ["Machinery automation system", "Alarm monitoring and control system", "Propulsion control interfaces", "Power management system", "Tank and bilge monitoring", "Bridge and navigation interfaces"],
      operation: "An unattended machinery-space arrangement may use automatic monitoring, alarms and selected control functions. The precise functions depend on vessel design, approved notation, flag requirements and class rules.",
      engineering: "Marine equipment selection considers vibration, humidity, salt atmosphere, temperature, electromagnetic compatibility, redundancy, maintainability and loss-of-power behavior.",
      faults: "Common problems include sensor failures, network interruptions, control power loss, configuration mismatch, alarm communication faults and incorrect interface assumptions between systems.",
      safety: "Shipboard automation does not replace required watchkeeping, emergency procedures or statutory safeguards. Actual control and alarm arrangements must follow the vessel's approved documentation.",
      case: "A propulsion-control command is unavailable at a remote station. Investigate station-selection logic, control transfer conditions, communication health, local permissives and system status before attempting a reset.",
      equation: "Availability = MTBF / (MTBF + MTTR)",
      example: "For an illustrative MTBF of 900 hours and MTTR of 10 hours, availability = 900 / 910 = 98.90%. This simplified metric assumes a repairable system and does not capture all operational risks.",
      diagram: "Bridge and machinery stations ↔ Automation network ↔ Controllers ↔ Propulsion, electrical and auxiliary machinery.",
      references: ["SOLAS Chapter II-1 — Machinery and electrical installations", "IMO guidance applicable to shipboard automation and safety", "IEC 60092 series — Electrical installations in ships", "Applicable classification-society automation rules"]
    },
    {
      title: "Marine Machinery Monitoring, Alarms & Shutdowns",
      category: "MARINE AUTOMATION",
      intro: "Distinguish monitoring, warning, alarm, trip and shutdown functions.",
      overview: "Monitoring systems provide information about equipment condition. Alarms alert operators to abnormal conditions, while protective functions may initiate automatic actions to reduce risk.",
      theory: "A warning indicates a condition requiring attention. An alarm requires an operator response. A trip or shutdown is an automatic protective action defined by the machinery design and safety analysis. These terms must be used according to the approved system documentation.",
      components: ["Measurement channels", "Alarm thresholds", "Event and sequence recording", "Trip logic", "Shutdown devices", "Operator acknowledgement"],
      operation: "A high-temperature condition may first generate an alarm. If a separate high-high threshold is reached, an approved protective function may reduce load or initiate a shutdown, depending on the system design.",
      engineering: "Threshold selection must consider normal operating range, measurement uncertainty, response time, process dynamics, sensor failure modes and the consequence of delayed action.",
      faults: "Investigate nuisance alarms, alarm suppression, sensor drift, incorrect setpoints, missing event records and failure to distinguish a real process event from an instrument fault.",
      safety: "Never change alarm or trip thresholds without formal engineering authorization and applicable approval. Never treat alarm acknowledgement as evidence that the underlying condition has been corrected.",
      case: "Repeated high-temperature alarms occur after a machinery load increase. Compare temperature trends, load, cooling-water flow, sensor calibration and alarm threshold history.",
      equation: "Alarm margin = Alarm setpoint − Normal operating value",
      example: "If normal temperature is 78°C and the configured alarm threshold is 88°C, the nominal margin is 10°C. The suitability of that margin depends on the actual equipment and approved operating limits.",
      diagram: "Measurement → Limit evaluation → Warning/alarm → Operator response; independent protective logic → Defined protective action.",
      references: ["SOLAS and applicable machinery requirements", "ISA-18.2 — Alarm management", "IEC 62682 — Management of alarm systems for the process industries", "Manufacturer machinery protection manuals"]
    },
    {
      title: "Industrial Drives, Motion Control & Servo Systems",
      category: "MOTION CONTROL",
      intro: "Study controlled motor speed, torque, position and coordinated movement.",
      overview: "Motion-control systems regulate the movement of machinery. They are used in pumps, fans, cranes, winches, steering-related equipment, manufacturing systems and other applications where controlled movement is required.",
      theory: "A variable-frequency drive changes the electrical supply characteristics delivered to an AC motor. Servo systems typically combine a motor, drive, feedback device and controller to regulate position, speed or torque.",
      components: ["Variable-frequency drive", "AC or servo motor", "Encoder or resolver", "Motion controller", "Braking system", "Mechanical transmission"],
      operation: "A speed command is processed by the drive. The drive controls motor output and may use feedback to maintain the requested speed under changing load conditions.",
      engineering: "Consider motor compatibility, torque-speed characteristics, acceleration limits, braking energy, cooling, harmonic effects, cable length and the mechanical system's resonance.",
      faults: "Faults include overcurrent, overvoltage, overheating, encoder errors, motor insulation problems, communication faults and mechanical overload.",
      safety: "A stopped motor may still have hazardous stored electrical or mechanical energy. Drive DC links can remain charged after supply isolation; follow the manufacturer's discharge time and verification procedure.",
      case: "A variable-speed pump oscillates around its requested speed. Investigate control-loop interaction, drive settings, sensor feedback, minimum-speed limits and process demand.",
      equation: "Synchronous speed: Ns = 120f / P rpm",
      example: "For a four-pole motor supplied at 50 Hz, synchronous speed = 120 × 50 / 4 = 1,500 rpm. Actual induction-motor speed is lower under normal motoring load because of slip.",
      diagram: "Speed/position command → Motion controller → Drive → Motor → Mechanical load → Feedback sensor.",
      references: ["IEC 61800 series — Adjustable speed electrical power drive systems", "IEC 60034 series — Rotating electrical machines", "Drive and motor manufacturer application manuals"]
    },
    {
      title: "Process Control Applications: Temperature, Pressure, Level & Flow",
      category: "PROCESS CONTROL",
      intro: "Apply control theory to common industrial and shipboard process variables.",
      overview: "Temperature, pressure, level and flow are fundamental process variables. Each has distinct measurement behavior, process dynamics and control challenges.",
      theory: "Temperature loops often have thermal inertia. Pressure loops may respond quickly but can be affected by compressibility. Level loops involve inventory balance. Flow loops may require fast response and careful valve or pump selection.",
      components: ["Temperature transmitters and heating/cooling valves", "Pressure transmitters and pressure-control valves", "Level transmitters and feed/discharge devices", "Flow meters and flow-control valves", "Controllers and process interlocks"],
      operation: "A boiler feedwater loop regulates drum level, a cooling loop regulates outlet temperature, and a pressure-control loop may regulate a tank or pipeline pressure.",
      engineering: "Select measurement range and control strategy based on the process. Account for sensor location, response time, nonlinear valve behavior, disturbance sources and interaction with other loops.",
      faults: "A poor control response may result from process changes, blocked lines, sensor drift, undersized valves, actuator stiction, pump limitations or inappropriate tuning.",
      safety: "Process-control settings must remain within approved operating envelopes. Protective devices and pressure-relief arrangements must not be replaced by ordinary control loops.",
      case: "A tank level falls despite a high inflow command. Verify the level measurement, inlet flow, outlet demand, valve response and possible leakage before adjusting the controller.",
      equation: "Inventory balance: Rate of accumulation = Inflow − Outflow",
      example: "A tank receives 12 m³/h and discharges 9 m³/h. Its volume increases at 3 m³/h, assuming constant density and no other significant flows.",
      diagram: "Process variable → Sensor → Controller → Final element → Process; disturbances enter the process independently.",
      references: ["Seborg et al. — Process Dynamics and Control", "ISA process instrumentation guidance", "Relevant equipment and control-valve manufacturer documentation"]
    },
    {
      title: "Control System Stability, Response & Performance",
      category: "ADVANCED CONTROL",
      intro: "Evaluate stability, transient response, overshoot and steady-state behavior.",
      overview: "A control system should maintain stable operation while responding adequately to setpoint changes and disturbances. Fast response alone is not sufficient if it creates unacceptable oscillation or instability.",
      theory: "Performance can be assessed through rise time, settling time, overshoot, steady-state error and disturbance rejection. Stability analysis may use transfer functions, characteristic equations, root-locus methods, frequency response and other techniques.",
      components: ["Closed-loop transfer function", "Characteristic equation", "Poles and zeros", "Damping ratio", "Natural frequency", "Performance measurements"],
      operation: "Engineers apply a suitable test or analyze recorded response to determine whether the system is stable and whether its performance meets operating requirements.",
      engineering: "Linear models are approximations around an operating point. Actual equipment may be nonlinear, constrained, delayed or subject to changing operating conditions.",
      faults: "Oscillation, excessive overshoot, long settling time and sustained offset may indicate unsuitable tuning, changing process gain, feedback problems or unmodeled interactions.",
      safety: "Stability tests on operating equipment require controlled procedures and risk assessment. Avoid deliberate disturbances that could exceed safe process limits.",
      case: "A pressure loop shows repeated oscillations after a setpoint change. Evaluate controller tuning, sensor filtering, valve friction and interaction with upstream pressure regulation.",
      equation: "For a standard second-order system: Mp = e^[−ζπ/√(1−ζ²)] × 100% for 0 < ζ < 1",
      example: "For damping ratio ζ = 0.5, the ideal second-order overshoot is approximately 16.3%. This model assumes a standard underdamped second-order response.",
      diagram: "Setpoint step → Transient response → Overshoot → Settling → Steady-state response.",
      references: ["Åström & Murray — Feedback Systems", "Franklin, Powell & Emami-Naeini — Feedback Control of Dynamic Systems", "ISA control-system engineering resources"]
    },
    {
      title: "Safety Instrumented Systems, Interlocks & Functional Safety",
      category: "FUNCTIONAL SAFETY",
      intro: "Understand the distinction between ordinary control and engineered safety functions.",
      overview: "Functional safety addresses risks that can arise when equipment or processes fail to respond correctly. Safety instrumented functions are designed to achieve or maintain a safe state when specified hazardous conditions occur.",
      theory: "A safety instrumented function may include a sensor, logic solver and final element. The required risk reduction and integrity requirements are determined through a formal hazard and risk assessment.",
      components: ["Safety sensors", "Safety logic solver", "Safety-rated output modules", "Final shutdown elements", "Proof-test procedures", "Safety lifecycle documentation"],
      operation: "A high-high pressure condition may be detected by an appropriately designed safety sensor. The safety logic solver evaluates the condition and commands a defined protective action.",
      engineering: "Design involves hazard analysis, safety requirements specification, architecture, failure-rate data, diagnostics, proof testing, bypass management, validation and lifecycle management.",
      faults: "Potential failures include dangerous undetected faults, common-cause failures, incorrect bypass status, stuck final elements and incomplete proof testing.",
      safety: "A normal PLC, ordinary alarm or operator display is not automatically a safety instrumented system. Do not bypass safety functions or alter trip logic outside approved lifecycle controls.",
      case: "A protective shutdown channel reports a discrepancy during a proof test. The investigation must follow the approved test procedure and assess the complete sensor-to-final-element function.",
      equation: "For a simple 1oo1 low-demand channel, approximate PFDavg ≈ λDU × Tproof / 2, under stated constant-rate assumptions.",
      example: "If λDU = 2 × 10⁻⁶ per hour and proof-test interval Tproof = 8,760 hours, the simplified approximation is PFDavg ≈ 0.00876. Real safety calculations require architecture, diagnostics, test coverage, common-cause and other factors.",
      diagram: "Hazardous condition → Safety sensor → Safety logic solver → Final element → Defined safe state.",
      references: ["IEC 61508 — Functional safety of electrical/electronic/programmable electronic safety-related systems", "IEC 61511 — Functional safety for the process industry sector", "ISA functional-safety technical resources"]
    },
    {
      title: "Industrial Cybersecurity, Reliability & System Integration",
      category: "SYSTEM INTEGRATION",
      intro: "Connect automation reliability with network security, maintainability and lifecycle management.",
      overview: "Modern control systems are increasingly connected. Reliable operation therefore requires both engineering resilience and protection against unauthorized access, accidental changes and communication disruption.",
      theory: "Industrial control environments have operational requirements that differ from ordinary office IT. Availability, deterministic behavior, safety and controlled change are essential. Network segmentation and access governance reduce unnecessary exposure.",
      components: ["Industrial network zones and conduits", "Managed switches and firewalls", "User roles and access control", "Backup and recovery systems", "Asset inventory and configuration management", "Event logging and monitoring"],
      operation: "A controlled engineering workflow identifies assets, authorizes changes, tests configurations, records versions and preserves a recoverable baseline.",
      engineering: "System integration must address protocol compatibility, time synchronization, data ownership, redundancy, network loading, failure modes and cybersecurity responsibilities.",
      faults: "Investigate unauthorized configuration changes, malware indicators, unexpected network traffic, outdated firmware, missing backups and unplanned communication paths.",
      safety: "Cybersecurity actions must be coordinated with operations. An abrupt reboot, patch or network isolation can disrupt a control function; follow the approved incident-response plan.",
      case: "An engineering workstation is suspected of unauthorized configuration changes. Preserve relevant evidence, inform responsible personnel, follow the incident procedure and verify the trusted configuration before restoration.",
      equation: "Reliability for a constant failure-rate model: R(t) = e^(−λt)",
      example: "For λ = 1 × 10⁻⁴ per hour over 1,000 hours, R(t) = e^(−0.1) ≈ 0.9048, or 90.48%, under the simplified exponential model.",
      diagram: "Field devices → Control zone → Supervisory zone → Managed interface → Authorized enterprise services.",
      references: ["IEC 62443 series — Industrial automation and control systems security", "NIST SP 800-82 — Guide to Operational Technology Security", "IMO cyber risk management guidance for maritime operations"]
    }
  ];

  const components = {
    sensor: {
      icon: "⌁",
      title: "Sensor & Transmitter",
      description: "The measurement element detects a physical process condition and converts it into a signal that can be interpreted by the control system.",
      role: "Measurement",
      input: "Physical variable",
      output: "Measured signal",
      note: "A controller cannot distinguish a real process change from a sensor fault unless the system has suitable diagnostics or independent measurement."
    },
    controller: {
      icon: "⌘",
      title: "Controller",
      description: "The controller compares the process variable with the setpoint, calculates the error and determines the required control action.",
      role: "Decision unit",
      input: "Setpoint + PV",
      output: "Control command",
      note: "Controller output is a command. It does not guarantee that the actuator or physical process will respond correctly."
    },
    actuator: {
      icon: "⚙",
      title: "Actuator & Final Element",
      description: "The final control element receives the controller command and changes the process through mechanical, electrical, pneumatic or hydraulic action.",
      role: "Physical action",
      input: "Control command",
      output: "Movement / action",
      note: "Actuator failure, mechanical sticking or insufficient capacity can prevent the control loop from achieving its objective."
    },
    process: {
      icon: "◉",
      title: "Controlled Process",
      description: "The process is the physical system being regulated, such as a cooling circuit, boiler, tank, motor or ventilation installation.",
      role: "Plant",
      input: "Energy + material",
      output: "Process response",
      note: "Disturbances such as changing load, ambient conditions and equipment wear can affect the process independently of the controller."
    },
    feedback: {
      icon: "⟲",
      title: "Feedback Signal",
      description: "Feedback communicates the measured process response to the controller so that it can compare actual behavior with the desired condition.",
      role: "Correction path",
      input: "Measured response",
      output: "Process variable",
      note: "Incorrect feedback polarity, scaling or delay can make a control system unstable or cause it to act in the wrong direction."
    }
  };

  const cases = {
    cooling: {
      title: "Main Engine Cooling Temperature Control",
      content: `
        <h3>1. System description</h3>
        <p>A jacket-water temperature loop may use a temperature transmitter, controller and three-way valve to regulate the distribution of cooling water through a cooler and bypass path.</p>
        <h3>2. Control objective</h3>
        <p>Maintain the process temperature within the manufacturer's specified operating range while accommodating changes in engine load and cooling conditions.</p>
        <h3>3. Control sequence</h3>
        <ul>
          <li>Measure the relevant outlet or return temperature.</li>
          <li>Compare the measured value with the approved setpoint.</li>
          <li>Calculate the required valve movement.</li>
          <li>Monitor valve-position feedback and the resulting temperature trend.</li>
        </ul>
        <h3>4. Fault investigation</h3>
        <p>Compare local and remote temperature indications, verify sensor condition, inspect the valve command and position feedback, and assess cooling-water flow and cooler performance.</p>
        <div class="lesson-callout">Engineering lesson: A temperature deviation is not automatically a controller-tuning problem. The physical cooling system and its measurement chain must be investigated first.</div>
        <h3>5. Safety and operating limits</h3>
        <p>Use vessel-specific operating instructions, approved alarm and trip limits, machinery manuals and the chief engineer's procedures. Do not infer a universal setpoint for all engines.</p>
      `
    },
    boiler: {
      title: "Boiler Drum Level Regulation",
      content: `
        <h3>1. Process behavior</h3>
        <p>Boiler drum level is influenced by feedwater inflow, steam outflow and changes in steam-bubble volume. Rapid load changes can cause swell and shrink effects, making level indication more complex than a simple inventory measurement.</p>
        <h3>2. Single-element control</h3>
        <p>Uses drum-level measurement to regulate feedwater. It may be suitable for particular operating ranges and boiler designs.</p>
        <h3>3. Three-element control</h3>
        <p>Uses drum level, steam flow and feedwater flow to improve feedwater regulation during changing steam demand. The exact implementation depends on boiler design and instrumentation.</p>
        <h3>4. Investigation points</h3>
        <ul>
          <li>Check level transmitter condition and impulse-line integrity.</li>
          <li>Compare steam-flow and feedwater-flow measurements.</li>
          <li>Review valve response and feedwater pressure.</li>
          <li>Investigate swell/shrink effects during load changes.</li>
        </ul>
        <div class="lesson-callout">Engineering lesson: A level controller can react to an apparent level change that is partly caused by steam-bubble expansion or contraction rather than a direct change in water inventory.</div>
        <h3>5. Safety</h3>
        <p>Boiler low-water protection and other protective functions must remain independent and maintained according to the applicable approved design and rules.</p>
      `
    },
    generator: {
      title: "Automatic Generator Load Management",
      content: `
        <h3>1. System description</h3>
        <p>A power management system monitors electrical demand and coordinates generator availability, load sharing and selected load-shedding functions.</p>
        <h3>2. Typical control functions</h3>
        <ul>
          <li>Monitor generator and busbar conditions.</li>
          <li>Evaluate available capacity and operating reserve.</li>
          <li>Coordinate generator start and stop requests.</li>
          <li>Manage load sharing between connected generator sets.</li>
          <li>Apply approved load-shedding priorities when required.</li>
        </ul>
        <h3>3. Fault investigation</h3>
        <p>Review generator status, breaker feedback, load measurements, controller communications, interlocks and the sequence-of-events record.</p>
        <h3>4. Engineering considerations</h3>
        <p>Load management must account for generator ratings, transient loads, essential services, protection coordination and the vessel's approved electrical operating philosophy.</p>
        <div class="lesson-callout">Engineering lesson: Load shedding is a coordinated protection and operational strategy. It must not be treated as an arbitrary method of switching off equipment.</div>
        <h3>5. Safety</h3>
        <p>Electrical switching, synchronization and protection tests must be performed by qualified personnel under approved vessel procedures.</p>
      `
    }
  };

  const questions = [
    {
      q: "What is the primary purpose of feedback in a closed-loop control system?",
      a: ["To eliminate the need for sensors", "To compare actual process behavior with the desired condition", "To increase electrical supply frequency", "To disconnect the final control element"],
      c: 1,
      e: "Feedback returns measured process information to the controller. It enables the controller to compare actual behavior with the setpoint and respond to the resulting error."
    },
    {
      q: "A 4–20 mA transmitter has a 0–100°C range. What signal represents 50°C?",
      a: ["8 mA", "10 mA", "12 mA", "16 mA"],
      c: 2,
      e: "50°C is 50% of span. The signal is 4 + (0.5 × 16) = 12 mA."
    },
    {
      q: "Which sensor is commonly used for accurate industrial temperature measurement?",
      a: ["RTD", "Orifice plate", "Differential pressure switch", "Rotary encoder"],
      c: 0,
      e: "An RTD uses the predictable change in electrical resistance with temperature. The other devices are associated with different measurements or functions."
    },
    {
      q: "What does PV mean in process control terminology?",
      a: ["Power Voltage", "Process Variable", "Program Version", "Pressure Valve"],
      c: 1,
      e: "PV is the process variable: the measured value of the condition being controlled."
    },
    {
      q: "What is the main contribution of integral action in a PID controller?",
      a: ["Responding to accumulated error", "Measuring valve position", "Filtering all sensor noise", "Providing electrical isolation"],
      c: 0,
      e: "Integral action accumulates error over time and can eliminate steady-state offset in suitable systems. It can also cause windup if not managed."
    },
    {
      q: "Which control action is most sensitive to rapid changes in error?",
      a: ["Integral", "Derivative", "Manual", "On/off only"],
      c: 1,
      e: "Derivative action responds to the rate of change of error. It may amplify measurement noise, so filtering is commonly considered."
    },
    {
      q: "What is a typical function of a PLC?",
      a: ["Only displaying historical trends", "Executing programmed control logic", "Replacing all mechanical protection", "Generating process steam"],
      c: 1,
      e: "A PLC executes programmed logic and control functions using its CPU, memory and input/output architecture."
    },
    {
      q: "Which is an IEC 61131-3 PLC programming language?",
      a: ["HTML", "Structured Text", "JPEG", "SMTP"],
      c: 1,
      e: "Structured Text is one of the programming languages identified in IEC 61131-3, alongside languages such as Ladder Diagram and Function Block Diagram."
    },
    {
      q: "What does an HMI primarily provide?",
      a: ["A human interface for monitoring and operator interaction", "A mechanical pressure-relief function", "A generator rotor", "A physical process seal"],
      c: 0,
      e: "An HMI displays system information and provides authorized operator interaction with the control system."
    },
    {
      q: "What is the role of a valve positioner?",
      a: ["To measure engine speed", "To help the valve reach its commanded position", "To generate electrical power", "To replace the process transmitter"],
      c: 1,
      e: "A positioner compares the commanded position with actual valve position and drives the actuator to reduce the difference."
    },
    {
      q: "A process has a gain of 2°C per % input. A 5% input step produces what steady-state change in a linear model?",
      a: ["2°C", "5°C", "7°C", "10°C"],
      c: 3,
      e: "Steady-state change = process gain × input change = 2 × 5 = 10°C."
    },
    {
      q: "What does a PLC scan time describe?",
      a: ["The time required for a complete execution cycle or defined task cycle", "The age of the vessel", "The time to calibrate every sensor", "The mechanical life of a valve"],
      c: 0,
      e: "Scan time is associated with the execution cycle, including input processing, logic execution and output updating in a traditional PLC model."
    },
    {
      q: "Which condition can cause integral windup?",
      a: ["Output saturation while integral action continues accumulating error", "A correctly functioning sensor", "A stable process at setpoint", "An open HMI display"],
      c: 0,
      e: "When the controller output is limited but the integrator continues accumulating error, recovery may be delayed. Anti-windup strategies address this issue."
    },
    {
      q: "What is a major consideration when selecting a marine instrument?",
      a: ["Only its display color", "Its resistance to the actual environmental and process conditions", "Its packaging design", "The number of buttons on its display"],
      c: 1,
      e: "Marine instrumentation must be suitable for the process and environmental conditions, including vibration, humidity, salt exposure and temperature."
    },
    {
      q: "What is the purpose of a permissive in a machinery sequence?",
      a: ["To confirm required conditions before an operation is allowed", "To increase the process setpoint automatically", "To disable every alarm", "To replace the operator's responsibilities"],
      c: 0,
      e: "A permissive is a condition that must be satisfied before a defined operation is allowed, such as starting a pump."
    },
    {
      q: "Which statement about an ordinary PLC and a safety PLC is correct?",
      a: ["They are always interchangeable", "Any PLC becomes safety-rated after programming", "A safety PLC is specifically designed and assessed for safety applications", "An ordinary PLC always replaces independent trips"],
      c: 2,
      e: "A safety PLC has specific design, certification and application requirements. An ordinary PLC should not be assumed to provide a safety-rated function."
    },
    {
      q: "What does SCADA commonly provide?",
      a: ["Supervisory monitoring and data acquisition", "A mechanical shaft coupling", "A pressure vessel", "A generator excitation winding"],
      c: 0,
      e: "SCADA systems collect and present process data and provide supervisory functions across industrial or distributed installations."
    },
    {
      q: "A four-pole induction motor is supplied at 50 Hz. What is its synchronous speed?",
      a: ["750 rpm", "1,000 rpm", "1,500 rpm", "3,000 rpm"],
      c: 2,
      e: "Ns = 120f/P = 120 × 50 / 4 = 1,500 rpm. Actual induction-motor rotor speed under load is lower due to slip."
    },
    {
      q: "Which statement best describes a safety instrumented function?",
      a: ["A decorative alarm display", "A defined safety function designed to achieve or maintain a safe state", "A normal trend chart", "A convenience-only operator shortcut"],
      c: 1,
      e: "A safety instrumented function detects a specified hazardous condition and initiates a defined action through an engineered safety-related system."
    },
    {
      q: "Why is configuration backup important in industrial automation?",
      a: ["It guarantees that equipment never fails", "It supports controlled recovery and restoration of trusted configurations", "It eliminates the need for access control", "It makes all network traffic safe"],
      c: 1,
      e: "Backups support recovery after failure or unauthorized change. They should be protected, tested and managed through controlled procedures."
    }
  ];

  const $ = (selector) => document.querySelector(selector);

  const state = {
    activeUnit: null,
    examIndex: 0,
    answers: Array(questions.length).fill(null),
    examStarted: false,
    examSubmitted: false,
    completed: loadProgress()
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter(n => Number.isInteger(n) && n >= 0 && n < units.length) : [];
    } catch {
      return [];
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completed));
    } catch {
      showToast("Progress could not be saved in this browser.");
    }
  }

  function showToast(message) {
    const toast = $("#acs-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function updateProgress() {
    const count = state.completed.length;
    const percentage = Math.round((count / units.length) * 100);

    $("#unit-count").textContent = units.length;
    $("#progress-label").textContent = `${count} of ${units.length} units completed`;
    $("#progress-fill").style.width = `${percentage}%`;
    $("#sidebar-progress-value").textContent = `${percentage}%`;
  }

  function renderUnitNavigation() {
    const nav = $("#unit-navigation");
    nav.innerHTML = "";

    units.forEach((unit, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "unit-nav-btn";
      if (state.activeUnit === index) button.classList.add("active");
      if (state.completed.includes(index)) button.classList.add("completed");
      button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><span>${unit.title}</span>`;
      button.addEventListener("click", () => openUnit(index));
      nav.appendChild(button);
    });
  }

  function renderUnitList(filter = "") {
    const list = $("#unit-list");
    const query = filter.trim().toLowerCase();
    list.innerHTML = "";

    const filtered = units
      .map((unit, index) => ({ unit, index }))
      .filter(({ unit }) =>
        `${unit.title} ${unit.category} ${unit.intro}`.toLowerCase().includes(query)
      );

    if (!filtered.length) {
      list.innerHTML = `<div class="lesson-block"><h3>No matching units</h3><p>Try another engineering term or system name.</p></div>`;
      return;
    }

    filtered.forEach(({ unit, index }) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "unit-card";
      if (state.completed.includes(index)) card.classList.add("completed");
      card.innerHTML = `
        <span class="unit-index">UNIT ${String(index + 1).padStart(2, "0")} / ${unit.category}</span>
        ${state.completed.includes(index) ? '<span class="unit-status">✓</span>' : ""}
        <h3>${unit.title}</h3>
        <p>${unit.intro}</p>
      `;
      card.addEventListener("click", () => openUnit(index));
      list.appendChild(card);
    });
  }

  function block(title, content) {
    return `<section class="lesson-block"><h3>${title}</h3>${content}</section>`;
  }

  function renderLesson(unit) {
    const content = $("#lesson-content");
    content.innerHTML = [
      block("01 / Overview", `<p>${unit.overview}</p>`),
      block("02 / Engineering Theory", `<p>${unit.theory}</p>`),
      block("03 / Main Components", `<ul>${unit.components.map(item => `<li>${item}</li>`).join("")}</ul>`),
      block("04 / Operation & Control Sequence", `<p>${unit.operation}</p>`),
      block("05 / Engineering Considerations", `<p>${unit.engineering}</p>`),
      block("06 / Faults & Troubleshooting", `<p>${unit.faults}</p>`),
      block("07 / Safety & Operational Boundaries", `<p>${unit.safety}</p>`),
      block("08 / Engineering Case Study", `<p>${unit.case}</p>`),
      block("09 / Governing Equation", `<div class="lesson-equation">${unit.equation}</div>`),
      block("10 / Worked Engineering Example", `<p>${unit.example}</p>`),
      block("11 / System Flow & Functional Diagram", `<div class="lesson-callout">${unit.diagram}</div>`),
      block("12 / Technical References", `<ul>${unit.references.map(ref => `<li>${ref}</li>`).join("")}</ul>`)
    ].join("");
  }

  function openUnit(index) {
    if (index < 0 || index >= units.length) return;

    state.activeUnit = index;
    const unit = units[index];

    $("#unit-list").hidden = true;
    $("#lesson-view").hidden = false;
    $("#lesson-number").textContent = `UNIT ${String(index + 1).padStart(2, "0")} / ${units.length}`;
    $("#lesson-category").textContent = unit.category;
    $("#lesson-title").textContent = unit.title;
    $("#lesson-intro").textContent = unit.intro;

    renderLesson(unit);
    renderUnitNavigation();

    $("#previous-unit").disabled = index === 0;
    $("#previous-unit").style.opacity = index === 0 ? ".4" : "1";
    $("#next-unit").disabled = index === units.length - 1;
    $("#next-unit").style.opacity = index === units.length - 1 ? ".4" : "1";

    $("#complete-unit").textContent = state.completed.includes(index)
      ? "Completed ✓"
      : "Mark as Completed ✓";

    $("#complete-unit").classList.toggle("completed-button", state.completed.includes(index));

    $("#learning-units").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function closeUnit() {
    state.activeUnit = null;
    $("#lesson-view").hidden = true;
    $("#unit-list").hidden = false;
    renderUnitNavigation();
    renderUnitList($("#unit-search").value);
    $("#learning-units").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function markCompleted() {
    if (state.activeUnit === null) return;

    if (!state.completed.includes(state.activeUnit)) {
      state.completed.push(state.activeUnit);
      state.completed.sort((a, b) => a - b);
      saveProgress();
      updateProgress();
      showToast("Learning unit marked as completed.");
    } else {
      showToast("This unit is already completed.");
    }

    $("#complete-unit").textContent = "Completed ✓";
    renderUnitNavigation();
    renderUnitList($("#unit-search").value);
  }

  function setupDiagram() {
    const nodes = document.querySelectorAll(".diagram-node");

    function selectComponent(node) {
      const key = node.dataset.component;
      const item = components[key];
      if (!item) return;

      nodes.forEach(n => n.classList.toggle("selected", n === node));

      $("#component-icon").textContent = item.icon;
      $("#component-title").textContent = item.title;
      $("#component-description").textContent = item.description;
      $("#component-role").textContent = item.role;
      $("#component-input").textContent = item.input;
      $("#component-output").textContent = item.output;
      $("#component-note").textContent = item.note;
    }

    nodes.forEach(node => {
      node.addEventListener("click", () => selectComponent(node));
      node.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectComponent(node);
        }
      });
    });
  }

  function setupCalculator() {
    $("#calculate-control").addEventListener("click", () => {
      const sp = Number($("#calc-setpoint").value);
      const pv = Number($("#calc-process-value").value);
      const kp = Number($("#calc-gain").value);

      if (![sp, pv, kp].every(Number.isFinite) || kp < 0) {
        showToast("Enter valid numerical values. Gain must be zero or greater.");
        return;
      }

      const error = sp - pv;
      const output = kp * error;

      $("#calc-error-result").textContent = Number(error.toFixed(4)).toString();
      $("#calc-output-result").textContent = Number(output.toFixed(4)).toString();
    });
  }

  function openCase(caseId) {
    const item = cases[caseId];
    if (!item) return;

    $("#case-detail-title").textContent = item.title;
    $("#case-detail-content").innerHTML = item.content;
    $("#case-detail").hidden = false;
    $("#case-detail").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setupCases() {
    document.querySelectorAll(".case-open").forEach(button => {
      button.addEventListener("click", () => openCase(button.dataset.case));
    });

    $("#close-case").addEventListener("click", () => {
      $("#case-detail").hidden = true;
    });
  }

  function renderExamQuestion() {
    const question = questions[state.examIndex];
    const area = $("#exam-question-area");

    $("#exam-question-count").textContent =
      `QUESTION ${String(state.examIndex + 1).padStart(2, "0")} / ${questions.length}`;

    $("#exam-score-live").textContent =
      `Answered: ${state.answers.filter(answer => answer !== null).length}`;

    $("#exam-progress-fill").style.width =
      `${((state.examIndex + 1) / questions.length) * 100}%`;

    area.innerHTML = `
      <div class="exam-question">
        <h3>${state.examIndex + 1}. ${question.q}</h3>
        <div class="exam-options">
          ${question.a.map((option, index) => `
            <button type="button" class="exam-option ${state.answers[state.examIndex] === index ? "selected" : ""}" data-answer="${index}">
              <span class="option-letter">${String.fromCharCode(65 + index)}</span>
              <span>${option}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;

    area.querySelectorAll(".exam-option").forEach(button => {
      button.addEventListener("click", () => {
        if (state.examSubmitted) return;
        state.answers[state.examIndex] = Number(button.dataset.answer);
        renderExamQuestion();
      });
    });

    $("#exam-previous").disabled = state.examIndex === 0;
    $("#exam-previous").style.opacity = state.examIndex === 0 ? ".4" : "1";

    const isLast = state.examIndex === questions.length - 1;
    $("#exam-next").hidden = isLast;
    $("#submit-exam").hidden = !isLast;
  }

  function startExam() {
    state.examIndex = 0;
    state.answers = Array(questions.length).fill(null);
    state.examStarted = true;
    state.examSubmitted = false;

    $("#exam-overview").hidden = true;
    $("#exam-results").hidden = true;
    $("#exam-container").hidden = false;

    renderExamQuestion();
    $("#assessment").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function submitExam() {
    const unanswered = state.answers.filter(answer => answer === null).length;

    if (unanswered > 0) {
      const proceed = window.confirm(
        `You have ${unanswered} unanswered question(s). Submit anyway?`
      );
      if (!proceed) return;
    }

    state.examSubmitted = true;

    const correct = questions.reduce((score, question, index) => {
      return score + (state.answers[index] === question.c ? 1 : 0);
    }, 0);

    const percentage = Math.round((correct / questions.length) * 100);
    const passed = percentage >= 70;

    $("#exam-container").hidden = true;
    $("#exam-results").hidden = false;

    const result = $("#exam-results");
    result.innerHTML = `
      <span class="section-index">ASSESSMENT RESULT</span>
      <h3>${passed ? "Assessment Passed" : "Further Study Recommended"}</h3>
      <div class="result-score">${percentage}%</div>
      <p>${correct} correct out of ${questions.length} questions.</p>
      <p>${questions.length - correct} incorrect or unanswered. Required pass mark: 70%.</p>
      <div class="exam-review">
        ${questions.map((question, index) => {
          const isCorrect = state.answers[index] === question.c;
          const selected = state.answers[index] === null
            ? "Not answered"
            : `${String.fromCharCode(65 + state.answers[index])}. ${question.a[state.answers[index]]}`;
          const correctAnswer = `${String.fromCharCode(65 + question.c)}. ${question.a[question.c]}`;

          return `
            <div class="review-item ${isCorrect ? "correct" : "incorrect"}">
              <strong>${index + 1}. ${question.q}</strong>
              <p>Your answer: ${selected}</p>
              <p>Correct answer: ${correctAnswer}</p>
              <p>Explanation: ${question.e}</p>
            </div>
          `;
        }).join("")}
      </div>
      <button type="button" class="primary-btn" id="retake-exam" style="margin-top:20px">Retake Assessment ↻</button>
    `;

    $("#retake-exam").addEventListener("click", startExam);
    result.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setupExam() {
    $("#start-exam").addEventListener("click", startExam);

    $("#exam-previous").addEventListener("click", () => {
      if (state.examIndex > 0) {
        state.examIndex--;
        renderExamQuestion();
      }
    });

    $("#exam-next").addEventListener("click", () => {
      if (state.examIndex < questions.length - 1) {
        state.examIndex++;
        renderExamQuestion();
      }
    });

    $("#submit-exam").addEventListener("click", submitExam);
  }

  function setupNavigation() {
    $("#start-learning-btn").addEventListener("click", () => {
      $("#learning-units").scrollIntoView({ behavior: "smooth" });
    });

    $("#open-visual-lab-btn").addEventListener("click", () => {
      $("#visual-lab").scrollIntoView({ behavior: "smooth" });
    });

    $("#back-to-units").addEventListener("click", closeUnit);
    $("#complete-unit").addEventListener("click", markCompleted);

    $("#previous-unit").addEventListener("click", () => {
      if (state.activeUnit > 0) openUnit(state.activeUnit - 1);
    });

    $("#next-unit").addEventListener("click", () => {
      if (state.activeUnit < units.length - 1) openUnit(state.activeUnit + 1);
    });

    $("#unit-search").addEventListener("input", event => {
      if (state.activeUnit !== null) closeUnit();
      renderUnitList(event.target.value);
    });
  }

  function init() {
    renderUnitNavigation();
    renderUnitList();
    updateProgress();
    setupDiagram();
    setupCalculator();
    setupCases();
    setupExam();
    setupNavigation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();