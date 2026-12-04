
/* =========================================================
   MARITERRA — MARINE METEOROLOGY
   File: marine-meteorology.js
   Academic Reference Edition
   HTML integration: mm-* IDs and data attributes
   ========================================================= */

(() => {
  "use strict";

  const ROOT = document.querySelector(".marine-meteorology-page");
  if (!ROOT) return;

  /* =======================================================
     01. CONFIGURATION & STORAGE
  ======================================================= */

  const CONFIG = {
    totalModules: 15,
    passMark: 70,
    quizQuestions: 20,
    storageKey: "mariterra_marine_meteorology_v1",
    fontMin: 14,
    fontMax: 22,
    fontDefault: 16
  };

  const $ = (selector, parent = ROOT) => parent.querySelector(selector);
  const $$ = (selector, parent = ROOT) =>
    Array.from(parent.querySelectorAll(selector));

  const safeRead = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(CONFIG.storageKey) || "{}");
      return {
        completed: Array.isArray(saved.completed)
          ? saved.completed.filter(n => Number.isInteger(n) && n >= 0 && n < CONFIG.totalModules)
          : [],
        bookmarks: Array.isArray(saved.bookmarks)
          ? saved.bookmarks.filter(n => Number.isInteger(n) && n >= 0 && n < CONFIG.totalModules)
          : [],
        fontSize: Number.isFinite(saved.fontSize)
          ? Math.min(CONFIG.fontMax, Math.max(CONFIG.fontMin, saved.fontSize))
          : CONFIG.fontDefault,
        assessment: saved.assessment && typeof saved.assessment === "object"
          ? saved.assessment
          : null
      };
    } catch {
      return {
        completed: [],
        bookmarks: [],
        fontSize: CONFIG.fontDefault,
        assessment: null
      };
    }
  };

  const state = {
    ...safeRead(),
    currentModule: 0,
    quiz: {
      active: false,
      submitted: false,
      current: 0,
      answers: {}
    }
  };

  function saveState() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify({
        completed: state.completed,
        bookmarks: state.bookmarks,
        fontSize: state.fontSize,
        assessment: state.assessment
      }));
    } catch (error) {
      console.warn("MARITERRA: Progress could not be saved.", error);
    }
  }

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

  const formatNumber = (value, digits = 2) =>
    Number(value).toLocaleString(undefined, {
      maximumFractionDigits: digits
    });

  /* =======================================================
     02. ACADEMIC MODULE DATABASE
  ======================================================= */

  const MODULES = [
    {
      title: "Atmospheric Structure & Composition",
      category: "Atmospheric Foundations",
      level: "Foundation",
      duration: "Core principles",
      summary: "The vertical structure, composition and physical properties of Earth's atmosphere.",
      sections: [
        {
          title: "Atmospheric composition",
          body: `
            <p>Earth's atmosphere is a compressible fluid mixture dominated by nitrogen and oxygen. In dry air near the surface, nitrogen represents approximately 78.08% by volume and oxygen approximately 20.95%. Argon contributes about 0.93%, while carbon dioxide and trace gases occur in smaller but climatically important concentrations. Water vapour is highly variable, commonly ranging from near zero to several percent.</p>
            <p>Although trace gases occupy a small fraction of the atmosphere, their absorption and emission of radiation influence the Earth's energy balance. Water vapour is especially important because it participates in evaporation, condensation, cloud formation and latent-heat transport.</p>
            <div class="mm-lesson-callout"><strong>Marine relevance:</strong> The atmosphere is not merely a background environment. It transfers heat and momentum to the ocean, drives evaporation, generates wind waves and controls visibility and precipitation.</div>
          `
        },
        {
          title: "Vertical structure",
          body: `
            <p>The atmosphere is commonly divided according to its temperature profile:</p>
            <ul>
              <li><strong>Troposphere:</strong> The lowest layer, containing most atmospheric mass and nearly all ordinary weather. Temperature generally decreases with height.</li>
              <li><strong>Stratosphere:</strong> Contains the ozone-rich region; temperature generally increases with height through much of this layer because ozone absorbs ultraviolet radiation.</li>
              <li><strong>Mesosphere:</strong> Temperature generally decreases with height.</li>
              <li><strong>Thermosphere:</strong> Temperature increases strongly with height as sparse gases absorb high-energy solar radiation.</li>
              <li><strong>Exosphere:</strong> The extremely rarefied outer transition toward space.</li>
            </ul>
            <p>The tropopause is the boundary between the troposphere and stratosphere. Its height varies with latitude and weather regime. It is generally higher in the tropics and lower toward the poles.</p>
          `
        },
        {
          title: "Pressure and density with height",
          body: `
            <p>Atmospheric pressure is the weight per unit area of the air column above a location. It decreases with altitude because the mass of air above the observer becomes smaller.</p>
            <p>Hydrostatic balance is expressed as:</p>
            <div class="mm-equation">\\(\\displaystyle \\frac{dp}{dz}=-\\rho g\\)</div>
            <p>where \\(p\\) is pressure, \\(z\\) is geometric height, \\(\\rho\\) is air density and \\(g\\) is gravitational acceleration.</p>
            <p>For an approximately isothermal ideal atmosphere, the barometric relation is:</p>
            <div class="mm-equation">\\(\\displaystyle p(z)=p_0 e^{-z/H}\\)</div>
            <p>Here, \\(H\\) is the scale height. The equation illustrates why pressure does not decrease linearly with altitude.</p>
          `
        },
        {
          title: "The atmosphere as a marine operating environment",
          body: `
            <p>Ships operate at the lower boundary of the atmosphere, where friction, surface roughness, sea temperature and moisture fluxes strongly influence the marine boundary layer.</p>
            <p>Sea-surface temperature can modify the stability of air moving over the sea. A cold sea beneath warmer air may suppress vertical mixing, while a warmer sea beneath colder air can promote instability and turbulent exchange.</p>
            <p>Atmospheric observations therefore require context: a pressure reading, temperature measurement or wind observation becomes operationally useful when interpreted with location, time, height, exposure and prevailing synoptic conditions.</p>
          `
        }
      ],
      keyPoints: [
        "Weather systems develop primarily in the troposphere.",
        "Pressure decreases with height according to hydrostatic balance.",
        "Water vapour is variable and central to clouds, precipitation and latent heat.",
        "The marine boundary layer is strongly affected by sea-surface temperature."
      ],
      application: "A bridge team comparing pressure observations from different ports must account for station pressure, elevation and whether values have been reduced to mean sea level. Comparing unlike pressure references can produce a misleading interpretation of a pressure trend."
    },
    {
      title: "Atmospheric Thermodynamics",
      category: "Atmospheric Foundations",
      level: "Foundation to Intermediate",
      duration: "Thermodynamic processes",
      summary: "Heat, temperature, expansion, adiabatic processes and atmospheric energy transfer.",
      sections: [
        {
          title: "Temperature, heat and specific heat",
          body: `
            <p>Temperature describes the thermal state of air, whereas heat is energy transferred because of a temperature difference. For a given mass of air, sensible heating changes temperature without requiring a phase change.</p>
            <p>The approximate sensible-heat relation is:</p>
            <div class="mm-equation">\\(\\displaystyle Q=m c_p \\Delta T\\)</div>
            <p>where \\(m\\) is mass, \\(c_p\\) is specific heat at constant pressure and \\(\\Delta T\\) is temperature change.</p>
            <p>In atmospheric applications, dry air is often approximated as an ideal gas:</p>
            <div class="mm-equation">\\(\\displaystyle p=\\rho R_d T\\)</div>
            <p>Absolute temperature in kelvin must be used in this equation.</p>
          `
        },
        {
          title: "Adiabatic temperature change",
          body: `
            <p>An adiabatic process occurs without heat exchange with the surroundings. An unsaturated air parcel that rises expands as surrounding pressure decreases and therefore cools. A descending parcel is compressed and warms.</p>
            <p>The dry adiabatic lapse rate is approximately:</p>
            <div class="mm-equation">\\(\\displaystyle \\Gamma_d=\\frac{g}{c_p}\\approx 9.8\\ ^\\circ C/km\\)</div>
            <p>Once an ascending parcel becomes saturated, condensation releases latent heat. The saturated adiabatic lapse rate is variable and is generally lower than the dry rate, depending on temperature and moisture content.</p>
          `
        },
        {
          title: "Latent heat and phase changes",
          body: `
            <p>Evaporation absorbs energy from the surface, while condensation releases latent heat into the atmosphere. Freezing, melting, deposition and sublimation also involve energy exchange.</p>
            <div class="mm-equation">\\(\\displaystyle Q=mL\\)</div>
            <p>where \\(L\\) is the relevant latent heat. The release of latent heat in deep convective clouds can strengthen buoyancy and contribute to the development of thunderstorms and tropical disturbances.</p>
            <p>Over the sea, evaporation is a major pathway for transferring energy and moisture from the ocean to the atmosphere.</p>
          `
        },
        {
          title: "Stability and parcel reasoning",
          body: `
            <p>Atmospheric stability concerns the response of a displaced air parcel. If the parcel becomes colder and denser than its environment after a small upward displacement, it tends to return downward. If it remains warmer and less dense, it can continue rising.</p>
            <p>Environmental lapse rate, dry and saturated adiabatic lapse rates, moisture and inversion layers all influence the outcome. Stability affects cloud depth, turbulence, vertical mixing and the likelihood of showers.</p>
          `
        }
      ],
      keyPoints: [
        "Adiabatic expansion cools rising air; compression warms descending air.",
        "Latent heat is released during condensation.",
        "The dry adiabatic lapse rate is approximately 9.8 °C per kilometre.",
        "Stability influences vertical motion, cloud development and turbulence."
      ],
      application: "When cold air moves over relatively warm seawater, surface heat and moisture fluxes can destabilize the lower atmosphere. The resulting convection may produce showers, gusts and rapidly changing visibility."
    },
    {
      title: "Humidity, Clouds & Precipitation",
      category: "Atmospheric Foundations",
      level: "Foundation to Intermediate",
      duration: "Moisture processes",
      summary: "Water vapour, saturation, cloud microphysics and precipitation formation.",
      sections: [
        {
          title: "Measures of atmospheric moisture",
          body: `
            <p>Water vapour is measured using several related quantities. Vapour pressure is the partial pressure exerted by water vapour. Relative humidity compares actual vapour pressure with saturation vapour pressure at the same temperature.</p>
            <div class="mm-equation">\\(\\displaystyle RH=\\frac{e}{e_s}\\times100\\%\\)</div>
            <p>Specific humidity is the mass of water vapour per unit mass of moist air. Mixing ratio is the mass of water vapour per unit mass of dry air. These measures are not interchangeable without considering their definitions.</p>
          `
        },
        {
          title: "Saturation and dew point",
          body: `
            <p>Saturation occurs when the vapour pressure reaches the saturation vapour pressure for the air temperature. Cooling air at approximately constant moisture content raises its relative humidity. The dew-point temperature is the temperature to which air must be cooled for saturation to occur, under the stated pressure and moisture assumptions.</p>
            <p>A small temperature–dew-point spread often indicates air close to saturation, but it does not by itself prove that fog is present. Wind, turbulence, vertical temperature structure and droplet formation also matter.</p>
          `
        },
        {
          title: "Cloud formation and classification",
          body: `
            <p>Clouds form when air becomes saturated and water vapour condenses onto cloud condensation nuclei, or when ice crystals form under suitable conditions.</p>
            <ul>
              <li><strong>High clouds:</strong> Cirrus, cirrostratus and cirrocumulus.</li>
              <li><strong>Middle clouds:</strong> Altostratus and altocumulus.</li>
              <li><strong>Low clouds:</strong> Stratus, stratocumulus and nimbostratus.</li>
              <li><strong>Vertical development:</strong> Cumulus and cumulonimbus.</li>
            </ul>
            <p>Cloud type provides clues about atmospheric structure, but cloud appearance must be interpreted alongside pressure, wind, temperature and forecast information.</p>
          `
        },
        {
          title: "Precipitation mechanisms",
          body: `
            <p>In warm clouds, collision and coalescence allow droplets to grow. In mixed-phase clouds, ice-crystal processes can transfer water vapour and produce precipitation that later melts or remains frozen depending on the vertical temperature profile.</p>
            <p>Precipitation may be stratiform and widespread, or convective and localized. Convective precipitation can be associated with sharp gusts, lightning, heavy rain and abrupt visibility reductions.</p>
          `
        }
      ],
      keyPoints: [
        "Relative humidity depends on both moisture content and temperature.",
        "Dew point is a useful indicator of proximity to saturation.",
        "Cloud classification reflects altitude and physical structure.",
        "Convective precipitation can produce rapid operational changes."
      ],
      application: "A vessel approaching a band of cumulonimbus should not interpret rainfall alone as the hazard. The associated gust front, lightning, turbulence, wind shift and sudden reduction in visibility may be more operationally significant."
    },
    {
      title: "Atmospheric Stability & Fog",
      category: "Atmospheric Foundations",
      level: "Intermediate",
      duration: "Stability and visibility",
      summary: "Inversions, turbulence, marine boundary-layer stability and fog formation.",
      sections: [
        {
          title: "Environmental stability",
          body: `
            <p>Stability is evaluated by comparing the environmental temperature profile with the temperature change of a displaced parcel. A temperature inversion exists when temperature increases with height over a layer. Inversions can suppress vertical mixing and trap moisture, aerosols and pollutants below them.</p>
            <p>Stable layers often favour stratiform cloud and persistent low-level moisture, while unstable layers favour stronger vertical mixing and convective cloud development.</p>
          `
        },
        {
          title: "Marine boundary-layer processes",
          body: `
            <p>The marine boundary layer is influenced by air–sea temperature difference, surface wind, humidity and advection. Turbulent sensible and latent heat fluxes can modify the temperature and moisture profile of air moving over the ocean.</p>
            <p>Warm, moist air advected over a colder sea may be cooled from below toward saturation. Conversely, cold air moving over warmer water may become unstable and generate convective cloud streets or showers.</p>
          `
        },
        {
          title: "Fog formation mechanisms",
          body: `
            <p>Fog is a suspension of tiny water droplets or ice crystals near the surface that reduces horizontal visibility. Important mechanisms include:</p>
            <ul>
              <li><strong>Advection fog:</strong> Moist air moves over a colder surface and cools to saturation.</li>
              <li><strong>Radiation fog:</strong> The ground cools through net radiative loss, cooling adjacent air; this is most typical over land.</li>
              <li><strong>Steam fog:</strong> Cold air moves over warmer water, causing evaporation and rapid saturation in the lower air.</li>
              <li><strong>Frontal fog:</strong> Evaporation from precipitation can saturate cooler air near a frontal zone.</li>
            </ul>
          `
        },
        {
          title: "Visibility assessment",
          body: `
            <p>Meteorological visibility is affected by the concentration, size and optical properties of particles and droplets along the line of sight. Mist, haze, precipitation, smoke and sea spray can all reduce visibility, but their physical causes differ.</p>
            <p>Fog forecasting should consider dew-point spread, sea-surface temperature, wind, air-mass history, cloud cover and local topography. A single humidity value is insufficient.</p>
          `
        }
      ],
      keyPoints: [
        "An inversion can inhibit vertical mixing.",
        "Advection fog is important in marine environments.",
        "Cold air over warm water can generate steam fog.",
        "Visibility reduction has multiple causes and requires contextual diagnosis."
      ],
      application: "When visibility deteriorates, meteorological diagnosis does not replace collision-avoidance action. The bridge team must follow applicable COLREGs, safe-speed requirements, lookout procedures and the vessel's restricted-visibility standing orders."
    },
    {
      title: "Pressure Systems & Global Circulation",
      category: "Dynamics & Circulation",
      level: "Intermediate",
      duration: "Synoptic-scale meteorology",
      summary: "Pressure fields, high- and low-pressure systems, planetary circulation and the Coriolis effect.",
      sections: [
        {
          title: "Pressure fields and isobars",
          body: `
            <p>Mean sea-level pressure charts represent pressure reduced to a common reference level. Isobars connect locations of equal pressure. Their spacing provides a qualitative indication of the horizontal pressure gradient: closely spaced isobars usually indicate a stronger gradient and stronger geostrophic wind, subject to friction and local effects.</p>
            <div class="mm-equation">\\(\\displaystyle \\left|\\nabla_h p\\right|\\approx\\frac{\\Delta p}{\\Delta n}\\)</div>
            <p>Pressure gradient is a vector quantity; its direction is from higher toward lower pressure, while the pressure-gradient force acts toward lower pressure.</p>
          `
        },
        {
          title: "Highs, lows and pressure tendencies",
          body: `
            <p>A low-pressure system is commonly associated with convergence and rising motion, although the exact weather depends on its structure, moisture and surrounding dynamics. High-pressure systems are often associated with subsidence and more stable conditions.</p>
            <p>Pressure tendency is the change in pressure over a defined period. A falling pressure may indicate an approaching trough or low, but interpretation must include the synoptic chart, movement of the system and local weather observations.</p>
          `
        },
        {
          title: "Planetary circulation",
          body: `
            <p>Unequal solar heating between equator and poles establishes large-scale temperature gradients. Earth's rotation and the distribution of land and ocean modify the resulting circulation.</p>
            <ul>
              <li><strong>Hadley cells:</strong> Tropical overturning circulation associated with rising air near the equator and subsidence in the subtropics.</li>
              <li><strong>Ferrel zone:</strong> Mid-latitude circulation strongly influenced by transient weather systems.</li>
              <li><strong>Polar cells:</strong> High-latitude circulation involving cold dense air and polar easterlies.</li>
            </ul>
            <p>These are idealized mean circulations; actual weather is shaped by seasonal shifts, continents, ocean currents and transient eddies.</p>
          `
        },
        {
          title: "Coriolis effect and geostrophic balance",
          body: `
            <p>In a rotating reference frame, moving air experiences apparent Coriolis acceleration. It acts to the right of motion in the Northern Hemisphere and to the left in the Southern Hemisphere.</p>
            <div class="mm-equation">\\(\\displaystyle f=2\\Omega\\sin\\phi\\)</div>
            <p>where \\(\\Omega\\) is Earth's angular rotation rate and \\(\\phi\\) is latitude. The Coriolis parameter approaches zero at the equator.</p>
            <p>Above the friction-dominated surface layer, a large-scale balance between pressure-gradient force and Coriolis acceleration produces approximately geostrophic flow, parallel to straight isobars.</p>
          `
        }
      ],
      keyPoints: [
        "Isobar spacing indicates the strength of the pressure gradient.",
        "Pressure tendency must be interpreted with system movement and charts.",
        "Global circulation is shaped by differential heating and rotation.",
        "Coriolis acceleration changes sign between hemispheres and vanishes at the equator."
      ],
      application: "A rapidly deepening low near a planned route may imply increasing wind and sea conditions. The bridge team should assess forecast track, uncertainty, warning products and available sea-room rather than extrapolating from one barometer reading."
    },
    {
      title: "Wind Systems & Atmospheric Dynamics",
      category: "Dynamics & Circulation",
      level: "Intermediate",
      duration: "Wind generation and measurement",
      summary: "Pressure-gradient force, Coriolis acceleration, friction, geostrophic and gradient winds.",
      sections: [
        {
          title: "Forces governing wind",
          body: `
            <p>Wind is the movement of air relative to the Earth's surface. Its large-scale behaviour is governed by pressure-gradient force, Coriolis acceleration, friction and, for curved flow, centrifugal acceleration in an appropriate rotating framework.</p>
            <p>Near the surface, friction reduces wind speed and weakens Coriolis acceleration, allowing wind to cross isobars toward lower pressure. Over the sea, roughness varies with wave state and wind speed.</p>
          `
        },
        {
          title: "Geostrophic and gradient wind",
          body: `
            <p>Geostrophic wind is an idealized balance between pressure-gradient force and Coriolis acceleration. It is most applicable above the friction layer and at sufficiently large scales.</p>
            <p>Curved isobars require a gradient-wind balance that includes curvature effects. Around a low-pressure centre, wind circulation differs by hemisphere; the familiar counter-clockwise cyclonic circulation applies in the Northern Hemisphere and clockwise in the Southern Hemisphere, away from local complications.</p>
          `
        },
        {
          title: "Surface wind and marine exposure",
          body: `
            <p>Surface wind is influenced by boundary-layer turbulence, stability, surface roughness and coastal effects. Wind over open water is not identical to wind measured at an exposed land station.</p>
            <p>Shipboard wind observations may be apparent wind relative to the moving vessel. True wind estimation requires vessel course and speed together with the observed relative wind vector; simple scalar subtraction is generally insufficient when directions differ.</p>
          `
        },
        {
          title: "Wind measurement and Beaufort scale",
          body: `
            <p>An anemometer measures wind speed, while a wind vane measures direction. Wind direction is conventionally reported as the direction from which the wind blows. Knots are widely used in maritime operations.</p>
            <p>The Beaufort scale classifies wind force using observed effects and approximate wind-speed ranges. It is a useful communication framework, but direct instrument measurements and official forecast values should be retained where available.</p>
          `
        }
      ],
      keyPoints: [
        "Wind results from interacting forces, not pressure difference alone.",
        "Surface friction causes wind to cross isobars toward lower pressure.",
        "True and apparent wind are vector quantities.",
        "Wind direction is reported from the direction of origin."
      ],
      application: "A vessel making way into a headwind experiences a different apparent wind from a vessel running before the same true wind. Correct interpretation matters for bridge observations, deck operations and helicopter or small-craft activities."
    },
    {
      title: "Air Masses, Fronts & Weather Systems",
      category: "Dynamics & Circulation",
      level: "Intermediate",
      duration: "Synoptic systems",
      summary: "Air-mass properties, frontal boundaries, depressions and mid-latitude weather evolution.",
      sections: [
        {
          title: "Air masses",
          body: `
            <p>An air mass is a large body of air with relatively uniform horizontal temperature and moisture characteristics. Its properties reflect the source region and subsequent modification during movement.</p>
            <p>Maritime air masses are generally more humid than continental air masses, while tropical and polar labels describe thermal origin. These categories are descriptive rather than rigid boundaries.</p>
          `
        },
        {
          title: "Frontal boundaries",
          body: `
            <p>A front is a transition zone between air masses with contrasting density, temperature and moisture. A cold front occurs when colder air advances and undercuts warmer air. A warm front occurs when warmer air advances over retreating colder air.</p>
            <p>Occlusion develops when a cold front catches up with a warm front, lifting the warm sector from the surface. Stationary fronts involve limited movement of the boundary.</p>
          `
        },
        {
          title: "Weather associated with fronts",
          body: `
            <p>Cold fronts can produce bands of showers, thunderstorms, gusty winds and wind shifts. Warm fronts often feature widespread layered cloud and prolonged precipitation ahead of the surface boundary. Actual conditions depend on moisture, stability, frontal slope and upper-level forcing.</p>
            <p>Fronts may be difficult to identify from a single ship observation. Synoptic charts, satellite imagery, pressure tendencies and sequential wind and temperature observations provide a more reliable picture.</p>
          `
        },
        {
          title: "Mid-latitude depressions",
          body: `
            <p>Extratropical cyclones develop through interactions between horizontal temperature gradients, upper-level flow and atmospheric waves. They often move along preferred storm tracks and can bring extensive areas of strong wind and rough seas.</p>
            <p>The warm sector, frontal zones and post-frontal air mass can each produce different wind, visibility and sea-state conditions. A vessel should assess the system's evolution rather than treating the entire depression as a uniform hazard.</p>
          `
        }
      ],
      keyPoints: [
        "Air masses acquire properties from their source regions.",
        "Cold, warm, stationary and occluded fronts have distinct structures.",
        "Frontal weather depends on moisture, stability and atmospheric dynamics.",
        "Extratropical cyclones can create extensive marine hazards."
      ],
      application: "A ship crossing a cold front may experience a rapid wind shift, gust increase, showers and a change in sea state. The timing of the frontal passage should be monitored using successive observations and updated forecast products."
    },
    {
      title: "Monsoons, Trade Winds & Oceanic Climate",
      category: "Dynamics & Circulation",
      level: "Intermediate to Advanced",
      duration: "Regional and seasonal circulation",
      summary: "Seasonal wind reversal, trade winds, oceanic climate and regional marine weather regimes.",
      sections: [
        {
          title: "Trade winds and subtropical circulation",
          body: `
            <p>Trade winds are persistent tropical easterlies associated with the subtropical high-pressure belts and the Hadley circulation. Their direction and strength vary with season, regional pressure patterns and the position of the Intertropical Convergence Zone (ITCZ).</p>
            <p>The ITCZ is a zone of low-level convergence and rising motion, often associated with cloudiness, showers and thunderstorms. It migrates seasonally and is not a perfectly continuous line.</p>
          `
        },
        {
          title: "Monsoon mechanisms",
          body: `
            <p>Monsoons are seasonal circulation systems characterized by a substantial seasonal change in prevailing wind and rainfall. Differential heating between land and ocean contributes, but the full system also involves large-scale pressure patterns, moisture transport, topography and coupled ocean–atmosphere processes.</p>
            <p>Summer and winter monsoon regimes can produce markedly different wind directions, precipitation patterns and sea conditions along major shipping routes.</p>
          `
        },
        {
          title: "Oceanic climate influences",
          body: `
            <p>Sea-surface temperature, ocean currents, upwelling and air–sea heat exchange influence regional climate. Warm currents can modify coastal air temperature and moisture, while cold currents may stabilize the lower atmosphere and favour certain fog regimes.</p>
            <p>Large-scale modes such as El Niño–Southern Oscillation alter tropical Pacific ocean and atmospheric conditions and can influence weather patterns well beyond the immediate region. Their effects are probabilistic and seasonally dependent.</p>
          `
        },
        {
          title: "Seasonal passage planning",
          body: `
            <p>Seasonal climatology is useful for identifying typical wind, wave and storm regimes, but climatological averages are not forecasts for a particular voyage. A route plan should combine seasonal knowledge with current forecasts, warnings, vessel limitations and updated observations.</p>
          `
        }
      ],
      keyPoints: [
        "Trade winds are linked to subtropical highs and tropical circulation.",
        "The ITCZ is a variable convergence zone with frequent convection.",
        "Monsoons involve seasonal circulation reversals and moisture transport.",
        "Climatology supports planning but does not replace operational forecasts."
      ],
      application: "A seasonal route through the Indian Ocean should account for monsoon timing and regional sea-state climatology, then be reassessed using current official forecasts and warnings before and during the passage."
    },
    {
      title: "Marine Visibility & Sea Fog",
      category: "Marine Weather Phenomena",
      level: "Intermediate",
      duration: "Visibility hazards",
      summary: "Marine fog, mist, haze, sea spray and operational interpretation of restricted visibility.",
      sections: [
        {
          title: "Visibility and optical extinction",
          body: `
            <p>Visibility is the distance at which an object can be identified against its background under defined conditions. Atmospheric particles scatter and absorb light, reducing contrast.</p>
            <p>Fog consists of suspended droplets or ice crystals near the surface. Mist is a less dense suspension, while haze is commonly associated with fine dry particles. Precipitation and sea spray may also reduce visibility.</p>
          `
        },
        {
          title: "Advection fog over the sea",
          body: `
            <p>Advection fog forms when moist air moves horizontally over a colder surface and cools to saturation. It is common in regions where warm, humid air encounters cold ocean currents or upwelled water.</p>
            <p>Its persistence depends on continued moisture supply, sea-surface temperature, wind mixing and the vertical temperature profile. Stronger wind does not always eliminate fog; it may deepen the fog layer or mix it vertically.</p>
          `
        },
        {
          title: "Steam fog and frontal fog",
          body: `
            <p>Steam fog develops when cold air passes over warmer water. Evaporation adds moisture to the cold air, which quickly becomes saturated and forms visible vapour-like fog.</p>
            <p>Frontal fog may form when precipitation evaporates into cooler air near a frontal zone. The mechanism should be distinguished from advection fog because the evolution and spatial distribution can differ.</p>
          `
        },
        {
          title: "Bridge-level implications",
          body: `
            <p>Restricted visibility requires a coordinated bridge response. The master and bridge team should apply the vessel's procedures, maintain an effective lookout, use appropriate radar and other available sensors, proceed at safe speed and comply with COLREGs.</p>
            <p>Radar performance, clutter, target aspect, blind sectors and sea-return effects must be considered. Electronic detection does not remove the need for visual and auditory lookout.</p>
          `
        }
      ],
      keyPoints: [
        "Fog is a near-surface suspension of droplets or ice crystals.",
        "Advection fog is associated with moist air moving over a colder surface.",
        "Steam fog forms when cold air moves over warmer water.",
        "Meteorological diagnosis must be combined with bridge safety procedures."
      ],
      application: "A vessel entering a cold-current region should monitor air temperature, dew point, sea-surface temperature and visibility trends. A narrowing temperature–dew-point spread is a warning clue, not a stand-alone fog prediction."
    },
    {
      title: "Tropical Cyclones & Severe Weather",
      category: "Marine Weather Phenomena",
      level: "Advanced",
      duration: "Tropical cyclone dynamics and marine hazards",
      summary: "Cyclone structure, development, movement, intensity and vessel exposure.",
      sections: [
        {
          title: "Conditions for tropical cyclone development",
          body: `
            <p>Tropical cyclones generally require sufficiently warm ocean water, a moist and unstable troposphere, adequate Coriolis influence, a pre-existing low-level disturbance and relatively weak vertical wind shear. Warm water alone does not guarantee cyclone formation.</p>
            <p>Vertical wind shear can tilt and disrupt the developing circulation. Dry-air intrusion and ocean cooling caused by storm-induced mixing can also limit intensification.</p>
          `
        },
        {
          title: "Cyclone structure",
          body: `
            <p>A mature tropical cyclone typically contains an eye, eyewall and spiral rainbands. The eyewall surrounds the relatively calm eye and contains the most intense sustained winds and deep convection.</p>
            <p>Maximum winds are not necessarily located at the exact centre, and hazardous weather can extend far from the eye. The radius of maximum winds, wind radii, translation speed and storm asymmetry all matter to marine exposure.</p>
          `
        },
        {
          title: "Movement and hemispheric circulation",
          body: `
            <p>Tropical cyclone motion is influenced by environmental steering flow, beta effects and interactions with nearby weather systems. The storm's circulation is cyclonic: counter-clockwise in the Northern Hemisphere and clockwise in the Southern Hemisphere.</p>
            <p>Wind experienced by a vessel depends on the cyclone's circulation, its direction of travel and the vessel's own motion. Simple rules about a single 'dangerous semicircle' must be treated cautiously and interpreted using official regional guidance.</p>
          `
        },
        {
          title: "Marine hazards",
          body: `
            <p>Primary hazards include extreme sustained winds, gusts, large waves, swell propagation, heavy rain, lightning, reduced visibility and storm surge near coasts. Wave conditions may remain hazardous after the strongest winds have moved away because swell travels beyond the immediate storm region.</p>
            <p>Crossing seas, confused wave systems and rapidly changing wave direction can create dangerous vessel motions. The consequences depend on vessel size, loading condition, stability, heading, speed and structural limits.</p>
          `
        },
        {
          title: "Operational assessment and avoidance",
          body: `
            <p>Operational assessment should use official tropical cyclone advisories, forecast tracks, wind radii, forecast uncertainty and vessel-specific limitations. A forecast track is a centreline estimate, not a safe boundary. The forecast cone represents uncertainty in track prediction, not the full extent of hazardous winds or seas.</p>
            <p>Master's standing orders, company procedures, statutory requirements and professional judgement govern decisions. A generic classroom rule must never replace approved heavy-weather procedures or official warnings.</p>
          `
        }
      ],
      keyPoints: [
        "Cyclone formation requires a combination of oceanic and atmospheric conditions.",
        "The eyewall generally contains the strongest winds, but hazards extend far beyond it.",
        "Swell can propagate beyond the area of strongest winds.",
        "Forecast cones represent track uncertainty, not the complete hazard footprint.",
        "Vessel-specific procedures and official warnings govern operational decisions."
      ],
      application: "Before a tropical cyclone affects a planned passage, the team should evaluate official track and intensity forecasts, wind radii, wave fields, uncertainty, vessel manoeuvring capability, sea-room and alternative ports. Reassessment is continuous as new advisories are issued."
    },
    {
      title: "Waves, Sea State & Ocean Interaction",
      category: "Marine Weather Phenomena",
      level: "Intermediate to Advanced",
      duration: "Wind waves and ocean response",
      summary: "Wave generation, swell, wave period, fetch, sea state and air–sea momentum transfer.",
      sections: [
        {
          title: "Wave generation by wind",
          body: `
            <p>Wind transfers momentum to the sea surface through pressure fluctuations, shear stress and wave growth processes. Wave development depends on wind speed, duration, fetch and the initial sea state.</p>
            <p>Fetch is the effective distance over which wind blows across the water in a relatively consistent direction. A stronger wind does not automatically produce a fully developed sea if duration or fetch is limited.</p>
          `
        },
        {
          title: "Wave height, period and wavelength",
          body: `
            <p>Significant wave height \\(H_s\\) is conventionally defined as the mean height of the highest one-third of waves in a record or sea-state representation. It is not the maximum individual wave height.</p>
            <p>Wave period describes the time between successive crests passing a fixed point. In deep water, the dispersion relation is:</p>
            <div class="mm-equation">\\(\\displaystyle \\omega^2=gk\\)</div>
            <p>where \\(\\omega=2\\pi/T\\) is angular frequency and \\(k=2\\pi/L\\) is wavenumber. The deep-water phase speed is:</p>
            <div class="mm-equation">\\(\\displaystyle c=\\frac{gT}{2\\pi}\\)</div>
          `
        },
        {
          title: "Wind sea and swell",
          body: `
            <p>Wind sea consists of waves generated by local or nearby winds and often has a shorter, less regular period. Swell consists of waves that have propagated away from their generating area and may arrive from a distant direction.</p>
            <p>Multiple swell systems can cross local wind waves, creating a confused sea. A single significant wave-height value cannot fully describe this directional complexity.</p>
          `
        },
        {
          title: "Wave exposure and vessel response",
          body: `
            <p>Ship response depends on encounter frequency, wave direction, speed, loading condition, stability characteristics and hull form. Rolling, pitching, heaving, slamming, green water and parametric rolling are among the phenomena that may become operationally significant.</p>
            <p>Near coasts and in shallow water, refraction, shoaling, breaking and current–wave interaction can alter wave height and direction. Opposing currents may steepen waves and increase hazard.</p>
          `
        }
      ],
      keyPoints: [
        "Wave growth depends on wind speed, duration and fetch.",
        "Significant wave height is not the maximum individual wave.",
        "Wind sea and swell may combine into a confused sea.",
        "Vessel response depends on encounter conditions and vessel characteristics."
      ],
      application: "A forecast of moderate significant wave height may still conceal a hazardous long-period swell or crossing sea. Passage assessment should include wave direction, period, current interaction and vessel response limits."
    },
    {
      title: "Thunderstorms, Squalls & Extreme Events",
      category: "Marine Weather Phenomena",
      level: "Advanced",
      duration: "Convective hazards",
      summary: "Deep convection, squall lines, lightning, downdrafts and severe marine weather.",
      sections: [
        {
          title: "Thunderstorm development",
          body: `
            <p>Thunderstorms develop when moist air rises through a sufficiently deep unstable layer. A lifting mechanism may include surface heating, frontal ascent, convergence, terrain or sea-breeze boundaries.</p>
            <p>A mature thunderstorm may contain an updraft and downdraft. Precipitation loading and evaporative cooling can strengthen downdrafts and produce damaging outflow winds.</p>
          `
        },
        {
          title: "Squalls and gust fronts",
          body: `
            <p>A squall is a sudden increase in wind speed, often associated with convective outflow or a line of storms. A gust front is the leading boundary of cool air spreading outward from a storm downdraft.</p>
            <p>Wind direction may change sharply as a gust front passes. The resulting short-duration wind loading can be operationally significant even when the larger-scale forecast appears less severe.</p>
          `
        },
        {
          title: "Lightning and precipitation hazards",
          body: `
            <p>Lightning is a major electrical hazard to exposed personnel and sensitive equipment. Heavy precipitation can reduce visibility, obscure radar targets and create difficult deck conditions. Hail and severe turbulence may occur in stronger convective systems.</p>
            <p>Radar echoes and satellite imagery help identify convection, but limitations in range, attenuation, scan strategy and data latency must be considered.</p>
          `
        },
        {
          title: "Marine response",
          body: `
            <p>Bridge teams should monitor official warnings and available observations, communicate expected changes, secure exposed equipment and follow vessel-specific severe-weather procedures. The response must account for the vessel's heading, speed, manoeuvring room and nearby traffic.</p>
          `
        }
      ],
      keyPoints: [
        "Thunderstorms require moisture, instability and a lifting mechanism.",
        "Downdrafts can generate sudden squalls and gust fronts.",
        "Lightning, heavy rain and abrupt wind shifts create multiple hazards.",
        "Remote sensing products have range, resolution and latency limitations."
      ],
      application: "A vessel detecting a rapidly developing convective line should compare radar, satellite, lightning and official warning information. A single radar image is not enough to determine storm motion or the safest manoeuvre."
    },
    {
      title: "Weather Charts & Forecasting",
      category: "Forecasting & Applications",
      level: "Advanced",
      duration: "Forecast interpretation",
      summary: "Synoptic charts, satellite and radar products, numerical models and forecast uncertainty.",
      sections: [
        {
          title: "Surface analysis charts",
          body: `
            <p>Surface charts show mean sea-level pressure patterns, fronts, troughs, highs and lows. They provide a synoptic overview of the weather system, but their interpretation requires attention to chart time, valid time, analysis time and the geographic coverage.</p>
            <p>Isobars, pressure centres and frontal symbols should be interpreted with station observations and forecast evolution. A chart is a time-specific analysis, not a direct guarantee of future conditions.</p>
          `
        },
        {
          title: "Upper-air and satellite information",
          body: `
            <p>Upper-air charts reveal the structure of the atmosphere above the surface. Height contours, temperature fields, jet streams and vorticity-related features help explain the development and movement of weather systems.</p>
            <p>Visible satellite imagery shows cloud patterns in daylight; infrared imagery provides information related to cloud-top and surface temperatures; water-vapour imagery helps reveal moisture patterns in parts of the middle and upper troposphere.</p>
          `
        },
        {
          title: "Radar and numerical weather prediction",
          body: `
            <p>Weather radar detects precipitation-related targets and can reveal the location and structure of rain bands and convective cells. Radar does not directly measure every atmospheric variable, and beam height increases with distance from the radar site.</p>
            <p>Numerical weather prediction models solve approximations to atmospheric and oceanic governing equations. Their output depends on initial conditions, model physics, grid resolution and boundary conditions.</p>
          `
        },
        {
          title: "Forecast uncertainty",
          body: `
            <p>Ensemble prediction uses multiple model runs or perturbed initial conditions to estimate a range of possible outcomes. Spread between ensemble members can provide information about forecast uncertainty, though it is not a complete probability guarantee.</p>
            <p>Forecast confidence generally decreases with lead time and can vary by parameter and weather regime. Operational planning should consider plausible ranges, not only one deterministic track or value.</p>
          `
        }
      ],
      keyPoints: [
        "Every chart must be interpreted with its valid time and geographic coverage.",
        "Satellite and radar products measure different aspects of the atmosphere.",
        "Numerical forecasts depend on initial conditions and model representation.",
        "Ensemble spread can help assess uncertainty."
      ],
      application: "When two forecast models disagree on the track of a developing low, a prudent assessment examines the ensemble spread, system structure, official forecast discussion and the consequences of each plausible track."
    },
    {
      title: "Marine Weather Services & Warnings",
      category: "Forecasting & Applications",
      level: "Professional Application",
      duration: "Marine forecast services",
      summary: "High-seas forecasts, coastal warnings, warning dissemination and operational use.",
      sections: [
        {
          title: "Marine meteorological services",
          body: `
            <p>Marine meteorological services provide forecasts, warnings and observations for shipping and other maritime users. Products may include high-seas forecasts, coastal forecasts, tropical cyclone advisories, gale warnings and sea-state information.</p>
            <p>The World Meteorological Organization coordinates international frameworks and technical guidance. National meteorological services and designated providers issue products for their areas of responsibility.</p>
          `
        },
        {
          title: "Warning terminology and thresholds",
          body: `
            <p>Warning categories and wind thresholds can vary by region and issuing authority. Terms such as gale, storm and hurricane-force winds must be interpreted according to the applicable service's definitions and product legend.</p>
            <p>Users should identify the issuing authority, valid period, area, hazard, expected evolution and update cycle. A warning that is geographically adjacent may still be relevant to a vessel's intended route.</p>
          `
        },
        {
          title: "GMDSS and dissemination",
          body: `
            <p>Maritime safety information is disseminated through recognized systems and services, including relevant GMDSS methods such as NAVTEX and SafetyNET, according to coverage and equipment. Other channels may include satellite services, internet-based products and national broadcasts.</p>
            <p>Receipt should be verified and interpreted; equipment availability, service coverage, message age and the vessel's passage area all matter.</p>
          `
        },
        {
          title: "Using warnings operationally",
          body: `
            <p>A warning is an input to a risk assessment, not a substitute for one. The team should compare the warning area and time with the vessel's projected position, speed, route, manoeuvring capability and alternative options.</p>
            <p>Warnings should be monitored for updates, cancellations and changes in expected intensity or movement. Company procedures and the master's authority govern the operational response.</p>
          `
        }
      ],
      keyPoints: [
        "Marine forecasts and warnings are issued by designated authorities.",
        "Warning definitions and thresholds may vary by region.",
        "Message validity, coverage and receipt must be checked.",
        "Warnings must be integrated into vessel-specific risk assessment."
      ],
      application: "A gale warning covering part of a vessel's projected track should be plotted against the voyage timeline. The team should consider when the vessel enters and exits the affected area, not merely whether the warning exists at departure."
    },
    {
      title: "Weather Routing & Maritime Decisions",
      category: "Forecasting & Applications",
      level: "Professional Application",
      duration: "Operational synthesis",
      summary: "Integrating forecasts, vessel performance, route constraints and uncertainty into passage decisions.",
      sections: [
        {
          title: "Weather routing as a decision process",
          body: `
            <p>Weather routing evaluates alternative passages using forecast winds, waves, currents, vessel performance, safety constraints and voyage objectives. The shortest geometric route may not minimize time, fuel consumption, risk or expected delay.</p>
            <p>A routing recommendation is conditional on the forecast data, vessel model, assumptions and constraints used. It must be reviewed by qualified personnel and reconciled with the master's navigational responsibilities.</p>
          `
        },
        {
          title: "Vessel response and performance",
          body: `
            <p>Vessel response to waves depends on displacement, hull form, loading condition, stability, speed, heading and encounter frequency. Excessive motions can cause structural loads, cargo damage, crew injury and loss of operational capability.</p>
            <p>Speed reduction or heading alteration may reduce some responses but can worsen others. There is no universal heading or speed that is safe for every vessel and sea state.</p>
          `
        },
        {
          title: "Route optimization and constraints",
          body: `
            <p>Routing may consider safety contours, traffic separation schemes, restricted areas, under-keel clearance, environmental regulations, port windows, fuel limits and vessel-specific weather criteria.</p>
            <p>Optimization should not treat safety as a simple cost term that can be traded away. Mandatory constraints and the master's judgement remain controlling.</p>
          `
        },
        {
          title: "Uncertainty, monitoring and reassessment",
          body: `
            <p>Forecast uncertainty grows and changes with lead time. A route that appears acceptable under one forecast may become unsuitable under a plausible alternative. Robust decisions consider margins, escape options and the ability to adapt.</p>
            <p>During the voyage, compare actual observations with forecast conditions, monitor updated advisories and reassess the route when material deviations occur.</p>
          `
        },
        {
          title: "Professional decision framework",
          body: `
            <ol>
              <li>Establish the vessel's condition, limitations and voyage constraints.</li>
              <li>Collect current official forecasts, warnings and observations.</li>
              <li>Identify hazards by area and time, including forecast uncertainty.</li>
              <li>Compare feasible route and speed alternatives.</li>
              <li>Record assumptions, decisions and triggers for reassessment.</li>
              <li>Monitor conditions and revise the plan when required.</li>
            </ol>
            <div class="mm-lesson-callout"><strong>Professional principle:</strong> Weather routing supports navigational decision-making; it does not transfer the master's responsibility or override statutory obligations and approved company procedures.</div>
          `
        }
      ],
      keyPoints: [
        "The shortest route is not necessarily the safest or most efficient.",
        "Vessel-specific performance and limitations must be considered.",
        "Forecast uncertainty should influence route margins and alternatives.",
        "Continuous monitoring and reassessment are essential."
      ],
      application: "A route optimizer proposes a shorter passage through a forecast high-wave region. The bridge team should examine vessel response limits, forecast confidence, alternative routes, time and fuel consequences, and the master's safety assessment before accepting or rejecting the recommendation."
    }
  ];

  /* =======================================================
     03. MODULE ELEMENTS & RENDERING
  ======================================================= */

  const lessonRender = $("#mm-lesson-render");
  const lessonLoading = $("#mm-lesson-loading");
  const moduleButtons = $$(".mm-module-link");

  function renderModule(index, options = {}) {
    if (!Number.isInteger(index) || index < 0 || index >= MODULES.length) return;

    state.currentModule = index;
    const module = MODULES[index];
    const completed = state.completed.includes(index);
    const bookmarked = state.bookmarks.includes(index);

    if (lessonLoading) lessonLoading.hidden = true;

    if (lessonRender) {
      lessonRender.innerHTML = `
        <div class="mm-lesson-intro">
          <div class="mm-lesson-meta">
            <span class="mm-lesson-category">${escapeHTML(module.category)}</span>
            <span class="mm-lesson-level">${escapeHTML(module.level)}</span>
          </div>
          <span class="mm-eyebrow">MODULE ${String(index + 1).padStart(2, "0")} / ${CONFIG.totalModules}</span>
          <h1>${escapeHTML(module.title)}</h1>
          <p class="mm-lesson-summary">${escapeHTML(module.summary)}</p>
          <div class="mm-lesson-status">
            <span>${escapeHTML(module.duration)}</span>
            <span class="${completed ? "is-completed" : ""}">
              ${completed ? "✓ Completed" : "In progress"}
            </span>
          </div>
        </div>

        <div class="mm-lesson-sections">
          ${module.sections.map((section, sectionIndex) => `
            <section class="mm-lesson-section">
              <div class="mm-lesson-section-heading">
                <span>${String(sectionIndex + 1).padStart(2, "0")}</span>
                <h2>${escapeHTML(section.title)}</h2>
              </div>
              <div class="mm-lesson-section-body">${section.body}</div>
            </section>
          `).join("")}
        </div>

        <section class="mm-lesson-keypoints">
          <h2>Key Academic Takeaways</h2>
          <ul>${module.keyPoints.map(point => `<li>${escapeHTML(point)}</li>`).join("")}</ul>
        </section>

        <section class="mm-lesson-application">
          <span class="mm-eyebrow">MARITIME APPLICATION</span>
          <h2>Operational Case Connection</h2>
          <p>${escapeHTML(module.application)}</p>
        </section>

        <div class="mm-lesson-end">
          <span>END OF MODULE ${String(index + 1).padStart(2, "0")}</span>
          <p>Review the key points before continuing to the next module.</p>
        </div>
      `;

      lessonRender.style.fontSize = `${state.fontSize}px`;
    }

    moduleButtons.forEach(button => {
      const buttonIndex = Number(button.dataset.module);
      const isActive = buttonIndex === index;
      const isDone = state.completed.includes(buttonIndex);
      const isSaved = state.bookmarks.includes(buttonIndex);

      button.classList.toggle("active", isActive);
      button.classList.toggle("completed", isDone);
      button.classList.toggle("bookmarked", isSaved);
      button.setAttribute("aria-current", isActive ? "page" : "false");

      const indicator = $(".mm-module-state", button);
      if (indicator) {
        indicator.textContent = isDone ? "✓" : (isSaved ? "☆" : "");
        indicator.setAttribute("aria-label", isDone ? "Completed" : (isSaved ? "Bookmarked" : ""));
      }
    });

    const label = $("#mm-current-module-label");
    if (label) label.textContent = `Module ${String(index + 1).padStart(2, "0")}`;

    const bookmarkButton = $("#mm-bookmark-button");
    if (bookmarkButton) {
      bookmarkButton.textContent = bookmarked ? "★" : "☆";
      bookmarkButton.classList.toggle("active", bookmarked);
      bookmarkButton.setAttribute("aria-pressed", String(bookmarked));
      bookmarkButton.title = bookmarked ? "Remove bookmark" : "Bookmark module";
    }

    const previous = $("#mm-previous-module");
    const next = $("#mm-next-module");

    if (previous) previous.disabled = index === 0;
    if (next) {
      next.disabled = index === MODULES.length - 1;
      const strong = $("strong", next);
      if (strong) strong.textContent = index === MODULES.length - 1
        ? "Last Module"
        : "Continue Learning";
    }

    const completeButton = $("#mm-complete-module");
    if (completeButton) {
      completeButton.classList.toggle("is-completed", completed);
      completeButton.innerHTML = completed
        ? "<span>✓</span> Completed"
        : "<span>✓</span> Mark as Completed";
      completeButton.setAttribute("aria-pressed", String(completed));
    }

    updateDashboard();
    saveState();

    if (options.scroll !== false) {
      $("#mm-learning-area")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }

  function updateDashboard() {
    const completedCount = state.completed.length;
    const percentage = Math.round((completedCount / CONFIG.totalModules) * 100);

    const total = $("#mm-total-modules");
    const completed = $("#mm-completed-modules");
    const progressNumber = $("#mm-progress-number");
    const progressFill = $("#mm-progress-fill");
    const assessmentStatus = $("#mm-assessment-status");

    if (total) total.textContent = String(CONFIG.totalModules);
    if (completed) completed.textContent = String(completedCount);
    if (progressNumber) progressNumber.textContent = `${percentage}%`;

    if (progressFill) {
      progressFill.style.width = `${percentage}%`;
      progressFill.setAttribute("aria-valuenow", String(percentage));
      progressFill.setAttribute("aria-valuemin", "0");
      progressFill.setAttribute("aria-valuemax", "100");
    }

    if (assessmentStatus) {
      if (!state.assessment) {
        assessmentStatus.textContent = "Not started";
      } else {
        assessmentStatus.textContent = state.assessment.passed
          ? `Passed · ${state.assessment.score}%`
          : `Completed · ${state.assessment.score}%`;
      }
    }
  }

  moduleButtons.forEach(button => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.module);
      renderModule(index);
    });
  });

  $("#mm-previous-module")?.addEventListener("click", () => {
    if (state.currentModule > 0) renderModule(state.currentModule - 1);
  });

  $("#mm-next-module")?.addEventListener("click", () => {
    if (state.currentModule < MODULES.length - 1) {
      renderModule(state.currentModule + 1);
    }
  });

  $("#mm-complete-module")?.addEventListener("click", () => {
    const index = state.currentModule;
    const position = state.completed.indexOf(index);

    if (position === -1) state.completed.push(index);
    else state.completed.splice(position, 1);

    state.completed.sort((a, b) => a - b);
    renderModule(index, { scroll: false });
  });

  /* =======================================================
     04. BOOKMARKS & READING CONTROLS
  ======================================================= */

  $("#mm-bookmark-button")?.addEventListener("click", () => {
    const index = state.currentModule;
    const position = state.bookmarks.indexOf(index);

    if (position === -1) state.bookmarks.push(index);
    else state.bookmarks.splice(position, 1);

    state.bookmarks.sort((a, b) => a - b);
    renderModule(index, { scroll: false });
  });

  function applyFontSize() {
    if (lessonRender) lessonRender.style.fontSize = `${state.fontSize}px`;
    saveState();
  }

  $("#mm-font-decrease")?.addEventListener("click", () => {
    state.fontSize = Math.max(CONFIG.fontMin, state.fontSize - 1);
    applyFontSize();
  });

  $("#mm-font-increase")?.addEventListener("click", () => {
    state.fontSize = Math.min(CONFIG.fontMax, state.fontSize + 1);
    applyFontSize();
  });

  /* =======================================================
     05. MODULE SEARCH & SIDEBAR GROUPS
  ======================================================= */

  $("#mm-module-search")?.addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();

    $$(".mm-module-group").forEach(group => {
      let visibleCount = 0;

      $$(".mm-module-link", group).forEach(button => {
        const match = button.textContent.toLowerCase().includes(query);
        button.hidden = !match;
        if (match) visibleCount++;
      });

      group.hidden = visibleCount === 0;
      if (query && visibleCount > 0) {
        const groupButton = $(".mm-group-title", group);
        const items = $(".mm-group-items", group);
        if (groupButton) groupButton.setAttribute("aria-expanded", "true");
        if (items) items.hidden = false;
      }
    });
  });

  $$(".mm-group-title").forEach(button => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const group = button.closest(".mm-module-group");
      const items = $(".mm-group-items", group);

      button.setAttribute("aria-expanded", String(!expanded));
      if (items) items.hidden = expanded;
    });
  });

  $("#mm-sidebar-toggle")?.addEventListener("click", () => {
    const sidebar = $("#mm-sidebar");
    if (!sidebar) return;

    const expanded = sidebar.classList.toggle("is-expanded");
    $("#mm-sidebar-toggle")?.setAttribute("aria-expanded", String(expanded));
  });

  /* =======================================================
     06. MOBILE NAVIGATION
  ======================================================= */

  const mobileMenu = $("#mm-mobile-menu");
  const mainNav = $(".mm-main-nav");

  mobileMenu?.addEventListener("click", () => {
    const expanded = mobileMenu.getAttribute("aria-expanded") === "true";
    mobileMenu.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.classList.toggle("is-active", !expanded);
    mainNav?.classList.toggle("is-open", !expanded);
  });

  $$(".mm-main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu?.setAttribute("aria-expanded", "false");
      mobileMenu?.classList.remove("is-active");
      mainNav?.classList.remove("is-open");
    });
  });

  /* =======================================================
     07. BACK TO TOP
  ======================================================= */

  const backToTop = $("#mm-back-to-top");

  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* =======================================================
     08. CYCLONE MODULE DEEP LINK
  ======================================================= */

  $$("[data-open-module]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const index = Number(link.dataset.openModule);
      renderModule(index);
    });
  });

  /* =======================================================
     09. INITIALIZATION
  ======================================================= */

  updateDashboard();
  applyFontSize();
  renderModule(0, { scroll: false });
  updateBackToTop();

  /* =======================================================
     10. SCIENTIFIC TOOLS
  ======================================================= */

  function setResult(id, message, isError = false) {
    const element = $(`#${id}`);
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("is-error", isError);
    element.classList.toggle("is-success", !isError);
  }

  function readNumber(id) {
    const input = $(`#${id}`);
    if (!input || input.value.trim() === "") return NaN;
    return Number(input.value);
  }

  /* Pressure conversion: all calculations normalized to Pa. */
  $("#mm-pressure-calculate")?.addEventListener("click", () => {
    const value = readNumber("mm-pressure-value");
    const unit = $("#mm-pressure-unit")?.value;

    if (!Number.isFinite(value) || value <= 0) {
      setResult("mm-pressure-result", "Enter a valid pressure greater than zero.", true);
      return;
    }

    const toPa = {
      hpa: value => value * 100,
      mbar: value => value * 100,
      pa: value => value,
      atm: value => value * 101325
    };

    if (!toPa[unit]) {
      setResult("mm-pressure-result", "Unsupported pressure unit.", true);
      return;
    }

    const pa = toPa[unit](value);
    const hpa = pa / 100;

    setResult(
      "mm-pressure-result",
      `Pressure results:\n${formatNumber(hpa, 3)} hPa\n${formatNumber(hpa, 3)} mbar\n${formatNumber(pa, 2)} Pa\n${formatNumber(pa / 101325, 6)} atm`
    );
  });

  /* Wind conversion: normalized to metres per second. */
  $("#mm-wind-calculate")?.addEventListener("click", () => {
    const value = readNumber("mm-wind-value");
    const unit = $("#mm-wind-unit")?.value;

    if (!Number.isFinite(value) || value < 0) {
      setResult("mm-wind-result", "Enter a valid non-negative wind speed.", true);
      return;
    }

    const toMs = {
      knots: value => value * 0.514444,
      ms: value => value,
      kmh: value => value / 3.6
    };

    if (!toMs[unit]) {
      setResult("mm-wind-result", "Unsupported wind-speed unit.", true);
      return;
    }

    const ms = toMs[unit];

    setResult(
      "mm-wind-result",
      `Wind speed:\n${formatNumber(ms / 0.514444, 2)} knots\n${formatNumber(ms, 3)} m/s\n${formatNumber(ms * 3.6, 2)} km/h`
    );
  });

  /* Temperature conversion: normalized to Celsius. */
  $("#mm-temperature-calculate")?.addEventListener("click", () => {
    const value = readNumber("mm-temperature-value");
    const unit = $("#mm-temperature-unit")?.value;

    if (!Number.isFinite(value)) {
      setResult("mm-temperature-result", "Enter a valid temperature.", true);
      return;
    }

    let celsius;

    if (unit === "c") celsius = value;
    else if (unit === "k") celsius = value - 273.15;
    else if (unit === "f") celsius = (value - 32) * 5 / 9;
    else {
      setResult("mm-temperature-result", "Unsupported temperature unit.", true);
      return;
    }

    if (celsius < -273.15) {
      setResult("mm-temperature-result", "Temperature cannot be below absolute zero.", true);
      return;
    }

    const kelvin = celsius + 273.15;
    const fahrenheit = celsius * 9 / 5 + 32;

    setResult(
      "mm-temperature-result",
      `Temperature:\n${formatNumber(celsius, 2)} °C\n${formatNumber(kelvin, 2)} K\n${formatNumber(fahrenheit, 2)} °F`
    );
  });

  /* Magnus approximation for dew point over ordinary conditions. */
  $("#mm-dew-calculate")?.addEventListener("click", () => {
    const temperature = readNumber("mm-dew-temperature");
    const humidity = readNumber("mm-dew-humidity");

    if (
      !Number.isFinite(temperature) ||
      !Number.isFinite(humidity) ||
      humidity <= 0 ||
      humidity > 100
    ) {
      setResult(
        "mm-dew-result",
        "Enter a valid air temperature and relative humidity between 0 and 100%.",
        true
      );
      return;
    }

    const a = 17.625;
    const b = 243.04;
    const gamma = Math.log(humidity / 100) + (a * temperature) / (b + temperature);
    const dewPoint = (b * gamma) / (a - gamma);
    const spread = temperature - dewPoint;

    setResult(
      "mm-dew-result",
      `Estimated dew point: ${formatNumber(dewPoint, 2)} °C\nTemperature–dew-point spread: ${formatNumber(spread, 2)} °C\n\nThis is an approximation, not a fog forecast.`
    );
  });

  /* =======================================================
     11. WEATHER ANALYSIS LAB
  ======================================================= */

  const LAB_CONTENT = {
    pressure: {
      eyebrow: "PRESSURE FIELD ANALYSIS",
      title: "Isobars, Pressure Gradient & Wind",
      html: `
        <p>Isobars connect locations of equal atmospheric pressure. Their spacing provides a visual indication of the horizontal pressure gradient. Closely spaced isobars generally correspond to a stronger pressure-gradient force.</p>
        <h3>Pressure-gradient force</h3>
        <div class="mm-equation">\\(\\displaystyle \\vec{F}_{PGF}=-\\frac{1}{\\rho}\\nabla_h p\\)</div>
        <p>The force acts from high pressure toward low pressure. In the free atmosphere, Coriolis acceleration modifies the resulting motion. Near the surface, friction allows wind to cross isobars toward lower pressure.</p>
        <h3>Interpretation limits</h3>
        <p>Isobar spacing alone does not provide a complete wind forecast. Latitude, air density, curvature, friction, stability and local effects influence the actual wind field.</p>
      `
    },
    wind: {
      eyebrow: "WIND DYNAMICS",
      title: "Pressure Gradient, Coriolis & Friction",
      html: `
        <p>Wind develops through the combined action of pressure-gradient force, Coriolis acceleration and friction. The balance changes with height and atmospheric structure.</p>
        <h3>Geostrophic approximation</h3>
        <div class="mm-equation">\\(\\displaystyle V_g\\approx\\frac{1}{\\rho |f|}\\left|\\frac{\\partial p}{\\partial n}\\right|\\)</div>
        <p>This approximation is most useful above the friction layer and away from the equator, where the Coriolis parameter becomes small.</p>
        <h3>Marine interpretation</h3>
        <p>Over open water, surface roughness is influenced by wave conditions. Shipboard wind observations are relative to the moving vessel; true wind must be derived using vector relationships and vessel motion.</p>
      `
    },
    fronts: {
      eyebrow: "SYNOPTIC METEOROLOGY",
      title: "Frontal Boundaries & Weather Changes",
      html: `
        <p>Fronts separate air masses with contrasting properties. Their movement and vertical structure influence cloud, precipitation, wind shifts and pressure tendencies.</p>
        <h3>Cold-front passage</h3>
        <ul>
          <li>Pressure may fall ahead of the front and rise after passage.</li>
          <li>Wind direction may shift rapidly.</li>
          <li>Showers or thunderstorms may occur near the boundary.</li>
          <li>Temperature and dew point often change as the new air mass arrives.</li>
        </ul>
        <h3>Operational interpretation</h3>
        <p>A front should be tracked using sequential observations and forecast charts. The exact timing and severity depend on the frontal structure, moisture, stability and system speed.</p>
      `
    }
  };

  const labDetail = $("#mm-lab-detail");
  const labDetailContent = $("#mm-lab-detail-content");

  $$(".mm-lab-open").forEach(button => {
    button.addEventListener("click", () => {
      const data = LAB_CONTENT[button.dataset.lab];
      if (!data || !labDetail || !labDetailContent) return;

      labDetailContent.innerHTML = `
        <span class="mm-eyebrow">${escapeHTML(data.eyebrow)}</span>
        <h2>${escapeHTML(data.title)}</h2>
        ${data.html}
      `;

      labDetail.hidden = false;
      labDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  $("#mm-lab-close")?.addEventListener("click", () => {
    if (labDetail) labDetail.hidden = true;
  });

  /* =======================================================
     12. MARINE WEATHER CASE STUDIES
  ======================================================= */

  const CASES = [
    {
      title: "Case 01 — Approaching Severe Weather",
      situation: "A vessel is 180 nautical miles from a developing low-pressure system. Successive observations show falling pressure, increasing wind and a forecast frontal passage near the intended route.",
      analysis: [
        "Compare the latest official surface analysis with the forecast valid at the vessel's projected position and time.",
        "Check pressure tendency, wind direction, forecast gusts, wave height, period and system movement.",
        "Assess forecast uncertainty and whether the vessel could encounter the system earlier than the deterministic track suggests.",
        "Identify alternative routes, sea-room, safe speed considerations and the vessel's heavy-weather limitations."
      ],
      decision: "Do not base the decision on pressure fall alone. Integrate official warnings, forecast evolution, vessel condition and company procedures. Record the assessment and define triggers for reassessment.",
      question: "Which additional information is most important before selecting a route?",
      answer: "The latest official forecast and warnings, the system's movement and uncertainty, forecast wind and wave fields, vessel limitations and feasible alternatives."
    },
    {
      title: "Case 02 — Restricted Visibility",
      situation: "A vessel enters a region where warm moist air is moving over a colder sea. Air temperature approaches dew point and visibility decreases progressively.",
      analysis: [
        "Compare air temperature, dew point and sea-surface temperature trends.",
        "Assess wind speed and direction, cloud cover, air-mass history and likely advection fog development.",
        "Monitor observed visibility and available meteorological information.",
        "Apply restricted-visibility bridge procedures, including lookout, safe speed and appropriate use of radar."
      ],
      decision: "Treat the meteorological diagnosis as supporting information only. Collision-avoidance actions must follow COLREGs and the vessel's approved bridge procedures.",
      question: "Does a small temperature–dew-point spread prove that fog is present?",
      answer: "No. It indicates air close to saturation, but actual fog formation and persistence also depend on mixing, droplets, wind, vertical structure and local conditions."
    },
    {
      title: "Case 03 — Dangerous Sea State",
      situation: "A forecast indicates moderate local wind waves but a long-period swell approaching from a different direction. The vessel is experiencing uncomfortable rolling.",
      analysis: [
        "Separate the local wind-sea component from the swell system.",
        "Compare wave direction, period, significant wave height and possible crossing-sea conditions.",
        "Consider vessel heading, speed, loading condition, stability and encounter frequency.",
        "Review cargo securing, personnel exposure and the vessel's operational limits."
      ],
      decision: "Do not judge risk from significant wave height alone. Assess directional spectrum, period, vessel response and approved heavy-weather guidance before changing course or speed.",
      question: "Why can a moderate significant wave height still represent a serious risk?",
      answer: "Long-period swell, crossing seas, resonance, vessel response, current interaction and individual larger waves may create hazards not captured by a single significant wave-height value."
    }
  ];

  const caseDetail = $("#mm-case-detail");
  const caseDetailContent = $("#mm-case-detail-content");

  $$(".mm-case-button").forEach(button => {
    button.addEventListener("click", () => {
      const scenario = CASES[Number(button.dataset.case)];
      if (!scenario || !caseDetail || !caseDetailContent) return;

      caseDetailContent.innerHTML = `
        <span class="mm-eyebrow">OPERATIONAL SCENARIO ANALYSIS</span>
        <h2>${escapeHTML(scenario.title)}</h2>
        <div class="mm-case-situation">
          <h3>Situation</h3>
          <p>${escapeHTML(scenario.situation)}</p>
        </div>
        <h3>Analysis sequence</h3>
        <ol>${scenario.analysis.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ol>
        <div class="mm-case-decision">
          <h3>Professional decision framework</h3>
          <p>${escapeHTML(scenario.decision)}</p>
        </div>
        <div class="mm-case-question">
          <h3>Critical-thinking question</h3>
          <p>${escapeHTML(scenario.question)}</p>
          <details>
            <summary>Reveal the model analysis</summary>
            <p>${escapeHTML(scenario.answer)}</p>
          </details>
        </div>
      `;

      caseDetail.hidden = false;
      caseDetail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  $("#mm-case-close")?.addEventListener("click", () => {
    if (caseDetail) caseDetail.hidden = true;
  });

  /* =======================================================
     13. ASSESSMENT QUESTION BANK
  ======================================================= */

  const QUIZ = [
    {
      question: "Which atmospheric layer contains nearly all ordinary weather phenomena?",
      options: ["Stratosphere", "Troposphere", "Mesosphere", "Thermosphere"],
      answer: 1,
      explanation: "The troposphere contains most atmospheric mass and nearly all clouds and weather systems."
    },
    {
      question: "What does the hydrostatic equation describe?",
      options: [
        "The relationship between pressure and height in a vertically balanced atmosphere",
        "The relationship between wave height and wavelength",
        "The rate of evaporation from the sea",
        "The rotation rate of a tropical cyclone"
      ],
      answer: 0,
      explanation: "Hydrostatic balance states that the vertical pressure gradient balances the weight of the air."
    },
    {
      question: "What happens to an unsaturated air parcel as it rises adiabatically?",
      options: [
        "It warms through compression",
        "Its temperature remains constant",
        "It cools through expansion",
        "Its pressure increases"
      ],
      answer: 2,
      explanation: "As the parcel rises, surrounding pressure decreases and the parcel expands and cools."
    },
    {
      question: "What is the approximate dry adiabatic lapse rate?",
      options: ["2 °C/km", "4.5 °C/km", "6.5 °C/km", "9.8 °C/km"],
      answer: 3,
      explanation: "The dry adiabatic lapse rate is approximately 9.8 °C per kilometre."
    },
    {
      question: "Relative humidity is the ratio of:",
      options: [
        "Air temperature to sea temperature",
        "Actual vapour pressure to saturation vapour pressure",
        "Wind speed to pressure",
        "Cloud height to visibility"
      ],
      answer: 1,
      explanation: "Relative humidity compares actual vapour pressure with saturation vapour pressure at the same temperature."
    },
    {
      question: "What does dew-point temperature indicate?",
      options: [
        "The temperature at which air becomes saturated when cooled under stated conditions",
        "The temperature of the sea surface",
        "The temperature at the tropopause",
        "The maximum temperature of a cloud"
      ],
      answer: 0,
      explanation: "Dew point is the temperature to which air must be cooled to reach saturation, assuming the relevant pressure and moisture conditions."
    },
    {
      question: "Which process is most directly associated with advection fog?",
      options: [
        "Dry air descending from the stratosphere",
        "Moist air moving over a colder surface and cooling",
        "Warm air moving over a warmer surface",
        "Strong solar heating of dry land"
      ],
      answer: 1,
      explanation: "Advection fog forms when moist air is transported over a colder surface and cooled to saturation."
    },
    {
      question: "What do closely spaced isobars generally indicate?",
      options: [
        "A weak pressure gradient",
        "No horizontal pressure gradient",
        "A stronger pressure gradient",
        "A higher sea temperature"
      ],
      answer: 2,
      explanation: "Closely spaced isobars usually indicate a larger pressure change over a shorter distance."
    },
    {
      question: "In which direction does the Coriolis effect deflect moving air in the Northern Hemisphere?",
      options: ["To the left", "To the right", "Vertically upward", "Directly toward the equator"],
      answer: 1,
      explanation: "Coriolis acceleration acts to the right of motion in the Northern Hemisphere and to the left in the Southern Hemisphere."
    },
    {
      question: "What is the main characteristic of a cold front?",
      options: [
        "Warm air advances over retreating cold air",
        "The boundary has no movement",
        "Cold air advances and undercuts warmer air",
        "It forms only over tropical oceans"
      ],
      answer: 2,
      explanation: "A cold front occurs when advancing colder, denser air displaces warmer air upward."
    },
    {
      question: "What is the ITCZ commonly associated with?",
      options: [
        "Low-level convergence and rising motion",
        "Permanent polar easterlies",
        "A region with no cloud formation",
        "Only descending dry air"
      ],
      answer: 0,
      explanation: "The Intertropical Convergence Zone is a region of low-level convergence and rising air, often associated with convection."
    },
    {
      question: "Which condition is important for tropical cyclone development?",
      options: [
        "Strong vertical wind shear",
        "Very cold ocean water",
        "Adequate Coriolis influence and sufficiently warm ocean water",
        "Complete absence of atmospheric moisture"
      ],
      answer: 2,
      explanation: "Tropical cyclone development requires a combination of warm ocean conditions, moisture, a disturbance, Coriolis influence and sufficiently weak vertical wind shear."
    },
    {
      question: "Which part of a mature tropical cyclone generally contains its most intense sustained winds?",
      options: ["The eye", "The eyewall", "The outermost clear-air region", "The upper stratosphere"],
      answer: 1,
      explanation: "The eyewall surrounds the eye and generally contains the strongest sustained winds and deep convection."
    },
    {
      question: "What does significant wave height represent?",
      options: [
        "The maximum possible individual wave",
        "The mean height of the highest one-third of waves",
        "The average water depth",
        "The distance between two ports"
      ],
      answer: 1,
      explanation: "Significant wave height is conventionally the mean height of the highest one-third of waves."
    },
    {
      question: "What is swell?",
      options: [
        "Waves that have propagated away from their generating wind region",
        "Only waves generated by a ship",
        "A type of tidal current",
        "A pressure system over land"
      ],
      answer: 0,
      explanation: "Swell consists of waves that have travelled away from their generating area and may arrive from distant storms."
    },
    {
      question: "What is a major limitation of a single deterministic weather forecast?",
      options: [
        "It always overestimates wind speed",
        "It cannot display temperature",
        "It does not fully represent forecast uncertainty",
        "It contains no time information"
      ],
      answer: 2,
      explanation: "A single deterministic forecast is one model outcome; ensembles and forecast discussions help assess uncertainty."
    },
    {
      question: "What is the primary role of a marine weather warning?",
      options: [
        "To guarantee that no hazard will occur",
        "To communicate specified hazards for a defined area and period",
        "To replace all bridge procedures",
        "To provide a permanent climatological average"
      ],
      answer: 1,
      explanation: "Warnings communicate hazards, affected areas and validity periods and must be interpreted with official product definitions."
    },
    {
      question: "Why should a vessel distinguish true wind from apparent wind?",
      options: [
        "Because vessel motion changes the wind observed relative to the ship",
        "Because apparent wind is always stronger",
        "Because true wind exists only at night",
        "Because the distinction applies only to aircraft"
      ],
      answer: 0,
      explanation: "The vessel's own velocity changes the relative wind vector. True wind must be derived using vector relationships."
    },
    {
      question: "Why may a route optimizer's shortest route be unsuitable?",
      options: [
        "The shortest route always has the strongest current",
        "It may ignore or inadequately represent hazards, vessel limits and uncertainty",
        "Distance has no relevance to navigation",
        "Weather has no effect on passage planning"
      ],
      answer: 1,
      explanation: "Route selection must consider weather, vessel performance, navigational constraints, safety and uncertainty—not distance alone."
    },
    {
      question: "Which statement best describes the master's role in weather routing?",
      options: [
        "The master must accept every automated recommendation",
        "The routing system replaces navigational responsibility",
        "Routing supports decisions but does not override the master's responsibilities and approved procedures",
        "Forecast uncertainty can be ignored once a route is selected"
      ],
      answer: 2,
      explanation: "Weather-routing systems are decision-support tools. The master retains navigational responsibilities and must apply approved procedures and professional judgement."
    }
  ];

  /* =======================================================
     14. QUIZ ENGINE
  ======================================================= */

  const quizStart = $("#mm-quiz-start");
  const quizMain = $("#mm-quiz-main");
  const quizResult = $("#mm-quiz-result");
  const quizQuestion = $("#mm-quiz-question");
  const quizOptions = $("#mm-quiz-options");
  const quizFeedback = $("#mm-quiz-feedback");
  const quizPrevious = $("#mm-quiz-previous");
  const quizNext = $("#mm-quiz-next");
  const quizSubmit = $("#mm-quiz-submit");

  const quizTotal = $("#mm-quiz-total");
  if (quizTotal) quizTotal.textContent = String(QUIZ.length);

  function resetQuiz() {
    state.quiz = {
      active: false,
      submitted: false,
      current: 0,
      answers: {}
    };

    if (quizStart) quizStart.hidden = false;
    if (quizMain) quizMain.hidden = true;
    if (quizResult) quizResult.hidden = true;
    if (quizFeedback) {
      quizFeedback.hidden = true;
      quizFeedback.innerHTML = "";
    }
  }

  function startQuiz() {
    state.quiz = {
      active: true,
      submitted: false,
      current: 0,
      answers: {}
    };

    if (quizStart) quizStart.hidden = true;
    if (quizMain) quizMain.hidden = false;
    if (quizResult) quizResult.hidden = true;

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const quizState = state.quiz;
    const index = quizState.current;
    const item = QUIZ[index];
    if (!item) return;

    const selected = quizState.answers[index];

    const count = $("#mm-quiz-question-count");
    const percent = $("#mm-quiz-progress-percent");
    const progress = $("#mm-quiz-progress-fill");

    if (count) count.textContent = `Question ${index + 1} of ${QUIZ.length}`;

    const progressValue = Math.round(((index + 1) / QUIZ.length) * 100);
    if (percent) percent.textContent = `${progressValue}%`;
    if (progress) progress.style.width = `${progressValue}%`;

    if (quizQuestion) {
      quizQuestion.innerHTML = `
        <span class="mm-quiz-question-number">QUESTION ${String(index + 1).padStart(2, "0")}</span>
        <h3>${escapeHTML(item.question)}</h3>
      `;
    }

    if (quizOptions) {
      quizOptions.innerHTML = item.options.map((option, optionIndex) => `
        <button
          type="button"
          class="mm-quiz-option ${selected === optionIndex ? "selected" : ""}"
          data-option="${optionIndex}"
          aria-pressed="${selected === optionIndex}"
        >
          <span class="mm-option-letter">${String.fromCharCode(65 + optionIndex)}</span>
          <span>${escapeHTML(option)}</span>
        </button>
      `).join("");

      $$(".mm-quiz-option", quizOptions).forEach(button => {
        button.addEventListener("click", () => {
          if (quizState.submitted) return;

          quizState.answers[index] = Number(button.dataset.option);

          $$(".mm-quiz-option", quizOptions).forEach(optionButton => {
            const active = optionButton === button;
            optionButton.classList.toggle("selected", active);
            optionButton.setAttribute("aria-pressed", String(active));
          });

          if (quizFeedback) quizFeedback.hidden = true;
          updateQuizControls();
        });
      });
    }

    if (quizFeedback) {
      quizFeedback.hidden = true;
      quizFeedback.innerHTML = "";
    }

    updateQuizControls();
  }

  function updateQuizControls() {
    const index = state.quiz.current;
    const answered = Object.prototype.hasOwnProperty.call(state.quiz.answers, index);
    const lastQuestion = index === QUIZ.length - 1;

    if (quizPrevious) quizPrevious.disabled = index === 0;
    if (quizNext) {
      quizNext.hidden = lastQuestion;
      quizNext.disabled = !answered;
    }
    if (quizSubmit) {
      quizSubmit.hidden = !lastQuestion;
      quizSubmit.disabled = !answered;
    }
  }

  function showQuizFeedback() {
    const index = state.quiz.current;
    const item = QUIZ[index];
    const selected = state.quiz.answers[index];
    const correct = selected === item.answer;

    if (!quizFeedback) return;

    quizFeedback.hidden = false;
    quizFeedback.className = `mm-quiz-feedback ${correct ? "correct" : "incorrect"}`;
    quizFeedback.innerHTML = `
      <strong>${correct ? "Correct answer" : "Review this answer"}</strong>
      <p>${escapeHTML(item.explanation)}</p>
    `;
  }

  function submitQuiz() {
    const answeredCount = Object.keys(state.quiz.answers).length;

    if (answeredCount !== QUIZ.length) {
      const firstMissing = QUIZ.findIndex((item, index) =>
        !Object.prototype.hasOwnProperty.call(state.quiz.answers, index)
      );

      if (firstMissing >= 0) {
        state.quiz.current = firstMissing;
        renderQuizQuestion();
      }
      return;
    }

    let correctCount = 0;

    QUIZ.forEach((item, index) => {
      if (state.quiz.answers[index] === item.answer) correctCount++;
    });

    const score = Math.round((correctCount / QUIZ.length) * 100);
    const passed = score >= CONFIG.passMark;

    state.quiz.submitted = true;
    state.quiz.active = false;

    state.assessment = {
      score,
      correct: correctCount,
      total: QUIZ.length,
      passed,
      date: new Date().toISOString()
    };

    saveState();
    updateDashboard();

    if (quizMain) quizMain.hidden = true;
    if (quizResult) quizResult.hidden = false;

    const symbol = $("#mm-result-symbol");
    const heading = $("#mm-result-heading");
    const scoreElement = $("#mm-result-score");
    const description = $("#mm-result-description");
    const breakdown = $("#mm-result-breakdown");
    const review = $("#mm-result-review");

    if (symbol) {
      symbol.textContent = passed ? "✓" : "↻";
      symbol.classList.toggle("passed", passed);
      symbol.classList.toggle("failed", !passed);
    }

    if (heading) heading.textContent = passed
      ? "Assessment Passed"
      : "Further Study Recommended";

    if (scoreElement) scoreElement.textContent = `${score}%`;

    if (description) {
      description.textContent = passed
        ? "You achieved the required pass mark. Continue reviewing the discipline and its operational applications."
        : "You have not reached the required pass mark yet. Review the explanations below and revisit the relevant modules before retaking the assessment.";
    }

    if (breakdown) {
      breakdown.innerHTML = `
        <div><small>Correct answers</small><strong>${correctCount} / ${QUIZ.length}</strong></div>
        <div><small>Incorrect answers</small><strong>${QUIZ.length - correctCount}</strong></div>
        <div><small>Pass mark</small><strong>${CONFIG.passMark}%</strong></div>
      `;
    }

    if (review) {
      review.innerHTML = `
        <h3>Answer Review & Explanations</h3>
        ${QUIZ.map((item, index) => {
          const selected = state.quiz.answers[index];
          const isCorrect = selected === item.answer;

          return `
            <article class="mm-review-item ${isCorrect ? "correct" : "incorrect"}">
              <span class="mm-review-status">${isCorrect ? "✓ Correct" : "✕ Incorrect"}</span>
              <h4>${index + 1}. ${escapeHTML(item.question)}</h4>
              <p><strong>Your answer:</strong> ${escapeHTML(item.options[selected])}</p>
              <p><strong>Correct answer:</strong> ${escapeHTML(item.options[item.answer])}</p>
              <p><strong>Explanation:</strong> ${escapeHTML(item.explanation)}</p>
            </article>
          `;
        }).join("")}
      `;
    }

    $("#mm-assessment")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  $("#mm-quiz-start-button")?.addEventListener("click", startQuiz);

  quizPrevious?.addEventListener("click", () => {
    if (state.quiz.current > 0) {
      state.quiz.current--;
      renderQuizQuestion();
    }
  });

  quizNext?.addEventListener("click", () => {
    if (state.quiz.current < QUIZ.length - 1) {
      state.quiz.current++;
      renderQuizQuestion();
    }
  });

  quizSubmit?.addEventListener("click", submitQuiz);
  $("#mm-quiz-restart")?.addEventListener("click", startQuiz);

  /* =======================================================
     15. FINAL ACCESSIBILITY & STATE SYNCHRONIZATION
  ======================================================= */

  // Restore the saved assessment status in the dashboard.
  updateDashboard();

  // Keep module count synchronized with the actual data.
  if (MODULES.length !== CONFIG.totalModules) {
    console.warn(
      `MARITERRA: HTML declares ${CONFIG.totalModules} modules; JavaScript contains ${MODULES.length}.`
    );
  }

  // Detect invalid or duplicate module indexes in the HTML.
  const htmlModuleIndexes = moduleButtons.map(button => Number(button.dataset.module));
  const expectedIndexes = Array.from({ length: CONFIG.totalModules }, (_, index) => index);

  if (
    htmlModuleIndexes.length !== CONFIG.totalModules ||
    expectedIndexes.some(index => !htmlModuleIndexes.includes(index))
  ) {
    console.warn("MARITERRA: Module navigation does not match the expected 0–14 index range.");
  }

  // The lesson is rendered only after the database and controls are ready.
  // No external library is required by this script.

})();