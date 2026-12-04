/* =====================================================================
   MARITERRA | FIELD 20 | Maritime Safety and Emergency Management | maritime-safety-emergency.js
   Sections: NAV, INTRO (swappable), UNITS data, ICONS, Deep dive diagrams, page logic, EXAM, MARINA (any language)
   ===================================================================== */

// ===== NAV (same shape as Card 17/18/19 CARD_NAV) =====
const CARD_NAV = {
  home: { label: "Home", href: "index.html" },
  sections: [{ label: "Academics", href: "academics.html" }],
  prev: { label: "Card 19", href: "port-operations.html" },
  next: null // last card for now: set { label: "Card 21", href: "..." } when the next card exists
};
const HERO_IMAGE = "images/c20_hero.png";
const IMG_DIR = "images/";

// ===== INTRO (swappable: only touches #intro; replace the INTRO BLOCK in the html and keep this function) =====
document.querySelectorAll("#introSvg .draw path, #introSvg .draw circle").forEach(p => p.setAttribute("pathLength", "1"));
function endIntro() {
  const el = document.getElementById("intro");
  if (!el || el.classList.contains("done")) return;
  el.classList.add("done");
  document.getElementById("app").hidden = false;
  document.body.classList.add("ready");
  setTimeout(() => el.remove(), 900);
}
document.getElementById("skipIntro").addEventListener("click", endIntro);
if (!location.search.includes("hold")) setTimeout(endIntro, 6600);

// ===== NAV render =====
(function () {
  const n = document.getElementById("cardNav");
  const add = (o) => { if (!o) return; const a = document.createElement("a"); a.href = o.href; a.textContent = o.label; n.appendChild(a); };
  add(CARD_NAV.home); CARD_NAV.sections.forEach(add);
  if (CARD_NAV.prev) add({ label: "\u2190 " + CARD_NAV.prev.label, href: CARD_NAV.prev.href });
  if (CARD_NAV.next) add({ label: CARD_NAV.next.label + " \u2192", href: CARD_NAV.next.href });
})();


