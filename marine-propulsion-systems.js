
"use strict";

/* =========================================================
   MARITERRA
   DISCIPLINE 08 — MARINE PROPULSION SYSTEMS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  const pageLoader = document.getElementById("page-loader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      pageLoader?.classList.add("loaded");
    }, 350);
  });

  setTimeout(() => {
    pageLoader?.classList.add("loaded");
  }, 2500);

  /* =======================================================
     MOBILE NAVIGATION
     ======================================================= */

  const mobileButton = document.getElementById("mobile-menu-button");
  const mainNav = document.querySelector(".main-nav");

  mobileButton?.addEventListener("click", () => {
    mainNav?.classList.toggle("mobile-open");
  });

  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("mobile-open");
    });
  });

  /* =======================================================
     LEARNING MODULE DATA
     ======================================================= */

  const modules = [

    {
      id: "fundamentals",
      title: "Marine Propulsion Fundamentals",
      category: "FOUNDATIONS",
      objective:
        "Understand the purpose, architecture and energy-conversion principles of marine propulsion.",

      content: `
        <h2>Marine Propulsion Fundamentals</h2>

        <p>
          Marine propulsion is the engineering process through which a vessel
          generates and applies a force that overcomes hydrodynamic resistance
          and produces controlled movement through water.
        </p>

        <p>
          A propulsion plant consists of interacting mechanical,
          hydrodynamic, electrical and control subsystems. The exact arrangement
          depends on vessel type, required speed, operating profile,
          manoeuvrability, fuel strategy and redundancy requirements.
        </p>

        <h3>1.1 Main Functions of a Propulsion System</h3>

        <ul>
          <li>Generate the mechanical or electrical power required for propulsion.</li>
          <li>Transmit power to the propulsor through an appropriate drive arrangement.</li>
          <li>Convert transmitted power into hydrodynamic thrust.</li>
          <li>Provide directional control and suitable manoeuvring response.</li>
          <li>Operate within acceptable limits for vibration, noise, efficiency and reliability.</li>
        </ul>

        <h3>1.2 Main Propulsion Arrangements</h3>

        <p>
          Conventional mechanical propulsion commonly uses a diesel engine,
          reduction gearbox, shafting arrangement and fixed-pitch or
          controllable-pitch propeller.
        </p>

        <p>
          Other arrangements include direct-drive engines, diesel-electric
          propulsion, hybrid mechanical-electric configurations, waterjets,
          azimuth thrusters and podded propulsors.
        </p>

        <figure class="module-image">
          <img src="images/marine-propulsion-system-overview.png"
            alt="Marine propulsion system overview" loading="lazy">
          <figcaption>
            A representative marine propulsion arrangement.
            Actual component arrangement varies by vessel design.
          </figcaption>
        </figure>

        <h3>1.3 Energy Conversion Chain</h3>

        <p>
          The prime mover produces mechanical output. The transmission
          arrangement carries torque and rotational motion to the propeller.
          The propeller changes the momentum of the surrounding water,
          generating a hydrodynamic force.
        </p>

        <div class="equation-card">
          <strong class="equation">P = T × ω</strong>
          <p>
            Mechanical power equals torque multiplied by angular velocity.
            P is power in watts, T is torque in N·m, and ω is angular velocity
            in rad/s.
          </p>
        </div>

        <h3>1.4 Propulsion Power Terminology</h3>

        <table class="module-table">
          <thead>
            <tr><th>Term</th><th>Meaning</th></tr>
          </thead>
          <tbody>
            <tr><td>Engine / Brake Power</td><td>Mechanical power available at the specified engine output reference point.</td></tr>
            <tr><td>Shaft Power</td><td>Power transmitted through a particular shaft section.</td></tr>
            <tr><td>Delivered Power</td><td>Power delivered to the propeller.</td></tr>
            <tr><td>Thrust Power</td><td>Thrust multiplied by vessel speed through water.</td></tr>
            <tr><td>Effective Power</td><td>Vessel resistance multiplied by vessel speed through water.</td></tr>
          </tbody>
        </table>

        <div class="module-callout">
          <strong>Critical engineering principle</strong>
          <p>
            Power quantities must be associated with a clearly defined
            measurement location and reference speed. A numerical value
            without its measurement point can be misleading.
          </p>
        </div>

        <div class="case-example">
          <span>ENGINEERING APPLICATION</span>
          <h4>Why does a ship require more power at higher speed?</h4>
          <p>
            Increasing vessel speed generally increases hydrodynamic resistance.
            The required effective power is the product of resistance and speed.
            The increase in required power can therefore be much greater than
            the percentage increase in speed.
          </p>
        </div>
      `
    },

    {
      id: "power-transmission",
      title: "Propulsion Power Transmission",
      category: "MECHANICAL SYSTEMS",
      objective:
        "Study how power is transmitted from the prime mover to the propeller.",

      content: `
        <h2>Propulsion Power Transmission</h2>

        <p>
          The power-transmission system transfers rotational mechanical energy
          from the prime mover to the propeller while accommodating operating
          loads, alignment requirements, vibration and thermal movement.
        </p>

        <h3>2.1 Direct Drive and Geared Drive</h3>

        <p>
          In a direct-drive arrangement, the engine drives the propeller shaft
          without a reduction gearbox. This is common with suitable low-speed
          marine diesel engines.
        </p>

        <p>
          A geared drive uses a reduction gearbox to adapt engine speed to the
          propeller's required rotational speed. This arrangement is useful
          when the prime mover operates at a higher speed than the propeller.
        </p>

        <h3>2.2 Gear Ratio</h3>

        <div class="equation-card">
          <strong class="equation">i = N₁ / N₂</strong>
          <p>
            i = reduction ratio, N₁ = input rotational speed, N₂ = output
            rotational speed. The convention must be stated when reporting
            a gearbox ratio.
          </p>
        </div>

        <p>
          For an ideal gearbox, output torque increases in inverse proportion
          to the reduction in speed. A real gearbox experiences mechanical losses.
        </p>

        <div class="equation-card">
          <strong class="equation">Pout = ηg × Pin</strong>
          <p>
            ηg = gearbox efficiency. Pin = gearbox input power.
            Pout = gearbox output power.
          </p>
        </div>

        <h3>2.3 Torque and Rotational Speed</h3>

        <div class="equation-card">
          <strong class="equation">T = 9550 × P / N</strong>
          <p>
            T in N·m, P in kW and N in rpm. This engineering approximation
            follows from P = 2πNT/60.
          </p>
        </div>

        <h3>2.4 Transmission Components</h3>

        <ul>
          <li>Reduction gears and gear casings.</li>
          <li>Flexible and rigid couplings.</li>
          <li>Intermediate shaft sections.</li>
          <li>Thrust shaft and thrust bearing.</li>
          <li>Stern tube and associated sealing arrangements.</li>
          <li>Lubrication and monitoring equipment.</li>
        </ul>

        <h3>2.5 Transmission Losses</h3>

        <p>
          Losses can arise from gear-tooth contact, bearing friction,
          seal friction, lubricant churning and other mechanical effects.
          Their magnitude depends on design, loading, condition and operating speed.
        </p>

        <div class="case-example">
          <span>WORKED EXAMPLE</span>
          <h4>Gearbox output power</h4>
          <p>
            A gearbox receives 4,000 kW with a stated efficiency of 98%.
            The output power is:
          </p>
          <p><strong>Pout = 4,000 × 0.98 = 3,920 kW</strong></p>
          <p>
            The calculated transmission loss is 80 kW. This simplified
            example assumes the given efficiency applies at the operating point.
          </p>
        </div>
      `
    },

    {
      id: "propeller-theory",
      title: "Marine Propeller Theory",
      category: "PROPELLER ENGINEERING",
      objective:
        "Understand how a rotating propeller generates thrust and absorbs torque.",

      content: `
        <h2>Marine Propeller Theory</h2>

        <p>
          A marine propeller is a rotating hydrodynamic device that produces
          thrust by changing the momentum of water passing through its blades.
          The blade geometry and operating condition determine the pressure
          distribution, circulation, torque demand and thrust generation.
        </p>

        <h3>3.1 Propeller Geometry</h3>

        <ul>
          <li>Hub: central structure connecting the blades to the shaft.</li>
          <li>Blade: hydrodynamic surface that develops loading.</li>
          <li>Leading edge: edge that first encounters the incoming flow.</li>
          <li>Trailing edge: edge from which the flow leaves the blade.</li>
          <li>Root: blade region near the hub.</li>
          <li>Tip: outer radial end of the blade.</li>
          <li>Face and back: the two blade surfaces, defined by propeller convention.</li>
        </ul>

        <figure class="module-image">
          <img src="images/marine-propeller-types.png"
            alt="Marine propeller types" loading="lazy">
          <figcaption>
            Representative marine propeller configurations.
            Blade count and geometry are design-dependent.
          </figcaption>
        </figure>

        <h3>3.2 Pitch</h3>

        <p>
          Geometric pitch is the theoretical axial distance a propeller would
          advance in one revolution in an idealized solid medium without slip.
          In real water, the actual advance differs because of hydrodynamic
          loading and flow effects.
        </p>

        <h3>3.3 Propeller Advance Ratio</h3>

        <div class="equation-card">
          <strong class="equation">J = VA / (nD)</strong>
          <p>
            J = advance ratio, VA = advance speed in m/s, n = propeller
            rotational frequency in revolutions per second, D = propeller
            diameter in metres.
          </p>
        </div>

        <h3>3.4 Thrust and Torque Coefficients</h3>

        <div class="equation-card">
          <strong class="equation">KT = T / (ρ n² D⁴)</strong>
          <p>
            KT = thrust coefficient, T = thrust in newtons, ρ = water density
            in kg/m³, n = revolutions per second and D = diameter in metres.
          </p>
        </div>

        <div class="equation-card">
          <strong class="equation">KQ = Q / (ρ n² D⁵)</strong>
          <p>
            KQ = torque coefficient and Q = propeller torque in N·m.
          </p>
        </div>

        <h3>3.5 Open-Water Efficiency</h3>

        <div class="equation-card">
          <strong class="equation">η₀ = J × KT / (2π × KQ)</strong>
          <p>
            Idealized open-water propeller efficiency at the specified
            operating condition. It is not the same as overall ship
            propulsive efficiency.
          </p>
        </div>

        <div class="module-callout">
          <strong>Important</strong>
          <p>
            Propeller performance curves are essential. A propeller cannot
            be evaluated accurately from diameter and rotational speed alone.
            Its coefficients depend on geometry and operating conditions.
          </p>
        </div>
      `
    },

    {
      id: "propeller-geometry",
      title: "Propeller Geometry & Blade Design",
      category: "PROPELLER ENGINEERING",
      objective:
        "Examine blade geometry and the design variables affecting propeller performance.",

      content: `
        <h2>Propeller Geometry & Blade Design</h2>

        <p>
          Propeller design is a multidisciplinary process involving
          hydrodynamic performance, structural strength, cavitation limits,
          vibration, manufacturing constraints and the operating profile
          of the vessel.
        </p>

        <figure class="module-image">
          <img src="images/marine-propeller-types.png"
            alt="Propeller blade configurations" loading="lazy">
          <figcaption>Marine propeller configurations and blade arrangements.</figcaption>
        </figure>

        <h3>4.1 Diameter</h3>
        <p>
          Propeller diameter determines the size of the swept disc.
          Increasing diameter can increase the available disc area,
          but hull clearance, draft, immersion, shaft arrangement and
          cavitation considerations limit the allowable dimensions.
        </p>

        <h3>4.2 Expanded Area Ratio</h3>
        <p>
          The expanded blade area ratio compares the expanded blade area
          with the propeller disc area. It is an important design parameter
          associated with blade loading and cavitation behaviour.
        </p>

        <h3>4.3 Pitch Distribution</h3>
        <p>
          Pitch may vary along the blade radius. The radial distribution
          influences local angle of attack, loading and hydrodynamic efficiency.
        </p>

        <h3>4.4 Skew and Rake</h3>
        <ul>
          <li>Skew describes the circumferential displacement of blade sections.</li>
          <li>Rake describes the axial inclination of the blade relative to the hub reference.</li>
          <li>Both can influence vibration, structural behaviour and propeller-hull interaction.</li>
        </ul>

        <h3>4.5 Materials</h3>
        <p>
          Propellers are manufactured from suitable marine alloys selected
          according to strength, corrosion resistance, fatigue behaviour,
          casting requirements and service environment.
        </p>

        <div class="module-callout">
          <strong>Design trade-off</strong>
          <p>
            A design change that improves one performance parameter may
            worsen another. Propeller optimization must consider the complete
            operating envelope rather than one isolated condition.
          </p>
        </div>
      `
    },

    {
      id: "fpp",
      title: "Fixed Pitch Propellers (FPP)",
      category: "PROPELLER SYSTEMS",
      objective:
        "Study fixed-pitch propeller construction, operation and application.",

      content: `
        <h2>Fixed Pitch Propellers (FPP)</h2>

        <figure class="module-image">
          <img src="images/fixed-pitch-propeller.png"
            alt="Fixed pitch propeller" loading="lazy">
          <figcaption>Fixed-pitch propeller with blades fixed relative to the hub.</figcaption>
        </figure>

        <h3>5.1 Operating Principle</h3>
        <p>
          In a fixed-pitch propeller, the blade pitch is fixed relative to
          the hub. Thrust is controlled mainly by changing propeller
          rotational speed and, where available, reversing the direction
          of rotation or using a reversing arrangement.
        </p>

        <h3>5.2 Main Advantages</h3>
        <ul>
          <li>Mechanically simpler than a controllable-pitch system.</li>
          <li>No internal blade-pitch actuation mechanism.</li>
          <li>Often lower mechanical complexity and maintenance demand.</li>
          <li>Suitable for many conventional merchant vessel applications.</li>
        </ul>

        <h3>5.3 Limitations</h3>
        <ul>
          <li>Limited ability to vary blade pitch independently of speed.</li>
          <li>Operating flexibility depends on the prime mover and transmission.</li>
          <li>Engine and propeller matching is particularly important.</li>
        </ul>

        <h3>5.4 Engine-Propeller Matching</h3>
        <p>
          The engine operating envelope must be compatible with the
          propeller demand curve. Excessive propeller loading may prevent
          the engine from reaching its intended rated operating condition.
        </p>

        <div class="case-example">
          <span>OPERATIONAL SCENARIO</span>
          <h4>Heavy running condition</h4>
          <p>
            Hull fouling or increased vessel resistance can increase the
            load required to maintain a particular operating speed.
            The resulting engine and propeller operating point must be
            checked against approved machinery limits.
          </p>
        </div>
      `
    },

    {
      id: "cpp",
      title: "Controllable Pitch Propellers (CPP)",
      category: "PROPELLER SYSTEMS",
      objective:
        "Understand blade-pitch control, hydraulic actuation and operating modes.",

      content: `
        <h2>Controllable Pitch Propellers (CPP)</h2>

        <figure class="module-image">
          <img src="images/controllable-pitch-propeller.png"
            alt="Controllable pitch propeller" loading="lazy">
          <figcaption>
            Controllable-pitch propeller. The blade angle can be adjusted
            by an internal pitch-control mechanism.
          </figcaption>
        </figure>

        <h3>6.1 Operating Principle</h3>
        <p>
          A controllable-pitch propeller allows the blade angle to change
          while the propeller is rotating. This provides an additional
          control variable for adjusting thrust.
        </p>

        <h3>6.2 Main Components</h3>
        <ul>
          <li>Propeller hub and movable blades.</li>
          <li>Blade bearings and pitch mechanism.</li>
          <li>Hydraulic piston or actuation mechanism, according to design.</li>
          <li>Hydraulic oil supply and control valves.</li>
          <li>Pitch feedback and control equipment.</li>
          <li>Control station and safety interlocks.</li>
        </ul>

        <h3>6.3 Operational Flexibility</h3>
        <p>
          Pitch control can allow a vessel to change thrust while maintaining
          a suitable engine speed. This can be beneficial for manoeuvring,
          towing and vessels with variable operating requirements.
        </p>

        <h3>6.4 Zero Pitch and Reverse Pitch</h3>
        <p>
          Depending on system design and operating limits, the blade angle
          can be adjusted toward zero thrust or reverse thrust without
          requiring the same shaft-reversal sequence used by some FPP systems.
        </p>

        <h3>6.5 Engineering Considerations</h3>
        <ul>
          <li>Hydraulic pressure and oil cleanliness.</li>
          <li>Blade-position feedback accuracy.</li>
          <li>Pitch response and control stability.</li>
          <li>Hub sealing and internal mechanism condition.</li>
          <li>Protection against excessive pitch demand.</li>
        </ul>

        <div class="module-callout">
          <strong>FPP versus CPP</strong>
          <p>
            CPP does not automatically mean higher efficiency in every
            operating condition. Its benefits depend on the vessel profile,
            propeller design, control strategy and maintenance condition.
          </p>
        </div>
      `
    },

    {
      id: "hydrodynamics",
      title: "Propeller Hydrodynamics",
      category: "HYDRODYNAMICS",
      objective:
        "Understand flow around the propeller and the hydrodynamic forces acting on its blades.",

      content: `
        <h2>Propeller Hydrodynamics</h2>

        <p>
          Propeller blades operate in a complex three-dimensional flow.
          Their performance depends on local velocity, pressure,
          circulation, blade geometry and the non-uniform wake arriving
          from the hull.
        </p>

        <h3>7.1 Relative Flow</h3>
        <p>
          A rotating blade section experiences a combination of rotational
          and axial flow velocities. Their vector combination determines
          the relative inflow direction and contributes to the local
          hydrodynamic angle of attack.
        </p>

        <h3>7.2 Lift and Drag</h3>
        <p>
          A blade section develops hydrodynamic forces that can be
          resolved into components related to thrust and torque.
          The distribution of these forces changes along the blade radius.
        </p>

        <h3>7.3 Momentum Theory</h3>
        <p>
          Momentum theory provides a simplified model of a propulsor
          accelerating a stream of water. It is useful for understanding
          the relationship between thrust, mass flow and velocity change.
        </p>

        <div class="equation-card">
          <strong class="equation">T = ṁ (V₂ − V₁)</strong>
          <p>
            Idealized axial momentum relation. ṁ is mass flow rate in kg/s,
            while V₁ and V₂ are upstream and downstream axial velocities
            in m/s under the chosen control-volume convention.
          </p>
        </div>

        <h3>7.4 Pressure and Velocity</h3>
        <p>
          Blade loading produces pressure differences between blade
          surfaces. The resulting flow field is influenced by rotational
          speed, advance speed, blade shape and surrounding water conditions.
        </p>

        <h3>7.5 Performance Curves</h3>
        <p>
          Propeller open-water curves commonly relate thrust coefficient,
          torque coefficient and efficiency to advance ratio. These
          curves are important in propeller selection and engine matching.
        </p>

        <div class="module-callout">
          <strong>Model limitation</strong>
          <p>
            Momentum theory is a simplified analytical approach.
            Detailed propeller prediction may require lifting-line,
            lifting-surface, computational fluid dynamics or experimental
            model-test methods.
          </p>
        </div>
      `
    },

    {
      id: "cavitation",
      title: "Cavitation, Ventilation & Noise",
      category: "HYDRODYNAMIC PHENOMENA",
      objective:
        "Distinguish cavitation from ventilation and study their operational effects.",

      content: `
        <h2>Cavitation, Ventilation & Noise</h2>

        <figure class="module-image">
          <img src="images/propeller-cavitation.png"
            alt="Propeller cavitation" loading="lazy">
          <figcaption>
            Cavitation around a propeller blade. Actual cavity patterns depend
            on pressure distribution and operating conditions.
          </figcaption>
        </figure>

        <h3>8.1 Cavitation Mechanism</h3>
        <p>
          Cavitation occurs when local pressure in water falls sufficiently
          close to or below the vapour pressure at the local water temperature,
          allowing vapour cavities to form.
        </p>

        <p>
          As these cavities move into regions of higher pressure, they may
          collapse. Repeated collapse close to a solid surface can produce
          material erosion, noise and vibration.
        </p>

        <h3>8.2 Main Cavitation Types</h3>
        <ul>
          <li>Sheet cavitation.</li>
          <li>Cloud cavitation.</li>
          <li>Tip-vortex cavitation.</li>
          <li>Root and hub-related cavitation patterns.</li>
          <li>Unsteady cavitation associated with non-uniform inflow.</li>
        </ul>

        <h3>8.3 Cavitation Number</h3>

        <div class="equation-card">
          <strong class="equation">σ = (p − pv) / (0.5 ρ V²)</strong>
          <p>
            A representative cavitation-number expression.
            p = reference absolute pressure, pv = vapour pressure,
            ρ = water density and V = selected characteristic velocity.
            The chosen reference location and velocity must be stated.
          </p>
        </div>

        <h3>8.4 Ventilation</h3>
        <p>
          Ventilation is the ingestion of atmospheric air or exhaust gas
          into the propeller flow, often associated with insufficient
          immersion, stern-wave effects or manoeuvring conditions.
          It is different from vapour-cavity formation in cavitation.
        </p>

        <h3>8.5 Operational Consequences</h3>
        <ul>
          <li>Blade surface erosion.</li>
          <li>Increased underwater radiated noise.</li>
          <li>Vibration and fluctuating blade loads.</li>
          <li>Possible reduction in thrust and efficiency.</li>
          <li>Increased inspection and repair requirements.</li>
        </ul>

        <div class="case-example">
          <span>DIAGNOSTIC SCENARIO</span>
          <h4>Noise increases at a particular loading condition</h4>
          <p>
            Record the vessel speed, shaft speed, engine load, draft and
            operating environment. Inspect propeller condition and compare
            observed behaviour with design limits and previous measurements.
            Noise alone is not sufficient evidence to identify cavitation.
          </p>
        </div>
      `
    },

    {
      id: "hull-interaction",
      title: "Propeller–Hull Interaction",
      category: "PROPULSIVE PERFORMANCE",
      objective:
        "Understand wake, thrust deduction and the interaction between the hull and propeller.",

      content: `
        <h2>Propeller–Hull Interaction</h2>

        <p>
          A propeller does not operate in undisturbed water when installed
          behind a ship. The hull modifies the incoming flow, and the
          propeller in turn influences the flow and pressure field around
          the aft body.
        </p>

        <h3>9.1 Wake Fraction</h3>
        <p>
          The wake fraction describes the difference between ship speed
          through water and an appropriate average axial velocity at the
          propeller disc.
        </p>

        <div class="equation-card">
          <strong class="equation">w = (VS − VA) / VS</strong>
          <p>
            w = wake fraction, VS = ship speed through water,
            VA = average effective propeller advance speed.
            This simplified definition uses a specified wake convention.
          </p>
        </div>

        <h3>9.2 Thrust Deduction</h3>
        <p>
          The propeller changes the pressure field around the stern.
          Consequently, the thrust required from the propeller may exceed
          the bare-hull resistance at the same ship speed.
        </p>

        <div class="equation-card">
          <strong class="equation">t = (T − R) / T</strong>
          <p>
            t = thrust deduction fraction, T = propeller thrust,
            R = bare-hull resistance at the relevant condition.
          </p>
        </div>

        <h3>9.3 Hull Efficiency</h3>

        <div class="equation-card">
          <strong class="equation">ηH = (1 − t) / (1 − w)</strong>
          <p>
            A conventional representation of hull efficiency using
            consistent wake and thrust-deduction definitions.
          </p>
        </div>

        <h3>9.4 Effective Power</h3>

        <div class="equation-card">
          <strong class="equation">PE = R × VS</strong>
          <p>
            Effective power equals vessel resistance multiplied by vessel
            speed through water. Resistance must be in newtons and speed
            in metres per second to obtain watts.
          </p>
        </div>

        <h3>9.5 Factors Affecting Interaction</h3>
        <ul>
          <li>Hull form and stern geometry.</li>
          <li>Propeller location and immersion.</li>
          <li>Boundary-layer development.</li>
          <li>Wake non-uniformity.</li>
          <li>Loading condition and trim.</li>
          <li>Hull fouling and operating condition.</li>
        </ul>
      `
    },

    {
      id: "shafting",
      title: "Marine Shafting Systems",
      category: "MECHANICAL SYSTEMS",
      objective:
        "Study shafting arrangements, thrust transmission, bearings and alignment.",

      content: `
        <h2>Marine Shafting Systems</h2>

        <figure class="module-image">
          <img src="images/marine-shafting-system.png"
            alt="Marine propulsion shafting system" loading="lazy">
          <figcaption>
            Typical shafting arrangement. Actual bearing and shaft
            configurations differ between vessels.
          </figcaption>
        </figure>

        <h3>10.1 Main Shafting Components</h3>
        <ul>
          <li>Intermediate shaft.</li>
          <li>Thrust shaft where separately arranged.</li>
          <li>Propeller shaft.</li>
          <li>Couplings and coupling bolts.</li>
          <li>Intermediate bearings.</li>
          <li>Thrust bearing.</li>
          <li>Stern tube bearings and seals.</li>
        </ul>

        <h3>10.2 Torque Transmission</h3>
        <p>
          Shafting transmits torque from the driving machinery to the propeller.
          The shaft must withstand torsional stress, bending loads, axial
          thrust and dynamic loading within the approved design limits.
        </p>

        <div class="equation-card">
          <strong class="equation">P = 2πNT / 60</strong>
          <p>
            Shaft power in watts, shaft speed in rpm and torque in N·m.
          </p>
        </div>

        <h3>10.3 Torsional Shear Stress</h3>
        <p>
          For an ideal solid circular shaft under elastic torsion,
          maximum shear stress is related to transmitted torque and
          shaft diameter.
        </p>

        <div class="equation-card">
          <strong class="equation">τmax = 16T / (πd³)</strong>
          <p>
            T = torque in N·m, d = shaft diameter in metres,
            τmax = shear stress in pascals. This expression assumes a
            solid circular shaft and does not replace detailed shaft design.
          </p>
        </div>

        <h3>10.4 Shaft Alignment</h3>
        <p>
          Alignment establishes the relative position and slope of shaft
          sections and bearing supports. Incorrect alignment can cause
          excessive bearing loads, vibration, heating and premature damage.
        </p>

        <h3>10.5 Monitoring</h3>
        <ul>
          <li>Bearing temperatures.</li>
          <li>Vibration measurements.</li>
          <li>Lubricating oil condition.</li>
          <li>Shaft movement and alignment records.</li>
          <li>Seal leakage and stern-tube condition.</li>
        </ul>
      `
    },

    {
      id: "bearings-gearboxes",
      title: "Bearings, Gearboxes & Couplings",
      category: "MECHANICAL SYSTEMS",
      objective:
        "Understand the functions and failure mechanisms of supporting and transmission components.",

      content: `
        <h2>Bearings, Gearboxes & Couplings</h2>

        <h3>11.1 Intermediate Bearings</h3>
        <p>
          Intermediate bearings support the shaft line and control its
          position while allowing rotation. Bearing design depends on
          loading, shaft speed, lubrication arrangement and installation.
        </p>

        <h3>11.2 Thrust Bearings</h3>

        <figure class="module-image">
          <img src="images/marine-thrust-bearing.png"
            alt="Marine thrust bearing" loading="lazy">
          <figcaption>
            Marine thrust bearing arrangement. Bearing design and pad
            configuration depend on the propulsion installation.
          </figcaption>
        </figure>

        <p>
          A thrust bearing transfers the axial force generated by the
          propeller through the shafting system into the ship's structure.
          This prevents the propulsion thrust from being carried by
          machinery components not designed for that purpose.
        </p>

        <h3>11.3 Reduction Gearboxes</h3>

        <figure class="module-image">
          <img src="images/marine-reduction-gearbox.png"
            alt="Marine reduction gearbox" loading="lazy">
          <figcaption>Marine reduction gearbox.</figcaption>
        </figure>

        <p>
          Reduction gearboxes adapt prime-mover rotational speed to
          propeller operating speed. Their design may include parallel,
          epicyclic or other gear arrangements.
        </p>

        <h3>11.4 Couplings</h3>
        <p>
          Couplings connect rotating shafts and transmit torque.
          Depending on design, they may accommodate limited misalignment,
          reduce transmission of torsional vibration or provide a
          controlled connection between machinery components.
        </p>

        <h3>11.5 Common Failure Mechanisms</h3>
        <ul>
          <li>Lubrication failure.</li>
          <li>Overheating and excessive bearing loading.</li>
          <li>Gear-tooth wear or damage.</li>
          <li>Coupling bolt damage or loosening.</li>
          <li>Misalignment and excessive vibration.</li>
          <li>Contamination of lubricating oil.</li>
        </ul>

        <div class="module-callout">
          <strong>Diagnostic discipline</strong>
          <p>
            A high bearing temperature is a symptom, not a complete diagnosis.
            Investigation should include load, lubrication, alignment,
            clearance, cooling and the manufacturer's operating limits.
          </p>
        </div>
      `
    },

    {
      id: "advanced-propulsion",
      title: "Advanced Propulsion & Performance",
      category: "FUTURE TECHNOLOGIES",
      objective:
        "Explore alternative propulsion systems, sea trials, performance and efficiency.",

      content: `
        <h2>Advanced Propulsion & Performance</h2>

        <h3>12.1 Azimuth Thrusters</h3>

        <figure class="module-image">
          <img src="images/azimuth-thruster-pod.png"
            alt="Azimuth thruster pod" loading="lazy">
          <figcaption>
            Azimuth thruster. The propulsor can direct thrust through
            rotation of its propulsion unit.
          </figcaption>
        </figure>

        <p>
          An azimuth thruster can rotate around a vertical axis to direct
          thrust. This arrangement provides strong manoeuvring capability
          and is used in applications such as offshore vessels, tugs and
          dynamically positioned vessels.
        </p>

        <h3>12.2 Waterjets</h3>
        <p>
          Waterjet propulsion draws water through an intake and accelerates
          it through an internal pumping system and nozzle. The resulting
          momentum change produces thrust. Waterjets are used in many
          high-speed and shallow-draft applications.
        </p>

        <h3>12.3 Podded Propulsion</h3>
        <p>
          A podded propulsion unit places an electric motor and propeller
          in an external podded arrangement. Specific designs may offer
          installation and manoeuvring advantages, but must be evaluated
          for efficiency, maintenance, cost and operating profile.
        </p>

        <h3>12.4 Hybrid and Electric Propulsion</h3>

        <figure class="module-image">
          <img src="images/marine-hybrid-electric-propulsion.png"
            alt="Marine hybrid electric propulsion" loading="lazy">
          <figcaption>
            Representative hybrid-electric marine propulsion concept.
          </figcaption>
        </figure>

        <p>
          Hybrid propulsion combines more than one power source or
          transmission path. Electric propulsion uses electric motors
          to drive propulsors, with electricity supplied by generators,
          batteries, fuel cells or a combination of technologies.
        </p>

        <h3>12.5 Propulsion Performance</h3>

        <p>
          Propulsion performance is assessed using vessel speed, power,
          fuel consumption, loading, environmental conditions and machinery
          operating data.
        </p>

        <div class="equation-card">
          <strong class="equation">ηD = PE / PD</strong>
          <p>
            A simplified overall propulsive-efficiency ratio using
            effective power and delivered power at consistent conditions.
            Definitions and system boundaries must be stated.
          </p>
        </div>

        <h3>12.6 Sea Trials</h3>
        <ul>
          <li>Speed measurement under defined trial conditions.</li>
          <li>Engine and shaft power measurement.</li>
          <li>Rotational speed and torque recording.</li>
          <li>Fuel consumption measurement.</li>
          <li>Vibration and noise observations.</li>
          <li>Comparison with design predictions and contractual criteria.</li>
        </ul>

        <h3>12.7 Energy Efficiency</h3>
        <p>
          Improvements can involve hull condition, propeller optimization,
          machinery maintenance, operating speed, voyage planning,
          waste-heat recovery and alternative power arrangements.
        </p>

        <div class="module-callout">
          <strong>Final engineering perspective</strong>
          <p>
            No propulsion technology is universally best. Selection must
            account for vessel mission, speed range, load profile,
            infrastructure, safety, lifecycle cost, environmental impact
            and maintainability.
          </p>
        </div>
      `
    }

  ];

  /* =======================================================
     LEARNING NAVIGATION
     ======================================================= */

  const moduleNavigation = document.getElementById("module-navigation");
  const moduleContent = document.getElementById("module-content");
  const currentModuleTitle = document.getElementById("current-module-title");
  const moduleCounter = document.getElementById("module-counter");

  const previousButton = document.getElementById("previous-module");
  const nextButton = document.getElementById("next-module");
  const completeButton = document.getElementById("complete-module");

  const progressPercentage = document.getElementById("progress-percentage");
  const learningProgressBar = document.getElementById("learning-progress-bar");

  const sidebarToggle = document.getElementById("sidebar-toggle");

  let currentModuleIndex = -1;

  const completedModules = new Set();

  function createModuleNavigation() {
    moduleNavigation.innerHTML = "";

    modules.forEach((module, index) => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "module-nav-button";
      button.dataset.index = index;

      button.innerHTML = `
        <span class="module-nav-number">${String(index + 1).padStart(2, "0")}</span>
        <span class="module-nav-text">${module.title}</span>
      `;

      button.addEventListener("click", () => {
        showModule(index);
      });

      moduleNavigation.appendChild(button);
    });
  }

  function updateLearningProgress() {
    const percentage = Math.round(
      (completedModules.size / modules.length) * 100
    );

    progressPercentage.textContent = `${percentage}%`;
    learningProgressBar.style.width = `${percentage}%`;
  }

  function updateModuleNavigationState() {
    const buttons = moduleNavigation.querySelectorAll(".module-nav-button");

    buttons.forEach((button, index) => {
      button.classList.toggle("active", index === currentModuleIndex);
      button.classList.toggle("completed", completedModules.has(index));
    });
  }

  function showModule(index) {
    if (index < 0 || index >= modules.length) return;

    currentModuleIndex = index;

    const module = modules[index];

    currentModuleTitle.textContent = module.title;

    moduleCounter.textContent =
      `UNIT ${String(index + 1).padStart(2, "0")} / ${modules.length}`;

    moduleContent.innerHTML = `
      <div class="module-body">

        <span class="section-index">${module.category}</span>

        <h2>${module.title}</h2>

        <div class="module-callout">
          <strong>Learning objective</strong>
          <p>${module.objective}</p>
        </div>

        ${module.content}

        <div class="module-completion-note">
          MARITERRA / MARINE PROPULSION SYSTEMS / UNIT ${index + 1}
        </div>

      </div>
    `;

    previousButton.disabled = index === 0;
    nextButton.disabled = index === modules.length - 1;

    completeButton.disabled = completedModules.has(index);

    completeButton.textContent = completedModules.has(index)
      ? "✓ Completed"
      : "Mark as Completed";

    updateModuleNavigationState();

    moduleContent.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  previousButton.addEventListener("click", () => {
    showModule(currentModuleIndex - 1);
  });

  nextButton.addEventListener("click", () => {
    showModule(currentModuleIndex + 1);
  });

  completeButton.addEventListener("click", () => {
    if (currentModuleIndex < 0) return;

    completedModules.add(currentModuleIndex);

    updateLearningProgress();
    updateModuleNavigationState();

    completeButton.disabled = true;
    completeButton.textContent = "✓ Completed";

    if (currentModuleIndex < modules.length - 1) {
      showModule(currentModuleIndex + 1);
    }
  });

  sidebarToggle?.addEventListener("click", () => {
    moduleNavigation.classList.toggle("collapsed");
  });

  createModuleNavigation();
  updateLearningProgress();

  /* =======================================================
     SHAFT POWER CALCULATOR
     ======================================================= */

  const speedInput = document.getElementById("shaft-speed");
  const torqueInput = document.getElementById("shaft-torque");

  const calculateButton = document.getElementById("calculate-power");

  const powerResult = document.getElementById("power-result");
  const powerResultNote = document.getElementById("power-result-note");

  calculateButton?.addEventListener("click", () => {

    const rpm = Number(speedInput.value);
    const torque = Number(torqueInput.value);

    if (
      !Number.isFinite(rpm) ||
      !Number.isFinite(torque) ||
      rpm <= 0 ||
      torque <= 0
    ) {
      powerResult.textContent = "Invalid Input";
      powerResultNote.textContent =
        "Enter positive rotational speed and torque values.";
      return;
    }

    const powerWatts = (2 * Math.PI * rpm * torque) / 60;
    const powerKW = powerWatts / 1000;

    powerResult.textContent =
      `${powerKW.toLocaleString("en-US", {
        maximumFractionDigits: 2
      })} kW`;

    powerResultNote.textContent =
      `Calculated from ${rpm} rpm and ${torque.toLocaleString("en-US")} N·m.`;
  });

  /* =======================================================
     FINAL ASSESSMENT
     ======================================================= */

  const questions = [

    {
      question: "What is the primary purpose of a marine propulsion system?",
      options: [
        "To generate electrical power for accommodation only",
        "To convert available power into thrust for vessel movement",
        "To regulate freshwater production",
        "To control cargo temperature"
      ],
      answer: 1,
      explanation:
        "A propulsion system converts available mechanical or electrical power into hydrodynamic thrust. It includes the prime mover, transmission and propulsor."
    },

    {
      question: "Which equation represents mechanical shaft power?",
      options: [
        "P = T / ω",
        "P = T × ω",
        "P = T + ω",
        "P = ω / T"
      ],
      answer: 1,
      explanation:
        "Mechanical rotational power equals torque multiplied by angular velocity, where angular velocity is expressed in rad/s."
    },

    {
      question: "What is the main function of a reduction gearbox?",
      options: [
        "Increase propeller diameter",
        "Reduce rotational speed and adapt torque",
        "Remove seawater from the shaft",
        "Measure propeller cavitation"
      ],
      answer: 1,
      explanation:
        "A reduction gearbox adapts prime-mover speed to the required propeller speed. In an ideal gearbox, reducing speed increases output torque."
    },

    {
      question: "What does geometric propeller pitch describe?",
      options: [
        "The theoretical advance per revolution in an idealized solid medium",
        "The total diameter of the propeller",
        "The number of propeller blades",
        "The thickness of the propeller hub"
      ],
      answer: 0,
      explanation:
        "Geometric pitch is the theoretical axial distance advanced per revolution in an idealized solid medium without slip."
    },

    {
      question: "Which variable is used in the propeller advance ratio?",
      options: [
        "Fuel temperature",
        "Ship displacement only",
        "Advance speed, rotational frequency and diameter",
        "Bearing oil viscosity only"
      ],
      answer: 2,
      explanation:
        "The advance ratio J = VA/(nD), using advance speed, revolutions per second and propeller diameter."
    },

    {
      question: "What is a characteristic feature of an FPP?",
      options: [
        "Its blade pitch is continuously adjusted",
        "Its blade pitch is fixed relative to the hub",
        "It has no propeller blades",
        "It can only operate with an electric motor"
      ],
      answer: 1,
      explanation:
        "An FPP has a fixed blade pitch. Thrust control mainly depends on rotational speed and the propulsion arrangement."
    },

    {
      question: "What additional control variable does a CPP provide?",
      options: [
        "Blade pitch",
        "Hull displacement",
        "Sea temperature",
        "Shaft material"
      ],
      answer: 0,
      explanation:
        "A controllable-pitch propeller can adjust blade pitch while rotating, providing an additional way to control thrust."
    },

    {
      question: "What causes cavitation?",
      options: [
        "Water temperature always reaching zero",
        "Local pressure falling sufficiently to form vapour cavities",
        "A reduction in engine cylinder compression",
        "Excessive gearbox oil level"
      ],
      answer: 1,
      explanation:
        "Cavitation occurs when local liquid pressure becomes sufficiently low relative to vapour pressure for vapour cavities to form."
    },

    {
      question: "How can cavitation damage a propeller?",
      options: [
        "By collapsing cavities near the blade surface",
        "By increasing paint thickness",
        "By reducing shaft length",
        "By eliminating all vibration"
      ],
      answer: 0,
      explanation:
        "Cavity collapse near the blade surface can generate localized pressure impacts and contribute to material erosion."
    },

    {
      question: "How does ventilation differ from cavitation?",
      options: [
        "Ventilation involves ingestion of air or gas into the propeller flow",
        "Ventilation is always caused by vapour formation",
        "They are identical phenomena",
        "Ventilation occurs only inside reduction gearboxes"
      ],
      answer: 0,
      explanation:
        "Ventilation involves air or gas entering the propeller flow. Cavitation involves vapour cavities forming because of low local pressure."
    },

    {
      question: "What does a thrust bearing primarily do?",
      options: [
        "Measure fuel viscosity",
        "Transfer axial propeller force into the vessel structure",
        "Change blade pitch",
        "Increase engine compression"
      ],
      answer: 1,
      explanation:
        "The thrust bearing transfers propeller-generated axial force through the shafting arrangement to the supporting ship structure."
    },

    {
      question: "What is the primary role of intermediate shaft bearings?",
      options: [
        "Support the shaft line",
        "Generate propeller thrust",
        "Control the engine fuel rack",
        "Change the vessel draft"
      ],
      answer: 0,
      explanation:
        "Intermediate bearings support the shaft line and maintain its position while permitting rotation."
    },

    {
      question: "Which parameter is directly related to transmitted shaft torque?",
      options: [
        "Rotational power and angular velocity",
        "Paint colour",
        "Cargo temperature",
        "Seawater salinity only"
      ],
      answer: 0,
      explanation:
        "From P = T × ω, torque is related to power and angular velocity. For a fixed power, lower speed requires higher torque."
    },

    {
      question: "What does wake fraction describe?",
      options: [
        "The difference between ship speed and effective propeller advance speed relative to ship speed",
        "The difference between fuel temperature and air temperature",
        "The thickness of a shaft bearing",
        "The mass of the propeller"
      ],
      answer: 0,
      explanation:
        "Wake fraction represents the difference between ship speed through water and the effective average axial inflow speed at the propeller."
    },

    {
      question: "What does effective power represent?",
      options: [
        "Engine electrical consumption",
        "Hull resistance multiplied by ship speed through water",
        "Gearbox oil pressure multiplied by temperature",
        "Propeller diameter multiplied by pitch"
      ],
      answer: 1,
      explanation:
        "Effective power PE = R × VS, where R is vessel resistance and VS is ship speed through water."
    },

    {
      question: "What is the main function of an azimuth thruster?",
      options: [
        "Direct thrust through rotation of the propulsion unit",
        "Produce compressed air",
        "Control boiler water level",
        "Measure shaft torque"
      ],
      answer: 0,
      explanation:
        "An azimuth thruster can rotate to direct its thrust vector, providing manoeuvring capability."
    },

    {
      question: "Which statement about hybrid propulsion is correct?",
      options: [
        "It always uses only one energy source",
        "It combines different power sources or transmission paths",
        "It cannot use electric motors",
        "It does not require control systems"
      ],
      answer: 1,
      explanation:
        "Hybrid propulsion integrates more than one power source or power path, depending on the vessel's system architecture."
    },

    {
      question: "What is one important reason for monitoring shaft vibration?",
      options: [
        "To identify abnormal dynamic behaviour",
        "To measure cargo density",
        "To determine seawater pH",
        "To control navigation lights"
      ],
      answer: 0,
      explanation:
        "Vibration monitoring can help identify imbalance, misalignment, bearing defects and other abnormal mechanical or hydrodynamic conditions."
    },

    {
      question: "Which statement about delivered power and thrust power is correct?",
      options: [
        "They are always numerically equal",
        "They describe different stages and physical quantities",
        "Delivered power is measured in metres",
        "Thrust power is always greater than engine power"
      ],
      answer: 1,
      explanation:
        "Delivered power is mechanical power delivered to the propeller. Thrust power is thrust multiplied by ship speed through water. They are not interchangeable."
    },

    {
      question: "Why should propulsion performance be evaluated over the vessel's operating profile?",
      options: [
        "Because one operating point always describes every condition",
        "Because performance depends on loading, speed, environment and machinery condition",
        "Because propeller geometry never affects performance",
        "Because fuel consumption is unrelated to power"
      ],
      answer: 1,
      explanation:
        "Propulsion performance changes with loading, speed, environmental conditions, hull and propeller condition, and machinery operating state."
    }

  ];

  const quizStart = document.getElementById("quiz-start");
  const quizQuestions = document.getElementById("quiz-questions");
  const quizResults = document.getElementById("quiz-results");

  const startQuizButton = document.getElementById("start-quiz");
  const quizQuestionContent = document.getElementById("quiz-question-content");

  const quizQuestionNumber = document.getElementById("quiz-question-number");
  const quizProgressPercent = document.getElementById("quiz-progress-percent");
  const quizProgressBar = document.getElementById("quiz-progress-bar");

  const quizPrevious = document.getElementById("quiz-previous");
  const quizNext = document.getElementById("quiz-next");
  const submitQuiz = document.getElementById("submit-quiz");

  const finalScore = document.getElementById("final-score");
  const resultTitle = document.getElementById("result-title");
  const resultMessage = document.getElementById("result-message");
  const resultSymbol = document.getElementById("result-symbol");

  const correctCount = document.getElementById("correct-count");
  const incorrectCount = document.getElementById("incorrect-count");

  const quizReview = document.getElementById("quiz-review");
  const restartQuiz = document.getElementById("restart-quiz");

  let currentQuestionIndex = 0;
  let userAnswers = new Array(questions.length).fill(null);

  function renderQuestion() {

    const question = questions[currentQuestionIndex];

    const percentage = Math.round(
      ((currentQuestionIndex + 1) / questions.length) * 100
    );

    quizQuestionNumber.textContent =
      `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    quizProgressPercent.textContent = `${percentage}%`;
    quizProgressBar.style.width = `${percentage}%`;

    const letters = ["A", "B", "C", "D"];

    quizQuestionContent.innerHTML = `
      <div class="question-card">

        <h3>${currentQuestionIndex + 1}. ${question.question}</h3>

        <div class="question-options">

          ${question.options.map((option, index) => `
            <button
              type="button"
              class="question-option ${
                userAnswers[currentQuestionIndex] === index ? "selected" : ""
              }"
              data-answer="${index}"
            >
              <span class="option-letter">${letters[index]}</span>
              <span>${option}</span>
            </button>
          `).join("")}

        </div>

      </div>
    `;

    quizQuestionContent
      .querySelectorAll(".question-option")
      .forEach(button => {

        button.addEventListener("click", () => {

          const selectedAnswer = Number(button.dataset.answer);

          userAnswers[currentQuestionIndex] = selectedAnswer;

          quizQuestionContent
            .querySelectorAll(".question-option")
            .forEach(option => option.classList.remove("selected"));

          button.classList.add("selected");

        });

      });

    quizPrevious.disabled = currentQuestionIndex === 0;

    quizNext.hidden = currentQuestionIndex === questions.length - 1;
    submitQuiz.hidden = currentQuestionIndex !== questions.length - 1;
  }

  function startQuiz() {

    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);

    quizStart.hidden = true;
    quizResults.hidden = true;
    quizQuestions.hidden = false;

    renderQuestion();

    quizQuestions.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function calculateResults() {

    const unanswered = userAnswers.filter(answer => answer === null).length;

    if (unanswered > 0) {
      alert(`Please answer all questions. Remaining: ${unanswered}`);
      return;
    }

    let correct = 0;

    questions.forEach((question, index) => {
      if (userAnswers[index] === question.answer) {
        correct++;
      }
    });

    const incorrect = questions.length - correct;
    const percentage = Math.round((correct / questions.length) * 100);

    const passed = percentage >= 70;

    quizQuestions.hidden = true;
    quizResults.hidden = false;

    finalScore.textContent = `${percentage}%`;

    resultTitle.textContent = passed
      ? "Assessment Passed"
      : "Assessment Not Passed";

    resultMessage.textContent = passed
      ? "You achieved the required passing score. Review the explanations to strengthen your engineering understanding."
      : "You have not reached the required 70% passing score. Review the explanations and try again.";

    resultSymbol.textContent = passed ? "✓" : "!";
    resultSymbol.classList.toggle("failed", !passed);

    correctCount.textContent = correct;
    incorrectCount.textContent = incorrect;

    quizReview.innerHTML = `
      <h3 style="color: var(--purple-light); margin-bottom: 17px;">
        Detailed Answer Review
      </h3>

      ${questions.map((question, index) => {

        const isCorrect = userAnswers[index] === question.answer;

        const selectedText = question.options[userAnswers[index]];
        const correctText = question.options[question.answer];

        return `
          <article class="review-item ${isCorrect ? "correct" : "incorrect"}">

            <h4>
              ${index + 1}. ${question.question}
            </h4>

            <p>
              <strong>Your answer:</strong>
              ${selectedText}
            </p>

            <p>
              <strong>Correct answer:</strong>
              ${correctText}
            </p>

            <p>
              <strong>Explanation:</strong>
              ${question.explanation}
            </p>

            <p>
              <strong>Result:</strong>
              ${isCorrect ? "Correct" : "Incorrect"}
            </p>

          </article>
        `;

      }).join("")}
    `;

    quizResults.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }

  function resetQuiz() {

    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);

    quizResults.hidden = true;
    quizQuestions.hidden = true;
    quizStart.hidden = false;

    quizReview.innerHTML = "";

    quizStart.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  startQuizButton?.addEventListener("click", startQuiz);

  quizPrevious?.addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      renderQuestion();
    }
  });

  quizNext?.addEventListener("click", () => {

    if (userAnswers[currentQuestionIndex] === null) {
      alert("Please select an answer before continuing.");
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
    }

  });

  submitQuiz?.addEventListener("click", calculateResults);

  restartQuiz?.addEventListener("click", resetQuiz);

});