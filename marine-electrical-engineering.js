
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* =========================================================
     01. ACADEMIC UNIT DATABASE
     Each unit is an independent lesson with 12 sections.
  ========================================================= */

  const units = [
    {
      title: "Electrical Engineering Foundations",
      kicker: "ELECTRICAL SCIENCE / FUNDAMENTALS",
      summary: "Voltage, current, resistance, power, energy and the electrical quantities used throughout shipboard installations.",
      overview: "Marine electrical engineering applies electrical science to the generation, conversion, distribution and safe use of electrical energy aboard ships. A vessel's electrical network supplies propulsion auxiliaries, pumps, compressors, navigation equipment, lighting, automation, accommodation and emergency services. Sound engineering begins by understanding the quantities used to describe electrical circuits and by distinguishing ideal models from real installations.",
      theory: [
        "Electric charge is measured in coulombs (C). Electric current is the rate of charge flow: I = dQ/dt, measured in amperes (A). Conventional current direction is defined from positive to negative potential, although electron drift in metallic conductors is opposite.",
        "Voltage is the electric potential difference between two points, measured in volts (V). Resistance opposes current flow and is measured in ohms (Ω). In a simple resistive DC circuit, Ohm's law is V = IR.",
        "Electrical power is the rate of energy transfer. In a DC resistive circuit P = VI = I²R = V²/R. Electrical energy is the time integral of power and may be expressed in joules (J) or kilowatt-hours (kWh).",
        "A real electrical installation also has conductor resistance, insulation leakage, inductance, capacitance, temperature dependence and transient behaviour. Simple circuit laws must be applied with the correct model."
      ],
      components: [
        ["Source", "A generator, battery or shore connection establishes the electrical supply and its operating characteristics."],
        ["Conductor", "A cable or busbar carries current. Its cross-section, material, installation method, temperature and protection determine its permissible loading."],
        ["Load", "A motor, heater, lamp or electronic device converts electrical energy into mechanical, thermal, light or other useful forms."],
        ["Protection", "Fuses, circuit breakers and protective devices interrupt abnormal current or isolate faults within their designed operating limits."]
      ],
      operation: "A complete circuit provides a closed conductive path from a source, through the load and back to the source. The source establishes a potential difference; the connected load determines current according to its electrical characteristics. Opening the circuit interrupts normal current, while a fault may create an unintended low-impedance path.",
      engineering: [
        "Always identify whether a stated voltage is phase voltage, line voltage, DC voltage, nominal voltage or a measured instantaneous value.",
        "Power calculations must distinguish active power (kW), reactive power (kvar) and apparent power (kVA) in AC systems.",
        "Cable selection requires more than a current calculation: installation method, ambient temperature, grouping, voltage drop, short-circuit withstand and protection coordination matter.",
        "Use consistent SI units and record the operating assumptions behind every calculation."
      ],
      faults: [
        ["Open circuit", "An interrupted conductor or connection prevents normal current flow. Verify the circuit state and isolate safely before continuity testing."],
        ["Short circuit", "An unintended low-impedance connection can produce very high fault current. Protective devices and fault withstand are essential."],
        ["Insulation deterioration", "Moisture, heat, vibration, contamination and ageing can reduce insulation resistance and create leakage paths."],
        ["Overload", "A load draws current above its permitted operating condition for a sustained period, causing excessive heating."]
      ],
      safety: "Treat conductors as energised until isolation, lockout/tagout and approved proving-dead procedures have established a safe condition. Use correctly rated test instruments and suitable PPE. Never assume that an apparently inactive circuit is isolated.",
      caseStudy: "A 24 V DC control circuit repeatedly loses its indication. The lamp is not necessarily the cause. Check the supply voltage under load, terminal integrity, fuse condition, return path and voltage drop across connections. A high-resistance connection can produce normal no-load voltage but collapse when current flows.",
      equation: "V = I R",
      variables: [["V", "Potential difference (V)"], ["I", "Current (A)"], ["R", "Resistance (Ω)"]],
      example: "A resistive test load has a resistance of 12 Ω and is connected to a 24 V DC source. Current is I = V/R = 24/12 = 2 A. Power is P = VI = 24 × 2 = 48 W. This assumes a constant resistive load and ignores source and cable losses.",
      diagram: "basic",
      references: [
        ["IEC Electropedia", "International Electrotechnical Vocabulary and electrical terminology.", "https://www.electropedia.org/"],
        ["Electrical Installation Guide", "Schneider Electric technical reference for electrical installation principles and protection.", "https://www.electrical-installation.org/"],
        ["OpenStax University Physics", "Open educational physics reference covering electric charge, current, voltage and circuits.", "https://openstax.org/details/books/university-physics-volume-2"]
      ]
    },
    {
      title: "DC Circuits & Network Analysis",
      kicker: "CIRCUIT THEORY / KIRCHHOFF'S LAWS",
      summary: "Series and parallel networks, Kirchhoff's laws, equivalent resistance, voltage division and circuit analysis.",
      overview: "DC network analysis provides the tools needed to understand battery circuits, control circuits, emergency supplies, instrumentation and many electronic subsystems. The analysis begins with ideal circuit elements and conservation laws, then considers the practical effects of internal resistance, wiring and connection quality.",
      theory: [
        "In a series circuit, the same current flows through every element. Total resistance is the sum of individual resistances: RT = R1 + R2 + … . Voltage divides in proportion to resistance for ideal series resistors.",
        "In a parallel network, each branch has the same voltage. Total current is the sum of branch currents, and equivalent resistance satisfies 1/RT = 1/R1 + 1/R2 + … .",
        "Kirchhoff's Current Law (KCL) states that the algebraic sum of currents at a node is zero. It follows from conservation of electric charge.",
        "Kirchhoff's Voltage Law (KVL) states that the algebraic sum of voltage rises and drops around a closed loop is zero. It follows from energy conservation in the circuit model."
      ],
      components: [
        ["Resistors", "Dissipate electrical energy as heat and establish current or voltage relationships."],
        ["DC source", "A battery or rectified supply provides electromotive force and may have internal resistance."],
        ["Switches and contacts", "Open or close circuit paths. Contact resistance and mechanical condition affect reliability."],
        ["Meters", "A voltmeter is connected in parallel and an ammeter in series in conventional measurement arrangements; instrument ratings and connection safety are essential."]
      ],
      operation: "Network analysis selects nodes and loops, assigns reference directions and polarities, and writes KCL and KVL equations. Solving the simultaneous equations gives branch currents and node voltages. A negative calculated value means the actual direction is opposite to the assumed reference.",
      engineering: [
        "A voltage drop across a cable or contact is evidence of resistance under load. Measure safely and compare with the expected circuit behaviour.",
        "Battery circuits require consideration of internal resistance, state of charge, temperature and discharge current.",
        "Parallel supply arrangements must be designed to prevent unintended circulating current or unsafe backfeed.",
        "A schematic is a logical representation; confirm actual terminal numbers and wiring against the approved drawing."
      ],
      faults: [
        ["Loose terminal", "Creates local resistance and heating. Inspect only after safe isolation and follow approved torque specifications."],
        ["Incorrect polarity", "Can damage DC equipment or cause protective devices to operate."],
        ["Unexpected branch current", "May indicate a shorted component, insulation leakage or an incorrect connection."],
        ["Measurement error", "Wrong meter range, damaged leads or an incorrect connection can produce misleading or dangerous readings."]
      ],
      safety: "Never connect an ammeter directly across a voltage source. Confirm the instrument's category, rating, lead condition and selected function before measurement. Battery banks can deliver extremely high fault currents even at relatively low voltage.",
      caseStudy: "A parallel DC control circuit has two branches. One branch operates normally; the other has a reduced voltage at its load. A voltage-drop test across the supply path under load can reveal a resistive terminal or damaged conductor more effectively than an unloaded continuity check.",
      equation: "1 / RT = 1 / R1 + 1 / R2",
      variables: [["RT", "Equivalent resistance (Ω)"], ["R1, R2", "Parallel branch resistances (Ω)"]],
      example: "Two resistors of 6 Ω and 3 Ω are connected in parallel. 1/RT = 1/6 + 1/3 = 1/2, therefore RT = 2 Ω. With a 12 V source, total current is 12/2 = 6 A.",
      diagram: "dc",
      references: [
        ["OpenStax — DC Circuits", "Circuit elements, Kirchhoff's laws and DC network analysis.", "https://openstax.org/details/books/university-physics-volume-2"],
        ["All About Circuits", "Educational reference for DC circuit analysis and electrical fundamentals.", "https://www.allaboutcircuits.com/textbook/"],
        ["IEC Electropedia", "Standardised electrical terminology.", "https://www.electropedia.org/"]
      ]
    },
    {
      title: "AC Fundamentals & Waveforms",
      kicker: "ALTERNATING CURRENT / SINUSOIDAL SYSTEMS",
      summary: "Frequency, period, peak and RMS values, phase angle, impedance and AC waveform interpretation.",
      overview: "Shipboard AC systems supply most large electrical consumers. Alternating current changes magnitude and direction periodically. Understanding its waveform, frequency, phase and RMS value is essential for generator operation, motor performance, transformer design and power-quality assessment.",
      theory: [
        "A sinusoidal voltage can be represented as v(t) = Vm sin(ωt + φ), where Vm is peak value, ω is angular frequency in rad/s and φ is phase angle.",
        "Frequency f is measured in hertz (Hz), period T = 1/f in seconds, and angular frequency ω = 2πf in rad/s. Generator speed and pole count determine the generated frequency.",
        "For a pure sinusoidal waveform, RMS voltage is Vpeak/√2. RMS expresses the equivalent heating effect in a resistor and is the standard basis for many AC ratings.",
        "In AC circuits, resistance, inductive reactance and capacitive reactance combine as impedance. Current may lead or lag voltage depending on circuit characteristics."
      ],
      components: [
        ["AC source", "An alternator or inverter supplies a time-varying voltage."],
        ["Inductance", "Opposes changes in current and creates inductive reactance XL = 2πfL."],
        ["Capacitance", "Stores electric-field energy and creates capacitive reactance XC = 1/(2πfC)."],
        ["Impedance", "The combined opposition to AC current, expressed as a complex quantity and measured in ohms."]
      ],
      operation: "An AC source produces a periodic voltage. The load current depends on the applied voltage and total impedance. In an inductive load, current generally lags voltage; in a capacitive load, current generally leads. Phase difference affects power factor and the relationship between active, reactive and apparent power.",
      engineering: [
        "Confirm the system frequency before interpreting motor speed, transformer behaviour or equipment ratings.",
        "Do not confuse peak, peak-to-peak and RMS voltage. A nominal 440 V AC rating normally refers to RMS line voltage.",
        "Distorted waveforms contain harmonics; simple sinusoidal equations may not fully describe true power or heating.",
        "A frequency change affects inductive and capacitive reactance, motor speed and some equipment performance."
      ],
      faults: [
        ["Abnormal frequency", "May indicate generator speed or control problems, system overload or an unstable power source."],
        ["Waveform distortion", "May arise from nonlinear loads such as power converters and can cause heating or interference."],
        ["Incorrect phase sequence", "Can reverse the direction of three-phase motors if connected incorrectly."],
        ["Voltage imbalance", "Unequal phase voltages can cause motor current imbalance and additional heating."]
      ],
      safety: "AC systems can present lethal shock and arc-flash hazards. Use approved isolation, proving-dead methods, correctly rated instruments and the vessel's electrical safety procedures.",
      caseStudy: "A motor runs hotter after a supply change. A single voltage reading may not reveal the cause. Measure all line-to-line voltages, frequency, current balance and waveform quality using suitable instruments, then compare with the motor's rating and operating history.",
      equation: "Vrms = Vpeak / √2",
      variables: [["Vrms", "Root-mean-square voltage (V)"], ["Vpeak", "Peak sinusoidal voltage (V)"]],
      example: "A sinusoidal AC waveform has a peak value of 622 V. Its RMS value is 622/√2 ≈ 440 V. This conversion is valid for a pure sinusoid, not an arbitrary distorted waveform.",
      diagram: "wave",
      references: [
        ["OpenStax — Alternating Current Circuits", "AC voltage, current, impedance and phase relationships.", "https://openstax.org/details/books/university-physics-volume-2"],
        ["IEC Electropedia", "Definitions for AC quantities and electrical terminology.", "https://www.electropedia.org/"],
        ["Fluke Electrical Measurement Resources", "Practical electrical measurement and power-quality learning resources.", "https://www.fluke.com/en/learn"]
      ]
    },
    {
      title: "Three-Phase Power Systems",
      kicker: "POLYPHASE SYSTEMS / POWER CALCULATION",
      summary: "Three-phase voltage systems, star and delta connections, line and phase values, power and phase sequence.",
      overview: "Three-phase AC is the principal supply arrangement for many shipboard generators and large motors. Three sinusoidal phase quantities are displaced by 120 electrical degrees. This arrangement provides efficient power transmission and a naturally rotating magnetic field in three-phase machines.",
      theory: [
        "In a balanced three-phase system, the three phase voltages have equal magnitude and are separated by 120°. A balanced load draws equal phase currents with the expected phase relationships.",
        "For a star (wye) connection, line voltage is √3 times phase voltage and line current equals phase current. For a delta connection, line voltage equals phase voltage and line current is √3 times phase current for a balanced load.",
        "Balanced three-phase active power is P = √3 VL IL cosφ. Reactive power is Q = √3 VL IL sinφ and apparent power is S = √3 VL IL.",
        "Phase sequence describes the order in which phase voltages reach their positive peaks. Reversing two phases reverses the phase sequence and can reverse motor rotation."
      ],
      components: [
        ["Three-phase alternator", "Produces three phase voltages from a rotating magnetic field."],
        ["Busbars", "Provide common connection points for generators, feeders and consumers."],
        ["Star or delta windings", "Define the electrical connection of generators, transformers or loads."],
        ["Phase monitoring", "Relays and meters can detect phase loss, reversal, imbalance and abnormal voltage."]
      ],
      operation: "The generator supplies three phase-displaced voltages. Loads connected across the phases draw current according to their impedance. Balanced loading keeps phase currents similar; unbalanced loading creates unequal currents and may increase neutral current or machine heating depending on the system arrangement.",
      engineering: [
        "Use line values consistently in the balanced three-phase power equation.",
        "A system may be three-wire or four-wire; do not assume a neutral conductor exists or is available for load connection.",
        "Check phase sequence before connecting rotating machinery where direction matters.",
        "For unbalanced loads, calculate phase quantities individually rather than applying the balanced formula blindly."
      ],
      faults: [
        ["Single phasing", "Loss of one phase can cause severe motor current imbalance and overheating."],
        ["Phase reversal", "Incorrect phase order can reverse motor rotation and create operational hazards."],
        ["Voltage imbalance", "Even modest voltage imbalance can produce more significant current imbalance in induction motors."],
        ["Unequal loading", "Large single-phase consumers distributed unevenly can create imbalance."]
      ],
      safety: "Phase identification and sequence testing must use approved instruments and safe methods. Never swap live conductors or attempt to identify phases by trial operation of connected machinery.",
      caseStudy: "A three-phase pump motor rotates in the wrong direction after maintenance. Verify the supply phase sequence against the motor and system requirements, then isolate and correct the connection under the authorised procedure. Confirm the pump's permitted direction before operation.",
      equation: "P = √3 VL IL cosφ",
      variables: [["P", "Active power (W)"], ["VL", "Line voltage (V)"], ["IL", "Line current (A)"], ["cosφ", "Power factor"]],
      example: "A balanced 440 V three-phase load draws 50 A at PF 0.82. P = 1.732 × 440 × 50 × 0.82 ≈ 31,246 W, or 31.25 kW. This assumes sinusoidal balanced conditions.",
      diagram: "threephase",
      references: [
        ["Electrical Installation Guide", "Three-phase systems and practical electrical installation concepts.", "https://www.electrical-installation.org/"],
        ["IEC Electropedia", "Three-phase system definitions and terminology.", "https://www.electropedia.org/"],
        ["OpenStax University Physics", "AC circuits and three-phase principles background.", "https://openstax.org/details/books/university-physics-volume-2"]
      ]
    },
    {
      title: "Electrical Power, Energy & Power Factor",
      kicker: "POWER ENGINEERING / LOAD MANAGEMENT",
      summary: "Active, reactive and apparent power, power factor, energy consumption and load management.",
      overview: "A ship's electrical plant must supply both useful active power and the reactive power associated with magnetic and electric fields in AC equipment. Generator loading, voltage regulation, losses and capacity planning depend on understanding these quantities.",
      theory: [
        "Active power P (kW) performs useful work or is converted into heat. Reactive power Q (kvar) oscillates between the source and reactive elements. Apparent power S (kVA) is the product of RMS voltage and RMS current in the single-phase case.",
        "For sinusoidal conditions, S² = P² + Q² and power factor PF = P/S = cosφ. Low power factor means more current is required for the same active power.",
        "Power factor correction commonly uses capacitors or controlled compensation equipment to reduce the reactive power drawn from the source. The correct design must account for harmonics and system resonance.",
        "Energy consumption is the integral of active power over time. A 100 kW load operating for 5 hours consumes 500 kWh if its power remains constant."
      ],
      components: [
        ["Inductive consumers", "Motors and transformers require magnetising current and generally draw lagging reactive power."],
        ["Capacitor banks", "Supply leading reactive power and may improve power factor when correctly selected and controlled."],
        ["Power meters", "Measure or calculate kW, kvar, kVA, PF, frequency and energy."],
        ["Load management", "Coordinates generator loading and consumer demand to keep the electrical plant within operating limits."]
      ],
      operation: "A generator supplies voltage and current to connected loads. The current magnitude and phase depend on the load. Active and reactive components contribute to the generator's apparent loading, so a generator may reach its kVA or current limit before its kW rating is reached.",
      engineering: [
        "Do not compare generator capability using kW alone. Check kVA, current, power factor, temperature and manufacturer ratings.",
        "Power factor correction must not cause leading power factor beyond the generator or system's permitted capability.",
        "Nonlinear loads can distort current and voltage; true power factor may differ from displacement power factor.",
        "Load shedding priorities should protect essential consumers and follow the vessel's approved load-management design."
      ],
      faults: [
        ["Low power factor", "Can increase current and losses for a given active power output."],
        ["Capacitor failure", "May cause loss of compensation, imbalance or protective operation."],
        ["Harmonic resonance", "Incorrect compensation design may amplify harmonic voltages or currents."],
        ["Overloaded generator", "May result from excessive kW, kvar, current or an unsuitable load distribution."]
      ],
      safety: "Capacitor banks can retain dangerous charge after disconnection. Follow the specified discharge time and proving-dead procedure. Never assume a disconnected capacitor is safe to touch.",
      caseStudy: "A ship's generator reaches its rated current while measured kW remains below the nominal rating. Examine power factor, reactive loading, phase imbalance and harmonic distortion. The apparent loading may explain the current limit.",
      equation: "S² = P² + Q²",
      variables: [["S", "Apparent power (kVA)"], ["P", "Active power (kW)"], ["Q", "Reactive power (kvar)"]],
      example: "A load consumes 80 kW at PF 0.8. S = P/PF = 80/0.8 = 100 kVA. Q = √(100² − 80²) = 60 kvar. This is the sinusoidal power triangle model.",
      diagram: "powertriangle",
      references: [
        ["Electrical Installation Guide — Power Factor", "Power factor, reactive energy and compensation concepts.", "https://www.electrical-installation.org/"],
        ["IEEE 1459", "Definitions for electric power quantities under sinusoidal and nonsinusoidal conditions.", "https://standards.ieee.org/"],
        ["IEC Electropedia", "Power engineering terminology.", "https://www.electropedia.org/"]
      ]
    },
    {
      title: "Electromagnetism & Magnetic Circuits",
      kicker: "ELECTROMAGNETIC PRINCIPLES / FIELD THEORY",
      summary: "Magnetic flux, flux density, permeability, electromagnetic induction and force on current-carrying conductors.",
      overview: "Electromagnetism explains how generators produce voltage, motors develop torque, transformers transfer energy and relays operate. Magnetic fields and changing flux are central to nearly every major electrical machine aboard a ship.",
      theory: [
        "Magnetic flux Φ is measured in webers (Wb), while magnetic flux density B is measured in teslas (T). For a uniform field perpendicular to an area, B = Φ/A.",
        "Magnetic field strength H is measured in A/m. In a linear material B = μH, where μ is permeability. Real ferromagnetic materials exhibit nonlinear behaviour and saturation.",
        "Faraday's law states that induced electromotive force is related to the rate of change of magnetic flux linkage: e = −N dΦ/dt. The negative sign represents Lenz's law.",
        "A current-carrying conductor in a magnetic field experiences a force. This interaction is the basis of motor torque, while electromagnetic induction is the basis of generator action."
      ],
      components: [
        ["Magnetic core", "Provides a low-reluctance path for magnetic flux, commonly using laminated electrical steel in AC machines."],
        ["Windings", "Conductors arranged to establish or interact with magnetic fields."],
        ["Air gap", "A controlled non-magnetic gap in rotating machines that strongly influences magnetising current and machine performance."],
        ["Excitation system", "Provides field current in machines that require controlled magnetic excitation."]
      ],
      operation: "A changing magnetic flux linking a winding induces an electromotive force. In a generator, mechanical rotation produces changing flux linkage. In a motor, current in the stator creates a magnetic field that interacts with rotor currents or magnetic poles to produce torque.",
      engineering: [
        "Core saturation increases magnetising current and may cause heating and waveform distortion.",
        "Lamination reduces eddy-current losses in alternating magnetic fields.",
        "Insulation between winding turns and between winding and core is critical to machine reliability.",
        "Air-gap eccentricity can produce unbalanced magnetic pull, vibration and local heating."
      ],
      faults: [
        ["Winding short circuit", "Turn-to-turn insulation failure can create local circulating currents and rapid thermal damage."],
        ["Core overheating", "May be linked to saturation, damaged laminations, abnormal flux or cooling problems."],
        ["Excitation failure", "Can cause abnormal voltage or torque behaviour depending on the machine."],
        ["Magnetic imbalance", "Mechanical eccentricity or winding faults may create abnormal vibration and noise."]
      ],
      safety: "Induced voltage may remain present in windings or conductors due to adjacent energised equipment or stored magnetic energy. Isolation and testing must follow approved procedures.",
      caseStudy: "An alternator winding temperature rises despite apparently normal load. Investigate cooling airflow, current balance, excitation, insulation condition, core condition and temperature-sensor reliability before assigning a root cause.",
      equation: "e = −N (dΦ/dt)",
      variables: [["e", "Induced electromotive force (V)"], ["N", "Number of turns"], ["Φ", "Magnetic flux (Wb)"], ["t", "Time (s)"]],
      example: "A 200-turn coil experiences a flux change of 0.015 Wb in 0.05 s. The average induced emf magnitude is NΔΦ/Δt = 200 × 0.015/0.05 = 60 V.",
      diagram: "magnetic",
      references: [
        ["OpenStax University Physics", "Magnetism, Faraday's law and electromagnetic induction.", "https://openstax.org/details/books/university-physics-volume-2"],
        ["IEC Electropedia", "Electromagnetic and electrical machine terminology.", "https://www.electropedia.org/"],
        ["MIT OpenCourseWare", "Electrical engineering and electromagnetics learning materials.", "https://ocw.mit.edu/"]
      ]
    },
    {
      title: "Marine Generators & Alternators",
      kicker: "SHIPBOARD GENERATION / ALTERNATOR DESIGN",
      summary: "Alternator construction, synchronous speed, excitation, voltage generation and generator operating characteristics.",
      overview: "Marine generators convert mechanical power from diesel engines or other prime movers into electrical power. Their reliability is fundamental to propulsion auxiliaries, safety services, navigation, accommodation and operational continuity. Generator analysis must consider both the electrical machine and the prime mover that drives it.",
      theory: [
        "A synchronous generator produces AC through the relative motion of a magnetic field and stator windings. The rotor carries the field system in many conventional alternator designs, while the stator carries the armature winding.",
        "Synchronous speed is Ns = 120f/P, where f is electrical frequency in hertz and P is the number of poles. Speed control of the prime mover is therefore directly related to frequency.",
        "Generated voltage depends on magnetic flux, rotational speed, winding turns and winding arrangement. Excitation control changes field current and is used by the automatic voltage regulator (AVR) to regulate terminal voltage.",
        "Generator ratings include kW, kVA, voltage, current, frequency, power factor, temperature rise and duty. These ratings are not interchangeable."
      ],
      components: [
        ["Stator core and windings", "Provide the stationary magnetic circuit and AC output windings."],
        ["Rotor field system", "Produces the rotating magnetic field, supplied by an excitation arrangement."],
        ["AVR", "Adjusts excitation to regulate terminal voltage under changing load conditions."],
        ["Prime mover and governor", "The prime mover supplies mechanical power; its governor controls speed and therefore influences frequency."]
      ],
      operation: "The prime mover rotates the generator shaft. The rotor magnetic field sweeps past stator conductors and induces three-phase voltage. The AVR controls excitation to maintain voltage, while the governor regulates speed and frequency as load changes.",
      engineering: [
        "A sudden increase in active load tends to affect speed and frequency; a change in reactive load tends to affect voltage and excitation demand.",
        "Cooling, lubrication, bearing condition, alignment and vibration are as important as electrical measurements.",
        "Generator performance must be evaluated against manufacturer data and the actual operating power factor.",
        "Parallel operation requires synchronising conditions and suitable load-sharing control."
      ],
      faults: [
        ["Low terminal voltage", "Possible causes include low excitation, AVR problems, sensing faults, overload or winding issues."],
        ["Frequency deviation", "May result from prime-mover speed control, load changes or governor faults."],
        ["Overheating", "May arise from overload, cooling restriction, unbalanced current, harmonics or insulation deterioration."],
        ["Abnormal vibration", "Could involve bearings, alignment, rotor balance, coupling or electromagnetic forces."]
      ],
      safety: "Generator terminals and associated switchgear remain hazardous even when the prime mover is stopped if alternative sources, backfeed or induced voltages are possible. Confirm all sources and isolation boundaries.",
      caseStudy: "A generator shows normal frequency but low voltage after a load change. Check the AVR response, excitation circuit, sensing connections, reactive load and generator terminal measurements. Frequency alone does not prove that the generator is healthy.",
      equation: "Ns = 120 f / P",
      variables: [["Ns", "Synchronous speed (rpm)"], ["f", "Electrical frequency (Hz)"], ["P", "Number of poles"]],
      example: "A four-pole alternator supplies 60 Hz. Ns = 120 × 60 / 4 = 1800 rpm. At 50 Hz, the same four-pole machine has a synchronous speed of 1500 rpm.",
      diagram: "generator",
      references: [
        ["IEEE Standards Association", "Standards and technical publications relevant to rotating electrical machinery.", "https://standards.ieee.org/"],
        ["IEC 60034 Series", "Rotating electrical machines — rating, performance and testing standards.", "https://webstore.iec.ch/"],
        ["Wärtsilä Encyclopedia", "Marine power generation and machinery reference.", "https://www.wartsila.com/encyclopedia"]
      ]
    },
    {
      title: "Generator Synchronisation & Load Sharing",
      kicker: "PARALLEL GENERATION / POWER MANAGEMENT",
      summary: "Synchronising voltage, frequency, phase sequence and phase angle, plus active and reactive load sharing.",
      overview: "Ships commonly operate multiple generators in parallel to meet demand, maintain reserve capacity and improve operational flexibility. Synchronisation connects an incoming generator to an energised busbar only when the required electrical conditions are satisfied. Load sharing then coordinates active and reactive power between machines.",
      theory: [
        "Before closing a generator breaker onto a live bus, voltage magnitude, frequency, phase sequence and phase angle must satisfy the system's permitted synchronising limits.",
        "A synchroscope indicates the relative phase movement between the incoming generator and busbar. Automatic synchronisers may control speed and closing commands, but their operation still depends on correct configuration and protection.",
        "Active power sharing is primarily associated with prime-mover torque and governor control. Reactive power sharing is associated with excitation and AVR characteristics.",
        "Droop characteristics allow parallel generators to share load stably. Incorrect droop settings or control interactions can produce unequal loading or circulating reactive current."
      ],
      components: [
        ["Synchronising relay or system", "Checks electrical conditions and supervises breaker closing permission."],
        ["Synchroscope or synchronising lamps", "Provide an indication of phase relationship and relative frequency."],
        ["Governor", "Controls prime-mover input and influences active load sharing."],
        ["AVR and excitation", "Control voltage and influence reactive load sharing."]
      ],
      operation: "The incoming generator is brought to the correct speed and voltage. Phase sequence is confirmed, frequency and phase angle are matched, and the breaker is closed within permitted limits. Once connected, governor and excitation controls share active and reactive load.",
      engineering: [
        "Never bypass synchronising interlocks or close onto a live bus by guesswork.",
        "Check the synchronising system's measurement circuits, phase sequence and breaker closing time.",
        "A generator can share kW acceptably but share kvar poorly; monitor both active and reactive loading.",
        "Load-sharing stability depends on compatible control settings and the manufacturer's commissioning requirements."
      ],
      faults: [
        ["Out-of-phase closing", "Can produce severe electrical and mechanical transients."],
        ["Circulating reactive current", "May result from voltage or excitation mismatch between paralleled machines."],
        ["Unequal kW sharing", "May indicate governor, droop, fuel-system or load-sharing control problems."],
        ["Unstable load oscillation", "May arise from control tuning, communication faults or incompatible machine responses."]
      ],
      safety: "Synchronising and paralleling are high-consequence operations. Use the approved power-management system and vessel procedures. Do not defeat permissives or protection to achieve a connection.",
      caseStudy: "Two paralleled generators show acceptable kW sharing but one carries significantly higher kvar. Investigate voltage setpoints, AVR droop, sensing accuracy and reactive load-sharing circuits rather than changing governor settings.",
      equation: "Δf = fincoming − fbus",
      variables: [["Δf", "Frequency difference (Hz)"], ["fincoming", "Incoming generator frequency (Hz)"], ["fbus", "Busbar frequency (Hz)"]],
      example: "An incoming generator runs at 50.10 Hz while the busbar is at 50.00 Hz. Δf = +0.10 Hz. This indicates the incoming machine is slightly faster, but frequency match alone does not establish safe synchronising conditions.",
      diagram: "sync",
      references: [
        ["IEEE Standards Association", "Power-system synchronisation and generator operation standards.", "https://standards.ieee.org/"],
        ["IEC 60034 Series", "Rotating electrical machines and performance requirements.", "https://webstore.iec.ch/"],
        ["Wärtsilä Encyclopedia", "Marine power generation and power-management concepts.", "https://www.wartsila.com/encyclopedia"]
      ]
    },
    {
      title: "Main Switchboards & Busbar Distribution",
      kicker: "POWER DISTRIBUTION / SWITCHBOARD ARCHITECTURE",
      summary: "Main switchboards, busbars, feeder arrangements, sectionalising, distribution boards and load supply.",
      overview: "The main switchboard is the central distribution point in many shipboard electrical systems. It connects generator sources to feeders and downstream distribution boards while providing switching, measurement, control and protection. Its architecture influences continuity of supply, fault containment and maintenance flexibility.",
      theory: [
        "A busbar is a low-impedance conductor assembly that forms a common electrical node for multiple incoming and outgoing circuits.",
        "A switchboard may be divided into sections with bus-tie or bus-section breakers. This allows parts of the system to be isolated or reconfigured, subject to the vessel's approved design.",
        "Feeder circuits distribute power to motors, transformers, distribution boards and other consumers. Each feeder requires suitable switching and protection.",
        "Short-circuit withstand, insulation coordination, clearances, temperature rise and enclosure protection are essential design considerations."
      ],
      components: [
        ["Main busbars", "Carry and distribute generator output and feeder current."],
        ["Incoming generator breakers", "Connect generator sources to the main busbar and provide switching and protective functions."],
        ["Bus-tie breaker", "Connects bus sections where the system architecture permits."],
        ["Outgoing feeders", "Supply downstream consumers and distribution panels."],
        ["Metering and indication", "Display voltage, current, frequency, power and breaker status."]
      ],
      operation: "Generators feed the busbar through incoming breakers. Power flows through outgoing feeders to consumers. Protective relays and circuit breakers isolate faults according to the designed protection scheme, while bus sectioning can limit the area affected by a fault.",
      engineering: [
        "Study the actual single-line diagram before analysing a switchboard fault or operating configuration.",
        "Busbar ratings must consider continuous current, temperature rise and short-circuit withstand.",
        "A bus-tie arrangement does not automatically mean parallel operation is permitted; operating modes depend on the design and protection philosophy.",
        "Switchboard maintenance requires isolation of all possible sources, including backfeed and auxiliary supplies."
      ],
      faults: [
        ["Busbar fault", "Can produce very high fault current and requires rapid selective protection."],
        ["Breaker failure", "May prevent fault clearance and require backup protection."],
        ["Hot connection", "May indicate loose joints, corrosion, overload or poor contact pressure."],
        ["Insulation tracking", "Contamination and moisture may create conductive paths across insulation surfaces."]
      ],
      safety: "Switchboards present shock and arc-flash hazards. Use authorised personnel, approved switching procedures, access controls and appropriate PPE. Do not open live compartments outside the permitted work process.",
      caseStudy: "A feeder breaker trips repeatedly while other feeders remain healthy. Compare its fault indication and load history with the feeder drawing, downstream equipment and protection settings. Repeated resetting without fault investigation can worsen damage.",
      equation: "I = P / (√3 VL PF)",
      variables: [["I", "Line current (A)"], ["P", "Active power (W)"], ["VL", "Line voltage (V)"], ["PF", "Power factor"]],
      example: "A balanced 60 kW load at 440 V and PF 0.85 draws I = 60,000/(1.732 × 440 × 0.85) ≈ 92.6 A. Select switchgear using design current, derating, fault level and applicable requirements, not this value alone.",
      diagram: "switchboard",
      references: [
        ["IEC 60092 Series", "Electrical installations in ships — design and installation standards.", "https://webstore.iec.ch/"],
        ["IEC 61439 Series", "Low-voltage switchgear and controlgear assemblies.", "https://webstore.iec.ch/"],
        ["DNV Rules and Standards", "Classification rules and technical requirements for ships.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Transformers & Marine Power Conversion",
      kicker: "MAGNETIC ENERGY TRANSFER / VOLTAGE CONVERSION",
      summary: "Transformer principles, turns ratio, losses, cooling, insulation and shipboard applications.",
      overview: "Transformers transfer AC energy between circuits through electromagnetic induction. They change voltage and current levels while providing electrical separation where designed to do so. Shipboard transformers supply distribution systems, lighting, control equipment and specialist consumers.",
      theory: [
        "An alternating current in the primary winding creates changing magnetic flux in the core. This flux links the secondary winding and induces a voltage according to Faraday's law.",
        "For an ideal transformer, Vp/Vs = Np/Ns and Ip/Is = Ns/Np. The voltage ratio follows the turns ratio, while current changes inversely.",
        "Real transformers have winding resistance, leakage flux, core losses and finite magnetising current. Efficiency is output power divided by input power.",
        "Core losses include hysteresis and eddy-current losses. Winding losses are primarily resistive I²R losses and rise with current and temperature."
      ],
      components: [
        ["Primary winding", "Receives AC electrical energy from the source."],
        ["Secondary winding", "Delivers transformed voltage to the connected load."],
        ["Magnetic core", "Provides the flux path and is commonly laminated to reduce eddy-current losses."],
        ["Insulation system", "Separates windings and live parts from each other and earth."],
        ["Cooling arrangement", "Removes heat through air, oil or another specified cooling method."]
      ],
      operation: "The primary AC supply establishes alternating magnetic flux in the core. The changing flux induces voltage in both windings. When a load is connected to the secondary, current flows and the primary draws additional current to transfer the required power.",
      engineering: [
        "Transformer rating is commonly expressed in kVA because heating is related to voltage and current, not only active power.",
        "Frequency and voltage must remain within the transformer's design limits to avoid excessive flux and core saturation.",
        "Insulation condition, winding temperature, cooling, terminal tightness and unusual noise should be monitored.",
        "Parallel transformer operation requires compatible voltage ratio, polarity, phase displacement, impedance and other design conditions."
      ],
      faults: [
        ["Winding insulation failure", "Can cause earth faults or turn-to-turn faults."],
        ["Overheating", "May result from overload, cooling failure, harmonics or poor connections."],
        ["Abnormal noise", "Can indicate core vibration, loose laminations or mechanical issues."],
        ["Incorrect ratio or polarity", "Can create voltage mismatch or unsafe parallel operation."]
      ],
      safety: "Transformer windings can retain induced voltages from adjacent energised circuits. Isolate all possible sources and follow approved discharge, testing and earthing procedures.",
      caseStudy: "A lighting transformer secondary voltage is below expected value under load. Measure primary voltage and frequency, verify the tap position and load current, inspect connections and compare voltage regulation with the manufacturer's data.",
      equation: "Vs / Vp = Ns / Np",
      variables: [["Vs", "Secondary voltage (V)"], ["Vp", "Primary voltage (V)"], ["Ns", "Secondary turns"], ["Np", "Primary turns"]],
      example: "A transformer has 1000 primary turns and 250 secondary turns. With 440 V primary voltage, ideal secondary voltage is 440 × 250/1000 = 110 V. Actual output varies with loading and transformer regulation.",
      diagram: "transformer",
      references: [
        ["IEC 60076 Series", "Power transformers — rating, performance and testing.", "https://webstore.iec.ch/"],
        ["Electrical Installation Guide", "Transformer application and electrical distribution concepts.", "https://www.electrical-installation.org/"],
        ["IEEE Standards Association", "Transformer standards and technical publications.", "https://standards.ieee.org/"]
      ]
    },
    {
      title: "Circuit Breakers, Fuses & Protective Devices",
      kicker: "ELECTRICAL PROTECTION / FAULT INTERRUPTION",
      summary: "Overload and short-circuit protection, breaker mechanisms, trip characteristics and protective coordination.",
      overview: "Electrical protection limits the consequences of faults by detecting abnormal conditions and disconnecting the affected circuit. Protection must be sensitive enough to detect faults, selective enough to limit unnecessary disconnection and fast enough to protect equipment within its withstand capability.",
      theory: [
        "An overload is an overcurrent condition in a circuit that is otherwise electrically intact. A short circuit is a fault involving a low-impedance path that can produce very high current.",
        "A fuse interrupts current when its element melts under specified conditions. A circuit breaker uses a switching mechanism and trip unit to open a circuit and may be reset after investigation and safe clearance.",
        "Breaker characteristics describe how operating time varies with current. Thermal-magnetic, electronic and other trip units use different sensing and operating methods.",
        "Selectivity or discrimination aims to make the protective device nearest the fault operate first, while upstream devices provide backup where required."
      ],
      components: [
        ["Current sensor", "Measures current directly or through a current transformer."],
        ["Trip unit or relay", "Evaluates measured quantities against configured protection functions."],
        ["Operating mechanism", "Opens the breaker contacts when commanded by the trip system."],
        ["Arc-extinguishing system", "Controls and extinguishes the arc formed during interruption."],
        ["Auxiliary contacts", "Provide breaker status and control-system indications."]
      ],
      operation: "Under normal conditions the breaker carries load current. During an abnormal condition, its protection system detects the fault and initiates tripping. The contacts separate, an arc forms and the interrupting chamber extinguishes it. The breaker must have adequate rated breaking capacity for the prospective fault current.",
      engineering: [
        "Protection settings must be coordinated with cable ratings, equipment withstand, fault levels and downstream devices.",
        "A breaker frame rating is not the same as its trip setting or breaking capacity.",
        "Short-circuit calculations and coordination studies should use the actual network configuration and source data.",
        "Repeated tripping must be investigated; repeatedly resetting a protective device without understanding the fault is unsafe."
      ],
      faults: [
        ["Nuisance tripping", "May arise from incorrect settings, inrush, leakage, harmonics or genuine intermittent faults."],
        ["Failure to trip", "Can involve sensing, control power, trip coil, mechanism or wiring failure."],
        ["Contact overheating", "May result from wear, contamination, poor contact pressure or overload."],
        ["Insufficient breaking capacity", "A device may be unsuitable for the prospective fault level at its installation point."]
      ],
      safety: "Never bypass protection, wedge a breaker closed or increase a trip setting without an authorised engineering review. Arc-flash and short-circuit energy can be fatal.",
      caseStudy: "A motor feeder trips during starting but not at steady operation. Investigate motor starting current, acceleration time, overload relay characteristics, short-circuit protection settings and mechanical load. Do not simply raise the trip setting.",
      equation: "I²t = ∫ i²(t) dt",
      variables: [["I²t", "Current-squared time integral (A²s)"], ["i(t)", "Instantaneous current (A)"], ["t", "Time (s)"]],
      example: "For a simplified constant 100 A current lasting 2 s, I²t = 100² × 2 = 20,000 A²s. Real fuse and breaker performance uses manufacturer time-current and energy let-through data.",
      diagram: "protection",
      references: [
        ["IEC 60947 Series", "Low-voltage switchgear and controlgear requirements.", "https://webstore.iec.ch/"],
        ["IEC 60269 Series", "Low-voltage fuses and fuse-system standards.", "https://webstore.iec.ch/"],
        ["Electrical Installation Guide", "Protection, discrimination and circuit-breaker application.", "https://www.electrical-installation.org/"]
      ]
    },
    {
      title: "Earth Faults, Insulation Monitoring & Earthing",
      kicker: "INSULATION INTEGRITY / ELECTRICAL SAFETY",
      summary: "Insulation resistance, earth faults, system earthing arrangements, monitoring and fault location principles.",
      overview: "Shipboard electrical systems must manage insulation integrity and earth-fault risk. Depending on the distribution design, the first earth fault may produce an alarm rather than immediate disconnection, but it must never be ignored. A second fault can create a dangerous current path and major operational consequences.",
      theory: [
        "Insulation resistance is the resistance offered by insulating material to leakage current. It is measured in ohms, commonly megaohms (MΩ), using a suitable insulation resistance tester under the approved test conditions.",
        "An insulation monitoring device can continuously monitor the insulation condition of an unearthed or isolated distribution system relative to earth.",
        "Earthing and bonding arrangements provide defined protective paths and reference conditions. The correct arrangement depends on the vessel's system design, classification requirements and equipment.",
        "An earth fault is a connection between a live conductor and earth or an earthed structure. Fault current magnitude depends on system earthing, capacitance, impedance and fault location."
      ],
      components: [
        ["Insulation monitoring device", "Monitors insulation condition and provides an alarm when the measured condition reaches its configured threshold."],
        ["Protective bonding", "Connects exposed conductive parts according to the approved protective design."],
        ["Earth-fault indicator", "Helps identify the affected circuit or system section."],
        ["Insulation tester", "Applies a specified test voltage to assess insulation resistance when the circuit is correctly isolated and prepared."]
      ],
      operation: "The monitoring arrangement observes the relationship between live conductors and earth. When insulation deteriorates, leakage current or a change in measured insulation resistance can trigger an alarm. Maintenance personnel then identify the affected circuit using approved methods.",
      engineering: [
        "The acceptable insulation resistance depends on system voltage, equipment type, temperature, humidity, test voltage and applicable rules or manufacturer criteria.",
        "Disconnect sensitive electronic equipment, surge protection and control devices where required before insulation testing.",
        "A single earth fault in an unearthed system may not cause high current, but it reduces the safety margin and can lead to a second fault.",
        "Record trends and compare like-for-like measurements rather than interpreting one isolated reading."
      ],
      faults: [
        ["Moisture ingress", "Can reduce insulation resistance in motors, heaters, junction boxes and cable terminations."],
        ["Cable abrasion", "Vibration and mechanical damage can expose conductors or weaken insulation."],
        ["Contamination", "Oil, salt and conductive deposits can create leakage paths."],
        ["Intermittent earth fault", "May appear only with vibration, temperature change or moisture and requires systematic diagnosis."]
      ],
      safety: "Insulation testing involves applying a test voltage. Isolate equipment, discharge stored energy, follow manufacturer instructions and confirm that connected electronics can tolerate the test. Never disconnect protective bonding as a troubleshooting shortcut.",
      caseStudy: "An insulation monitor alarms intermittently during heavy weather. Possible causes include moisture, cable movement, damaged insulation or a loose connection. Identify the affected circuit with approved procedures and correlate alarms with equipment operation and environmental conditions.",
      equation: "Rins = Vtest / Ileak",
      variables: [["Rins", "Insulation resistance (Ω)"], ["Vtest", "Applied test voltage (V)"], ["Ileak", "Measured leakage current (A)"]],
      example: "A simplified insulation measurement applies 500 V and measures 50 μA leakage. R = 500/(50 × 10⁻⁶) = 10 MΩ. Actual acceptance criteria must come from applicable standards and equipment documentation.",
      diagram: "earth",
      references: [
        ["IEC 60092 Series", "Electrical installations in ships, including system and installation requirements.", "https://webstore.iec.ch/"],
        ["IEC 61557 Series", "Electrical safety in low-voltage distribution systems — testing, measuring and monitoring equipment.", "https://webstore.iec.ch/"],
        ["DNV Rules and Standards", "Classification requirements for ship electrical installations.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Electric Motors & Motor Starters",
      kicker: "ELECTRICAL MACHINES / MOTOR CONTROL",
      summary: "Motor principles, starting methods, torque-speed behaviour, overload protection and shipboard applications.",
      overview: "Electric motors convert electrical energy into mechanical output and operate pumps, fans, compressors, winches, steering auxiliaries and many other shipboard systems. Motor selection and operation depend on load torque, starting current, duty, environment, cooling and the characteristics of the electrical supply.",
      theory: [
        "A three-phase induction motor develops a rotating magnetic field in the stator. This field induces rotor currents, and the interaction between rotor current and magnetic field produces torque.",
        "Synchronous speed is Ns = 120f/P. The rotor of an induction motor runs below synchronous speed under motoring load; the difference is described by slip s = (Ns − Nr)/Ns.",
        "Starting current can be several times rated current. The actual value depends on motor design, supply impedance and starting method.",
        "Common starting methods include direct-on-line, star-delta, autotransformer and soft starter. Variable-frequency drives control motor speed by adjusting supply frequency and voltage according to the drive strategy."
      ],
      components: [
        ["Stator", "Contains the three-phase windings that create the rotating magnetic field."],
        ["Rotor", "Carries induced currents in an induction motor and develops electromagnetic torque."],
        ["Bearings and shaft", "Support rotation and transmit mechanical power to the driven equipment."],
        ["Starter and contactor", "Connect and disconnect the motor supply and may provide starting or control functions."],
        ["Overload protection", "Protects the motor against sustained overload according to the selected protection arrangement."]
      ],
      operation: "When the stator is energised by a three-phase supply, it produces a rotating magnetic field. Relative motion between the field and rotor induces rotor current. Electromagnetic interaction produces torque and the rotor accelerates toward synchronous speed.",
      engineering: [
        "Motor current must be assessed alongside load, voltage, frequency, power factor and temperature.",
        "Starting method selection depends on supply capacity, load inertia, starting torque, acceleration time and mechanical constraints.",
        "Motor protection should address overload, short circuit, phase loss, earth fault and thermal conditions as required by the design.",
        "VFD installations require attention to harmonics, cable length, motor insulation stress, cooling at low speed and electromagnetic compatibility."
      ],
      faults: [
        ["Bearing failure", "May produce vibration, noise, temperature rise and shaft misalignment."],
        ["Winding insulation fault", "Can result from heat, moisture, contamination, ageing or electrical stress."],
        ["Rotor or phase imbalance", "May cause abnormal current, torque pulsation and heating."],
        ["Mechanical overload", "A seized or overloaded driven machine can increase motor current and trip protection."]
      ],
      safety: "Motor circuits can restart automatically through remote or automatic control. Isolate the electrical supply and all mechanical or hydraulic energy sources before work. Confirm stored energy is discharged.",
      caseStudy: "A seawater pump motor draws elevated current and fails to reach normal speed. Check supply voltage and phase balance, starter condition, motor current, mechanical pump load, suction/discharge condition and bearing health before concluding that the motor is defective.",
      equation: "s = (Ns − Nr) / Ns",
      variables: [["s", "Slip (per unit or %)"], ["Ns", "Synchronous speed (rpm)"], ["Nr", "Rotor speed (rpm)"]],
      example: "A four-pole motor on 50 Hz has Ns = 1500 rpm. If rotor speed is 1470 rpm, slip = (1500 − 1470)/1500 = 0.02, or 2%.",
      diagram: "motor",
      references: [
        ["IEC 60034 Series", "Rotating electrical machines — ratings, performance and testing.", "https://webstore.iec.ch/"],
        ["IEEE Standards Association", "Motor and drive system technical standards.", "https://standards.ieee.org/"],
        ["Wärtsilä Encyclopedia", "Marine electrical machinery and motor applications.", "https://www.wartsila.com/encyclopedia"]
      ]
    },
    {
      title: "Variable-Frequency Drives & Power Electronics",
      kicker: "MOTOR SPEED CONTROL / CONVERTER SYSTEMS",
      summary: "Rectifiers, DC links, inverters, PWM, VFD control, harmonics and drive-system engineering.",
      overview: "Power electronics convert electrical power from one form to another and provide precise control of motor speed and torque. Variable-frequency drives are widely used where process demand varies, but they introduce additional electrical, thermal and electromagnetic considerations.",
      theory: [
        "A typical AC variable-frequency drive contains a rectifier, DC-link energy storage and an inverter. The rectifier converts AC to DC, the DC link smooths and stores energy, and the inverter synthesises variable-frequency AC.",
        "Pulse-width modulation controls the effective output voltage by switching semiconductor devices at high frequency. The motor responds to the fundamental component while harmonics and switching effects create additional losses and interference.",
        "For an induction motor, changing supply frequency changes synchronous speed. Voltage must be controlled appropriately to maintain suitable magnetic flux over the operating range.",
        "Drive efficiency, harmonic emissions, regeneration capability, cooling and motor insulation compatibility are important selection considerations."
      ],
      components: [
        ["Rectifier", "Converts the incoming AC supply to DC."],
        ["DC link", "Contains capacitors and sometimes inductors to stabilise the DC bus."],
        ["Inverter bridge", "Uses power semiconductor switches to create a controlled AC output."],
        ["Control unit", "Implements speed, torque, current and protective control functions."],
        ["Cooling system", "Removes heat from power semiconductors and associated components."]
      ],
      operation: "The drive rectifies the incoming supply, maintains a DC link and switches the inverter devices to create a controlled output waveform. The motor receives variable frequency and voltage, enabling controlled speed and torque.",
      engineering: [
        "Harmonic currents can increase losses and affect generators, transformers and other consumers.",
        "Long motor cables and fast switching edges can increase reflected-wave voltage stress at motor terminals.",
        "Low-speed operation may reduce motor shaft-fan cooling; thermal assessment is necessary.",
        "Regenerative braking can return energy to the DC link or supply only when the drive topology supports it."
      ],
      faults: [
        ["DC-link overvoltage", "Can result from regenerative energy, supply disturbances or control faults."],
        ["Drive overtemperature", "May arise from blocked cooling, high ambient temperature or overload."],
        ["Earth leakage or insulation fault", "Can be influenced by cable capacitance, motor condition and drive output characteristics."],
        ["Harmonic distortion", "May affect power quality and require a system-level mitigation assessment."]
      ],
      safety: "DC-link capacitors may remain charged after isolation. Observe the manufacturer's discharge time and verify the DC bus is at a safe level before access. Never rely only on a display indication.",
      caseStudy: "A fan drive trips on overtemperature after operation at low speed. Check cooling airflow, fan design, drive load, switching frequency, ambient temperature and motor thermal protection. Low-speed motor cooling may be inadequate even when current appears acceptable.",
      equation: "Ns = 120 f / P",
      variables: [["Ns", "Synchronous speed (rpm)"], ["f", "Supply frequency (Hz)"], ["P", "Motor pole count"]],
      example: "A four-pole induction motor is supplied at 50 Hz, giving synchronous speed 1500 rpm. At 40 Hz, synchronous speed becomes 1200 rpm. Actual rotor speed remains below synchronous speed under motoring load.",
      diagram: "vfd",
      references: [
        ["IEC 61800 Series", "Adjustable speed electrical power drive systems.", "https://webstore.iec.ch/"],
        ["IEEE Standards Association", "Power electronics, harmonics and motor-drive standards.", "https://standards.ieee.org/"],
        ["Electrical Installation Guide", "Power quality and drive-system installation concepts.", "https://www.electrical-installation.org/"]
      ]
    },
    {
      title: "Emergency Generators & Essential Electrical Services",
      kicker: "EMERGENCY POWER / CONTINUITY OF SUPPLY",
      summary: "Emergency power sources, emergency switchboards, essential loads, automatic starting and testing principles.",
      overview: "Emergency electrical power supports designated essential services when the main electrical supply is unavailable. The emergency power architecture is governed by vessel type, statutory requirements, classification rules and the approved electrical design. It must remain independent and reliable under the conditions for which it is intended.",
      theory: [
        "An emergency source may be an emergency generator, battery system or another approved arrangement depending on the service and regulatory requirements.",
        "Emergency switchboards distribute power to designated emergency consumers. Separation from main distribution and routing arrangements are important aspects of the design.",
        "Automatic starting and connection arrangements must operate within the applicable requirements and be tested under approved procedures.",
        "Emergency power capacity is based on the defined essential load profile, starting requirements, duty duration and relevant statutory or class criteria."
      ],
      components: [
        ["Emergency generator", "Provides electrical energy when the main supply fails, where fitted as the approved emergency source."],
        ["Emergency switchboard", "Receives and distributes emergency electrical power."],
        ["Starting system", "Provides the required means to start the emergency generator."],
        ["Emergency batteries", "Supply designated services for the specified duration and operating conditions."],
        ["Automatic transfer and control", "Coordinates source availability, transfer and restoration according to the approved design."]
      ],
      operation: "When the main supply is lost, the approved emergency arrangement detects the condition and initiates the required sequence. The emergency source starts or the battery supply continues to feed designated consumers. Transfer and restoration must follow the designed interlocks and operating logic.",
      engineering: [
        "Essential load lists must reflect the actual vessel design and applicable requirements.",
        "Generator starting performance and transient response matter when emergency loads include motors or other high-inrush consumers.",
        "Battery capacity depends on discharge rate, temperature, age, maintenance and required duration.",
        "Emergency systems require regular testing and records in accordance with applicable regulations and vessel procedures."
      ],
      faults: [
        ["Failure to start", "May involve starting batteries, fuel supply, control circuits, interlocks or mechanical condition."],
        ["Failure to transfer", "Can involve sensing, control logic, breaker mechanism or interlock problems."],
        ["Insufficient capacity", "May result from degraded batteries, incorrect load assumptions or generator underperformance."],
        ["Unexpected trip", "May be caused by overload, fault current, poor coordination or defective equipment."]
      ],
      safety: "Emergency systems must not be disabled or used as routine substitutes for the main supply unless the approved design permits it. Testing must be planned to protect essential services and maintain safe vessel operation.",
      caseStudy: "During a planned emergency-generator test, the source starts but fails to accept the expected load. Check the test arrangement, breaker permissives, voltage and frequency response, load sequence and generator capability against the approved test procedure.",
      equation: "Ptotal = Σ Pi",
      variables: [["Ptotal", "Total connected active load (kW)"], ["Pi", "Individual consumer active load (kW)"]],
      example: "An illustrative emergency load schedule includes 8 kW, 5 kW and 3 kW consumers. Total connected active load is 16 kW. A real generator selection must also consider starting current, duty, diversity, power factor and regulatory criteria.",
      diagram: "emergency",
      references: [
        ["IMO — SOLAS", "International Convention for the Safety of Life at Sea and emergency power requirements.", "https://www.imo.org/en/About/Conventions/Pages/International-Convention-for-the-Safety-of-Life-at-Sea-(SOLAS),-1974.aspx"],
        ["IEC 60092 Series", "Electrical installations in ships.", "https://webstore.iec.ch/"],
        ["DNV Rules and Standards", "Ship classification rules and emergency system requirements.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Batteries, Chargers & DC Distribution",
      kicker: "DC POWER / ENERGY STORAGE",
      summary: "Battery chemistry, capacity, charging, discharge, battery monitoring and shipboard DC supply systems.",
      overview: "Batteries provide stored electrical energy for starting, control, emergency lighting, communications, alarms and other services. Their reliability depends on chemistry, operating temperature, charging regime, maintenance, discharge duty and correct protection.",
      theory: [
        "Battery capacity is commonly expressed in ampere-hours (Ah), but usable capacity depends on discharge rate, temperature, ageing, chemistry and permitted depth of discharge.",
        "A battery's terminal voltage varies with state of charge, current, internal resistance and temperature. Open-circuit voltage is not always a sufficient indicator of battery health.",
        "Charging systems regulate voltage and current according to battery chemistry and manufacturer requirements. Overcharging can cause heating, gas generation or accelerated degradation.",
        "Series-connected cells increase voltage; parallel strings increase available capacity and current capability, subject to the manufacturer's design and protection requirements."
      ],
      components: [
        ["Battery cells", "Convert chemical energy into electrical energy and store energy through reversible or partly reversible electrochemical processes."],
        ["Battery charger", "Controls the charging profile and maintains the battery within specified limits."],
        ["Battery management or monitoring", "Tracks voltage, current, temperature and condition where fitted."],
        ["DC distribution board", "Distributes battery or charger-supported DC power to designated loads."],
        ["Protective devices", "Provide isolation and overcurrent protection appropriate to DC circuit characteristics."]
      ],
      operation: "During discharge, chemical reactions supply electrical current to connected consumers. During charging, an external DC source drives the electrochemical process in the reverse direction. The charging strategy depends on battery chemistry and the intended service.",
      engineering: [
        "Battery capacity ratings depend on a specified discharge rate and end voltage; compare like-for-like conditions.",
        "Battery rooms require suitable ventilation and controls appropriate to the battery type, particularly where hydrogen may be generated.",
        "DC fault interruption can be challenging because DC lacks the natural current zero crossing found in AC.",
        "Battery strings require consistent cells and connections; weak cells can limit the performance of the entire bank."
      ],
      faults: [
        ["Capacity loss", "May result from ageing, sulphation in lead-acid batteries, cell damage or repeated deep discharge."],
        ["High internal resistance", "Can cause voltage collapse under load despite acceptable no-load voltage."],
        ["Charger malfunction", "May cause undercharge, overcharge or abnormal ripple."],
        ["Connection corrosion", "Can create resistance, heating and unreliable supply."]
      ],
      safety: "Battery hazards include high short-circuit current, chemical exposure, corrosive electrolyte, gas generation and thermal runaway for certain chemistries. Use the battery maker's procedures, ventilation requirements and protective equipment.",
      caseStudy: "A starting battery shows normal resting voltage but fails during a start demand. Measure voltage during the specified load test and inspect connections, temperature, cell condition and charger performance. Resting voltage alone cannot prove available cranking capacity.",
      equation: "Q = I × t",
      variables: [["Q", "Charge capacity (Ah)"], ["I", "Current (A)"], ["t", "Time (h)"]],
      example: "A 10 A DC load operates for 4 hours. The ideal charge removed is 40 Ah. Actual battery sizing requires discharge-rate correction, reserve margin, temperature and end-voltage limits.",
      diagram: "battery",
      references: [
        ["IEC 60092 Series", "Ship electrical installations and relevant DC supply requirements.", "https://webstore.iec.ch/"],
        ["IEC 62619", "Safety requirements for industrial lithium secondary cells and batteries.", "https://webstore.iec.ch/"],
        ["Battery University", "Technical educational reference on battery chemistry and operation.", "https://batteryuniversity.com/"]
      ]
    },
    {
      title: "Electrical Cables, Insulation & Installation",
      kicker: "SHIPBOARD CABLING / INSTALLATION ENGINEERING",
      summary: "Cable construction, conductor sizing, voltage drop, installation, fire performance and environmental protection.",
      overview: "Shipboard cables operate in a demanding environment involving vibration, moisture, salt, oil, heat, mechanical movement and fire risk. Cable selection and routing must satisfy electrical loading, mechanical protection, electromagnetic compatibility and applicable marine requirements.",
      theory: [
        "Conductor resistance is R = ρL/A, where ρ is resistivity, L is conductor length and A is cross-sectional area. Resistance increases with temperature for common metallic conductors.",
        "Voltage drop is the reduction in voltage along a conductor due to its impedance and the current it carries. Excessive voltage drop can affect motor starting and equipment operation.",
        "Cable current capacity depends on conductor material, insulation temperature rating, installation method, ambient temperature, grouping and other correction factors.",
        "Cable insulation and sheath materials are selected for temperature, oil resistance, flame performance, smoke and halogen requirements as applicable to the installation."
      ],
      components: [
        ["Conductor", "Usually copper or another specified material, sized for current and installation conditions."],
        ["Insulation", "Separates conductors electrically and provides a defined thermal and voltage rating."],
        ["Screen or armour", "May provide electromagnetic shielding or mechanical protection according to cable design."],
        ["Outer sheath", "Protects the cable against environmental and mechanical exposure."],
        ["Glands and terminations", "Provide mechanical retention, environmental sealing and electrical continuity where required."]
      ],
      operation: "Current flows through the conductor and produces resistive heating. The cable's thermal design must transfer this heat to the surrounding environment without exceeding permitted conductor or insulation temperatures. Installation conditions therefore influence allowable current.",
      engineering: [
        "Calculate voltage drop for both steady load and motor starting where relevant.",
        "Consider short-circuit thermal withstand and the protective device clearing time.",
        "Cable routing should respect separation, support, bending radius, penetration sealing and electromagnetic compatibility requirements.",
        "Cable glands, terminations and bonding arrangements must match the cable type and enclosure protection design."
      ],
      faults: [
        ["Insulation breakdown", "Can cause earth faults, phase faults or dangerous leakage."],
        ["Overheating", "May result from overload, poor termination, grouping or inadequate ventilation."],
        ["Mechanical damage", "Can arise from chafing, vibration, crushing or unsuitable bending."],
        ["Water ingress", "Can travel along cable strands or enter through damaged glands and terminations."]
      ],
      safety: "Before cable work, isolate and prove dead all conductors, identify possible backfeeds and follow permit and fire-stopping procedures. Cable testing may affect connected electronic equipment.",
      caseStudy: "A motor experiences undervoltage during starting while the generator bus voltage remains acceptable. Measure voltage at the motor terminals during the start and inspect cable length, conductor size, termination condition and feeder impedance.",
      equation: "R = ρ L / A",
      variables: [["R", "Conductor resistance (Ω)"], ["ρ", "Resistivity (Ω·m)"], ["L", "Conductor length (m)"], ["A", "Cross-sectional area (m²)"]],
      example: "A simplified copper conductor has ρ = 1.72 × 10⁻⁸ Ω·m, length 50 m and area 10 mm² (10 × 10⁻⁶ m²). R ≈ 0.086 Ω for one conductor at the reference resistivity temperature. A complete circuit may include outgoing and return conductors.",
      diagram: "cable",
      references: [
        ["IEC 60092 Series", "Electrical installations in ships, including cable and installation requirements.", "https://webstore.iec.ch/"],
        ["IEC 60332 Series", "Tests on electric and optical fibre cables under fire conditions.", "https://webstore.iec.ch/"],
        ["DNV Rules and Standards", "Marine electrical cable and installation requirements.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Electrical Measurement & Instrumentation",
      kicker: "TESTING / MONITORING / MEASUREMENT",
      summary: "Multimeters, clamp meters, power analysers, current transformers, voltage transformers and measurement accuracy.",
      overview: "Electrical measurements support operation, fault diagnosis, commissioning and maintenance. A reading is only useful when the instrument, measurement method, circuit condition and uncertainty are understood. Shipboard measurements must be made without compromising electrical safety or equipment integrity.",
      theory: [
        "A measurement has a value, unit, range and uncertainty. Accuracy, resolution, repeatability and calibration status are different aspects of instrument performance.",
        "A multimeter can measure voltage, resistance and current when connected and configured correctly. A clamp meter measures current by sensing the magnetic field around a conductor.",
        "Current transformers (CTs) and voltage transformers (VTs) scale primary system quantities to values suitable for meters and protective relays. Their ratio, polarity, burden and accuracy class matter.",
        "Power analysers can measure voltage, current, active power, reactive power, apparent power, power factor, frequency and harmonics."
      ],
      components: [
        ["Digital multimeter", "Measures electrical quantities within specified ranges and input ratings."],
        ["Clamp meter", "Measures current without opening the circuit, when used around the correct conductor arrangement."],
        ["Current transformer", "Provides a scaled current signal for metering and protection."],
        ["Voltage transformer", "Provides a scaled voltage signal for measurement and protection."],
        ["Power-quality analyser", "Records waveform and power-quality parameters over time."]
      ],
      operation: "A measuring instrument senses a physical electrical quantity and converts it into an indication or recorded value. Correct connection, range selection, calibration and interpretation are necessary to avoid misleading results.",
      engineering: [
        "Use a voltage measurement in parallel and a current measurement in series unless the instrument's specific method differs.",
        "Never open-circuit an energised CT secondary; dangerous voltage can develop. Follow approved CT shorting and isolation procedures.",
        "A clamp meter must enclose the intended conductor only; clamping around both outgoing and return conductors may cancel the magnetic fields.",
        "Compare measurements with rated conditions and historical trends, not just generic expected values."
      ],
      faults: [
        ["Incorrect meter category", "An instrument may not withstand the transient energy at the measurement point."],
        ["CT polarity or ratio error", "Can cause incorrect power, current or protection readings."],
        ["Loose sensing connection", "Can produce unstable or inaccurate measurements."],
        ["Sensor drift", "May create a consistent but incorrect reading."]
      ],
      safety: "Inspect instruments and leads before use. Confirm voltage category, maximum ratings, fuse condition and correct terminals. Do not use damaged equipment or make measurements outside your authorisation.",
      caseStudy: "A panel ammeter indicates unusually low current while the motor sounds heavily loaded. Validate the instrument, CT ratio and secondary wiring using approved methods, then compare with a suitable independent measurement.",
      equation: "Error (%) = [(Measured − Reference) / Reference] × 100",
      variables: [["Measured", "Instrument reading"], ["Reference", "Known or calibrated reference value"]],
      example: "A meter reads 98 A while a calibrated reference reads 100 A. Percentage error = (98 − 100)/100 × 100 = −2%. The negative sign indicates the instrument reads low relative to the reference.",
      diagram: "measurement",
      references: [
        ["IEC 61557 Series", "Electrical safety testing and measurement instruments.", "https://webstore.iec.ch/"],
        ["IEC 61869 Series", "Instrument transformers — current and voltage transformers.", "https://webstore.iec.ch/"],
        ["Fluke Learning Centre", "Electrical measurement and troubleshooting guidance.", "https://www.fluke.com/en/learn"]
      ]
    },
    {
      title: "Electrical Automation & Control Interfaces",
      kicker: "CONTROL SYSTEMS / SIGNALS & INTERLOCKS",
      summary: "Electrical control circuits, relays, contactors, sensors, PLC interfaces and control-system fault analysis.",
      overview: "Shipboard electrical systems are increasingly integrated with automation and monitoring. Control circuits command equipment, monitor operating conditions and enforce interlocks. Electrical engineers must understand the interface between power circuits, control signals, sensors and programmable systems.",
      theory: [
        "A control circuit uses electrical signals to initiate, stop or regulate equipment. It may operate at a different voltage level from the power circuit.",
        "Relays use an energised coil to operate contacts. Contactors are designed for switching power circuits and may include auxiliary contacts for control and status feedback.",
        "Sensors convert physical variables such as temperature, pressure, level or position into electrical signals. Common signal forms include discrete contacts, 4–20 mA current loops and voltage signals.",
        "A PLC reads inputs, executes programmed logic and controls outputs. The program, I/O configuration, communication network and field wiring all affect system behaviour."
      ],
      components: [
        ["Control power supply", "Provides the voltage required by relays, PLCs, sensors and control circuits."],
        ["Relay and contactor", "Switch control or power circuits in response to electrical commands."],
        ["Sensors and transmitters", "Measure process conditions and provide signals to the control system."],
        ["PLC or controller", "Processes input signals and executes control logic."],
        ["Communication interface", "Transfers data between controllers, remote I/O, operator stations and other systems."]
      ],
      operation: "A sensor reports a process condition. The controller compares it with configured logic and operating limits, then commands an output such as a relay or contactor. Feedback confirms equipment state and may initiate alarms or interlocks.",
      engineering: [
        "Separate power wiring from sensitive signal wiring where required to reduce electromagnetic interference.",
        "Verify signal type, range, polarity, scaling and grounding before diagnosing a control-system fault.",
        "Interlocks are safety and equipment-protection features; never bypass them as a routine troubleshooting method.",
        "A PLC output command does not prove the field device operated. Verify feedback and physical process response."
      ],
      faults: [
        ["Sensor failure", "May produce an out-of-range, frozen or implausible signal."],
        ["Control supply failure", "Can disable relays, transmitters or PLC I/O."],
        ["Communication loss", "May interrupt remote monitoring or control while local equipment remains powered."],
        ["Contact wear", "Can cause intermittent switching, voltage drop or failure to operate."]
      ],
      safety: "Changes to control logic, interlocks and protective functions require authorised management of change, testing and documentation. Do not force outputs or bypass trips without approved procedures.",
      caseStudy: "A pump is shown as running on the operator display, but there is no flow. The command and status signal may be present while the motor or pump has failed mechanically. Verify actual current, speed, valve position and process flow rather than relying only on the HMI icon.",
      equation: "I = (Vsignal − Vlow) / (Vhigh − Vlow) × 16 + 4",
      variables: [["I", "Scaled 4–20 mA signal (mA)"], ["Vsignal", "Measured process value"], ["Vlow", "Lower range value"], ["Vhigh", "Upper range value"]],
      example: "A transmitter maps 0–100 °C to 4–20 mA. At 50 °C, output = (50/100) × 16 + 4 = 12 mA. Correct interpretation requires the configured range and scaling.",
      diagram: "control",
      references: [
        ["IEC 61131 Series", "Programmable controllers and PLC programming concepts.", "https://webstore.iec.ch/"],
        ["IEC 60092 Series", "Electrical installations in ships.", "https://webstore.iec.ch/"],
        ["IMO — Maritime Cyber Risk", "Maritime cyber-risk management and shipboard system resilience.", "https://www.imo.org/"]
      ]
    },
    {
      title: "Power Management Systems & Load Shedding",
      kicker: "ENERGY MANAGEMENT / SYSTEM RESILIENCE",
      summary: "Generator dispatch, reserve margin, load-dependent starting, blackout prevention and priority-based load shedding.",
      overview: "A power management system coordinates generator operation and electrical demand. Its objective is to maintain a stable supply, manage reserve capacity, avoid overload and support continuity of essential services. Its exact functions depend on vessel design and approved control philosophy.",
      theory: [
        "Load demand varies as motors start and stop, hotel services change and operating modes alter. The power plant must maintain sufficient generation capacity and reserve.",
        "Spinning reserve is available generation capacity that can respond while generators are already online. The required margin depends on the vessel's operational risk and system design.",
        "Load-dependent start logic may start additional generators when demand or reserve conditions require it. Load shedding disconnects selected consumers to protect the remaining electrical system.",
        "Priority groups distinguish essential and non-essential consumers. The load-shedding sequence is a designed function and must not be changed casually."
      ],
      components: [
        ["Power management controller", "Monitors generators, bus conditions and system demand."],
        ["Generator control interfaces", "Coordinate starting, stopping, synchronising and load sharing."],
        ["Load sensors", "Measure current, power, frequency and other system variables."],
        ["Load-shedding logic", "Disconnects designated loads according to approved priorities and conditions."],
        ["Operator interface", "Displays alarms, status, trends and system operating modes."]
      ],
      operation: "The system monitors electrical demand and available generation. When reserve becomes insufficient or a defined abnormal condition occurs, it may start an additional generator or shed selected loads. Once stable conditions return, loads may be restored according to the approved sequence.",
      engineering: [
        "Load lists should distinguish continuous, intermittent, standby and starting loads.",
        "Motor starting and transformer energisation can create transient demand beyond steady-state kW.",
        "Load-shedding settings must preserve essential services and reflect actual equipment dependencies.",
        "Power management must be tested under representative operating conditions and documented."
      ],
      faults: [
        ["Failure to start standby generator", "May result from permissives, starting system, fuel or controller faults."],
        ["Unwanted load shedding", "May arise from sensor errors, incorrect settings or communication faults."],
        ["Blackout", "Can follow generation loss, overload, protection operation or inadequate reserve."],
        ["Load restoration instability", "May occur if consumers reconnect too quickly or in an unsuitable sequence."]
      ],
      safety: "Do not modify load priorities, generator permissives or blackout-prevention settings without formal engineering approval. Follow vessel blackout and recovery procedures.",
      caseStudy: "A large pump starts while one generator is already near its operating limit. The power-management system should be assessed for reserve margin, motor-start sequence and availability of another generator. The correct response depends on the approved plant configuration.",
      equation: "Reserve (%) = [(Pavailable − Pload) / Pavailable] × 100",
      variables: [["Pavailable", "Available generation capacity (kW)"], ["Pload", "Present electrical load (kW)"]],
      example: "If available capacity is 800 kW and current load is 600 kW, reserve = (800 − 600)/800 × 100 = 25%. This simplified value does not replace transient, redundancy or operational reserve criteria.",
      diagram: "pms",
      references: [
        ["IEC 60092 Series", "Shipboard electrical power-system design and installation.", "https://webstore.iec.ch/"],
        ["DNV Rules and Standards", "Power generation, distribution and ship electrical requirements.", "https://www.dnv.com/rules-standards/"],
        ["IMO — SOLAS", "Safety requirements relating to ship electrical and emergency systems.", "https://www.imo.org/en/About/Conventions/Pages/International-Convention-for-the-Safety-of-Life-at-Sea-(SOLAS),-1974.aspx"]
      ]
    },
    {
      title: "Shore Connection & Shipboard Interfaces",
      kicker: "SHORE POWER / EXTERNAL ELECTRICAL SUPPLY",
      summary: "Shore connection architecture, isolation, synchronisation or transfer arrangements, protection and interface management.",
      overview: "Shore power allows a vessel to receive electrical energy from a shore-side supply while alongside. It can reduce onboard generator operation, fuel consumption and local emissions, but requires careful electrical, operational and safety coordination between ship and shore systems.",
      theory: [
        "A shore connection must match the vessel's required voltage, frequency, phase sequence, earthing arrangement and power capacity, or use approved conversion equipment.",
        "The interface includes cables, connectors, switching, protection, metering, control and communication arrangements.",
        "Shore power connection methods differ by vessel and port. Some systems transfer supply after isolation; others may use more advanced synchronising or converter arrangements where designed.",
        "The ship and shore operators must coordinate connection, energisation, load transfer and disconnection under an agreed procedure."
      ],
      components: [
        ["Shore supply point", "Provides the external electrical source and its protection."],
        ["Connection cable and coupler", "Carries power between shore and vessel using approved equipment."],
        ["Shore connection switchboard", "Provides switching, protection, monitoring and interface functions."],
        ["Voltage and frequency conversion", "May be required when shore and ship electrical systems differ."],
        ["Interlocks and communication", "Prevent unsafe connection or disconnection sequences."]
      ],
      operation: "The ship and shore supply characteristics are verified. The vessel is prepared and isolated as required by the design. The cable and interface are connected under the approved procedure, protective checks are completed, and the supply is transferred to the shipboard network according to the system's operating philosophy.",
      engineering: [
        "Confirm voltage, frequency, phase sequence, earthing, fault level and available capacity before connection.",
        "Cable handling, strain relief, environmental protection and connector condition are important safety factors.",
        "Harmonics and power quality may differ between shore and onboard sources.",
        "Shore connection requires coordinated responsibilities and communication between vessel and terminal personnel."
      ],
      faults: [
        ["Incorrect phase sequence", "Can create motor direction problems or prevent correct connection."],
        ["Voltage or frequency mismatch", "May make the supply incompatible with shipboard equipment."],
        ["Connector overheating", "May indicate poor contact, overload or damage."],
        ["Earth or protection incompatibility", "Can create unsafe touch voltage or protection behaviour."]
      ],
      safety: "Shore power can involve high voltage and high fault energy. Use approved connection procedures, isolation, interlocks, PPE and trained personnel. Never connect or disconnect an energised cable unless the specific system is designed and approved for that operation.",
      caseStudy: "A vessel is scheduled to connect to a shore supply with a different nominal frequency. Determine whether onboard consumers can accept the supply or whether an approved frequency-conversion arrangement is required. Do not assume that matching voltage alone is sufficient.",
      equation: "S = √3 VL IL",
      variables: [["S", "Apparent power (VA)"], ["VL", "Line voltage (V)"], ["IL", "Line current (A)"]],
      example: "A shore connection rated 440 V three-phase and 200 A has apparent capacity S = 1.732 × 440 × 200 ≈ 152.4 kVA. Usable active power depends on power factor and the system's actual limits.",
      diagram: "shore",
      references: [
        ["IEC/IEEE 80005 Series", "Utility connections in port — high-voltage and low-voltage shore connection standards.", "https://webstore.iec.ch/"],
        ["IMO — Ship Energy Efficiency", "International maritime energy and emissions context.", "https://www.imo.org/"],
        ["DNV Rules and Standards", "Electrical and shore connection-related class requirements.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Electrical Maintenance & Condition Monitoring",
      kicker: "MAINTENANCE ENGINEERING / RELIABILITY",
      summary: "Inspection, preventive and predictive maintenance, thermal imaging, vibration, insulation tests and maintenance planning.",
      overview: "Electrical maintenance preserves equipment reliability and reduces the risk of unexpected failure. Effective maintenance combines inspection, testing, trend analysis, manufacturer recommendations and operational feedback. The maintenance strategy must be appropriate to the equipment's criticality and failure modes.",
      theory: [
        "Preventive maintenance is performed at planned intervals or operating hours. Predictive maintenance uses condition data to estimate deterioration and support intervention before failure.",
        "Condition monitoring may include temperature, vibration, current signature, insulation resistance, partial discharge or power-quality measurements, depending on equipment and risk.",
        "Thermal imaging can reveal abnormal temperature patterns caused by loose connections, overload, imbalance or cooling problems, but findings require confirmation.",
        "Maintenance records should include equipment identity, operating condition, test method, instrument details, measured results, acceptance criteria and corrective action."
      ],
      components: [
        ["Inspection checklist", "Provides a repeatable method for visual and operational checks."],
        ["Thermal camera", "Detects surface temperature patterns under suitable load and emissivity conditions."],
        ["Insulation tester", "Measures insulation resistance when the equipment is correctly isolated and prepared."],
        ["Vibration instrument", "Assesses mechanical condition in motors, generators and rotating equipment."],
        ["Maintenance management system", "Stores history, work orders, test records and due dates."]
      ],
      operation: "Maintenance begins with risk assessment and equipment identification. The system is placed in a safe condition where required, inspection and testing are performed, results are compared with acceptance criteria and historical trends, and any corrective work is verified before return to service.",
      engineering: [
        "A trend is often more informative than a single reading, provided measurements are comparable.",
        "Thermal images depend on load, emissivity, viewing angle, reflections and environmental conditions.",
        "Insulation resistance varies with temperature and humidity; apply suitable corrections and test procedures.",
        "Critical equipment should have defined failure modes, inspection intervals and spare-parts strategy."
      ],
      faults: [
        ["Loose electrical joints", "May be identified by abnormal temperature rise or voltage drop."],
        ["Bearing deterioration", "Can be monitored through vibration, temperature and noise trends."],
        ["Insulation ageing", "May appear as declining insulation resistance or other diagnostic indicators."],
        ["Cooling degradation", "Can cause elevated temperatures and accelerated ageing."]
      ],
      safety: "Maintenance activities require isolation, permit-to-work controls, stored-energy management and authorised personnel. Thermography on live equipment must be performed only under an approved safe-access method.",
      caseStudy: "A motor's bearing temperature has risen gradually over several weeks while current remains normal. Compare vibration, lubrication history, alignment, ambient conditions and temperature measurement consistency before deciding on intervention.",
      equation: "MTBF = Operating time / Number of failures",
      variables: [["MTBF", "Mean time between failures (h)"], ["Operating time", "Total observed operating hours (h)"], ["Failures", "Count of defined failures"]],
      example: "A pump motor operates for 6000 hours during an observation period and experiences 3 defined failures. MTBF = 6000/3 = 2000 hours. The result is meaningful only when failure definitions and observation boundaries are consistent.",
      diagram: "maintenance",
      references: [
        ["IEC 60300 Series", "Dependability management and maintenance engineering.", "https://webstore.iec.ch/"],
        ["ISO 17359", "Condition monitoring and diagnostics of machines — general guidelines.", "https://www.iso.org/standard/71194.html"],
        ["Fluke Learning Centre", "Electrical inspection, thermography and maintenance resources.", "https://www.fluke.com/en/learn"]
      ]
    },
    {
      title: "Electrical Fault Diagnosis & Troubleshooting",
      kicker: "FAULT ANALYSIS / SYSTEMATIC DIAGNOSIS",
      summary: "Fault-finding methodology, evidence collection, protection indications, root-cause analysis and verification.",
      overview: "Electrical troubleshooting is a structured engineering process. Similar symptoms can have different causes, and replacing parts without diagnosis may increase risk, cost and downtime. A good investigation establishes the system boundary, validates measurements and tests plausible causes safely.",
      theory: [
        "A symptom is an observed condition, such as a trip, low voltage, abnormal temperature or failed start. A cause is the physical or control-system condition that produced the symptom.",
        "Fault analysis begins with equipment identity, system drawings, event history, alarm sequence, operating conditions and recent maintenance changes.",
        "Electrical faults may be open circuit, short circuit, earth fault, overload, insulation breakdown, abnormal supply, control failure or an intermittent connection.",
        "Root-cause analysis seeks the underlying mechanism rather than stopping at the immediate failed component. Corrective action should address recurrence risk."
      ],
      components: [
        ["Single-line and wiring diagrams", "Establish circuit topology, sources, protection and connection references."],
        ["Event and alarm logs", "Provide a time sequence of system indications and protective operations."],
        ["Test instruments", "Provide measurements when correctly selected and safely applied."],
        ["Equipment history", "Provides operating, maintenance and failure trends."],
        ["Risk assessment", "Defines safe boundaries and permitted test methods."]
      ],
      operation: "Record the symptom, validate instruments, review drawings and event data, identify possible causes, select safe discriminating tests, compare results with expected behaviour, confirm the root cause and verify the repair under controlled conditions.",
      engineering: [
        "Change one variable at a time where practical so that test results remain interpretable.",
        "Do not assume the first alarm is the root cause; later alarms may be consequences of the initiating event.",
        "Preserve protective settings and event records before authorised changes.",
        "After repair, verify operation, protection, alarms and system interfaces, then document the outcome."
      ],
      faults: [
        ["Intermittent fault", "May depend on vibration, temperature, moisture or load and require event correlation."],
        ["Misleading indication", "Can arise from a faulty sensor, CT/VT circuit or communication problem."],
        ["Repeated breaker trip", "Requires fault and protection investigation, not repeated resetting."],
        ["Multiple cascading alarms", "May have one initiating fault and several downstream effects."]
      ],
      safety: "Do not perform live fault-finding unless it is explicitly permitted, risk-assessed and conducted by qualified personnel using approved methods. Never defeat protective devices or work on unknown circuits.",
      caseStudy: "A motor trips and the automation system reports low flow. The initiating fault may be electrical, mechanical or process-related. Compare the event timeline, motor current, breaker trip indication, motor speed and flow feedback before identifying the root cause.",
      equation: "Risk = Likelihood × Consequence",
      variables: [["Likelihood", "Estimated probability or frequency category"], ["Consequence", "Severity of potential harm or loss"]],
      example: "A simplified risk matrix assigns likelihood 3 and consequence 4 on a five-point scale. Risk score = 3 × 4 = 12. Actual risk assessment must use the vessel's approved matrix and controls, not this illustrative score.",
      diagram: "diagnosis",
      references: [
        ["IEC 60300 Series", "Dependability and maintenance engineering principles.", "https://webstore.iec.ch/"],
        ["IMO — ISM Code", "International Safety Management framework and safety management systems.", "https://www.imo.org/"],
        ["DNV Rules and Standards", "Marine technical requirements and class guidance.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Marine Electrical Regulations, Class & Standards",
      kicker: "REGULATORY FRAMEWORK / COMPLIANCE",
      summary: "SOLAS, flag-state requirements, classification, IEC marine standards, documentation and survey context.",
      overview: "Marine electrical installations operate within an international and national regulatory framework. Requirements depend on vessel type, size, service, flag, class notation, installation date and applicable amendments. Engineers must identify the rules that actually apply rather than rely on a generic checklist.",
      theory: [
        "SOLAS establishes international safety requirements for ships within its scope, including provisions relevant to electrical installations and emergency power.",
        "Flag administrations implement applicable statutory requirements and may authorise recognised organisations to conduct surveys and certification on their behalf.",
        "Classification societies publish technical rules and conduct surveys within the agreed class scope. Class rules do not replace statutory requirements.",
        "IEC 60092 is a major series addressing electrical installations in ships. Other IEC standards cover switchgear, rotating machines, cables, batteries and testing."
      ],
      components: [
        ["Flag administration", "The state responsible for the vessel's registration and applicable statutory oversight."],
        ["Classification society", "Provides class rules, technical review and survey services within its scope."],
        ["International conventions", "Set requirements for safety, pollution prevention and other maritime matters."],
        ["Technical standards", "Provide detailed requirements and test methods for equipment and installations."],
        ["Vessel documentation", "Includes approved drawings, certificates, test reports, manuals and maintenance records."]
      ],
      operation: "The applicable regulatory basis is identified during design and maintained throughout the vessel's lifecycle. Equipment selection, installation, testing, modification and survey evidence are managed against approved requirements and the vessel's certification basis.",
      engineering: [
        "Check the current edition, amendments and applicability of a standard before citing it in a design or repair.",
        "Requirements differ by vessel type and service; do not assume one ship's arrangement is automatically compliant for another.",
        "Major modifications may require approval, risk assessment, updated drawings and survey involvement.",
        "Manufacturer instructions, class requirements, statutory rules and vessel procedures must be reconciled where they overlap."
      ],
      faults: [
        ["Outdated drawings", "Can cause unsafe maintenance and incorrect isolation boundaries."],
        ["Missing test records", "Can prevent verification of equipment condition or compliance."],
        ["Unapproved modification", "May affect class, statutory status, protection coordination or system safety."],
        ["Incorrect standard reference", "Can lead to unsuitable design or acceptance criteria."]
      ],
      safety: "When requirements appear to conflict, stop and obtain clarification through the vessel's technical authority, flag administration, class or other authorised channel. Do not improvise a compliance interpretation for safety-critical work.",
      caseStudy: "A replacement electrical panel has the same nominal voltage and current rating as the original. That does not prove suitability. Verify fault withstand, enclosure, environmental rating, protection coordination, installation details, certification and approval requirements.",
      equation: "Compliance basis = Applicable rules + Approved design + Verified installation",
      variables: [["Applicable rules", "Statutory, flag, class and technical standards"], ["Approved design", "Drawings and specifications accepted for the vessel"], ["Verified installation", "Inspection, test and survey evidence"]],
      example: "For a proposed switchboard replacement, compile the vessel's applicable IEC/class basis, approved single-line diagram, fault-level study, manufacturer data, test certificates and installation verification. The checklist is vessel-specific.",
      diagram: "compliance",
      references: [
        ["IMO — SOLAS", "International Convention for the Safety of Life at Sea.", "https://www.imo.org/en/About/Conventions/Pages/International-Convention-for-the-Safety-of-Life-at-Sea-(SOLAS),-1974.aspx"],
        ["IEC 60092 Series", "Electrical installations in ships.", "https://webstore.iec.ch/"],
        ["DNV Rules and Standards", "Classification rules and technical publications.", "https://www.dnv.com/rules-standards/"]
      ]
    },
    {
      title: "Electrical Efficiency, Power Quality & Future Marine Systems",
      kicker: "ADVANCED APPLICATIONS / ENERGY TRANSITION",
      summary: "Energy efficiency, harmonics, shore power, battery hybridisation, DC grids and emerging ship electrical architectures.",
      overview: "Modern vessels increasingly use advanced electrical architectures, power electronics, energy storage and digital monitoring. These developments create opportunities for efficiency and lower emissions, but also introduce new challenges in protection, power quality, thermal management, cyber resilience and system integration.",
      theory: [
        "Electrical efficiency is useful output power divided by input power. Losses occur in generators, transformers, cables, converters and motors and ultimately appear mainly as heat.",
        "Harmonics are voltage or current components at integer multiples of the fundamental frequency. Nonlinear loads such as converters can produce distortion and additional heating.",
        "Hybrid propulsion and energy systems combine engines, generators, batteries, converters and electric propulsion or auxiliary loads under coordinated control.",
        "DC distribution can reduce some conversion stages in suitable architectures, but requires careful fault detection and interruption because DC does not naturally cross zero each half-cycle."
      ],
      components: [
        ["Energy storage", "Batteries or other storage technologies provide energy buffering and may support peak shaving or transient loads."],
        ["Power converters", "Manage AC/DC and DC/AC energy transfer and control."],
        ["Energy management controller", "Coordinates sources, storage, loads and operating modes."],
        ["Power-quality monitoring", "Tracks harmonics, voltage variation, frequency and other electrical parameters."],
        ["Digital monitoring", "Uses data and condition indicators to support operational optimisation and maintenance."]
      ],
      operation: "An integrated energy system coordinates generation, storage and consumers according to demand, operating constraints and control priorities. The architecture may switch between operating modes, but safe transitions require validated protection, control and isolation arrangements.",
      engineering: [
        "Efficiency improvements must be evaluated at system level; reducing one component's losses may increase losses elsewhere.",
        "Battery integration requires thermal management, fire safety, isolation, monitoring and a validated fault strategy.",
        "Harmonic mitigation should be based on measurements and a system study, not on assumptions about a single consumer.",
        "Digital connectivity introduces cyber-risk; safety and operational technology systems need suitable segmentation and management."
      ],
      faults: [
        ["Converter failure", "May interrupt a power path or create abnormal DC-link and AC-side conditions."],
        ["Battery thermal event", "Requires chemistry-specific prevention, detection, containment and emergency response arrangements."],
        ["Harmonic resonance", "Can amplify distortion and stress capacitors, transformers or generators."],
        ["Control or communication failure", "May disrupt coordinated operation and require a defined safe fallback mode."]
      ],
      safety: "New technology does not remove the need for conventional electrical safety. Hybrid and battery systems may contain multiple energy sources and stored energy. Follow the approved isolation matrix and emergency procedures.",
      caseStudy: "A vessel considers replacing a conventional auxiliary generator operating profile with a battery-supported hybrid arrangement. Evaluate load profile, energy capacity, peak power, duty cycle, charging source, thermal safety, redundancy, class approval and lifecycle emissions before choosing a design.",
      equation: "η = Pout / Pin × 100%",
      variables: [["η", "Efficiency (%)"], ["Pout", "Useful output power (kW)"], ["Pin", "Input power (kW)"]],
      example: "A converter receives 100 kW and delivers 96 kW. Efficiency = 96/100 × 100 = 96%. The remaining 4 kW represents losses under the stated operating condition.",
      diagram: "hybrid",
      references: [
        ["IMO — Energy Efficiency", "International maritime energy-efficiency measures and policy.", "https://www.imo.org/en/MediaCentre/HotTopics/Pages/Energy-Efficiency-measures.aspx"],
        ["IEC 61800 Series", "Adjustable-speed electrical power drive systems.", "https://webstore.iec.ch/"],
        ["DNV — Maritime Forecast to 2050", "Research and analysis on maritime energy transition and technology.", "https://www.dnv.com/maritime/publications/maritime-forecast/"]
      ]
    }
  ];

  /* =========================================================
     02. UNIT INDEX AND INDEPENDENT LESSON NAVIGATION
  ========================================================= */

  const unitGrid = $("#unit-grid");
  const unitNavigation = $("#unit-navigation");
  const completed = new Set();
  let activeUnit = 0;

  $("#unit-total").textContent = units.length;
  $("#unit-count-label").textContent = `${units.length} UNITS AVAILABLE`;

  function buildUnitIndex() {
    unitGrid.innerHTML = units.map((unit, index) => `
      <button type="button" class="mee-unit-card" data-unit="${index}">
        <span class="unit-number">UNIT ${String(index + 1).padStart(2, "0")}</span>
        <strong>${escapeHTML(unit.title)}</strong>
        <small>${escapeHTML(unit.summary)}</small>
        <span class="unit-card-status" aria-label="${completed.has(index) ? "Studied" : "Not studied"}">${completed.has(index) ? "✓" : "↗"}</span>
      </button>
    `).join("");

    unitNavigation.innerHTML = units.map((unit, index) => `
      <button type="button" data-unit="${index}" class="${completed.has(index) ? "done" : ""}">
        <span class="unit-nav-number">${String(index + 1).padStart(2, "0")}</span>
        <span>${escapeHTML(unit.title)}</span>
      </button>
    `).join("");
  }

  function updateProgress() {
    const count = completed.size;
    $("#study-progress-label").textContent = `${count} / ${units.length}`;
    $("#study-progress-bar").style.width = `${count / units.length * 100}%`;
  }

  function renderListStatus() {
    $$(".mee-unit-card").forEach((card, index) => {
      const status = $(".unit-card-status", card);
      if (status) {
        status.textContent = completed.has(index) ? "✓" : "↗";
        status.setAttribute("aria-label", completed.has(index) ? "Studied" : "Not studied");
      }
    });
    $$(".mee-unit-navigation button").forEach((button, index) => {
      button.classList.toggle("done", completed.has(index));
    });
    updateProgress();
  }

  function renderUnit(index, scroll = true) {
    if (index < 0 || index >= units.length) return;

    activeUnit = index;
    const unit = units[index];

    $("#lesson-index-label").textContent = `UNIT ${String(index + 1).padStart(2, "0")} / ${units.length}`;
    $("#lesson-kicker").textContent = unit.kicker;
    $("#lesson-title").textContent = unit.title;
    $("#lesson-intro").textContent = unit.summary;

    $("#lesson-overview-content").innerHTML = `<p>${escapeHTML(unit.overview)}</p>`;
    $("#lesson-theory-content").innerHTML = `<ul>${unit.theory.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;

    $("#lesson-components-content").innerHTML = `
      <div class="mee-detail-grid">
        ${unit.components.map(([name, description]) => `
          <div class="mee-detail-card"><h4>${escapeHTML(name)}</h4><p>${escapeHTML(description)}</p></div>
        `).join("")}
      </div>`;

    $("#lesson-operation-content").innerHTML = `<p>${escapeHTML(unit.operation)}</p>`;
    $("#lesson-engineering-content").innerHTML = `<ul>${unit.engineering.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;

    $("#lesson-faults-content").innerHTML = `
      <div class="mee-detail-grid">
        ${unit.faults.map(([name, description]) => `
          <div class="mee-detail-card"><h4>${escapeHTML(name)}</h4><p>${escapeHTML(description)}</p></div>
        `).join("")}
      </div>`;

    $("#lesson-safety-content").innerHTML = `<p>${escapeHTML(unit.safety)}</p>`;
    $("#lesson-case-content").innerHTML = `<p>${escapeHTML(unit.caseStudy)}</p>`;

    $("#lesson-equation-content").innerHTML = `
      <div class="mee-equation-display">${escapeHTML(unit.equation)}</div>
      <div class="mee-variable-list">
        ${unit.variables.map(([symbol, meaning]) => `
          <div><b>${escapeHTML(symbol)}</b> — ${escapeHTML(meaning)}</div>
        `).join("")}
      </div>`;

    $("#lesson-example-content").innerHTML = `
      <div class="mee-worked-example">
        <strong>Engineering calculation</strong>
        <p>${escapeHTML(unit.example)}</p>
      </div>`;

    $("#lesson-diagram-content").innerHTML = `
      <div class="mee-lesson-diagram">
        ${diagramMarkup(unit.diagram)}
      </div>
      <p class="diagram-caption">Explanatory engineering schematic — not a construction drawing, approved shipboard single-line diagram or manufacturer wiring diagram.</p>`;

    $("#lesson-references-content").innerHTML = `
      <div class="mee-reference-list">
        ${unit.references.map(([title, description, url]) => `
          <div class="mee-reference-item">
            <strong>${escapeHTML(title)}</strong>
            <p>${escapeHTML(description)}</p>
            <a href="${safeURL(url)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a>
          </div>
        `).join("")}
      </div>`;

    $("#previous-unit").disabled = index === 0;
    $("#next-unit").disabled = index === units.length - 1;
    $("#mark-studied").textContent = completed.has(index) ? "Studied ✓" : "Mark as Studied ✓";

    $$(".mee-unit-navigation button").forEach((button, i) => {
      button.classList.toggle("active", i === index);
      if (i === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });

    $$(".mee-unit-card").forEach((card, i) => card.classList.toggle("active", i === index));

    $("#lesson-view").hidden = false;
    $("#learning-units").hidden = true;

    if (scroll) $("#lesson-view").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function showUnitList() {
    $("#lesson-view").hidden = true;
    $("#learning-units").hidden = false;
    $("#learning-units").scrollIntoView({ behavior: "smooth", block: "start" });
    renderListStatus();
  }

  function openUnitFromEvent(event) {
    const button = event.target.closest("[data-unit]");
    if (!button) return;
    renderUnit(Number(button.dataset.unit));
  }

  unitGrid.addEventListener("click", openUnitFromEvent);
  unitNavigation.addEventListener("click", openUnitFromEvent);
  $("#back-to-units").addEventListener("click", showUnitList);
  $("#back-to-units-bottom").addEventListener("click", showUnitList);
  $("#previous-unit").addEventListener("click", () => renderUnit(activeUnit - 1));
  $("#next-unit").addEventListener("click", () => renderUnit(activeUnit + 1));

  $("#mark-studied").addEventListener("click", () => {
    if (completed.has(activeUnit)) completed.delete(activeUnit);
    else completed.add(activeUnit);
    $("#mark-studied").textContent = completed.has(activeUnit) ? "Studied ✓" : "Mark as Studied ✓";
    renderListStatus();
  });

  buildUnitIndex();
  updateProgress();

  /* =========================================================
     03. ENGINEERING VISUAL LAB
     Click a visual card to inspect components and explanations.
  ========================================================= */

  const visualData = {
    generation: {
      title: "Shipboard Alternator — Main Components",
      intro: "An alternator converts mechanical shaft power into electrical power by electromagnetic induction. The diagram is a simplified educational representation.",
      diagram: "generator",
      components: [
        ["Stator core", "A laminated magnetic core that supports the stationary armature windings and provides a path for magnetic flux."],
        ["Stator windings", "Three-phase windings in which the generated AC voltage is induced."],
        ["Rotor field system", "Produces the magnetic field that rotates relative to the stator."],
        ["Excitation system", "Supplies field current and supports voltage regulation."],
        ["AVR", "Monitors terminal voltage and adjusts excitation according to the generator control design."],
        ["Bearings and shaft", "Support rotation and transmit mechanical input from the prime mover."]
      ],
      operation: "The prime mover rotates the rotor. Its magnetic field cuts the stator winding conductors and induces three-phase voltage. The AVR controls excitation to regulate voltage, while the governor controls prime-mover speed and influences frequency.",
      note: "A normal voltage indication does not prove the complete generator is healthy. Check frequency, load, excitation, current balance, cooling, vibration and protective indications."
    },
    switchboard: {
      title: "Main Switchboard — Distribution Architecture",
      intro: "The main switchboard connects generator sources to busbars and outgoing feeders. The actual arrangement must be read from the vessel's approved single-line diagram.",
      diagram: "switchboard",
      components: [
        ["Generator incoming breaker", "Connects the generator to the busbar and provides switching and protective functions."],
        ["Main busbar", "A common conductor assembly that distributes electrical energy to connected feeders."],
        ["Bus-section or bus-tie breaker", "Connects or separates bus sections when permitted by the approved electrical design."],
        ["Outgoing feeder breaker", "Supplies and protects a downstream circuit or consumer."],
        ["Protection relay", "Detects specified abnormal conditions and initiates protective action."],
        ["Metering", "Provides voltage, current, frequency and power measurements for monitoring."]
      ],
      operation: "Generator power enters through an incoming breaker and is distributed through busbars to feeders. Protective devices isolate faults according to the designed coordination scheme. Bus-section arrangements can limit the extent of an interruption.",
      note: "Never infer the permitted operating configuration from a simplified diagram. Consult the actual vessel single-line diagram and approved operating procedures."
    },
    motor: {
      title: "Three-Phase Induction Motor — Cutaway",
      intro: "An induction motor uses a rotating stator field to induce rotor current and develop electromagnetic torque.",
      diagram: "motor",
      components: [
        ["Stator", "Contains three-phase windings that create the rotating magnetic field."],
        ["Rotor", "Carries induced currents in a squirrel-cage or another rotor arrangement and develops torque."],
        ["Air gap", "The clearance between stator and rotor. Its uniformity influences magnetic forces and performance."],
        ["Shaft", "Transfers mechanical output to the driven equipment."],
        ["Bearings", "Support the rotor and maintain alignment."],
        ["Cooling path", "Removes heat from windings, core and other motor components."]
      ],
      operation: "Three-phase stator currents establish a rotating magnetic field. Relative motion induces rotor currents; their interaction with the field produces torque. Under load, the rotor runs below synchronous speed by an amount determined by slip.",
      note: "A motor that hums or draws current without accelerating may have a mechanical load problem, supply fault, phase issue or winding fault. Do not assume the motor itself is the only possible cause."
    },
    transformer: {
      title: "Power Transformer — Magnetic Circuit",
      intro: "A transformer transfers AC energy between windings through mutual electromagnetic induction.",
      diagram: "transformer",
      components: [
        ["Primary winding", "Receives electrical input and establishes alternating magnetic flux."],
        ["Magnetic core", "Provides a low-reluctance flux path; laminated construction reduces eddy-current loss."],
        ["Secondary winding", "Delivers transformed voltage to the connected load."],
        ["Insulation system", "Separates live conductors and provides electrical and thermal withstand."],
        ["Cooling arrangement", "Transfers heat away from windings and core according to transformer design."]
      ],
      operation: "AC in the primary winding creates changing flux in the core. The flux links the secondary winding and induces voltage. Under load, secondary current flows and the primary draws corresponding current to transfer power.",
      note: "Transformer ratio alone does not establish suitability. Confirm frequency, rating, vector group, impedance, insulation, cooling and protection."
    },
    emergency: {
      title: "Emergency Electrical Power Architecture",
      intro: "The emergency power arrangement supplies designated essential services when the main source is unavailable.",
      diagram: "emergency",
      components: [
        ["Emergency generator", "Provides emergency electrical power where this is the approved emergency source."],
        ["Emergency switchboard", "Receives and distributes power to designated emergency consumers."],
        ["Starting and control system", "Starts and controls the emergency source under the approved sequence."],
        ["Emergency batteries", "Support designated services for the required duration."],
        ["Essential loads", "Consumers identified by the vessel's statutory and approved design requirements."]
      ],
      operation: "When the main supply fails, the emergency arrangement detects the condition and initiates the designed response. The emergency source or batteries maintain designated essential services according to the vessel's approved architecture.",
      note: "The exact emergency source, location, duration and consumer list are vessel-specific and governed by applicable requirements."
    },
    protection: {
      title: "Electrical Protection Chain",
      intro: "Protection detects abnormal electrical conditions and initiates circuit interruption to limit equipment damage and hazards.",
      diagram: "protection",
      components: [
        ["Current transformer", "Provides a scaled current signal to metering or protective relays."],
        ["Protective relay", "Evaluates measured quantities against defined protection functions and settings."],
        ["Trip circuit", "Transfers the trip command to the breaker operating mechanism."],
        ["Circuit breaker", "Interrupts the circuit within its rated operating and breaking capability."],
        ["Protected feeder", "The circuit or equipment whose fault must be detected and isolated."]
      ],
      operation: "The current transformer or other sensor provides a signal to the relay. When the configured protection condition is met, the relay commands the breaker to open. The protective scheme must be coordinated with the network and equipment withstand.",
      note: "Do not change relay settings or bypass trips without an authorised engineering study and approval."
    }
  };

  function diagramMarkup(type) {
    const diagrams = {
      basic: `<svg viewBox="0 0 520 190" role="img" aria-label="Basic DC circuit schematic">
        <g fill="none" stroke="#c084fc" stroke-width="3">
          <path d="M95 80 H190 M270 80 H425 V145 H95 V80"/>
          <path d="M190 80 L205 65 L225 95 L245 65 L270 80"/>
          <path d="M95 80 V55 M80 55 H110 M85 65 H105"/>
        </g>
        <g fill="#fff" font-size="12"><text x="55" y="35">DC SOURCE</text><text x="210" y="45">RESISTIVE LOAD</text><text x="425" y="165">RETURN</text></g>
        <g fill="#38bdf8"><circle cx="145" cy="80" r="4"/><circle cx="320" cy="80" r="4"/></g>
      </svg>`,
      dc: `<svg viewBox="0 0 520 220" role="img" aria-label="Parallel DC circuit">
        <g fill="none" stroke="#c084fc" stroke-width="3"><path d="M70 60 H450 V180 H70 Z"/><path d="M70 60 V35 M55 35 H85 M60 45 H80"/><path d="M180 60 V110 M165 110 H195 M165 125 H195 M180 125 V180"/><path d="M330 60 V110 M315 110 H345 M315 125 H345 M330 125 V180"/></g>
        <g fill="#fff" font-size="12"><text x="40" y="20">DC</text><text x="150" y="150">R1</text><text x="300" y="150">R2</text></g>
      </svg>`,
      wave: `<svg viewBox="0 0 520 220" role="img" aria-label="AC sine wave">
        <path d="M25 110 H495 M55 20 V195" stroke="#716b91" stroke-width="1.5" fill="none"/>
        <path d="M55 110 C90 20 125 20 160 110 S230 200 265 110 S335 20 370 110 S440 200 475 110" fill="none" stroke="#c084fc" stroke-width="3"/>
        <g fill="#38bdf8" font-size="12"><text x="485" y="130">t</text><text x="25" y="17">V</text></g>
      </svg>`,
      threephase: `<svg viewBox="0 0 520 230" role="img" aria-label="Three-phase sine waveforms">
        <path d="M25 115 H495 M55 20 V210" stroke="#716b91" stroke-width="1.5" fill="none"/>
        <path d="M55 115 C85 25 115 25 145 115 S205 205 235 115 S295 25 325 115 S385 205 415 115 S475 25 495 85" stroke="#c084fc" stroke-width="2.5" fill="none"/>
        <path d="M55 195 C85 105 115 105 145 195 S205 285 235 195 S295 105 325 195 S385 285 415 195" stroke="#38bdf8" stroke-width="2.5" fill="none" transform="translate(0,-80)"/>
        <path d="M55 35 C85 125 115 125 145 35 S205 -55 235 35 S295 125 325 35 S385 -55 415 35" stroke="#f0c46a" stroke-width="2.5" fill="none" transform="translate(0,80)"/>
        <g fill="#fff" font-size="11"><text x="420" y="22">A</text><text x="420" y="45">B</text><text x="420" y="68">C</text></g>
      </svg>`,
      powertriangle: `<svg viewBox="0 0 520 230" role="img" aria-label="Power triangle">
        <path d="M110 180 L400 180 L400 55 Z" fill="rgba(147,51,234,.12)" stroke="#c084fc" stroke-width="3"/>
        <path d="M110 180 H400" stroke="#38bdf8" stroke-width="3"/>
        <path d="M400 180 V55" stroke="#f0c46a" stroke-width="3"/>
        <g fill="#fff" font-size="13"><text x="230" y="205">P — kW</text><text x="415" y="120">Q — kvar</text><text x="235" y="95">S — kVA</text><text x="120" y="168">φ</text></g>
      </svg>`,
      magnetic: `<svg viewBox="0 0 520 220" role="img" aria-label="Electromagnetic induction schematic">
        <rect x="175" y="45" width="170" height="130" rx="10" fill="none" stroke="#f0c46a" stroke-width="10"/>
        <path d="M205 75 C225 45 245 105 265 75 S305 105 325 75 M205 145 C225 115 245 175 265 145 S305 175 325 145" stroke="#c084fc" stroke-width="4" fill="none"/>
        <path d="M65 110 H150 M370 110 H455" stroke="#38bdf8" stroke-width="3"/>
        <g fill="#fff" font-size="12"><text x="60" y="90">FLUX</text><text x="380" y="90">INDUCED EMF</text><text x="225" y="25">MAGNETIC CORE</text></g>
      </svg>`,
      generator: `<svg viewBox="0 0 520 260" role="img" aria-label="Alternator cutaway schematic">
        <circle cx="250" cy="130" r="92" fill="#11132f" stroke="#c084fc" stroke-width="4"/>
        <circle cx="250" cy="130" r="50" fill="#26194a" stroke="#f0c46a" stroke-width="3"/>
        <circle cx="250" cy="130" r="14" fill="#38bdf8"/>
        <g stroke="#38bdf8" stroke-width="8" fill="none"><path d="M250 80 V55"/><path d="M300 130 H325"/><path d="M250 180 V205"/><path d="M200 130 H175"/></g>
        <g fill="#fff" font-size="12"><text x="220" y="20">STATOR</text><text x="340" y="135">WINDING</text><text x="265" y="135">ROTOR</text><text x="15" y="135">AIR GAP</text></g>
      </svg>`,
      switchboard: `<svg viewBox="0 0 520 250" role="img" aria-label="Switchboard single line schematic">
        <rect x="30" y="25" width="460" height="200" rx="10" fill="#11132f" stroke="#c084fc" stroke-width="2"/>
        <path d="M70 90 H450" stroke="#f0c46a" stroke-width="7"/>
        <g stroke="#38bdf8" stroke-width="3" fill="none"><path d="M110 90 V145 M210 90 V145 M310 90 V145 M410 90 V145"/></g>
        <g fill="#161a3a" stroke="#c084fc" stroke-width="2"><rect x="92" y="145" width="36" height="35"/><rect x="192" y="145" width="36" height="35"/><rect x="292" y="145" width="36" height="35"/><rect x="392" y="145" width="36" height="35"/></g>
        <g fill="#fff" font-size="11"><text x="190" y="55">MAIN BUSBAR</text><text x="90" y="205">FEEDER 1</text><text x="190" y="205">FEEDER 2</text><text x="290" y="205">FEEDER 3</text><text x="390" y="205">FEEDER 4</text></g>
      </svg>`,
      motor: `<svg viewBox="0 0 520 260" role="img" aria-label="Induction motor cutaway">
        <ellipse cx="260" cy="130" rx="170" ry="90" fill="#171735" stroke="#c084fc" stroke-width="4"/>
        <ellipse cx="260" cy="130" rx="125" ry="62" fill="#0b1930" stroke="#38bdf8" stroke-width="3"/>
        <ellipse cx="260" cy="130" rx="55" ry="42" fill="#39204e" stroke="#f0c46a" stroke-width="3"/>
        <path d="M315 130 H470" stroke="#c084fc" stroke-width="12"/>
        <g fill="#fff" font-size="12"><text x="215" y="30">STATOR</text><text x="225" y="135">ROTOR</text><text x="390" y="110">SHAFT</text><text x="25" y="135">FRAME</text></g>
      </svg>`,
      transformer: `<svg viewBox="0 0 520 240" role="img" aria-label="Transformer diagram">
        <path d="M200 45 V195 H320 V45" stroke="#f0c46a" stroke-width="13" fill="none"/>
        <path d="M115 70 q-25 12 0 24 t0 24 t0 24 t0 24" stroke="#38bdf8" stroke-width="6" fill="none"/>
        <path d="M405 70 q-25 12 0 24 t0 24 t0 24 t0 24" stroke="#c084fc" stroke-width="6" fill="none"/>
        <g fill="#fff" font-size="12"><text x="65" y="35">PRIMARY</text><text x="360" y="35">SECONDARY</text><text x="215" y="220">CORE</text></g>
      </svg>`,
      emergency: `<svg viewBox="0 0 520 220" role="img" aria-label="Emergency power flow">
        <rect x="15" y="70" width="135" height="75" rx="9" fill="#251a45" stroke="#c084fc" stroke-width="2"/>
        <rect x="190" y="70" width="135" height="75" rx="9" fill="#302541" stroke="#f0c46a" stroke-width="2"/>
        <rect x="365" y="70" width="140" height="75" rx="9" fill="#142d35" stroke="#5eead4" stroke-width="2"/>
        <path d="M150 107 H190 M325 107 H365" stroke="#38bdf8" stroke-width="4"/>
        <g fill="#fff" font-size="12" text-anchor="middle"><text x="82" y="100">EMERGENCY</text><text x="82" y="118">SOURCE</text><text x="257" y="100">EMERGENCY</text><text x="257" y="118">BOARD</text><text x="435" y="100">ESSENTIAL</text><text x="435" y="118">LOADS</text></g>
      </svg>`,
      protection: `<svg viewBox="0 0 520 220" role="img" aria-label="Protection chain">
        <path d="M35 110 H485" stroke="#38bdf8" stroke-width="4"/>
        <rect x="90" y="75" width="75" height="70" rx="8" fill="#251b43" stroke="#c084fc" stroke-width="2"/>
        <rect x="220" y="75" width="75" height="70" rx="8" fill="#392b25" stroke="#f0c46a" stroke-width="2"/>
        <rect x="350" y="75" width="75" height="70" rx="8" fill="#123137" stroke="#5eead4" stroke-width="2"/>
        <g fill="#fff" font-size="12" text-anchor="middle"><text x="127" y="115">CT</text><text x="257" y="115">RELAY</text><text x="387" y="115">BREAKER</text></g>
      </svg>`,
      earth: `<svg viewBox="0 0 520 220" role="img" aria-label="Insulation monitoring concept">
        <path d="M90 70 H430 M90 110 H430" stroke="#c084fc" stroke-width="4"/>
        <path d="M260 110 V165 M235 165 H285 M242 175 H278 M250 185 H270" stroke="#5eead4" stroke-width="3" fill="none"/>
        <rect x="210" y="25" width="100" height="55" rx="8" fill="#211b45" stroke="#f0c46a" stroke-width="2"/>
        <g fill="#fff" font-size="12" text-anchor="middle"><text x="260" y="48">INSULATION</text><text x="260" y="64">MONITOR</text></g>
        <path d="M260 80 V110" stroke="#f0c46a" stroke-width="2"/>
      </svg>`,
      vfd: `<svg viewBox="0 0 520 230" role="img" aria-label="Variable frequency drive block diagram">
        <g fill="#171735" stroke="#c084fc" stroke-width="2"><rect x="15" y="70" width="105" height="80" rx="8"/><rect x="145" y="70" width="105" height="80" rx="8"/><rect x="275" y="70" width="105" height="80" rx="8"/><rect x="405" y="70" width="100" height="80" rx="8"/></g>
        <g stroke="#38bdf8" stroke-width="3"><path d="M120 110 H145 M250 110 H275 M380 110 H405"/></g>
        <g fill="#fff" font-size="11" text-anchor="middle"><text x="67" y="105">RECTIFIER</text><text x="197" y="105">DC LINK</text><text x="327" y="105">INVERTER</text><text x="455" y="105">MOTOR</text></g>
      </svg>`,
      battery: `<svg viewBox="0 0 520 220" role="img" aria-label="Battery bank schematic">
        <g fill="#181735" stroke="#c084fc" stroke-width="3"><rect x="55" y="70" width="105" height="90" rx="8"/><rect x="205" y="70" width="105" height="90" rx="8"/><rect x="355" y="70" width="105" height="90" rx="8"/></g>
        <g stroke="#38bdf8" stroke-width="4"><path d="M160 115 H205 M310 115 H355"/></g>
        <g fill="#fff" font-size="12" text-anchor="middle"><text x="107" y="120">CELL 1</text><text x="257" y="120">CELL 2</text><text x="407" y="120">CELL 3</text></g>
        <g stroke="#f0c46a" stroke-width="3"><path d="M90 55 V70 M82 55 H98 M240 55 V70 M232 55 H248 M390 55 V70 M382 55 H398"/></g>
      </svg>`,
      cable: `<svg viewBox="0 0 520 220" role="img" aria-label="Marine electrical cable cross-section">
        <circle cx="260" cy="110" r="88" fill="#1b1839" stroke="#c084fc" stroke-width="7"/>
        <circle cx="260" cy="110" r="65" fill="#252a4b" stroke="#38bdf8" stroke-width="7"/>
        <circle cx="260" cy="110" r="40" fill="#3d2a4d" stroke="#f0c46a" stroke-width="7"/>
        <circle cx="260" cy="110" r="17" fill="#d6b46a"/>
        <g fill="#fff" font-size="11"><text x="370" y="35">SHEATH</text><text x="370" y="75">ARMOUR / SCREEN</text><text x="370" y="115">INSULATION</text><text x="370" y="155">CONDUCTOR</text></g>
      </svg>`,
      measurement: `<svg viewBox="0 0 520 220" role="img" aria-label="Electrical measurement setup">
        <path d="M40 110 H480" stroke="#38bdf8" stroke-width="4"/>
        <rect x="190" y="55" width="140" height="110" rx="12" fill="#171735" stroke="#c084fc" stroke-width="3"/>
        <rect x="210" y="75" width="100" height="35" rx="5" fill="#102a34" stroke="#5eead4"/>
        <text x="260" y="98" text-anchor="middle" fill="#fff" font-size="13">440 V</text>
        <path d="M260 165 V190 M245 190 H275" stroke="#f0c46a" stroke-width="3"/>
      </svg>`,
      control: `<svg viewBox="0 0 520 220" role="img" aria-label="Control system signal flow">
        <g fill="#171735" stroke="#c084fc" stroke-width="2"><rect x="15" y="75" width="110" height="70" rx="8"/><rect x="205" y="75" width="110" height="70" rx="8"/><rect x="395" y="75" width="110" height="70" rx="8"/></g>
        <g stroke="#38bdf8" stroke-width="3"><path d="M125 110 H205 M315 110 H395"/></g>
        <g fill="#fff" font-size="12" text-anchor="middle"><text x="70" y="115">SENSOR</text><text x="260" y="115">PLC</text><text x="450" y="115">ACTUATOR</text></g>
      </svg>`,
      pms: `<svg viewBox="0 0 520 230" role="img" aria-label="Power management system">
        <rect x="180" y="20" width="160" height="55" rx="8" fill="#211b45" stroke="#c084fc" stroke-width="2"/>
        <path d="M260 75 V110 M85 110 H435 M85 110 V145 M260 110 V145 M435 110 V145" stroke="#38bdf8" stroke-width="3" fill="none"/>
        <g fill="#171735" stroke="#f0c46a" stroke-width="2"><rect x="25" y="145" width="120" height="55" rx="7"/><rect x="200" y="145" width="120" height="55" rx="7"/><rect x="375" y="145" width="120" height="55" rx="7"/></g>
        <g fill="#fff" font-size="11" text-anchor="middle"><text x="260" y="43">POWER MANAGEMENT</text><text x="85" y="177">GENERATOR 1</text><text x="260" y="177">GENERATOR 2</text><text x="435" y="177">LOADS</text></g>
      </svg>`,
      shore: `<svg viewBox="0 0 520 220" role="img" aria-label="Shore power interface">
        <rect x="20" y="65" width="130" height="85" rx="8" fill="#171735" stroke="#38bdf8" stroke-width="2"/>
        <rect x="195" y="65" width="130" height="85" rx="8" fill="#211b45" stroke="#c084fc" stroke-width="2"/>
        <rect x="370" y="65" width="130" height="85" rx="8" fill="#172c32" stroke="#5eead4" stroke-width="2"/>
        <path d="M150 108 H195 M325 108 H370" stroke="#f0c46a" stroke-width="4"/>
        <g fill="#fff" font-size="11" text-anchor="middle"><text x="85" y="105">SHORE</text><text x="85" y="122">SUPPLY</text><text x="260" y="105">INTERFACE</text><text x="260" y="122">PROTECTION</text><text x="435" y="105">SHIPBOARD</text><text x="435" y="122">NETWORK</text></g>
      </svg>`,
      maintenance: `<svg viewBox="0 0 520 220" role="img" aria-label="Electrical maintenance monitoring">
        <circle cx="260" cy="110" r="65" fill="#171735" stroke="#c084fc" stroke-width="3"/>
        <path d="M260 110 L260 60 M260 110 L305 135" stroke="#38bdf8" stroke-width="4"/>
        <g fill="#fff" font-size="12"><text x="25" y="45">TEMPERATURE</text><text x="365" y="45">VIBRATION</text><text x="30" y="190">INSULATION</text><text x="370" y="190">LOAD TREND</text></g>
        <path d="M110 55 L190 90 M410 55 L330 90 M110 175 L190 135 M410 175 L330 135" stroke="#f0c46a" stroke-width="2" stroke-dasharray="5 5"/>
      </svg>`,
      diagnosis: `<svg viewBox="0 0 520 220" role="img" aria-label="Fault diagnosis process">
        <g fill="#171735" stroke="#c084fc" stroke-width="2"><rect x="10" y="75" width="105" height="65" rx="8"/><rect x="140" y="75" width="105" height="65" rx="8"/><rect x="270" y="75" width="105" height="65" rx="8"/><rect x="400" y="75" width="110" height="65" rx="8"/></g>
        <g stroke="#38bdf8" stroke-width="3"><path d="M115 108 H140 M245 108 H270 M375 108 H400"/></g>
        <g fill="#fff" font-size="10" text-anchor="middle"><text x="62" y="103">OBSERVE</text><text x="62" y="118">SYMPTOM</text><text x="192" y="103">VERIFY</text><text x="192" y="118">DATA</text><text x="322" y="103">TEST</text><text x="322" y="118">CAUSE</text><text x="455" y="103">CONFIRM</text><text x="455" y="118">REPAIR</text></g>
      </svg>`,
      compliance: `<svg viewBox="0 0 520 220" role="img" aria-label="Marine electrical compliance framework">
        <rect x="160" y="15" width="200" height="50" rx="8" fill="#211b45" stroke="#c084fc" stroke-width="2"/>
        <path d="M260 65 V95 M90 95 H430 M90 95 V130 M260 95 V130 M430 95 V130" stroke="#38bdf8" stroke-width="3" fill="none"/>
        <g fill="#171735" stroke="#f0c46a" stroke-width="2"><rect x="25" y="130" width="130" height="55" rx="8"/><rect x="195" y="130" width="130" height="55" rx="8"/><rect x="365" y="130" width="130" height="55" rx="8"/></g>
        <g fill="#fff" font-size="11" text-anchor="middle"><text x="260" y="45">VESSEL COMPLIANCE</text><text x="90" y="162">FLAG / SOLAS</text><text x="260" y="162">CLASS / IEC</text><text x="430" y="162">APPROVED DESIGN</text></g>
      </svg>`,
      hybrid: `<svg viewBox="0 0 520 230" role="img" aria-label="Hybrid marine electrical system">
        <g fill="#171735" stroke="#c084fc" stroke-width="2"><rect x="15" y="25" width="130" height="55" rx="8"/><rect x="15" y="145" width="130" height="55" rx="8"/><rect x="195" y="85" width="130" height="65" rx="8"/><rect x="375" y="85" width="130" height="65" rx="8"/></g>
        <path d="M145 52 H195 M145 172 L195 130 M325 117 H375" stroke="#38bdf8" stroke-width="3"/>
        <g fill="#fff" font-size="11" text-anchor="middle"><text x="80" y="58">GENERATOR</text><text x="80" y="178">BATTERY</text><text x="260" y="112">POWER</text><text x="260" y="128">CONVERTER</text><text x="440" y="112">SHIP LOADS</text><text x="440" y="128">/ PROPULSION</text></g>
      </svg>`
    };
    return diagrams[type] || diagrams.basic;
  }

  const modal = $("#visual-modal");
  const modalClose = $("#modal-close");
  let lastFocused = null;

  function openVisual(key, trigger) {
    const data = visualData[key];
    if (!data) return;

    lastFocused = trigger || document.activeElement;
    $("#visual-modal-title").textContent = data.title;
    $("#visual-modal-intro").textContent = data.intro;
    $("#visual-modal-diagram").innerHTML = diagramMarkup(data.diagram);
    $("#visual-modal-components").innerHTML = data.components.map(([name, description]) => `
      <div class="mee-component-item">
        <strong>${escapeHTML(name)}</strong>
        <p>${escapeHTML(description)}</p>
      </div>
    `).join("");
    $("#visual-modal-operation").textContent = data.operation;
    $("#visual-modal-note").textContent = data.note;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeVisual() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  $$(".mee-visual-card[data-visual]").forEach(card => {
    card.addEventListener("click", () => openVisual(card.dataset.visual, card));
  });

  modalClose.addEventListener("click", closeVisual);
  $$("[data-close-modal]").forEach(item => item.addEventListener("click", closeVisual));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeVisual();

    if (event.key === "Tab" && modal.classList.contains("open")) {
      const focusable = $$("button, a, input, [tabindex]:not([tabindex='-1'])", modal)
        .filter(element => !element.disabled);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* =========================================================
     04. ENGINEERING CALCULATORS
  ========================================================= */

  function readNumber(selector) {
    const value = Number($(selector).value);
    return Number.isFinite(value) ? value : NaN;
  }

  function result(selector, message, error = false) {
    const output = $(selector);
    output.textContent = message;
    output.style.color = error ? "#fb7185" : "";
    output.style.borderColor = error ? "rgba(251,113,133,.4)" : "";
  }

  function fmt(value, digits = 2) {
    return new Intl.NumberFormat("en-US", { maximumFractionDigits: digits }).format(value);
  }

  $("#calculate-power").addEventListener("click", () => {
    const voltage = readNumber("#power-voltage");
    const current = readNumber("#power-current");
    const pf = readNumber("#power-pf");

    if (!(voltage > 0) || !(current >= 0) || !(pf > 0 && pf <= 1)) {
      result("#power-result", "Enter positive voltage, non-negative current and PF between 0 and 1.", true);
      return;
    }

    const power = Math.sqrt(3) * voltage * current * pf / 1000;
    result("#power-result", `P = ${fmt(power, 3)} kW`);
  });

  $("#calculate-ohm").addEventListener("click", () => {
    const voltage = readNumber("#ohm-voltage");
    const resistance = readNumber("#ohm-resistance");

    if (!(voltage >= 0) || !(resistance > 0)) {
      result("#ohm-result", "Voltage must be non-negative and resistance must be greater than zero.", true);
      return;
    }

    result("#ohm-result", `I = ${fmt(voltage / resistance, 4)} A`);
  });

  $("#calculate-transformer").addEventListener("click", () => {
    const vp = readNumber("#transformer-primary");
    const np = readNumber("#transformer-np");
    const ns = readNumber("#transformer-ns");

    if (!(vp > 0) || !(np > 0) || !(ns > 0)) {
      result("#transformer-result", "All values must be greater than zero.", true);
      return;
    }

    result("#transformer-result", `Vs = ${fmt(vp * ns / np, 3)} V`);
  });

  $("#calculate-pf").addEventListener("click", () => {
    const p = readNumber("#pf-active");
    const pf = readNumber("#pf-value");

    if (!(p >= 0) || !(pf > 0 && pf <= 1)) {
      result("#pf-result", "Enter non-negative active power and PF between 0 and 1.", true);
      return;
    }

    const s = p / pf;
    const q = Math.sqrt(Math.max(0, s * s - p * p));
    result("#pf-result", `S = ${fmt(s, 2)} kVA · Q = ${fmt(q, 2)} kvar`);
  });

  /* =========================================================
     05. OPERATIONAL CASE STUDY
  ========================================================= */

  const caseButtons = $$("#case-options button");
  const caseFeedback = $("#case-feedback");

  caseButtons.forEach(button => {
    button.addEventListener("click", () => {
      caseButtons.forEach(option => {
        option.disabled = true;
        option.classList.remove("correct", "incorrect");
      });

      const correct = button.dataset.answer === "b";
      if (correct) {
        button.classList.add("correct");
        caseFeedback.textContent = "Correct. Establish the actual bus condition, identify the initiating trip indication and verify the remaining generation capacity and essential loads. A bus-tie action or load restoration must follow the approved electrical operating procedure.";
      } else {
        button.classList.add("incorrect");
        $("#case-options [data-answer='b']").classList.add("correct");
        caseFeedback.textContent = "That is not a defensible first priority. Closing a bus tie without verifying system conditions or disabling protection can create a second fault or worsen the event. First establish the actual condition using approved indications and procedures.";
      }
    });
  });

  /* =========================================================
     06. FINAL ASSESSMENT — 20 QUESTIONS
  ========================================================= */

  const questions = [
    {
      topic: "ELECTRICAL FUNDAMENTALS",
      question: "Which statement correctly defines electric current?",
      answers: [
        "Electrical energy stored per unit volume",
        "Rate of flow of electric charge",
        "Opposition to current flow",
        "Potential difference between two points"
      ],
      correct: 1,
      explanation: "Current is the rate of electric charge flow, I = dQ/dt, and is measured in amperes."
    },
    {
      topic: "DC CIRCUITS",
      question: "A 24 V source is connected to a 12 Ω resistive load. What current flows?",
      answers: ["0.5 A", "2 A", "12 A", "288 A"],
      correct: 1,
      explanation: "Ohm's law gives I = V/R = 24/12 = 2 A."
    },
    {
      topic: "AC FUNDAMENTALS",
      question: "For a pure sinusoidal waveform, RMS voltage is equal to:",
      answers: [
        "Peak voltage multiplied by √2",
        "Peak voltage divided by √2",
        "Peak-to-peak voltage divided by 2π",
        "Peak voltage multiplied by frequency"
      ],
      correct: 1,
      explanation: "For a pure sinusoid, Vrms = Vpeak/√2. This relationship does not generally apply to distorted waveforms."
    },
    {
      topic: "THREE-PHASE SYSTEMS",
      question: "In a balanced star-connected three-phase system, line voltage is:",
      answers: [
        "Equal to phase voltage",
        "√3 times phase voltage",
        "Three times phase voltage",
        "Half the phase voltage"
      ],
      correct: 1,
      explanation: "For a balanced star connection, VL = √3 Vph, while line current equals phase current."
    },
    {
      topic: "POWER FACTOR",
      question: "A load consumes 80 kW at a power factor of 0.8. What is its apparent power?",
      answers: ["64 kVA", "80 kVA", "100 kVA", "180 kVA"],
      correct: 2,
      explanation: "S = P/PF = 80/0.8 = 100 kVA."
    },
    {
      topic: "ELECTROMAGNETISM",
      question: "Faraday's law relates induced electromotive force to:",
      answers: [
        "The rate of change of magnetic flux linkage",
        "The resistance of the external load only",
        "The mass of the rotor",
        "The temperature of the stator only"
      ],
      correct: 0,
      explanation: "Faraday's law states that induced emf is proportional to the rate of change of magnetic flux linkage."
    },
    {
      topic: "GENERATORS",
      question: "What primarily determines the frequency of a synchronous generator?",
      answers: [
        "Prime-mover speed and number of poles",
        "Generator bearing temperature",
        "Cable cross-sectional area",
        "Reactive load alone"
      ],
      correct: 0,
      explanation: "Synchronous speed is Ns = 120f/P. The prime-mover speed and pole count determine generated frequency."
    },
    {
      topic: "GENERATOR CONTROL",
      question: "In conventional generator operation, which control primarily influences active power sharing?",
      answers: ["Governor / prime-mover input", "AVR excitation only", "Insulation monitor", "Transformer tap changer only"],
      correct: 0,
      explanation: "Governor and prime-mover torque control influence active power sharing. Excitation and AVR behaviour primarily influence voltage and reactive power sharing."
    },
    {
      topic: "SYNCHRONISATION",
      question: "Which condition is NOT a valid synchronising requirement before connecting an incoming generator to a live bus?",
      answers: [
        "Correct phase sequence",
        "Suitable voltage match",
        "Suitable frequency and phase-angle match",
        "Maximum possible voltage difference"
      ],
      correct: 3,
      explanation: "Voltage, frequency, phase sequence and phase angle must be within permitted limits. A large voltage difference is not acceptable."
    },
    {
      topic: "SWITCHBOARDS",
      question: "What is the principal function of a main switchboard busbar?",
      answers: [
        "Store electrical energy chemically",
        "Provide a common electrical connection for distribution",
        "Convert AC to DC",
        "Regulate prime-mover speed"
      ],
      correct: 1,
      explanation: "Busbars form common electrical nodes connecting sources and feeders in the distribution system."
    },
    {
      topic: "TRANSFORMERS",
      question: "An ideal transformer has 1000 primary turns and 250 secondary turns. With 440 V primary voltage, the secondary voltage is:",
      answers: ["55 V", "110 V", "220 V", "1760 V"],
      correct: 1,
      explanation: "Vs/Vp = Ns/Np, so Vs = 440 × 250/1000 = 110 V."
    },
    {
      topic: "PROTECTION",
      question: "What is the main purpose of electrical protection coordination?",
      answers: [
        "Make every breaker trip simultaneously",
        "Allow the protective device nearest the fault to operate first where designed",
        "Prevent all current from flowing",
        "Increase the generator frequency during a fault"
      ],
      correct: 1,
      explanation: "Selectivity aims to isolate the faulted circuit while maintaining supply to unaffected parts of the system."
    },
    {
      topic: "INSULATION MONITORING",
      question: "Why should a first earth-fault alarm in an unearthed shipboard system not be ignored?",
      answers: [
        "It always means the generator has stopped",
        "It reduces the insulation safety margin and a second fault may be dangerous",
        "It proves that all cables are healthy",
        "It automatically increases system voltage"
      ],
      correct: 1,
      explanation: "A first fault may not produce high current in an unearthed arrangement, but it indicates insulation deterioration and increases the risk of a second fault."
    },
    {
      topic: "ELECTRIC MOTORS",
      question: "An induction motor rotor normally runs below synchronous speed under motoring load because:",
      answers: [
        "Slip is required to induce rotor current and produce torque",
        "The rotor has no magnetic field",
        "The stator frequency is zero",
        "The shaft is disconnected from the load"
      ],
      correct: 0,
      explanation: "Relative motion between the rotating field and rotor is required to induce rotor current. This difference is described by slip."
    },
    {
      topic: "VARIABLE-FREQUENCY DRIVES",
      question: "What is the typical function of the DC link in a voltage-source VFD?",
      answers: [
        "Store and smooth DC energy between rectifier and inverter",
        "Provide mechanical torque directly",
        "Replace the motor stator",
        "Measure insulation resistance"
      ],
      correct: 0,
      explanation: "The DC link provides an intermediate DC energy stage between the input rectifier and output inverter."
    },
    {
      topic: "EMERGENCY POWER",
      question: "Which statement about a ship's emergency power arrangement is correct?",
      answers: [
        "It may be altered without reference to the approved design",
        "Its essential loads and architecture are vessel-specific and governed by applicable requirements",
        "It is intended to replace the main switchboard during normal operation in every ship",
        "Its battery capacity is unrelated to operating duration"
      ],
      correct: 1,
      explanation: "Emergency power design depends on vessel type, statutory and class requirements, approved architecture and the defined essential services."
    },
    {
      topic: "BATTERIES",
      question: "A battery rated at 100 Ah ideally supplies 10 A for how long under the simple constant-current model?",
      answers: ["1 hour", "5 hours", "10 hours", "100 hours"],
      correct: 2,
      explanation: "The simple relation is t = Q/I = 100 Ah/10 A = 10 hours. Real capacity depends on discharge rate, temperature, ageing and end voltage."
    },
    {
      topic: "CABLE ENGINEERING",
      question: "Which factor can increase conductor resistance?",
      answers: [
        "Increasing conductor cross-sectional area",
        "Reducing conductor length",
        "Increasing conductor temperature for common metallic conductors",
        "Using a lower-resistivity material"
      ],
      correct: 2,
      explanation: "For common metallic conductors, resistance generally rises with temperature. R = ρL/A."
    },
    {
      topic: "MEASUREMENT SAFETY",
      question: "Why must an energised current-transformer secondary not be left open-circuit?",
      answers: [
        "A dangerous voltage may develop across the secondary",
        "The generator frequency becomes zero",
        "The busbar voltage is always doubled",
        "The CT changes into a battery"
      ],
      correct: 0,
      explanation: "An open CT secondary can develop dangerous voltage. Follow approved shorting and isolation procedures."
    },
    {
      topic: "TROUBLESHOOTING",
      question: "A pump motor trips and the automation system reports low flow. What is the best diagnostic approach?",
      answers: [
        "Assume the motor is defective and replace it immediately",
        "Disable the motor protection",
        "Correlate trip indications, electrical measurements and process evidence to identify the initiating fault",
        "Repeatedly reset the breaker until the pump runs"
      ],
      correct: 2,
      explanation: "A low-flow alarm may be a consequence of an electrical trip or a separate process fault. Use the event timeline, measurements and system evidence to identify the root cause safely."
    }
  ];

  let questionIndex = 0;
  let answers = new Array(questions.length).fill(null);
  let submitted = false;

  function renderQuestion() {
    const item = questions[questionIndex];

    $("#quiz-counter").textContent = `QUESTION ${String(questionIndex + 1).padStart(2, "0")} / ${questions.length}`;
    $("#quiz-topic").textContent = item.topic;
    $("#quiz-question").textContent = item.question;
    $("#quiz-progress").style.width = `${(questionIndex + 1) / questions.length * 100}%`;

    $("#quiz-answers").innerHTML = item.answers.map((answer, index) => {
      let className = answers[questionIndex] === index ? "selected" : "";
      if (submitted && index === item.correct) className = "correct-answer";
      else if (submitted && answers[questionIndex] === index && index !== item.correct) className = "wrong-answer";

      return `
        <button type="button" class="mee-quiz-answer ${className}" data-answer="${index}" ${submitted ? "disabled" : ""}>
          <span class="answer-letter">${String.fromCharCode(65 + index)}</span>
          <span>${escapeHTML(answer)}</span>
        </button>
      `;
    }).join("");

    $("#quiz-feedback").textContent = submitted
      ? `${answers[questionIndex] === item.correct ? "Correct. " : "Incorrect. "}${item.explanation}`
      : "";

    $("#quiz-previous").disabled = questionIndex === 0 || submitted;
    $("#quiz-next").hidden = questionIndex === questions.length - 1 || submitted;
    $("#quiz-submit").hidden = questionIndex !== questions.length - 1 || submitted;
    $("#quiz-restart").hidden = !submitted;
  }

  $("#quiz-answers").addEventListener("click", event => {
    const button = event.target.closest("[data-answer]");
    if (!button || submitted) return;
    answers[questionIndex] = Number(button.dataset.answer);
    renderQuestion();
  });

  $("#quiz-previous").addEventListener("click", () => {
    if (questionIndex > 0 && !submitted) {
      questionIndex--;
      renderQuestion();
    }
  });

  $("#quiz-next").addEventListener("click", () => {
    if (questionIndex < questions.length - 1 && !submitted) {
      questionIndex++;
      renderQuestion();
    }
  });

  $("#quiz-submit").addEventListener("click", () => {
    const unanswered = answers.filter(answer => answer === null).length;
    if (unanswered > 0) {
      $("#quiz-feedback").textContent = `You still have ${unanswered} unanswered question(s). Answer every question before submitting.`;
      return;
    }

    submitted = true;
    const score = answers.reduce((sum, answer, index) => {
      return sum + (answer === questions[index].correct ? 1 : 0);
    }, 0);
    const percentage = score / questions.length * 100;
    const passed = percentage >= 70;

    $("#quiz-result").hidden = false;
    $("#quiz-result").innerHTML = `
      <div class="result-score">${percentage.toFixed(0)}%</div>
      <h3>${passed ? "Assessment Passed" : "Assessment Not Passed"}</h3>
      <p>You answered <strong>${score} of ${questions.length}</strong> questions correctly.</p>
      <p>${passed
        ? "You achieved the required 70% pass mark."
        : "Review the explanations below, then restart the assessment to try again."}</p>
      <div class="mee-review-list">
        ${questions.map((item, index) => `
          <div class="mee-review-item">
            <strong>QUESTION ${String(index + 1).padStart(2, "0")} / ${escapeHTML(item.topic)}</strong>
            <p>${escapeHTML(item.question)}</p>
            <p class="${answers[index] === item.correct ? "review-correct" : "review-wrong"}">
              Your answer: ${escapeHTML(item.answers[answers[index]])}
            </p>
            <p class="review-correct">Correct answer: ${escapeHTML(item.answers[item.correct])}</p>
            <small>${escapeHTML(item.explanation)}</small>
          </div>
        `).join("")}
      </div>
    `;

    renderQuestion();
    $("#quiz-result").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  $("#quiz-restart").addEventListener("click", () => {
    questionIndex = 0;
    answers = new Array(questions.length).fill(null);
    submitted = false;
    $("#quiz-result").hidden = true;
    $("#quiz-result").innerHTML = "";
    renderQuestion();
  });

  renderQuestion();

  /* =========================================================
     07. NAVIGATION, ACCESSIBILITY & UTILITIES
  ========================================================= */

  const backToTop = $("#back-to-top");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function safeURL(value) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch (_) {}
    return "#";
  }

  /* If opened through a query route, keep the requested topic identifiable. */
  const params = new URLSearchParams(window.location.search);
  if (params.get("topic") === "marine-electrical-engineering") {
    document.body.dataset.topic = "marine-electrical-engineering";
  }
});