// ===== UNITS (14 units; every fact checked against the IMO and other sources listed in the unit) =====
const S = {
  solas: ["IMO: International Convention for the Safety of Life at Sea (SOLAS), 1974", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2C-1974.aspx"],
  solas2: ["IMO: Summary of SOLAS chapter II-2 (fire protection)", "https://www.imo.org/en/ourwork/safety/pages/summaryofsolaschapterii-2-default.aspx"],
  solas3: ["IMO: Summary of SOLAS chapter III (life-saving appliances)", "https://www.imo.org/en/ourwork/safety/pages/summaryofsolaschapter-3-default.aspx"],
  ch3: ["SOLAS chapter III text (regulations 19 and 20: drills, training), imorules.com", "https://www.imorules.com/solas/04_chapter_III.html"],
  alarm: ["LSA Code 7.2.1 General emergency alarm system, imorules.com", "https://www.imorules.com/GUID-DE8F8ADA-4F8D-4BD9-840C-1056080D099C.html"],
  ism: ["IMO: The International Safety Management (ISM) Code", "https://www.imo.org/en/ourwork/humanelement/pages/ISMCode.aspx"],
  a741: ["IMO resolution A.741(18): the ISM Code (text)", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.741(18).pdf"],
  stcw: ["IMO: STCW Convention, 1978", "https://www.imo.org/en/ourwork/humanelement/pages/stcw-convention.aspx"],
  stcw8: ["STCW chapter VIII, section A-VIII/1 (hours of rest)", "https://stcw.maritime.edu/stcw/2025/assets/images/STCW_Chap_VIII.pdf"],
  marpol: ["IMO: International Convention for the Prevention of Pollution from Ships (MARPOL)", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx"],
  sopep: ["IMO: Shipboard Marine Pollution Emergency Plans", "https://www.imo.org/en/ourwork/environment/pages/shipboard-marine-pollution-emergency-plans.aspx"],
  reg37: ["MARPOL Annex I regulation 37 (SOPEP), imorules.com", "https://www.imorules.com/GUID-36EF809F-A9BF-4EA5-80AF-2EC2C12E40AB.html"],
  colreg: ["IMO: COLREGs, 1972", "https://www.imo.org/en/about/conventions/pages/colreg.aspx"],
  r34: ["COLREG Rule 34 Manoeuvring and warning signals, imorules.com", "https://www.imorules.com/GUID-6DFCCB9C-C278-4357-8AD3-5F855F4D2879.html"],
  a893: ["IMO resolution A.893(21): Guidelines for voyage planning", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.893%2821%29.pdf"],
  psc: ["IMO: Port State Control", "https://www.imo.org/en/ourwork/msas/pages/portstatecontrol.aspx"],
  cas: ["IMO: Casualties (SOLAS I/21 and the Casualty Investigation Code)", "https://www.imo.org/en/ourwork/msas/pages/casualties.aspx"],
  cic: ["IMO resolution MSC.255(84): Casualty Investigation Code", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.255(84).pdf"],
  sar: ["IMO: SAR Convention, 1979", "https://www.imo.org/en/ourwork/safety/pages/sarconvention.aspx"],
  iamsar: ["IMO: IAMSAR Manual", "https://www.imo.org/en/ourwork/safety/pages/iamsarmanual.aspx"],
  gm: ["US Coast Guard NAVCEN: GMDSS sea areas", "https://navcen.uscg.gov/gmdss-areas-and-search-and-rescue"],
  enc: ["IMO resolution A.1050(27): Revised recommendations for entering enclosed spaces aboard ships", "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1050%2827%29.pdf"],
  niosh: ["CDC/NIOSH: Hierarchy of Controls", "https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html"],
  will: ["Wikipedia: Man overboard rescue turn (Williamson turn)", "https://en.wikipedia.org/wiki/Williamson_turn"]
};
const UNITS = [
{
  id: 1, t: "The Maritime Safety Framework", ico: "globe",
  brief: "IMO, SOLAS, MARPOL, STCW, COLREG and who enforces them: flag, port and coastal State.",
  def: "Maritime safety rests on international conventions made at the International Maritime Organization (IMO) and applied by States through their own law and inspections.",
  explain: "Ships sail between countries, so one set of rules must work everywhere. IMO adopts the conventions. The four best known are SOLAS (safety of life at sea), MARPOL (pollution), STCW (training and watchkeeping of seafarers) and COLREG (collision prevention). A convention only has effect when States accept it and write it into national law. The flag State, the country whose flag the ship flies, has the primary responsibility for the ship's standards. The port State checks foreign ships that visit its ports. The coastal State protects its own waters and runs search and rescue there.",
  deep: { p: [
    "Think of safety as layers. The ship and crew come first. The company manages them through a safety management system. The flag State surveys and certifies the ship. The port State inspects visiting ships as a second check. The coastal State provides rescue and traffic services. If one layer fails, the next one can catch the problem.",
    "The first SOLAS was adopted in 1914 after the Titanic disaster. The 1974 version added the tacit acceptance procedure, so an amendment enters into force on a set date unless enough Parties object. This is why SOLAS can be updated often."], dg: [
    { type: "stack", title: "Layers of oversight (from the ship outward)", layers: ["Ship and crew", "Company safety management (ISM)", "Flag State surveys and certificates", "Port State control inspections", "Coastal State services (SAR, traffic)"] },
    { type: "bars", title: "Entry into force of the four key conventions (year)", unit: "", min: 1975, items: [["COLREG 1972", 1977, "15 Jul 1977"], ["SOLAS 1974", 1980, "25 May 1980"], ["MARPOL 73/78", 1983, "2 Oct 1983"], ["STCW 1978", 1984, "28 Apr 1984"]] }] },
  sections: [
    { h: "The four key conventions", items: ["SOLAS 1974: adopted 1 November 1974, in force 25 May 1980. It covers construction, fire protection, life-saving appliances, radio, navigation and safety management.", "MARPOL 73/78: prevention of pollution from ships. Six technical Annexes, in force as a combined instrument since 2 October 1983.", "STCW 1978: standards of training, certification and watchkeeping for seafarers, in force 28 April 1984.", "COLREG 1972: 41 rules to prevent collisions, in force 15 July 1977."] },
    { h: "Who enforces what", items: ["Flag State: surveys, certifies and holds primary responsibility for its ships.", "Port State control: inspection of foreign ships in national ports. IMO calls it a safety net behind the flag State.", "Regional agreements (Memoranda of Understanding): IMO lists nine, such as the Paris MoU and Tokyo MoU, and the US Coast Guard runs a tenth regime.", "Coastal State: provides search and rescue services in its waters (SAR Convention 1979)."] }],
  mistakes: ["Thinking IMO inspects ships itself. IMO makes the rules; States enforce them.", "Mixing up SOLAS (safety of life) and MARPOL (pollution).", "Thinking the port State is the main responsible party. The flag State has the primary responsibility."],
  images: [
    { f: "c20_u1_1-safety-framework", cap: "The maritime safety framework", d: "Shows IMO and the main conventions (SOLAS, MARPOL, STCW, COLREG) feeding into flag State, port State and coastal State duties. Read it from the conventions down to the ship." },
    { f: "c20_u1_2-port-state-control", cap: "Port State control", d: "Shows an inspector checking a foreign ship in port: certificates, equipment and crew competence. Port State control is the safety net behind the flag State." }],
  src: [S.solas, S.marpol, S.stcw, S.colreg, S.psc, S.sar]
},
{
  id: 2, t: "Safety Management and the ISM Code", ico: "clip",
  brief: "The 13 elements of the ISM Code, the Designated Person and the safety management cycle.",
  def: "The ISM Code is the international standard for the safe management and operation of ships and for pollution prevention. It requires the company to run a safety management system (SMS).",
  explain: "The ISM Code was adopted in 1993 as IMO resolution A.741(18) and became mandatory on 1 July 1998 through SOLAS chapter IX. It is written in broad terms, because no two companies are the same. The company must have a safety and environmental protection policy, clear duties, a Designated Person ashore, written procedures for key shipboard operations, emergency preparedness, a way to report and analyse accidents and non-conformities, maintenance, documents, and regular audits. IMO says the cornerstone is commitment from the top.",
  deep: { p: [
    "The Code has 13 numbered elements. The company is audited and receives a Document of Compliance. Each ship is audited and receives a Safety Management Certificate. Together they show that the system exists and works.",
    "A useful way to picture an SMS is a cycle: plan the procedures, carry them out, check by audits and reports, then improve. The Code does not use the words plan-do-check-act, but its elements follow that logic."], dg: [
    { type: "cycle", title: "The safety management cycle (a way to picture the ISM elements)", nodes: ["Plan: policy, procedures", "Do: shipboard operations", "Check: reports, audits", "Improve: corrective action"] },
    { type: "flow", title: "Chain of responsibility", steps: ["Top management: policy and resources", "Designated Person ashore: link to the highest level", "Master: responsibility and authority on board", "Crew: follow procedures and report"] }] },
  sections: [
    { h: "The 13 elements of the ISM Code", items: ["1 General, 2 Safety and environmental protection policy, 3 Company responsibilities and authority, 4 Designated person(s).", "5 Master's responsibility and authority, 6 Resources and personnel, 7 Development of plans for shipboard operations.", "8 Emergency preparedness, 9 Reports and analysis of non-conformities, accidents and hazardous occurrences, 10 Maintenance of the ship and equipment.", "11 Documentation, 12 Company verification, review and evaluation, 13 Certification, verification and control."] },
    { h: "Key points", items: ["The Designated Person (DPA) gives a link between the ship and the highest level of management.", "The master has the responsibility and authority to make decisions about safety and pollution prevention and to ask the company for help.", "Certificates: Document of Compliance for the company, Safety Management Certificate for the ship."] }],
  mistakes: ["Saying the ISM Code has 12 elements. It has 13.", "Thinking the SMS is only a paper manual. It must be used and audited.", "Believing the Code is only for the crew. It sets duties for the company ashore too."],
  images: [
    { f: "c20_u2_1-ism-code-elements", cap: "The 13 elements of the ISM Code", d: "Lists all 13 elements in order. Use it to check that your memory of the Code matches the official list." },
    { f: "c20_u2_2-sms-cycle", cap: "The safety management cycle", d: "Shows the loop of planning, doing, checking and improving. It explains how audits and reports feed back into better procedures." }],
  src: [S.ism, S.a741, S.solas]
},
{
  id: 3, t: "Hazard Identification and Risk Assessment", ico: "warn",
  brief: "Finding hazards, scoring risk (likelihood x severity) and choosing controls.",
  def: "A hazard is something that can cause harm. Risk is the combination of how likely the harm is and how severe it would be.",
  explain: "Risk assessment answers three questions: what can go wrong, how likely is it, and how bad would it be. A simple method scores likelihood and severity on a scale of 1 to 5 and multiplies them: risk = likelihood x severity. The score places the hazard in a risk matrix (low, medium or high). Then you choose controls. The ISM Code asks companies to assess all identified risks to ships, personnel and the environment and to set up safeguards. The score bands in the matrix below are an example. Each company sets its own.",
  deep: { p: [
    "NIOSH ranks controls from most to least effective: elimination, substitution, engineering controls, administrative controls, and personal protective equipment (PPE). Elimination, substitution and engineering controls work without needing people to act correctly every time, so they are stronger.",
    "Re-assess whenever conditions change: new crew, new equipment, bad weather, a changed job. A risk assessment done once and filed does not protect anyone."], dg: [
    { type: "matrix", title: "5 x 5 risk matrix (score = likelihood x severity; example bands: 1-4 low, 5-9 medium, 10-25 high)" },
    { type: "stack", title: "Hierarchy of controls (most effective at the top)", layers: ["Elimination", "Substitution", "Engineering controls", "Administrative controls", "PPE"] }] },
  sections: [
    { h: "Steps", items: ["Identify the hazards of the job, place or equipment.", "Decide who or what could be harmed and how.", "Score likelihood and severity, then multiply.", "Choose controls from the top of the hierarchy first, apply them, and record the result.", "Review the assessment after the job and when conditions change."] },
    { h: "Worked example", items: ["Likelihood 4 (likely) x severity 5 (catastrophic) = 20, a high risk. Work must not start until stronger controls bring the score down.", "Likelihood 2 x severity 3 = 6, a medium risk in the example bands. Controls should still be applied and checked."] }],
  mistakes: ["Adding likelihood and severity instead of multiplying them in this method.", "Jumping straight to PPE. Higher controls come first.", "Treating a risk assessment as a one-time form."],
  images: [
    { f: "c20_u3_1-risk-matrix", cap: "The risk matrix", d: "A grid of likelihood against severity with green, yellow and red zones. Find the row and column, and the colour shows how urgent the controls are." },
    { f: "c20_u3_2-hierarchy-of-controls", cap: "The hierarchy of controls", d: "Five levels from elimination to PPE. The higher the level, the less the safety depends on human behaviour." }],
  src: [S.niosh, S.ism, S.a741]
},
{
  id: 4, t: "Life-Saving Appliances (LSA)", ico: "buoy",
  brief: "Lifeboats, liferafts, lifebuoys, lifejackets, immersion suits, EPIRB, SART and flares.",
  def: "Life-saving appliances are the equipment that keeps people alive and helps rescuers find them after a ship is abandoned or a person falls overboard. SOLAS chapter III sets the requirements.",
  explain: "SOLAS chapter III covers survival craft (lifeboats and liferafts), rescue boats, personal equipment such as lifejackets and immersion suits, launching arrangements, line-throwing appliances, and the training and drills that keep it all ready. An immersion suit reduces heat loss in cold water. Signalling equipment helps rescuers: an EPIRB sends a distress alert with position, a radar SART shows up on a rescuer's radar, and rocket parachute flares are seen from far away. Equipment is useless if it fails, so chapter III also requires maintenance, inspection and on-board training.",
  deep: { p: [
    "Lifeboats must be launched and manoeuvred in the water by their operating crew at least once every three months during an abandon ship drill. For a free-fall lifeboat, the crew boards, straps in and starts the launch procedure up to but not including the release at least every three months. The boat is then either free-fall launched with only the required operating crew on board, or lowered into the water by the secondary means of launching, and manoeuvred in the water.",
    "Rescue boats other than lifeboats are launched each month where reasonable and practicable, and in every case at least once every three months. New crew members must receive on-board training in LSA and fire-fighting equipment not later than two weeks after joining."], dg: [
    { type: "flow", title: "Davit launching of a lifeboat", steps: ["Muster and lifejackets", "Embark and secure", "Start engine", "Lower to the water", "Release hooks", "Clear the ship"] },
    { type: "bars", title: "Minimum drill and training intervals (SOLAS III/19)", unit: "months", min: 0, items: [["Lifeboat launched in water drill", 3, "every 3 months"], ["Enclosed space entry drill", 2, "every 2 months"], ["Abandon ship and fire drills", 1, "every month"]] }] },
  sections: [
    { h: "Main appliances", items: ["Lifeboats (enclosed, free-fall or davit-launched) and inflatable liferafts.", "Lifebuoys with a light or smoke signal, lifejackets with a whistle and light.", "Immersion suits that reduce heat loss in cold water.", "EPIRB (distress beacon), radar SART (shows on radar) and rocket parachute flares."] },
    { h: "Readiness", items: ["Regulation 20 of chapter III covers operational readiness, maintenance and inspections.", "Training manual and training aids are required on board (regulation 35).", "Training within two weeks of joining a ship (regulation 19)."] }],
  mistakes: ["Thinking an immersion suit is only a lifejacket. Its job is to reduce heat loss in cold water.", "Forgetting that equipment must be maintained and inspected, not only carried.", "Confusing an EPIRB (sends an alert and position) with a SART (is detected by radar)."],
  images: [
    { f: "c20_u4_1-lsa-equipment", cap: "Life-saving appliances", d: "A labelled chart of lifeboat, liferaft, lifebuoy, lifejacket, immersion suit, EPIRB, radar SART and flares. Learn what each item does." },
    { f: "c20_u4_2-lifeboat-launching", cap: "Lifeboat launching by davit", d: "Six steps from mustering to clearing the ship. The order matters: everyone is secured before lowering, and the hooks are released only when the boat is afloat." }],
  src: [S.solas3, S.ch3, S.solas]
},
{
  id: 5, t: "Fire Safety: Prevention, Detection and Fighting", ico: "flame",
  brief: "Fire triangle and tetrahedron, SOLAS II-2 and fixed and portable fire-fighting systems.",
  def: "Fire needs heat, fuel and oxygen. Remove any one of them, or stop the chemical chain reaction, and the fire goes out.",
  explain: "A fire needs three things: heat, fuel and oxygen. This is the fire triangle. The fire tetrahedron adds a fourth side, the chemical chain reaction. Each way of fighting a fire attacks one side: cooling removes heat (water), smothering removes oxygen (blanket, foam, CO2), starving removes fuel (close a valve, remove cargo), and inhibiting breaks the chain reaction (dry powder, some gases). SOLAS chapter II-2 follows the same logic: prevent ignition, limit fire growth, detect and alarm, contain, extinguish, and allow escape.",
  deep: { p: [
    "SOLAS II-2 is built around fire safety objectives. Its parts cover prevention of fire and explosion, suppression of fire (detection and alarm, control of smoke, containment, fire fighting, structural integrity), escape (notification and means of escape), and operational requirements (readiness and maintenance, instructions, training and drills).",
    "Every crew member must take part in at least one fire drill every month. Fire doors and divisions contain a fire in the space where it starts, so a door left wedged open defeats the design."], dg: [
    { type: "tri", title: "Fire triangle and the fourth side" },
    { type: "flow", title: "Layers of SOLAS II-2 fire protection", steps: ["Prevent ignition", "Detect and alarm", "Contain in the space", "Extinguish", "Escape"] }] },
  sections: [
    { h: "Fire-fighting methods", items: ["Cooling: removes heat.", "Smothering: removes oxygen.", "Starving: removes fuel.", "Inhibiting: breaks the chemical chain reaction."] },
    { h: "Systems on board", items: ["Fire main, hydrants and hoses fed by fire pumps.", "Fire detection and alarm panel, and fixed systems such as sprinklers, foam and CO2 where required.", "Portable extinguishers and fire-resistant divisions and doors.", "Fixed gas systems for machinery spaces displace oxygen, so people must leave and the space must be sealed first."] }],
  mistakes: ["Using water on every fire. The method must suit the fuel and the situation.", "Holding fire doors open for convenience.", "Entering a space after a fixed gas system has been released without proper checks."],
  images: [
    { f: "c20_u5_1-fire-triangle-tetrahedron", cap: "Fire triangle and fire tetrahedron", d: "Shows heat, fuel and oxygen, then the fourth side, the chemical chain reaction, with the four ways to put a fire out." },
    { f: "c20_u5_2-fire-fighting-systems", cap: "Fire protection on board", d: "A cut-away ship with sprinklers, detectors, fire main, foam, a fixed CO2 system, pumps, fire doors and portable extinguishers." }],
  src: [S.solas2, S.ch3, S.solas]
},
{
  id: 6, t: "Watertight Integrity and Damage Control", ico: "hull",
  brief: "Subdivision, bulkheads, watertight doors and what to do after flooding.",
  def: "A ship stays afloat after damage when flooding is limited to a few compartments. That depends on watertight subdivision and on the crew keeping it watertight.",
  explain: "SOLAS chapter II-1 covers subdivision and stability. A ship is divided into compartments by watertight bulkheads. The collision bulkhead near the bow limits flooding after a collision at the bow. If one compartment floods, the others should stay dry and the ship should keep enough buoyancy and stability. This only works if watertight doors, hatches and valves are closed when required. After damage, the crew uses damage control: raise the alarm, close openings, find and assess the damage, stop or reduce the flooding, pump and watch stability, and report.",
  deep: { p: [
    "Flooding is dangerous for two reasons: lost buoyancy makes the ship sink deeper, and water moving inside a partly filled space can reduce stability. For this reason damage control is not only about pumping. Crew must watch trim, heel and the levels in neighbouring compartments.",
    "Damage control plans and booklets show the compartments, openings and closing appliances so the master can see quickly what has been affected."], dg: [
    { type: "hull", title: "Compartments: flooding stays in one compartment while the others stay dry" },
    { type: "flow", title: "Damage control sequence", steps: ["Raise the alarm", "Close watertight doors and hatches", "Locate and assess", "Stop or reduce the inflow", "Pump and control stability", "Report and ask for help"] }] },
  sections: [
    { h: "Subdivision", items: ["Transverse watertight bulkheads divide the hull into compartments.", "The collision bulkhead sits near the bow.", "Double bottom tanks add protection under the cargo and machinery spaces.", "Watertight doors must be kept closed or be closed quickly when required."] },
    { h: "After flooding", items: ["Alert the crew and master, then close openings.", "Find the source and extent of the flooding.", "Use patches, clamps, shoring or soft materials to reduce the inflow.", "Pump out water and monitor trim and stability, then report to the company and authorities."] }],
  mistakes: ["Thinking bulkheads work if the doors are left open.", "Pumping without watching stability.", "Forgetting to report and call for assistance early."],
  images: [
    { f: "c20_u6_1-watertight-subdivision", cap: "Watertight subdivision", d: "A cut-away cargo ship with bulkheads, a collision bulkhead, a watertight door and double bottom tanks. One flooded compartment is shown in blue." },
    { f: "c20_u6_2-damage-control", cap: "Damage control after flooding", d: "Six damage control steps, with a hull breach and a patch installed. The order is alarm, close, assess, stop, pump, report." }],
  src: [S.solas, S.solas2]
},
{
  id: 7, t: "Safe Navigation and Bridge Procedures", ico: "helm",
  brief: "COLREG basics, sound signals, passage planning and bridge teamwork.",
  def: "Safe navigation means planning the voyage, keeping a good lookout, following the collision regulations and working as a team on the bridge.",
  explain: "COLREG has 41 rules. Rule 5 requires a proper lookout by sight and hearing and by all available means. Rule 6 is safe speed, Rule 7 is risk of collision and Rule 8 is action to avoid collision. Rules 13 to 17 cover overtaking, head-on, crossing, the give-way vessel and the stand-on vessel. Rule 19 covers restricted visibility. Passage planning (IMO A.893(21)) has four stages: appraisal, planning, execution and monitoring. On the bridge, the master, officer of the watch, lookout, helmsman and a pilot, when embarked, must communicate clearly.",
  deep: { p: [
    "Rule 34 gives the manoeuvring signals. One short blast means I am altering my course to starboard. Two short blasts mean I am altering my course to port. Three short blasts mean I am operating astern propulsion. When vessels in sight of one another are in doubt about the other's intentions, the vessel in doubt sounds at least five short and rapid blasts.",
    "The plan is not finished when the ship leaves the berth. Monitoring compares the actual position and progress with the plan and triggers corrective action when they differ."], dg: [
    { type: "cycle", title: "Passage planning (IMO A.893(21))", nodes: ["Appraisal", "Planning", "Execution", "Monitoring"] },
    { type: "blasts", title: "Rule 34 sound signals (short blast = about 1 second)", items: [["I am altering course to starboard", 1], ["I am altering course to port", 2], ["I am operating astern propulsion", 3], ["Doubt or danger signal (at least five)", 5]] }] },
  sections: [
    { h: "COLREG essentials", items: ["Rule 5 lookout, Rule 6 safe speed, Rule 7 risk of collision, Rule 8 action to avoid collision.", "Rule 13 overtaking: the overtaking vessel keeps out of the way.", "Rules 14 to 17: head-on, crossing, give-way vessel, stand-on vessel.", "Rule 19: restricted visibility."] },
    { h: "Bridge team and planning", items: ["Appraisal gathers information, planning sets the route, execution follows the plan, monitoring checks progress.", "Clear communication and a good lookout at all times.", "The pilot advises, but the master stays in command."] }],
  mistakes: ["Relying on one source such as radar alone. Rule 7 warns against assumptions on scanty information.", "Treating the passage plan as finished once the ship sails.", "Confusing two short blasts (port) with one short blast (starboard)."],
  images: [
    { f: "c20_u7_1-bridge-team-management", cap: "Passage planning and the bridge team", d: "The four planning stages on the left, and the bridge team members on the right. Good navigation needs both a plan and a team." },
    { f: "c20_u7_2-colregs-lights-signals", cap: "COLREG lights and sound signals", d: "Masthead, sidelights and stern light of a power-driven vessel, with the one, two, three and five-blast signals." }],
  src: [S.colreg, S.r34, S.a893, S.solas]
},
{
  id: 8, t: "Emergency Preparedness, Plans and Drills", ico: "bell",
  brief: "Muster list, general alarm, emergency organisation and the drill intervals.",
  def: "Emergency preparedness means that everyone on board knows the alarm, their duties and their muster station before anything goes wrong.",
  explain: "The general emergency alarm is seven or more short blasts followed by one long blast on the ship's whistle or siren, and also on an electric bell or similar system. Everyone then goes to their station as shown on the muster list. The master leads from the bridge. Teams handle fire and damage response, engine room tasks, medical support and survival craft. SOLAS chapter III sets the drills: every crew member takes part in at least one abandon ship drill and one fire drill every month. The ISM Code also requires the company to identify, describe and respond to potential emergency situations.",
  deep: { p: [
    "If more than 25% of the crew have not taken part in abandon ship and fire drills on board in the previous month, the drills must be held within 24 hours of leaving port. When a ship enters service for the first time, after a major conversion or with a new crew, the drills are held before sailing.",
    "Crew with enclosed space entry or rescue duties take part in an enclosed space entry and rescue drill at least once every two months. Drills should be conducted as far as practicable as if there were a real emergency, and a debrief after the drill turns the experience into lessons."], dg: [
    { type: "tree", title: "Emergency organisation", top: "Master and bridge (command)", kids: ["On-scene commander", "Emergency party", "Engine room team", "Support and medical party", "Boat party"] },
    { type: "blasts", title: "General emergency alarm (7 short + 1 long)", items: [["Short blasts", 7], ["Long blast", -1]] }] },
  sections: [
    { h: "Alarm and muster", items: ["General alarm: seven or more short blasts followed by one long blast.", "The muster list and station bill show each person's station and duties.", "Report to the muster station and wear a lifejacket."] },
    { h: "Drill rules (SOLAS III/19)", items: ["Abandon ship drill and fire drill: each crew member, at least once a month.", "Enclosed space entry and rescue drill: at least once every two months for crew with those duties.", "On-board training within two weeks of joining.", "Debrief after every drill."] }],
  mistakes: ["Giving the alarm as one long blast first. The order is short blasts, then one long.", "Treating drills as paperwork instead of practice.", "Forgetting the rule for new crew: drills before sailing when a new crew is engaged."],
  images: [
    { f: "c20_u8_1-emergency-organisation", cap: "Shipboard emergency organisation", d: "Master and bridge at the top with five teams below. Each team has a defined task, so no one waits for instructions in an emergency." },
    { f: "c20_u8_2-muster-and-drills", cap: "Muster and drills", d: "The alarm signal, the muster list, a muster station and the drill rules. Learn the order: alarm, muster, account for people, act." }],
  src: [S.alarm, S.ch3, S.solas3, S.a741]
},
{
  id: 9, t: "Abandon Ship and Survival at Sea", ico: "raft",
  brief: "The abandon ship sequence and the priorities once you are in a survival craft.",
  def: "Abandoning ship is the last resort. The master gives the order, and people leave in an organised way into survival craft.",
  explain: "The master decides and gives the order to abandon ship. People muster with lifejackets and warm clothing. They are accounted for. Survival craft are launched, people embark, the craft moves away from the ship and stays together. Survival then depends on a few priorities: stay with the liferaft or lifeboat because it gives shelter and is easier for rescuers to find, protect against cold and exposure, signal for help (EPIRB, flares, mirror), do not drink seawater, share water and rations carefully, and keep morale up with watches.",
  deep: { p: [
    "Lifeboats are launched in the water at least every three months in drills, so the crew knows how the release gear and engine behave. This makes a real launch less of a first time.",
    "In survival, staying with the craft is the base of the plan. Rescuers search around the last known position, and a craft with a beacon, flares and a lookout is much easier to find than people scattered in the water."], dg: [
    { type: "flow", title: "Abandon ship sequence", steps: ["Master orders abandon ship", "Muster with lifejackets and warm clothing", "Account for everyone", "Launch survival craft", "Embark and move away", "Stay together and signal"] },
    { type: "stack", title: "Survival priorities (from first to later)", layers: ["Stay with the craft", "Protect against cold and exposure", "Signal for help", "Do not drink seawater", "Ration water and food", "Keep morale up and keep watches"] }] },
  sections: [
    { h: "Abandon ship", items: ["Only the master gives the order.", "Wear a lifejacket and warm clothing.", "Count everyone at the muster station.", "Launch craft, embark in order, and clear the ship."] },
    { h: "Survival", items: ["Stay together and keep the craft visible.", "Use the EPIRB, flares and mirror.", "Do not drink seawater: it increases dehydration.", "Assign watches to scan for ships and aircraft."] }],
  mistakes: ["Leaving the survival craft to swim without a strong reason.", "Drinking seawater when thirsty.", "Scattering instead of staying together."],
  images: [
    { f: "c20_u9_1-abandon-ship-sequence", cap: "Abandon ship sequence", d: "Six steps from the order to abandon ship to staying together and signalling. The numbers show the order." },
    { f: "c20_u9_2-survival-priorities", cap: "Survival at sea priorities", d: "Six priorities, from staying with the craft to keeping morale up and assigning watches." }],
  src: [S.ch3, S.solas3, S.solas]
},
{
  id: 10, t: "Man Overboard, Search and Rescue and GMDSS", ico: "radio",
  brief: "Williamson turn, GMDSS sea areas A1 to A4, the SAR Convention and IAMSAR.",
  def: "When someone falls overboard or a ship is in distress, the response combines immediate shipboard action with the global distress system and coordinated search and rescue.",
  explain: "For a person overboard, throw a lifebuoy, shout, mark the position and start a rescue turn. A Williamson turn starts with the rudder hard over to the side of the person. After deviating 60 degrees from the original course, the rudder is shifted hard over to the other side. When the heading is about 20 degrees short of the reciprocal course, the rudder goes amidships and the ship is steadied on the reciprocal. GMDSS (SOLAS chapter IV) is the radio system for distress alerting. The SAR Convention (1979) and the IAMSAR Manual organise search and rescue.",
  deep: { p: [
    "GMDSS sea areas are defined by radio coverage. A1 is within VHF coast station coverage with DSC on channel 70. A2 excludes A1 and is within MF coast station coverage with DSC on 2187.5 kHz. A3 excludes A1 and A2 and is within coverage of an IMO-recognised mobile satellite service. A4 is everything outside A1, A2 and A3.",
    "IMO divided the world's oceans into 13 search and rescue areas. The IAMSAR Manual has three volumes: Organization and Management, Mission Coordination, and Mobile Facilities, the volume that is carried aboard rescue units and ships."], dg: [
    { type: "rings", title: "GMDSS sea areas (not to scale)" },
    { type: "will", title: "Williamson turn (top view, schematic)" }] },
  sections: [
    { h: "Man overboard", items: ["Throw a lifebuoy, shout, mark the position and keep the person in sight.", "Williamson turn: rudder hard over to the person's side, 60 degrees off the original course shift the rudder to the other side, about 20 degrees before the reciprocal go amidships and steady.", "Stop the engines with the person well forward of the propellers."] },
    { h: "GMDSS and SAR", items: ["GMDSS is required for passenger ships and cargo ships of 300 gross tonnage and upwards on international voyages (SOLAS chapter IV).", "A1 VHF with DSC, A2 MF with DSC, A3 satellite, A4 outside the others.", "SAR Convention 1979: coastal States provide SAR services, with rescue coordination centres.", "The master must proceed to the assistance of persons in distress (SOLAS chapter V)."] }],
  mistakes: ["Turning to the wrong side. The first turn is toward the side of the person.", "Thinking A3 and A4 are the same. A3 is satellite coverage, A4 is the rest.", "Losing sight of the person during the turn."],
  images: [
    { f: "c20_u10_1-man-overboard-williamson", cap: "Man overboard and the Williamson turn", d: "Top view of the ship track. Orange is the first part of the turn, green is the second part and the reciprocal course. The flag marks where the person fell." },
    { f: "c20_u10_2-gmdss-and-sar", cap: "GMDSS and search and rescue", d: "The four GMDSS sea areas A1 to A4 and how a distress alert reaches a rescue coordination centre." }],
  src: [S.will, S.gm, S.sar, S.iamsar, S.solas]
},
{
  id: 11, t: "Pollution Emergency Response (MARPOL, SOPEP)", ico: "drop",
  brief: "The six MARPOL Annexes and the shipboard oil pollution emergency plan.",
  def: "MARPOL is the main international convention for preventing pollution of the sea by ships. Ships must carry a plan that tells the crew how to react to a spill.",
  explain: "MARPOL has six technical Annexes: I oil, II noxious liquid substances in bulk, III harmful substances in packaged form, IV sewage, V garbage and VI air pollution. Regulation 37 of Annex I requires every oil tanker of 150 gross tonnage and above, and every other ship of 400 gross tonnage and above, to carry an approved shipboard oil pollution emergency plan (SOPEP). The plan must contain at least four things: the reporting procedure, the list of authorities to contact, the actions to reduce or control the discharge, and the contact point for coordinating with national and local authorities.",
  deep: { p: [
    "Annex II (regulation 17) similarly requires a shipboard marine pollution emergency plan for noxious liquid substances for ships of 150 gross tonnage and above that carry them in bulk. It can be combined with the SOPEP, and then it is called a Shipboard Marine Pollution Emergency Plan (SMPEP).",
    "The list of national contact points must be kept on board with the plan. IMO publishes it as a circular each year and updates it quarterly."], dg: [
    { type: "flow", title: "Oil pollution response (typical order)", steps: ["Stop the discharge", "Raise the alarm", "Report to the coastal State and company", "Contain the spill", "Clean up with shipboard equipment", "Record and review"] },
    { type: "bars", title: "MARPOL Annexes: year they entered into force", unit: "", min: 1985, items: [["Annex V garbage", 1988, "31 Dec 1988"], ["Annex I and II", 1983, "2 Oct 1983"], ["Annex III packaged", 1992, "1 Jul 1992"], ["Annex IV sewage", 2003, "27 Sep 2003"], ["Annex VI air", 2005, "19 May 2005"]] }] },
  sections: [
    { h: "The six Annexes", items: ["I Oil, II Noxious liquid substances in bulk, III Harmful substances in packaged form.", "IV Sewage, V Garbage, VI Air pollution from ships.", "Annexes I and II entered into force on 2 October 1983."] },
    { h: "SOPEP", items: ["Required by MARPOL Annex I regulation 37.", "Tankers of 150 GT and above, other ships of 400 GT and above.", "Reporting procedure, list of contacts, immediate actions, coordination with authorities.", "Approved by the Administration and written in the working language of the master and officers."] }],
  mistakes: ["Mixing up the thresholds: 150 GT for tankers, 400 GT for other ships.", "Reporting late. The plan says who to contact first.", "Thinking the SOPEP is a list of cleaning products. It is a procedure."],
  images: [
    { f: "c20_u11_1-sopep-response", cap: "Shipboard oil pollution emergency response", d: "Six steps from stopping the discharge to recording and reviewing. Stopping the source comes first." },
    { f: "c20_u11_2-marpol-annexes", cap: "MARPOL Annexes I to VI", d: "A table of the six Annexes with the subject of each. Use it to match each pollutant to its Annex." }],
  src: [S.marpol, S.sopep, S.reg37]
},
{
  id: 12, t: "Safe Working Practices: Permit to Work, Enclosed Spaces, Hot Work", ico: "lock",
  brief: "How a permit to work controls dangerous jobs and how to enter an enclosed space safely.",
  def: "A permit to work is a formal written authority that lets a dangerous job start only after the risks are assessed and the precautions are in place.",
  explain: "Hot work, enclosed space entry and work aloft are examples of jobs that need a permit. The steps are: identify the job and hazards, assess the risk, the responsible officer issues the permit, precautions and checks are put in place (isolations, ventilation, testing), the work is done under supervision, and the permit is closed. For enclosed spaces, IMO resolution A.1050(27) says a risk assessment is needed, a competent person makes a preliminary assessment, the space is ventilated and tested before entry, and an entry permit is issued by the master or a nominated responsible person.",
  deep: { p: [
    "An enclosed space can be oxygen-deficient, oxygen-enriched, flammable or toxic, and it can look harmless. A.1050 states the entry readings to obtain: 21% oxygen by volume, not more than 1% of the lower flammable limit where flammable gas is possible, and not more than 50% of the occupational exposure limit for toxic gases. National rules may set a different safe oxygen range.",
    "Gas testing is done with the space ventilated, and conditions must be re-checked while people work inside. Rescue must be planned before entry, and nobody should enter to rescue another person without proper equipment and a plan."], dg: [
    { type: "flow", title: "Permit to work", steps: ["Identify job and hazards", "Risk assessment", "Responsible officer issues permit", "Precautions and checks in place", "Work under supervision", "Close the permit"] },
    { type: "flow", title: "Enclosed space entry (A.1050)", steps: ["Risk assessment", "Competent person assessment", "Ventilate", "Test oxygen, flammable and toxic gas", "Entry permit issued", "Entry with standby and rescue plan"] }] },
  sections: [
    { h: "Permit to work", items: ["Needed for hot work, enclosed space entry, work aloft and other high-risk jobs.", "Isolate energy, ventilate, test and tag equipment before work.", "Supervise the job and close the permit when finished."] },
    { h: "Enclosed spaces (A.1050(27))", items: ["Assume the atmosphere is unsafe until tests prove otherwise.", "Entry readings: 21% oxygen by volume, at most 1% LFL, at most 50% of the OEL.", "Entry permit issued by the master or nominated responsible person.", "Crew with entry or rescue duties drill at least every two months."] }],
  mistakes: ["Entering because the space looks clean or smells fine.", "Entering alone to rescue a colleague.", "Testing the atmosphere without ventilating, then not re-testing."],
  images: [
    { f: "c20_u12_1-permit-to-work", cap: "Permit to work", d: "Six steps from identifying the hazards to closing the permit, with hot work, enclosed space entry and work aloft as examples." },
    { f: "c20_u12_2-enclosed-space-entry", cap: "Enclosed space entry", d: "The entry procedure: assessment, ventilation, testing, permit, and a standby person with a rescue plan." }],
  src: [S.enc, S.ch3, S.ism]
},
{
  id: 13, t: "The Human Element: STCW, Fatigue and Crisis Management", ico: "people",
  brief: "STCW, minimum rest hours (10 h and 77 h) and managing a crisis as a team.",
  def: "Most accidents involve people. The STCW Convention sets the standards for training, certificates and watchkeeping, and the hours of rest rules fight fatigue.",
  explain: "STCW 1978 entered into force on 28 April 1984 and has been amended several times, including the 2010 amendments with revised requirements on hours of work and rest. Section A-VIII/1 sets the minimum hours of rest: at least 10 hours of rest in any 24-hour period and 77 hours in any 7-day period. Rest may be divided into no more than two periods, one at least 6 hours long, and the intervals between rest periods must not exceed 14 hours. In a crisis, good teamwork matters as much as technical skill: leadership, situational awareness, clear communication, decisions and stress support.",
  deep: { p: [
    "Calculation: a week has 7 x 24 = 168 hours. With 77 hours of rest, the maximum time for work is 168 - 77 = 91 hours in a 7-day period. In one day, 24 - 10 = 14 hours is the maximum time that is not rest.",
    "Crisis management can be shown as a loop: assess the situation, decide, communicate clearly, act, review. Tired people assess and decide worse, which is why fatigue rules are a safety rule and not only a welfare rule."], dg: [
    { type: "clock", title: "Minimum rest in 24 hours: 10 h rest, up to 14 h not rest", rest: 10 },
    { type: "cycle", title: "Crisis management loop", nodes: ["Assess the situation", "Decide", "Communicate clearly", "Act", "Review"] }] },
  sections: [
    { h: "STCW", items: ["Adopted 7 July 1978, in force 28 April 1984.", "The STCW Code has Part A (mandatory) and Part B (guidance).", "Covers training, certificates of competency and watchkeeping."] },
    { h: "Hours of rest (A-VIII/1)", items: ["At least 10 hours in any 24-hour period.", "At least 77 hours in any 7-day period.", "No more than two rest periods, one at least 6 hours.", "Interval between rest periods not more than 14 hours."] }],
  mistakes: ["Remembering 70 instead of 77 hours.", "Thinking rest can be split into any number of periods. The rule allows no more than two.", "Treating teamwork and communication as soft skills with no safety effect."],
  images: [
    { f: "c20_u13_1-stcw-and-rest-hours", cap: "STCW and hours of rest", d: "What STCW stands for, the main documents and training, and the two minimum rest figures: 10 hours in 24 and 77 hours in 7 days." },
    { f: "c20_u13_2-crisis-management", cap: "Crisis management on board", d: "A five-step loop with leadership, situational awareness, teamwork and stress support around it." }],
  src: [S.stcw, S.stcw8]
},
{
  id: 14, t: "Incident Reporting, Investigation and Continual Improvement", ico: "report",
  brief: "Casualties, incidents and near misses, reporting, investigation and learning.",
  def: "Reporting and investigating events, including near misses, is how the industry learns and improves safety.",
  explain: "The ISM Code requires procedures for reporting and analysing non-conformities, accidents and hazardous occurrences. The IMO Casualty Investigation Code (MSC.255(84)) defines a marine casualty as an event or sequence of events that has resulted in specified harm, for example loss of life or serious injury, loss of the ship or serious damage. A marine incident is an event other than a casualty that endangers or could endanger the ship or persons. Investigation looks for root causes, not blame. The goal is corrective and preventive action and sharing of the lessons.",
  deep: { p: [
    "Under the Casualty Investigation Code, a marine safety investigation must be conducted into every very serious marine casualty, meaning a marine casualty involving the total loss of the ship, a death, or severe damage to the environment. The code recommends investigating other casualties and incidents if the results could help prevent future accidents. The Code entered into force on 1 January 2010 (SOLAS XI-1).",
    "The safety pyramid is a teaching model: many near misses and unsafe acts sit under fewer minor injuries, which sit under fewer serious injuries and fatalities. The exact ratios differ between studies, so no fixed numbers are given here. The lesson is to act on the small events before they become big ones."], dg: [
    { type: "cycle", title: "Continual improvement loop", nodes: ["Report", "Analyse", "Act", "Verify", "Improve"] },
    { type: "stack", title: "Safety pyramid (teaching model, no fixed ratios)", layers: ["Fatalities", "Serious injuries", "Minor injuries", "Near misses and unsafe acts"] }] },
  sections: [
    { h: "Reporting flow", items: ["Make people and ship safe first.", "Report to the master and the company (Designated Person).", "Notify the flag State and other authorities as required.", "Investigate and find root causes, then act and share the lessons."] },
    { h: "Key definitions and rules", items: ["Marine casualty and marine incident are defined in the Casualty Investigation Code.", "Investigation is required for every very serious marine casualty.", "ISM element 9: reports and analysis of non-conformities, accidents and hazardous occurrences."] }],
  mistakes: ["Not reporting near misses because nothing happened.", "Looking for who to blame instead of root causes.", "Closing the report without checking that the corrective action worked."],
  images: [
    { f: "c20_u14_1-incident-reporting-flow", cap: "Incident reporting and investigation", d: "Seven steps from the incident to sharing lessons, including the flag State notification." },
    { f: "c20_u14_2-near-miss-and-improvement", cap: "Near misses and continual improvement", d: "The safety pyramid with the improvement loop: report, analyse, act, verify, improve." }],
  src: [S.cic, S.cas, S.a741]
}
];

// ===== ICONS (glowing, animated line icons, one per unit) =====
const ICONS = {
  globe: '<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c-8 9-8 27 0 36M24 6c8 9 8 27 0 36"/>',
  clip: '<rect x="10" y="8" width="28" height="34" rx="3"/><path d="M18 6h12v6H18zM16 22h16M16 29h16M16 36h9"/>',
  warn: '<path d="M24 5L44 41H4z"/><path d="M24 18v12"/><circle cx="24" cy="35" r="1.6" fill="currentColor"/>',
  buoy: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7"/><path d="M12 12l7 7M36 12l-7 7M12 36l7-7M36 36l-7-7"/>',
  flame: '<path d="M24 5c2 8 11 12 11 23a11 11 0 0 1-22 0c0-5 3-8 5-11 1 3 2 4 4 4 0-5-1-9 2-16z"/><path d="M24 40c-3 0-5-2-5-5 0-3 3-5 5-8 2 3 5 5 5 8 0 3-2 5-5 5z"/>',
  hull: '<path d="M4 28h40l-6 12H10zM12 28V16h24v12M20 16V8h8v8"/><path d="M18 28v12M30 28v12"/>',
  helm: '<circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="3"/><path d="M24 4v11M24 33v11M4 24h11M33 24h11M10 10l8 8M38 10l-8 8M10 38l8-8M38 38l-8-8"/>',
  bell: '<path d="M10 34V22a14 14 0 0 1 28 0v12l4 4H6z"/><path d="M20 42a4 4 0 0 0 8 0M24 4v4"/>',
  raft: '<path d="M6 30c0-8 8-14 18-14s18 6 18 14"/><path d="M4 30h40v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM14 30c0-5 4-8 10-8s10 3 10 8"/>',
  radio: '<circle cx="24" cy="24" r="3" fill="currentColor"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18M9 9a21 21 0 0 0 0 30M39 9a21 21 0 0 1 0 30"/>',
  drop: '<path d="M24 5C16 16 10 22 10 30a14 14 0 0 0 28 0c0-8-6-14-14-25z"/><path d="M17 31a7 7 0 0 0 7 7"/>',
  lock: '<rect x="9" y="20" width="30" height="22" rx="3"/><path d="M15 20v-6a9 9 0 0 1 18 0v6"/><circle cx="24" cy="31" r="3"/>',
  people: '<circle cx="16" cy="16" r="6"/><circle cx="33" cy="18" r="5"/><path d="M4 40c0-8 5-13 12-13s12 5 12 13M28 40c0-6 3-10 8-10s8 4 8 10"/>',
  report: '<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8"/><path d="M24 20v10"/><circle cx="24" cy="36" r="1.6" fill="currentColor"/>'
};
const ICON_ANIM = { globe: "spin", clip: "bob", warn: "pulse", buoy: "rock", flame: "flick", hull: "bob", helm: "spin", bell: "ring", raft: "bob", radio: "pulse", drop: "bob", lock: "pulse", people: "sway", report: "bob" };

function iconSvg(name, cls) {
  return '<svg class="ico a-' + (ICON_ANIM[name] || "bob") + (cls ? " " + cls : "") + '" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}

// ===== helpers =====
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
const unitsEl = document.getElementById("units");
const detailEl = document.getElementById("detail");
const figurePanel = document.getElementById("figurePanel");

/* Glowing split text: half violet, half white, with a soft pulsing glow (reduced-motion safe). */
function glowSplit(root) {
  (root || document).querySelectorAll(".gsplit").forEach(el => { el.dataset.t = el.textContent; });
}

// ===== progress (saved in the browser) =====
const PROG_KEY = "card20_progress_v1";
let prog = {};
try { prog = JSON.parse(localStorage.getItem(PROG_KEY) || "{}"); } catch (e) { prog = {}; }
function progSave() { try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)); } catch (e) {} }
function progRender() {
  const done = UNITS.filter(u => prog[u.id]).length;
  const pct = Math.round(done / UNITS.length * 100);
  document.getElementById("progText").textContent = done + " of " + UNITS.length + " units completed (" + pct + "%)";
  document.getElementById("progFill").style.width = pct + "%";
  document.querySelectorAll(".unit").forEach(c => c.classList.toggle("done", !!prog[+c.dataset.id]));
}

// =====================================================================
// DEEP DIVE diagrams: drawn in code (SVG). Each builder returns an SVG string.
// =====================================================================
function dgLines(text, max) {
  const words = String(text).split(" "), lines = []; let cur = "";
  words.forEach(w => { if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
  if (cur) lines.push(cur);
  return lines;
}
function dgText(x, y, text, max, cls, lh) {
  const L = dgLines(text, max), h = lh || 15, y0 = y - (L.length - 1) * h / 2;
  return '<text x="' + x + '" y="' + y0 + '" text-anchor="middle" dominant-baseline="middle" class="' + (cls || "t") + '">' + L.map((l, i) => '<tspan x="' + x + '" dy="' + (i ? h : 0) + '">' + esc(l) + "</tspan>").join("") + "</text>";
}
const DG = {
  flow(d) {
    const n = d.steps.length, cols = 3, bw = 180, bh = 78, gx = 30, gy = 34, rows = Math.ceil(n / cols), W = 640, H = rows * (bh + gy) + 10;
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(d.title) + '">';
    d.steps.forEach((t, i) => {
      const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols), x0 = (W - (inRow * bw + (inRow - 1) * gx)) / 2, x = x0 + c * (bw + gx), y = 6 + r * (bh + gy);
      s += '<rect class="box" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="10"/><circle class="num" cx="' + (x + 16) + '" cy="' + (y + 16) + '" r="11"/><text class="nt" x="' + (x + 16) + '" y="' + (y + 17) + '" text-anchor="middle" dominant-baseline="middle">' + (i + 1) + "</text>" + dgText(x + bw / 2 + 8, y + bh / 2 + 6, t, 20, "t");
      if (c < inRow - 1) s += '<path class="arr" d="M' + (x + bw + 4) + " " + (y + bh / 2) + "h" + (gx - 8) + 'm-6 -5l6 5l-6 5"/>';
      else if (i < n - 1) s += '<path class="arr" d="M' + (x + bw / 2) + " " + (y + bh + 3) + 'v' + (gy - 8) + 'm-5 -6l5 6l5 -6" opacity=".5"/>';
    });
    return s + "</svg>";
  },
  cycle(d) {
    const n = d.nodes.length, cx = 320, cy = 160, R = 100; let s = '<svg viewBox="0 0 640 320" role="img" aria-label="' + esc(d.title) + '"><circle class="ring" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/>';
    d.nodes.forEach((t, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), a2 = a + Math.PI / n, ax = cx + R * Math.cos(a2), ay = cy + R * Math.sin(a2), rot = (a2 + Math.PI / 2) * 180 / Math.PI;
      s += '<path class="arr" transform="translate(' + ax.toFixed(1) + " " + ay.toFixed(1) + ") rotate(" + rot.toFixed(1) + ')" d="M-7 6l7 -9l7 9"/>';
      s += '<circle class="node" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="30"/><text class="nt" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle">' + (i + 1) + "</text>";
      const lx = x + (Math.cos(a) >= 0.2 ? 38 : Math.cos(a) <= -0.2 ? -38 : 0), ly = y + (Math.abs(Math.cos(a)) < 0.2 ? (Math.sin(a) < 0 ? -42 : 44) : 0);
      const anchor = Math.cos(a) >= 0.2 ? "start" : Math.cos(a) <= -0.2 ? "end" : "middle", L = dgLines(t, 18);
      s += '<text class="t" x="' + lx.toFixed(1) + '" y="' + (ly - (L.length - 1) * 7.5).toFixed(1) + '" text-anchor="' + anchor + '" dominant-baseline="middle">' + L.map((l, k) => '<tspan x="' + lx.toFixed(1) + '" dy="' + (k ? 15 : 0) + '">' + esc(l) + "</tspan>").join("") + "</text>";
    });
    return s + "</svg>";
  },
  stack(d) {
    const n = d.layers.length, lh = 46, W = 640, H = n * lh + 10, top = 200, bot = 560; let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(d.title) + '">';
    d.layers.forEach((t, i) => {
      const w1 = top + (bot - top) * i / n, w2 = top + (bot - top) * (i + 1) / n, y = 4 + i * lh, c = 320;
      s += '<path class="lay l' + (i % 5) + '" d="M' + (c - w1 / 2) + " " + y + "H" + (c + w1 / 2) + "L" + (c + w2 / 2) + " " + (y + lh - 4) + "H" + (c - w2 / 2) + 'z"/>' + dgText(c, y + lh / 2 - 2, t, 36, "t lt");
    });
    return s + "</svg>";
  },
  bars(d) {
    const n = d.items.length, rh = 46, H = n * rh + 14, vals = d.items.map(x => x[1]), max = Math.max(...vals), mn = d.min || 0; let s = '<svg viewBox="0 0 640 ' + H + '" role="img" aria-label="' + esc(d.title) + '">';
    d.items.forEach((it, i) => {
      const y = 6 + i * rh, len = Math.max(24, 330 * (it[1] - mn) / ((max - mn) || 1));
      s += '<text class="t" x="8" y="' + (y + 20) + '">' + esc(it[0]) + '</text><rect class="bar" x="230" y="' + y + '" width="' + len.toFixed(1) + '" height="30" rx="6"/><text class="t bt" x="' + (238 + len).toFixed(1) + '" y="' + (y + 16) + '" dominant-baseline="middle">' + esc(it[2]) + "</text>";
    });
    return s + "</svg>";
  },
  matrix() {
    let s = '<svg viewBox="0 0 640 360" role="img" aria-label="5 by 5 risk matrix"><text class="t" x="330" y="352" text-anchor="middle">Severity of harm (1 minor to 5 catastrophic)</text><text class="t" transform="translate(16 170) rotate(-90)" text-anchor="middle">Likelihood (1 rare to 5 almost certain)</text>';
    for (let l = 5; l >= 1; l--) for (let v = 1; v <= 5; v++) {
      const sc = l * v, cls = sc >= 10 ? "hi" : sc >= 5 ? "me" : "lo", x = 70 + (v - 1) * 108, y = 8 + (5 - l) * 64;
      s += '<rect class="cell ' + cls + '" x="' + x + '" y="' + y + '" width="104" height="60" rx="8"/><text class="cs" x="' + (x + 52) + '" y="' + (y + 32) + '" text-anchor="middle" dominant-baseline="middle">' + sc + "</text>";
    }
    return s + "</svg>";
  },
  tri() {
    return '<svg viewBox="0 0 640 330" role="img" aria-label="Fire triangle"><path class="tri" d="M200 290L320 60L440 290z"/><path class="tri2" d="M320 140l50 88h-100z"/><text class="t" x="320" y="38" text-anchor="middle">Heat</text><text class="t" x="170" y="306" text-anchor="middle">Fuel</text><text class="t" x="470" y="306" text-anchor="middle">Oxygen</text><text class="t" x="320" y="215" text-anchor="middle">fire</text><circle class="ring" cx="320" cy="190" r="110" stroke-dasharray="6 6"/><text class="t" x="545" y="120" text-anchor="middle">Fourth side:</text><text class="t" x="545" y="138" text-anchor="middle">chemical chain</text><text class="t" x="545" y="156" text-anchor="middle">reaction (dashed ring)</text><text class="t" x="95" y="120" text-anchor="middle">Remove any one</text><text class="t" x="95" y="138" text-anchor="middle">side and the</text><text class="t" x="95" y="156" text-anchor="middle">fire goes out</text></svg>';
  },
  hull() {
    let s = '<svg viewBox="0 0 640 230" role="img" aria-label="Watertight subdivision"><path class="hullp" d="M20 90H620L590 190H60z"/>'; const xs = [140, 240, 340, 440, 540];
    s += '<rect class="flood" x="62" y="96" width="78" height="88"/>';
    xs.forEach((x, i) => s += '<path class="bulk' + (i === 0 ? " cb" : "") + '" d="M' + x + ' 90V190"/>');
    s += '<text class="t" x="101" y="140" text-anchor="middle">Flooded</text><text class="t" x="190" y="140" text-anchor="middle">Dry</text><text class="t" x="290" y="140" text-anchor="middle">Dry</text><text class="t" x="390" y="140" text-anchor="middle">Dry</text><text class="t" x="490" y="140" text-anchor="middle">Dry</text><text class="t" x="140" y="76" text-anchor="middle">Collision bulkhead</text><text class="t" x="400" y="76" text-anchor="middle">Transverse watertight bulkheads</text><path class="water" d="M0 170q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0"/><text class="t" x="320" y="216" text-anchor="middle">Schematic side view, not to scale</text></svg>';
    return s;
  },
  blasts(d) {
    const n = d.items.length, rh = 46, H = n * rh + 10; let s = '<svg viewBox="0 0 640 ' + H + '" role="img" aria-label="' + esc(d.title) + '">';
    d.items.forEach((it, i) => {
      const y = 6 + i * rh; s += '<text class="t" x="8" y="' + (y + 22) + '">' + esc(it[0]) + "</text>";
      if (it[1] < 0) s += '<rect class="bar" x="330" y="' + (y + 10) + '" width="90" height="22" rx="11"/>';
      else for (let k = 0; k < it[1]; k++) s += '<rect class="bar" x="' + (330 + k * 36) + '" y="' + (y + 10) + '" width="22" height="22" rx="11"/>';
    });
    return s + "</svg>";
  },
  tree(d) {
    const n = d.kids.length, W = 640, bw = 112, g = 10, x0 = (W - (n * bw + (n - 1) * g)) / 2; let s = '<svg viewBox="0 0 640 190" role="img" aria-label="' + esc(d.title) + '"><rect class="box" x="210" y="6" width="220" height="48" rx="10"/>' + dgText(320, 30, d.top, 26, "t") + '<path class="arr" d="M320 54V88"/><path class="arr" d="M' + (x0 + bw / 2) + " 88H" + (x0 + (n - 1) * (bw + g) + bw / 2) + '"/>';
    d.kids.forEach((t, i) => { const x = x0 + i * (bw + g); s += '<path class="arr" d="M' + (x + bw / 2) + ' 88V108"/><rect class="box k' + (i % 5) + '" x="' + x + '" y="108" width="' + bw + '" height="70" rx="10"/>' + dgText(x + bw / 2, 143, t, 13, "t"); });
    return s + "</svg>";
  },
  rings() {
    return '<svg viewBox="0 0 640 330" role="img" aria-label="GMDSS sea areas"><circle class="r4" cx="165" cy="165" r="150"/><circle class="r3" cx="165" cy="165" r="112"/><circle class="r2" cx="165" cy="165" r="74"/><circle class="r1" cx="165" cy="165" r="38"/><path class="coast" d="M130 190h70" stroke-width="6"/><text class="t" x="165" y="164" text-anchor="middle">A1</text><text class="t" x="165" y="124" text-anchor="middle">A2</text><text class="t" x="165" y="86" text-anchor="middle">A3</text><text class="t" x="165" y="48" text-anchor="middle">A4</text><text class="t" x="345" y="60">A1: VHF coast station, DSC on channel 70</text><text class="t" x="345" y="100">A2: MF coast station, DSC on 2187.5 kHz</text><text class="t" x="345" y="140">A3: IMO-recognised satellite coverage</text><text class="t" x="345" y="180">A4: outside A1, A2 and A3</text><text class="t" x="345" y="240">Not to scale. A3 is set by satellite</text><text class="t" x="345" y="258">coverage, not by a distance.</text></svg>';
  },
  will() {
    return '<svg viewBox="0 0 640 300" role="img" aria-label="Williamson turn schematic"><path class="route" d="M30 170H300"/><path class="route2" d="M300 170C400 170 440 110 395 70C350 35 270 90 235 190H30"/><path class="flag" d="M120 170V130L142 138L120 146"/><circle class="pers" cx="120" cy="176" r="5"/><text class="t" x="120" y="204" text-anchor="middle">person fell here</text><text class="t" x="318" y="150">1</text><text class="t" x="425" y="75">2</text><text class="t" x="258" y="120">3</text><text class="t" x="20" y="238">1  Rudder hard over to the side of the person</text><text class="t" x="20" y="258">2  After 60 degrees off the original course, rudder to the other side</text><text class="t" x="20" y="278">3  About 20 degrees before the reciprocal: rudder amidships, steady up</text></svg>';
  },
  clock(d) {
    let s = '<svg viewBox="0 0 640 150" role="img" aria-label="24 hour bar"><text class="t" x="320" y="16" text-anchor="middle">24 hours in a day</text>';
    for (let h = 0; h < 24; h++) s += '<rect class="' + (h < d.rest ? "rest" : "work") + '" x="' + (20 + h * 25.5) + '" y="30" width="23" height="46" rx="3"/>';
    s += '<text class="t" x="' + (20 + d.rest * 25.5 / 2) + '" y="98" text-anchor="middle">' + d.rest + ' h rest (minimum)</text><text class="t" x="' + (20 + d.rest * 25.5 + (24 - d.rest) * 25.5 / 2) + '" y="98" text-anchor="middle">' + (24 - d.rest) + ' h at most not rest</text><text class="t" x="320" y="132" text-anchor="middle">Rest may be split into at most two periods, one of at least 6 hours</text></svg>';
    return s;
  }
};
function deepHTML(u) {
  const d = u.deep; if (!d) return "";
  let h = '<div class="deepbody">' + d.p.map(t => "<p>" + esc(t) + "</p>").join("");
  h += d.dg.map(g => '<figure class="dg"><figcaption>' + esc(g.title) + "</figcaption>" + (DG[g.type] ? DG[g.type](g) : "") + "</figure>").join("") + "</div>";
  return h;
}

// ===== unit cards =====
UNITS.forEach(u => {
  const c = document.createElement("div");
  c.className = "unit"; c.dataset.id = u.id; c.tabIndex = 0; c.setAttribute("role", "button");
  c.innerHTML = '<span class="lamp" aria-hidden="true"></span>' + iconSvg(u.ico) + '<div class="n">UNIT ' + String(u.id).padStart(2, "0") + '</div><h3>' + esc(u.t) + "</h3><p>" + esc(u.brief) + '</p><span class="tick" aria-hidden="true">\u2713</span>';
  const go = () => openUnit(u.id);
  c.addEventListener("click", go);
  c.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  unitsEl.appendChild(c);
});

// ===== Deep dive section on the home page, below the unit cards =====
(function () {
  const box = document.getElementById("deepAll"); if (!box) return;
  box.innerHTML = UNITS.map(u => '<article class="deepunit" id="deep' + u.id + '"><header>' + iconSvg(u.ico) + '<div><div class="n">DEEP DIVE / UNIT ' + String(u.id).padStart(2, "0") + "</div><h3>" + esc(u.t) + "</h3></div></header>" + deepHTML(u) + '<button type="button" class="btn ghost" data-open="' + u.id + '">Open Unit ' + u.id + "</button></article>").join("");
  box.querySelectorAll("[data-open]").forEach(b => b.onclick = () => openUnit(+b.dataset.open));
})();

// ===== unit view =====
function openUnit(id) {
  const u = UNITS.find(x => x.id === id);
  if (!u) return;
  let h = '<div class="ucard"><div class="dhead">' + iconSvg(u.ico, "big") + '<div><div class="n">UNIT ' + String(u.id).padStart(2, "0") + ' OF ' + UNITS.length + '</div><h3 class="gsplit">' + esc(u.t) + "</h3></div></div>";
  h += '<p class="lead">' + esc(u.def) + "</p>";
  h += '<div class="explain"><strong>Explanation</strong><p>' + esc(u.explain) + "</p></div>";
  if (u.images && u.images.length) {
    h += '<div class="figs">' + u.images.map(im => '<figure data-f="' + im.f + '" tabindex="0"><img src="' + IMG_DIR + im.f + '.png" alt="' + esc(im.cap) + '" loading="lazy"><figcaption>' + esc(im.cap) + "</figcaption></figure>").join("") + "</div>";
  }
  u.sections.forEach(s => {
    h += '<h4>' + esc(s.h) + "</h4><ul>" + s.items.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>";
  });
  h += '<h4>Common mistakes</h4><ul class="mist">' + u.mistakes.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>";
  h += '<h4>Sources</h4><ul class="srcs">' + u.src.map(s => '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + "</a></li>").join("") + "</ul></div>";
  h += '<section class="deepout"><div class="deephead"><span class="stripe" aria-hidden="true"></span><h4>Deep dive: more on this unit</h4><span class="stripe" aria-hidden="true"></span></div>' + deepHTML(u) + "</section>";
  h += '<div class="dfoot"><button type="button" class="btn ghost" id="bBack">Back to units</button>' +
    (u.id > 1 ? '<button type="button" class="btn ghost" id="bPrev">\u2190 Unit ' + (u.id - 1) + "</button>" : "") +
    (u.id < UNITS.length ? '<button type="button" class="btn ghost" id="bNext">Unit ' + (u.id + 1) + " \u2192</button>" : "") +
    '<label class="chk"><input type="checkbox" id="bDone"' + (prog[u.id] ? " checked" : "") + "> Mark unit as completed</label></div>";
  detailEl.innerHTML = h;
  glowSplit(detailEl);
  document.getElementById("bBack").onclick = closeUnit;
  const p = document.getElementById("bPrev"), n = document.getElementById("bNext");
  if (p) p.onclick = () => openUnit(u.id - 1);
  if (n) n.onclick = () => openUnit(u.id + 1);
  document.getElementById("bDone").onchange = e => { prog[u.id] = e.target.checked; progSave(); progRender(); };
  detailEl.querySelectorAll("figure[data-f]").forEach(f => {
    const open = () => openFigure(f.dataset.f);
    f.addEventListener("click", open);
    f.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
  });
  document.getElementById("catalogue").hidden = true;
  document.getElementById("heroBg").hidden = true;
  detailEl.hidden = false;
  window.scrollTo(0, 0);
}
function closeUnit() {
  detailEl.hidden = true;
  document.getElementById("catalogue").hidden = false;
  document.getElementById("heroBg").hidden = false;
  window.scrollTo(0, 0);
}
function findFigure(file) {
  for (const u of UNITS) for (const im of (u.images || [])) if (im.f === file) return im;
  return null;
}
function openFigure(file) {
  const im = findFigure(file);
  if (!im) return;
  figurePanel.innerHTML = '<div class="fbox"><button type="button" class="fclose" aria-label="Close">\u00d7</button><img src="' + IMG_DIR + file + '.png" alt="' + esc(im.cap) + '"><div class="fcap"><strong>' + esc(im.cap) + "</strong><p>" + esc(im.d) + '</p><code>' + esc(file) + ".png</code></div></div>";
  figurePanel.hidden = false; document.body.style.overflow = "hidden";
  figurePanel.querySelector(".fclose").onclick = closeFigure;
}
function closeFigure() { figurePanel.hidden = true; document.body.style.overflow = ""; }
figurePanel.addEventListener("click", e => { if (e.target === figurePanel) closeFigure(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeFigure(); });

// ===== hero image =====
(function () { const h = document.getElementById("heroImg"); if (h) h.src = HERO_IMAGE; })();


// =====================================================================
// EXAM: 20 questions, pass mark 70% (14 of 20)
// =====================================================================

const QUIZ_PASS = 0.70;
/* mcq: o = options, a = correct index. tf: a = true/false. num: a = number, tol = relative tolerance. why = reason shown in the correction. */
const QUIZ = [
  { t: "mcq", q: "Which State has the primary responsibility for the standards of a ship?", o: ["The port State", "The flag State", "The coastal State", "The State of the cargo owner"], a: 1, why: "IMO says the primary responsibility for ships' standards rests with the flag State. Port State control is a safety net that catches substandard ships." },
  { t: "mcq", q: "Which convention sets standards for training, certification and watchkeeping of seafarers?", o: ["SOLAS", "MARPOL", "STCW", "COLREG"], a: 2, why: "STCW means Standards of Training, Certification and Watchkeeping. SOLAS is safety of life at sea, MARPOL is pollution and COLREG is collision prevention." },
  { t: "num", q: "How many elements does the ISM Code have?", a: 13, tol: 0.001, why: "The ISM Code lists 13 elements, from 1 General to 13 Certification, verification and control." },
  { t: "tf", q: "The ISM Code became mandatory on 1 July 1998 through SOLAS chapter IX.", a: true, why: "IMO states that the Code was adopted in 1993 as resolution A.741(18) and made mandatory on 1 July 1998 by the 1994 amendments that added chapter IX to SOLAS." },
  { t: "num", q: "A hazard has a likelihood score of 4 and a severity score of 5. Using risk = likelihood x severity, what is the risk score?", a: 20, tol: 0.001, why: "Risk = likelihood x severity = 4 x 5 = 20, which is a high risk in a 5 x 5 matrix." },
  { t: "mcq", q: "In the hierarchy of controls, which control is the most effective?", o: ["Personal protective equipment", "Administrative controls", "Elimination", "Warning signs"], a: 2, why: "NIOSH lists elimination first, then substitution, engineering controls, administrative controls and PPE last." },
  { t: "mcq", q: "What is the general emergency alarm signal?", o: ["One long blast", "Three short blasts", "Seven or more short blasts followed by one long blast", "Five short blasts"], a: 2, why: "The LSA Code 7.2.1.1 says the general emergency alarm signal consists of seven or more short blasts followed by one long blast." },
  { t: "num", q: "A ship has a crew of 40. Abandon ship and fire drills must be held within 24 hours of leaving port if more than 25% of the crew did not take part in the previous month. What is the smallest number of crew who did not take part that triggers this?", a: 11, tol: 0.001, why: "25% of 40 = 10. The rule says more than 25%, so 11 or more crew members trigger it." },
  { t: "mcq", q: "How often must each lifeboat be launched and manoeuvred in the water during an abandon ship drill (normal case)?", o: ["Every week", "Every month", "At least every three months", "Once a year"], a: 2, why: "SOLAS III/19.3.4.3 says each lifeboat is launched and manoeuvred in the water by its assigned operating crew at least once every three months during an abandon ship drill." },
  { t: "mcq", q: "What is the fourth side of the fire tetrahedron, added to heat, fuel and oxygen?", o: ["Water", "Chemical chain reaction", "Wind", "Smoke"], a: 1, why: "The tetrahedron adds the chemical chain reaction. Inhibiting a fire means breaking this chain." },
  { t: "tf", q: "If a person is thirsty in a liferaft and fresh water is limited, drinking small amounts of seawater is a good way to stay hydrated.", a: false, why: "Seawater increases dehydration and can make you seriously ill. Only fresh water from emergency supplies or collected rainwater should be drunk." },
  { t: "tf", q: "Watertight bulkheads still limit flooding if the watertight doors in them are left open.", a: false, why: "Subdivision only works when watertight doors, hatches and valves are closed when required. An open door lets water spread to the next compartment." },
  { t: "mcq", q: "Under COLREG Rule 34, what do two short blasts mean?", o: ["I am altering my course to starboard", "I am altering my course to port", "I am operating astern propulsion", "I am in danger"], a: 1, why: "Rule 34: one short blast means starboard, two short blasts mean port, three short blasts mean astern propulsion." },
  { t: "mcq", q: "Which list gives the four stages of passage planning in IMO resolution A.893(21)?", o: ["Appraisal, planning, execution, monitoring", "Design, build, test, deliver", "Alarm, muster, launch, rescue", "Report, analyse, act, close"], a: 0, why: "A.893(21) describes appraisal (gathering information), planning, execution and monitoring." },
  { t: "num", q: "In a Williamson turn, after how many degrees of deviation from the original course is the rudder shifted full over to the opposite side?", a: 60, tol: 0.001, why: "The turn starts with the rudder full over to the side of the person. After deviating 60 degrees the rudder is shifted to the other side, and about 20 degrees before the reciprocal course it is put amidships." },
  { t: "mcq", q: "Which GMDSS sea area is outside the coverage of A1, A2 and A3?", o: ["A1", "A2", "A3", "A4"], a: 3, why: "A1 is VHF coverage, A2 is MF coverage, A3 is satellite coverage, and A4 is everything outside them." },
  { t: "mcq", q: "From what size must a ship that is not an oil tanker carry a shipboard oil pollution emergency plan (SOPEP)?", o: ["150 gross tonnage", "400 gross tonnage", "5,000 gross tonnage", "Every ship, whatever its size"], a: 1, why: "MARPOL Annex I regulation 37: oil tankers of 150 GT and above, and every other ship of 400 GT and above." },
  { t: "mcq", q: "IMO resolution A.1050(27) lists entry readings for an enclosed space. What oxygen reading is given?", o: ["10% by volume", "15% by volume", "21% by volume", "35% by volume"], a: 2, why: "A.1050(27) paragraph 7.2 lists 21% oxygen by volume (national requirements may set the safe range), at most 1% of the lower flammable limit and at most 50% of the occupational exposure limit." },
  { t: "num", q: "STCW requires at least 77 hours of rest in any 7-day period. What is the maximum number of hours that are not rest in those 7 days?", a: 91, tol: 0.001, why: "7 x 24 = 168 hours in a week. 168 - 77 = 91 hours." },
  { t: "mcq", q: "Under the Casualty Investigation Code, an investigation is mandatory for:", o: ["Every near miss", "Every very serious marine casualty", "Only collisions", "Only pollution events"], a: 1, why: "The Code requires a marine safety investigation into every very serious marine casualty. Other casualties and incidents are covered by a recommendation." }
];



const quizBox = document.getElementById("quizBox");
document.getElementById("startQuiz").addEventListener("click", () => { quizBox.hidden = false; renderQuiz(); quizBox.scrollIntoView({ behavior: "smooth" }); });
function renderQuiz() {
  const typeNames = { mcq: "multiple choice", tf: "true / false", num: "calculation" };
  let html = '<p class="note">' + QUIZ.length + " questions. Pass mark " + Math.round(QUIZ_PASS * 100) + "% (" + Math.round(QUIZ.length * QUIZ_PASS) + " correct). Calculation answers can be entered as decimals.</p>";
  QUIZ.forEach((q, i) => {
    html += '<div class="quiz-q"><div class="q-head">' + (i + 1) + ". " + esc(q.q) + ' <span class="q-type">' + typeNames[q.t] + "</span></div>";
    if (q.t === "mcq") html += q.o.map((o, j) => '<label class="opt"><input type="radio" name="q' + i + '" value="' + j + '"> ' + esc(o) + "</label>").join("");
    else if (q.t === "tf") html += '<label class="opt"><input type="radio" name="q' + i + '" value="1"> True</label><label class="opt"><input type="radio" name="q' + i + '" value="0"> False</label>';
    else html += '<input type="number" step="any" data-i="' + i + '" placeholder="Your result">';
    html += "</div>";
  });
  html += '<button class="btn" type="button" id="submitQuiz">Submit</button><div id="quizScore"></div>';
  quizBox.innerHTML = html;
  document.getElementById("submitQuiz").addEventListener("click", gradeQuiz);
}
function gradeQuiz() {
  let scored = 0; const res = [];
  QUIZ.forEach((q, i) => {
    let ok = false, given = "";
    if (q.t === "mcq" || q.t === "tf") {
      const sel = quizBox.querySelector('input[name="q' + i + '"]:checked');
      if (sel) { ok = q.t === "mcq" ? +sel.value === q.a : (+sel.value === 1) === q.a; given = q.t === "mcq" ? q.o[+sel.value] : (+sel.value === 1 ? "True" : "False"); }
    } else {
      const v = parseFloat(quizBox.querySelector('input[data-i="' + i + '"]').value);
      if (!isNaN(v)) { ok = Math.abs(v - q.a) <= Math.abs(q.a) * (q.tol || 0.01); given = String(v); }
    }
    if (ok) scored++;
    res.push({ ok, given });
  });
  const total = QUIZ.length, pct = scored / total, pass = scored >= Math.round(total * QUIZ_PASS);
  let corr = '<div class="quiz-correction"><h4>Correction: every question, and why</h4>';
  QUIZ.forEach((q, i) => {
    const truth = q.t === "mcq" ? q.o[q.a] : q.t === "tf" ? (q.a ? "True" : "False") : q.a;
    corr += '<div class="q-result ' + (res[i].ok ? "ok" : "bad") + '"><div class="q-result-head"><strong>Q' + (i + 1) + ": " + (res[i].ok ? "correct" : "incorrect") + "</strong><span class=\"q-answer\">" +
      (res[i].given ? "your answer: " + esc(res[i].given) : "no answer given") + (res[i].ok ? "" : " | correct answer: " + esc(String(truth))) + '</span></div><p class="q-why">' + esc(q.why) + "</p></div>";
  });
  corr += "</div>";
  const box = document.getElementById("quizScore");
  box.innerHTML = '<div class="quiz-score ' + (pass ? "pass" : "fail") + '">Score: ' + scored + " / " + total + " (" + Math.round(pct * 100) + "%): " +
    (pass ? "pass \u2713 (pass mark 70%)" : "not yet. The pass mark is 70%. Review the corrections below and try again.") + "</div>" + corr;
  box.scrollIntoView({ behavior: "smooth" });
}



// =====================================================================
// MARINA: the card assistant. Understands and answers in any language.
// =====================================================================
const MARINA_CREATOR = "This website was made by Eng. Zeinab Mohamed, Software Engineering & Social Work (future job title: Social Specialist).";
const MARINA_STOP = new Set(("the a an and or of to in on for with about what how why does do is are was were can could you me my i we it its this that these those explain tell show give find please from at by as be been being there their then than into over under more most less least which who whom whose when where").split(" "));
function marinaTokens(text) { return String(text || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(w => w.length > 2 && !MARINA_STOP.has(w)); }
function marinaNorm(s) {
  return String(s || "").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, "").replace(/[\u0625\u0623\u0622]/g, "\u0627").replace(/\u0629/g, "\u0647").replace(/\u0649/g, "\u064a").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064a");
}


const MARINA_FAQ = [
  { k: "solas safety life sea convention 1974", a: "SOLAS is the International Convention for the Safety of Life at Sea, 1974, adopted on 1 November 1974 and in force since 25 May 1980. It covers construction, subdivision and stability, fire protection, life-saving appliances, radio, safety of navigation, carriage of cargoes and dangerous goods, safety management (ISM, chapter IX) and security." },
  { k: "marpol pollution annex annexes", a: "MARPOL is the main convention on prevention of pollution from ships. It has six Annexes: I oil, II noxious liquid substances in bulk, III harmful substances in packaged form, IV sewage, V garbage, VI air pollution. The combined 1973/78 instrument entered into force on 2 October 1983." },
  { k: "stcw training certification watchkeeping seafarers", a: "STCW means Standards of Training, Certification and Watchkeeping for Seafarers. It was adopted in 1978 and entered into force on 28 April 1984. The STCW Code has Part A (mandatory) and Part B (guidance)." },
  { k: "colreg colregs collision regulations rules", a: "The COLREGs (1972) have 41 rules in Parts A to F, in force since 15 July 1977. Key rules: 5 lookout, 6 safe speed, 7 risk of collision, 8 action to avoid collision, 13 overtaking, 14 head-on, 15 crossing, 19 restricted visibility, 34 sound signals." },
  { k: "ism code safety management system sms", a: "The ISM Code is the international standard for the safe management and operation of ships and for pollution prevention. Adopted in 1993 (A.741(18)), mandatory since 1 July 1998 through SOLAS chapter IX. It has 13 elements and requires a safety management system run by the company." },
  { k: "dpa designated person ashore", a: "The Designated Person (also called the DPA) is the link between the ship and the highest level of management ashore, under ISM element 4. The company must make sure that the person has direct access to the highest level of management." },
  { k: "doc smc certificate compliance document", a: "Under the ISM Code the company receives a Document of Compliance (DOC) and each ship receives a Safety Management Certificate (SMC) after audits." },
  { k: "risk matrix likelihood severity score assessment", a: "Risk = likelihood x severity. With 1 to 5 scales the score runs from 1 to 25, for example 4 x 5 = 20, a high risk. The bands (such as low, medium, high) are set by each company. Choose controls from the top of the hierarchy first." },
  { k: "hierarchy controls elimination substitution engineering administrative ppe", a: "The hierarchy of controls (NIOSH) from most to least effective: elimination, substitution, engineering controls, administrative controls and personal protective equipment (PPE)." },
  { k: "psc port state control inspection", a: "Port State control is the inspection of foreign ships in national ports to check that the ship, equipment and crew meet international rules. IMO calls it a safety net behind the flag State. IMO lists nine regional agreements (MoUs), and the US Coast Guard runs a tenth regime." },
  { k: "flag state responsibility", a: "The flag State, the country whose flag the ship flies, has the primary responsibility for the ship's standards. It surveys and certifies the ship and investigates casualties to its ships." },
  { k: "epirb beacon distress position", a: "An EPIRB is an emergency position-indicating radio beacon. When activated it sends a distress alert with the ship's position to search and rescue authorities." },
  { k: "sart radar transponder", a: "A radar SART (search and rescue transponder) responds to a rescuer's radar and shows up on the radar screen, so rescuers can find the survival craft. It is different from an EPIRB, which sends a radio alert." },
  { k: "lifeboat liferaft lifejacket lsa life-saving appliances immersion suit", a: "Life-saving appliances are covered by SOLAS chapter III: lifeboats, liferafts, rescue boats, lifejackets, immersion suits (which reduce heat loss in cold water), lifebuoys and signalling equipment. Each lifeboat must be launched and manoeuvred in the water at least every three months during an abandon ship drill." },
  { k: "general alarm signal muster blasts", a: "The general emergency alarm is seven or more short blasts followed by one long blast on the whistle or siren, and also on an electric bell or similar system. When you hear it, go to your muster station with a lifejacket." },
  { k: "drill drills monthly frequency", a: "SOLAS III/19: every crew member takes part in at least one abandon ship drill and one fire drill every month. Enclosed space entry and rescue drills are held at least every two months for crew with those duties. Each lifeboat is launched in the water at least every three months." },
  { k: "fire triangle tetrahedron heat fuel oxygen chain reaction", a: "The fire triangle is heat, fuel and oxygen. The fire tetrahedron adds the chemical chain reaction. Cooling removes heat, smothering removes oxygen, starving removes fuel, and inhibiting breaks the chain reaction." },
  { k: "fire fighting extinguisher sprinkler co2 foam fire main", a: "Ship fire protection includes the fire main with pumps and hydrants, detection and alarm, fixed systems (sprinklers, foam, CO2 where required), portable extinguishers and fire-resistant divisions. SOLAS chapter II-2 covers prevention, detection, containment, extinguishing and escape." },
  { k: "watertight bulkhead subdivision collision flooding stability door", a: "Watertight subdivision divides the hull into compartments by transverse bulkheads, with a collision bulkhead near the bow, so that flooding stays in a few compartments. It only works if watertight doors and openings are closed when required (SOLAS chapter II-1)." },
  { k: "damage control flooding patch pump", a: "Damage control after flooding: raise the alarm, close watertight doors and hatches, locate and assess the damage, stop or reduce the inflow, pump and monitor stability and trim, then report to the master, company and authorities and ask for help if needed." },
  { k: "passage planning voyage appraisal planning execution monitoring", a: "IMO resolution A.893(21) describes passage planning in four stages: appraisal (gather information), planning (detailed plan berth to berth), execution, and monitoring of progress against the plan." },
  { k: "sound signals blast whistle rule 34", a: "COLREG Rule 34: one short blast means I am altering my course to starboard, two short blasts mean port, three short blasts mean I am operating astern propulsion. At least five short and rapid blasts mean I doubt your intentions or actions." },
  { k: "williamson turn man overboard rescue", a: "Williamson turn for a person overboard: rudder full over to the side of the person; after deviating 60 degrees from the original course shift the rudder full over to the other side; about 20 degrees before the reciprocal course put the rudder amidships and steady up; stop the engines with the person well forward of the propellers." },
  { k: "gmdss sea areas a1 a2 a3 a4 radio distress", a: "GMDSS sea areas: A1 is within VHF coast station coverage with DSC on channel 70. A2 is outside A1 within MF coverage with DSC on 2187.5 kHz. A3 is outside A1 and A2 within recognised mobile satellite coverage. A4 is everything outside A1, A2 and A3." },
  { k: "sar search rescue iamsar convention rcc", a: "The SAR Convention (1979) makes coastal States provide search and rescue services, with rescue coordination centres. IMO divided the oceans into 13 SAR areas. The IAMSAR Manual, published jointly by IMO and ICAO, has three volumes: Organization and Management, Mission Coordination and Mobile Facilities." },
  { k: "sopep smpep oil pollution emergency plan", a: "A SOPEP is a shipboard oil pollution emergency plan, required by MARPOL Annex I regulation 37 for oil tankers of 150 gross tonnage and above and other ships of 400 gross tonnage and above. It contains the reporting procedure, the list of contacts, the actions to control the discharge and the coordination point with authorities." },
  { k: "enclosed space entry oxygen atmosphere a1050 confined", a: "IMO resolution A.1050(27) on enclosed spaces: assume the atmosphere is unsafe, make a risk assessment, ventilate and test, and use an entry permit issued by the master or the nominated responsible person. Entry readings listed: 21% oxygen by volume, at most 1% of LFL, at most 50% of the exposure limit for toxic gases." },
  { k: "permit work hot welding", a: "A permit to work is a written authority for dangerous jobs such as hot work, enclosed space entry and work aloft. Identify the hazards, assess the risk, issue the permit, put precautions in place (isolation, ventilation, testing), supervise the work and close the permit." },
  { k: "rest hours fatigue 77 10 stcw watch", a: "STCW A-VIII/1 minimum rest: at least 10 hours in any 24-hour period and 77 hours in any 7-day period. Rest can be in no more than two periods, one at least 6 hours, and the interval between rest periods must not exceed 14 hours." },
  { k: "crisis management leadership teamwork stress communication", a: "Crisis management on board uses a loop: assess the situation, decide, communicate clearly, act and review. It needs leadership, teamwork, situational awareness and stress support." },
  { k: "near miss incident casualty investigation report root", a: "A marine casualty is an event with specified harm such as death, serious injury, loss of a ship or material damage. A marine incident is an event that endangered or could endanger the ship, its occupants or the environment. A safety investigation is mandatory for every very serious marine casualty. Report near misses too, to find root causes and improve." },
  { k: "abandon survival seawater raft", a: "In survival, stay with the liferaft or lifeboat, protect against cold and exposure, signal for help, do not drink seawater (it increases dehydration), ration water and food, keep morale up and keep watches." },
  { k: "exam pass mark questions quiz score passing", a: "The final exam has 20 questions on all 14 units. The pass mark is 70%, which is 14 correct answers out of 20. After you submit, every question is corrected and explained." },
  { k: "deep dive diagram diagrams drawn geometric", a: "Below each unit's cards there is a Deep dive block with extra explanation and diagrams drawn in code. It adds to the card text and does not repeat it." }
];
const MARINA_AR = [
  [/سلامه|امان|سلامة/, "safety"],
  [/حريق|حرائق|نار|اطفاء|إطفاء/, "fire fighting extinguisher"],
  [/انقاذ|إنقاذ|نجاه|نجاة/, "rescue survival sar"],
  [/غرق|اغراق|تسرب مياه|مياه/, "flooding watertight damage control"],
  [/طوارئ|طواري|طارئ/, "emergency drill general alarm muster"],
  [/تلوث|تسرب زيت|نفط|زيت/, "pollution marpol sopep"],
  [/مخاطر|خطر|تقييم المخاطر/, "risk matrix likelihood severity"],
  [/ارهاق|إرهاق|تعب|ساعات الراحه|راحه/, "rest hours fatigue"],
  [/عوامه|سترة نجاة|سترة|قارب نجاة|قوارب/, "lifeboat liferaft lifejacket lsa"],
  [/حادث|حوادث|تحقيق/, "incident casualty investigation near miss"],
  [/ملاحه|ملاحة|جسر/, "passage planning sound signals colreg"],
  [/اتصالات|استغاثه|استغاثة/, "gmdss sea areas distress"],
  [/تصريح عمل|فضاء مغلق|حيز مغلق/, "permit work enclosed space"],
  [/اتفاقيه|اتفاقية/, "solas marpol stcw convention"]
];
const MARINA_FR = [
  [/\b(7ari2|7ar2|ha2ee2|hari2|nar)\b/, "fire fighting extinguisher"],
  [/\b(ensa2|enqaz|ens2a2|inqaz)\b/, "rescue survival sar"],
  [/\b(taware2|tawari2|tawar2|emergency)\b/, "emergency drill general alarm muster"],
  [/\b(talawos|talawoth|talwith|pollution)\b/, "pollution marpol sopep"],
  [/\b(khatar|khatr|mokhatr|risk)\b/, "risk matrix likelihood severity"],
  [/\b(salama|amaan|safety)\b/, "safety"],
  [/\b(ghare2|ghar2|ghar2an)\b/, "flooding watertight damage control"],
  [/\b(ta3ab|ta3ban|rahah)\b/, "rest hours fatigue"]
];



function marinaBoost(q) {
  const n = marinaNorm(q), s = String(q).toLowerCase(), out = [];
  MARINA_AR.forEach(([re, en]) => { if (re.test(n)) out.push(en); });
  MARINA_FR.forEach(([re, en]) => { if (re.test(s)) out.push(en); });
  return out.join(" ");
}
function marinaHasArabic(q) { return /[\u0600-\u06FF]/.test(q); }

function marinaScore(tokens, item) {
  const hay = " " + item.text.toLowerCase() + " ", label = " " + item.label.toLowerCase() + " ";
  let score = 0;
  tokens.forEach(t => { if (label.includes(t)) score += 4; const hits = hay.split(t).length - 1; if (hits) score += Math.min(3, hits); });
  return score;
}
function marinaFaqRank(tokens) {
  return MARINA_FAQ.map(f => {
    const kw = f.k.split(" "); let score = 0;
    tokens.forEach(t => { if (kw.includes(t)) score += 2; else if (kw.some(w => t.length > 3 && w.length > 3 && (w.startsWith(t) || t.startsWith(w)))) score += 0.5; });
    return { f, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
}

const MARINA_INDEX = (() => {
  const items = [];
  UNITS.forEach(u => {
    const secText = u.sections.map(s => s.h + " " + s.items.join(" ")).join(" ");
    items.push({ kind: "unit", label: "Unit " + u.id + ": " + u.t, text: u.t + " " + u.t + " " + u.brief + " " + u.def + " " + u.explain + " " + (u.deep?u.deep.p.join(" "):"") + " " + secText + " " + u.mistakes.join(" "), answer: u.def + " " + u.explain, action: "unit", unit: u.id });
    u.sections.forEach(s => items.push({ kind: "section", label: "Unit " + u.id + ", " + s.h, text: s.h + " " + s.h + " " + s.items.join(" "), answer: s.h + ". " + s.items.join(" "), action: "unit", unit: u.id }));
    (u.images || []).forEach(im => items.push({ kind: "figure", label: "Figure: " + im.cap, text: im.cap + " " + im.d, answer: im.d, action: "figure", file: im.f }));
    u.src.forEach(r => items.push({ kind: "source", label: r[0], text: r[0] + " unit " + u.id + " " + u.t, answer: r[0] + ". Listed as a source for Unit " + u.id + " (" + u.t + ").", action: "link", href: r[1] }));
  });
  return items;
})();
function marinaSmallEn(q) {
  const s = q.toLowerCase(), n = marinaNorm(q);
  const enMade = /(who|which).*(made|built|created|designed|developed|programmed|owns?|behind|founder).*(site|website|web|card|page|platform|mariterra|you)|(creator|developer|founder|author|your maker|website owner|site owner)|(made|built|created|designed|developed) (by|this)/.test(s);
  const arMade = /(ميين|مين|من|منو).*(عمل|صنع|بني|برمج|صمم|انشا|طور|اسس|صاحب).*(موقع|ويب|سايت|صفحه|كارت|بطاقه|منصه)|صاحب (الموقع|الويب|السايت|المنصه|الكارت)|(مطور|مبرمج|مصمم|مؤسس|منشئ|منشي) (الموقع|السايت|الويب|المنصه|الكارت)/.test(n);
  const frMade = /(meen|min|men|mn).*(3amal|3aml|3mal|amal|sana3|sama2|samam|bana|barmag|7ata|ensha2).*(site|website|web|mawqe3|mawqa3|card|platform)|(sa7eb|saheb|sahib).*(el |al )?(site|website|mawqe3|mawqa3|platform)/.test(s);
  if (enMade || arMade || frMade) return { text: MARINA_CREATOR, links: [] };
  if (/(who are you|what are you|your name)/.test(s) || /(انتي|انت|حضرتك) (مين|ايه)|مين (انتي|انت)|ايه اسمك|اسمك ايه/.test(n) || /\b(enti meen|enta meen|meen enti|meen enta|esmek eh|esmek ay)\b/.test(s))
    return { text: "I am Marina, the assistant for Card 20. I can help with any topic in maritime safety and emergency management: the IMO framework, the ISM Code, risk assessment, life-saving appliances, fire, flooding and damage control, navigation, drills, abandon ship, search and rescue and GMDSS, pollution response, permits to work and enclosed spaces, STCW and rest hours, and incident investigation. Write to me in any language and I will answer in the same language.", links: [] };
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening)|salam|salaam|ahlan|ahlen|marhaba|peace|ezayak|ezzayak|izayak|sabah el|3amel eh|a3mel eh|how are you)\b/.test(s) || /^(مرحبا|اهلا|اهلين|السلام|سلام|هاي|هلا|صباح|مساء|ازيك|ازيكم|عامل ايه|اخبارك|كيفك|كيف حالك)/.test(n))
    return { text: "Hello. I am Marina. Ask me anything about maritime safety and emergency management. You can write in any language and I will answer in the same language.", links: [] };
  if (/^(thanks|thank you|thx|great|ok|okay|cool|shokran|shukran)\b/.test(s) || /^(شكرا|تسلم|متشكر|ميرسي|مرسي|جميل|تمام|حلو|ماشي|اوكي)/.test(n))
    return { text: "You are welcome. Ask me anything else you want to know.", links: [] };
  if (/(help|what can you do|how do you work)/.test(s) || /ساعد|مساعده|بتعمل ايه|تقدر تعمل ايه/.test(n))
    return { text: "I can explain any unit, figure or source in this card, and answer questions on maritime safety and emergency management, for example SOLAS, MARPOL, STCW, the ISM Code, risk matrices, life-saving appliances, fire fighting, damage control, COLREG signals, the Williamson turn, GMDSS, SOPEP, enclosed spaces and rest hours. Ask in any language.", links: [] };
  return null;
}
function linkOf(r) { return { label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, href: r.item.href }; }
/* Local answering works on English text (Arabic and Franco are also understood directly). */
function localAnswer(question) {
  const small = marinaSmallEn(question);
  if (small) return small;
  const arabic = marinaHasArabic(question);
  const qTokens = [...new Set(marinaTokens(question + " " + marinaBoost(question)))];
  if (!qTokens.length) return { text: "Ask me about maritime safety. For example: what is the general emergency alarm, what are the GMDSS sea areas, or how many rest hours does STCW require.", links: [] };
  const faq = marinaFaqRank(qTokens);
  const ranked = MARINA_INDEX.map(item => ({ item, score: marinaScore(qTokens, item) })).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
  if (faq.length) return { text: faq[0].f.a, links: ranked.slice(0, 3).map(linkOf) };
  const whole = ranked.length && qTokens.some(t => new RegExp("\\b" + t + "\\b", "i").test(ranked[0].item.text));
  if (!ranked.length || !whole) {
    return { text: "I could not match that to a topic yet. I can help with maritime safety and emergency management. Try rewording it with a topic word, for example SOLAS, ISM, risk, lifeboat, fire, flooding, alarm, GMDSS, SOPEP, enclosed space or rest hours. These units may help:", links: [1, 2, 5, 8, 10].map(n => UNITS.find(u => u.id === n)).map(u => ({ label: "Unit " + u.id + ": " + u.t, action: "unit", unit: u.id })) };
  }
  const top = ranked[0].item;
  let text = top.answer;
  if (top.kind === "unit") text += "\n\nOpen the unit to see its explanation, sections, figures, common mistakes and sources.";
  if (top.kind === "figure") text += "\n\nOpen the figure to see it in full.";
  return { text, links: ranked.slice(1).map(linkOf) };
}

/* ---- any-language layer: translate the question to English, answer locally, translate the answer back ---- */
const FRANCO_WORDS = /\b(ezay|ezayak|ya|3ayez|3ayz|3ayza|ana|enta|enti|mesh|fe|fi|el|ana|eh|ay|leh|lesa|keda|da|di|dah|dee|msh|bta3|bet3|7aga|haga|momken|law|samaht|shokran|ahlan|izay|ezzay|aih|eih|ya3ny|ya3ni)\b/i;
const EN_WORDS = /\b(the|what|how|why|is|are|does|do|can|port|ship|safety|which|who|when|where|explain|tell|me|about|of|and|in|for)\b/gi;
function marinaIsFranco(q) {
  if (/[^\u0000-\u024F]/.test(q)) return false;
  const en = (q.match(EN_WORDS) || []).length;
  return /[2-9]/.test(q.replace(/\d{2,}/g, "")) && /[a-z][2-9]|[2-9][a-z]/i.test(q) || (FRANCO_WORDS.test(q) && en < 2);
}
function marinaLooksEnglish(q) { return !/[^\u0000-\u024F]/.test(q) && (q.match(EN_WORDS) || []).length >= 1 && !marinaIsFranco(q); }
function withTimeout(url, ms) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), ms);
  return fetch(url, { signal: ctl.signal }).finally(() => clearTimeout(t));
}
function chunkText(text, max) {
  const parts = text.split(/(?<=[.!?\n])\s+/), out = []; let cur = "";
  parts.forEach(p => { if ((cur + " " + p).trim().length > max && cur) { out.push(cur.trim()); cur = p; } else cur = (cur + " " + p).trim(); });
  if (cur) out.push(cur);
  return out.flatMap(c => { const a = []; for (let i = 0; i < c.length; i += max) a.push(c.slice(i, i + max)); return a; });
}
/* Returns { text, lang } where lang is the detected source language. */
async function translateChunk(text, from, to) {
  try {
    const r = await withTimeout("https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=" + encodeURIComponent(from) + "&tl=" + encodeURIComponent(to) + "&q=" + encodeURIComponent(text), 7000);
    if (r.ok) { const j = await r.json(); return { text: j[0].map(x => x[0]).join(""), lang: j[2] || from }; }
  } catch (e) { /* fall through to the second service */ }
  const pair = (from === "auto" ? "Autodetect" : from) + "|" + to;
  const r2 = await withTimeout("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=" + encodeURIComponent(pair), 7000);
  const j2 = await r2.json();
  if (!j2 || !j2.responseData || !j2.responseData.translatedText) throw new Error("translate failed");
  return { text: j2.responseData.translatedText, lang: from === "auto" ? (j2.responseData.detectedLanguage || "") : from };
}
async function translateText(text, from, to) {
  const chunks = chunkText(text, 450), out = []; let lang = from;
  for (const c of chunks) { const r = await translateChunk(c, from, to); out.push(r.text); if (r.lang && from === "auto") lang = r.lang; }
  return { text: out.join(" "), lang };
}
const MARINA = {
  name: "Marina",
  async ask(question) {
    /* Plug-in point for a real model: send the question to your own backend and return { text, links }.
       Never place an API key in this file. This version answers from the card's own content and uses
       free online translation services to answer in the visitor's language (needs internet). */
    const q = question.trim();
    const arabic = marinaHasArabic(q), franco = marinaIsFranco(q);
    if (marinaLooksEnglish(q)) return localAnswer(q);
    if (franco) { // Franco (Arabic in Latin letters): understood directly, answered in Arabic script
      const res = localAnswer(q);
      try { const t = await translateText(res.text, "en", "ar"); return { text: t.text, links: res.links }; }
      catch (e) { return { text: res.text + "\n\n(Translation is not available now, so I answered in English.)", links: res.links }; }
    }
    if (arabic) { // Arabic script: handled with the Arabic keyword map, answered in Arabic
      const res = localAnswer(q);
      try { const t = await translateText(res.text, "en", "ar"); return { text: t.text, links: res.links }; }
      catch (e) { return { text: res.text + "\n\n(Translation is not available now, so I answered in English.)", links: res.links }; }
    }
    try { // any other language
      const toEn = await translateText(q, "auto", "en");
      const lang = toEn.lang || "auto";
      const res = localAnswer(toEn.text);
      if (lang === "en") return res;
      const back = await translateText(res.text, "en", lang === "auto" ? "en" : lang);
      return { text: back.text, links: res.links };
    } catch (e) {
      return { text: "I could not translate your message just now (it needs an internet connection). Please try again, or ask in English, Arabic or Franco. I can answer in English meanwhile.", links: [] };
    }
  }
};
(function initMarina() {
  const btn = document.getElementById("marinaBtn"), panel = document.getElementById("marinaPanel"), log = document.getElementById("marinaLog"),
    form = document.getElementById("marinaForm"), input = document.getElementById("marinaInput"), closeBtn = document.getElementById("marinaClose");
  if (!btn || !panel || !log || !form || !input) return;
  function add(role, text) { const r = document.createElement("div"); r.className = "msg " + role; r.dir = "auto"; r.textContent = text; log.appendChild(r); log.scrollTop = log.scrollHeight; return r; }
  function addLinks(links) {
    if (!links || !links.length) return;
    const wrap = document.createElement("div"); wrap.className = "msg links";
    links.forEach(l => {
      if (l.action === "link" && l.href) { const a = document.createElement("a"); a.href = l.href; a.target = "_blank"; a.rel = "noopener"; a.textContent = l.label; wrap.appendChild(a); }
      else if (l.action === "unit") { const b = document.createElement("button"); b.type = "button"; b.textContent = l.label; b.onclick = () => { panel.hidden = true; openUnit(l.unit); }; wrap.appendChild(b); }
      else if (l.action === "figure") { const b = document.createElement("button"); b.type = "button"; b.textContent = l.label; b.onclick = () => openFigure(l.file); wrap.appendChild(b); }
    });
    if (wrap.children.length) { log.appendChild(wrap); log.scrollTop = log.scrollHeight; }
  }
  btn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      if (!log.dataset.greeted) { log.dataset.greeted = "1"; add("marina", "I am Marina, the assistant for Card 20. Ask me about any unit, figure or source in this card: SOLAS and MARPOL, the ISM Code, risk assessment, life-saving appliances, fire, flooding, drills, abandon ship, GMDSS and rescue, pollution response, enclosed spaces, rest hours and incident reporting. Write in any language and I will answer in the same language."); }
      input.focus();
    }
  });
  if (closeBtn) closeBtn.addEventListener("click", () => { panel.hidden = true; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const q = input.value.trim(); if (!q) return;
    add("user", q); input.value = "";
    const ph = add("marina", "...");
    try { const res = await MARINA.ask(q); ph.textContent = res.text; addLinks(res.links); }
    catch (err) { ph.textContent = "Something went wrong while answering. Try again, or open the units directly."; }
    log.scrollTop = log.scrollHeight;
  });
})();

// ===== init =====
glowSplit(document);
progRender();
