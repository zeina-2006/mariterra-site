/* =====================================================================
   MARITERRA | FIELD 21 | Maritime Law and Regulations | maritime-law-regulations.js
   Sections: NAV, INTRO (swappable), UNITS data, ICONS, Deep dive diagrams, page logic, EXAM, MARINA (any language)
   ===================================================================== */

// ===== NAV (same shape as Card 17/18/19 CARD_NAV) =====
const CARD_NAV = {
  home: { label: "Home", href: "index.html" },
  sections: [{ label: "Academics", href: "academics.html" }],
  prev: { label: "Card 20", href: "maritime-safety.html" },
  next: null // last card for now: set { label: "Card 22", href: "..." } when the next card exists
};
const HERO_IMAGE = "images/c21_hero.png";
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


// ===== UNITS (14 units; every fact checked against the sources listed in the unit) =====
const S = {
  un2: ["UNCLOS Part II: Territorial sea and contiguous zone (United Nations)", "https://www.un.org/depts/los/convention_agreements/texts/unclos/part2.htm"],
  un5: ["UNCLOS Part V: Exclusive economic zone (United Nations)", "https://www.un.org/depts/los/convention_agreements/texts/unclos/part5.htm"],
  un6: ["UNCLOS Part VI: Continental shelf (United Nations)", "https://www.un.org/depts/los/convention_agreements/texts/unclos/part6.htm"],
  un7: ["UNCLOS Part VII: High seas, articles on freedom, nationality and flag State duties (United Nations)", "https://www.un.org/depts/los/convention_agreements/texts/unclos/part7.htm"],
  imoconv: ["IMO: List of conventions", "https://www.imo.org/en/About/Conventions/Pages/Default.aspx"],
  maritimelaw: ["Wikipedia: Maritime law", "https://en.wikipedia.org/wiki/Maritime_law"],
  foc: ["Wikipedia: Flag of convenience", "https://en.wikipedia.org/wiki/Flag_of_convenience"],
  psc: ["IMO: Port State Control", "https://www.imo.org/en/ourwork/msas/pages/portstatecontrol.aspx"],
  pscw: ["Wikipedia: Port state control", "https://en.wikipedia.org/wiki/Port_state_control"],
  solas: ["IMO: SOLAS 1974", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-safety-of-life-at-sea-%28solas%29%2C-1974.aspx"],
  ism: ["IMO: The ISM Code", "https://www.imo.org/en/ourwork/humanelement/pages/ISMCode.aspx"],
  stcw: ["IMO: STCW Convention, 1978", "https://www.imo.org/en/ourwork/humanelement/pages/stcw-convention.aspx"],
  isps: ["IMO: SOLAS XI-2 and the ISPS Code", "https://www.imo.org/en/ourwork/security/pages/solas-xi-2%20isps%20code.aspx"],
  marpol: ["IMO: MARPOL", "https://www.imo.org/en/about/conventions/pages/international-convention-for-the-prevention-of-pollution-from-ships-(marpol).aspx"],
  clc: ["IMO: Civil Liability Convention (CLC)", "https://www.imo.org/en/About/Conventions/Pages/International-Convention-on-Civil-Liability-for-Oil-Pollution-Damage-(CLC).aspx"],
  colreg: ["IMO: COLREGs 1972", "https://www.imo.org/en/about/conventions/pages/colreg.aspx"],
  coll: ["Wikipedia: Brussels Collision Convention (1910)", "https://en.wikipedia.org/wiki/Brussels_Collision_Convention"],
  salv: ["IMO: International Convention on Salvage, 1989", "https://www.imo.org/en/About/Conventions/Pages/International-Convention-on-Salvage.aspx"],
  ga: ["Wikipedia: General average and the York-Antwerp Rules", "https://en.wikipedia.org/wiki/York-Antwerp_Rules"],
  hv: ["Wikipedia: Hague-Visby Rules", "https://en.wikipedia.org/wiki/Hague%E2%80%93Visby_Rules"],
  ham: ["Wikipedia: Hamburg Rules", "https://en.wikipedia.org/wiki/Hamburg_Rules"],
  rot: ["Wikipedia: Rotterdam Rules", "https://en.wikipedia.org/wiki/Rotterdam_Rules"],
  bol: ["Wikipedia: Bill of lading", "https://en.wikipedia.org/wiki/Bill_of_lading"],
  cp: ["Wikipedia: Charterparty", "https://en.wikipedia.org/wiki/Charterparty"],
  lien: ["Wikipedia: Maritime lien", "https://en.wikipedia.org/wiki/Maritime_lien"],
  arrest: ["Wikipedia: Ship arrest", "https://en.wikipedia.org/wiki/Ship_arrest"],
  arrest99: ["United Nations Treaty Collection: International Convention on Arrest of Ships, 1999", "https://treaties.un.org/pages/ViewDetails.aspx?chapter=12&clang=_en&mtdsg_no=XII-8&src=TREATY"],
  llmc: ["IMO: LLMC, Limitation of Liability for Maritime Claims", "https://www.imo.org/en/About/Conventions/Pages/Convention-on-Limitation-of-Liability-for-Maritime-Claims-(LLMC).aspx"],
  ins: ["Wikipedia: Marine insurance", "https://en.wikipedia.org/wiki/Marine_insurance"],
  pi: ["Wikipedia: Protection and indemnity insurance", "https://en.wikipedia.org/wiki/Protection_and_indemnity_insurance"],
  mlc: ["ILO: MLC, 2006, what it is and what it does", "https://www.ilo.org/international-labour-standards/maritime-labour-convention-2006-0/mlc-2006-what-it-and-what-it-does"],
  nyc: ["Wikipedia: New York Convention (1958) on arbitral awards", "https://en.wikipedia.org/wiki/Convention_on_the_Recognition_and_Enforcement_of_Foreign_Arbitral_Awards"]
};
const UNITS = [
{
  id: 1, t: "Sources of Maritime Law", ico: "book",
  brief: "International conventions, customary law and national law: where maritime rules come from.",
  def: "Maritime law is the body of rules that governs ships, shipping and the use of the sea. It comes from international conventions, custom and national legislation.",
  explain: "No single world parliament makes maritime law. Rules come from treaties (conventions) agreed between States, for example at the International Maritime Organization (IMO), the International Labour Organization (ILO) and the United Nations. A convention binds only the States that accept it, and each State then writes it into its own national law and applies it through its courts and officials. Alongside treaties there is customary practice that States follow as law, and private contracts such as charterparties and bills of lading that parties agree between themselves. Public maritime law deals with States and the sea (zones, flag State duties, safety, pollution). Private maritime law deals with disputes between people and companies (cargo claims, collisions, salvage, insurance).",
  deep: { p: [
    "To find the rule for a real case, ask three questions in order. Which convention applies, and have the States concerned accepted it? How has that State written it into its national law? What do the contract terms say? A convention can differ in force between two countries, which is why the same cargo claim can have different results in different courts.",
    "UNCLOS, the United Nations Convention on the Law of the Sea, is the framework that sets the zones of the sea and the basic rights and duties of States. IMO conventions such as SOLAS and MARPOL then fill in technical detail for ships, and each has its own entry into force date."], dg: [
    { type: "stack", title: "Layers of maritime law (from the broadest down to the single case)", layers: ["UNCLOS: the framework for the sea", "IMO and ILO conventions: safety, pollution, labour", "National law: acts and regulations of each State", "Contracts: charterparty, bill of lading, insurance", "Court or arbitration decision on the case"] },
    { type: "flow", title: "From a convention to a ship's duty", steps: ["States adopt the convention", "It enters into force (conditions are set in the text)", "Each State writes it into national law", "Flag and port State officials enforce it", "Courts or arbitrators apply it in disputes"] }] },
  sections: [
    { h: "Main sources", items: ["International conventions (treaties) made by IMO, ILO, the UN and other bodies.", "Customary international law: State practice accepted as law.", "National legislation and court decisions in each State.", "Private contracts between shipping parties."] },
    { h: "Public and private maritime law", items: ["Public: zones of the sea, flag State and port State duties, safety, pollution.", "Private: carriage of goods, charterparties, collision, salvage, liens, insurance, limitation of liability."] }],
  mistakes: ["Thinking one international court enforces all maritime law. States and their courts do.", "Thinking a convention applies to a State that has not accepted it.", "Forgetting that contract terms matter as much as conventions in private disputes."],
  images: [
    { f: "c21_u1_1-sources-of-law", cap: "Sources of maritime law", d: "Law books and a convention document beside a globe, labelled Conventions, Customary law and National law. These are the three sources a lawyer checks first." },
    { f: "c21_u1_2-unclos-framework", cap: "UNCLOS as the framework", d: "A ship at sea beside the open Law of the Sea Convention. UNCLOS is the framework that other conventions build on." }],
  src: [S.imoconv, S.maritimelaw, S.un7]
},
{
  id: 2, t: "Maritime Zones under UNCLOS", ico: "globe",
  brief: "Territorial sea, contiguous zone, EEZ, continental shelf and high seas, with their limits.",
  def: "UNCLOS divides the sea into zones. Each zone gives the coastal State a different level of rights, and ships of other States keep certain freedoms.",
  explain: "Counting outward from the baseline (normally the low-water line along the coast): the territorial sea may extend up to 12 nautical miles, and the coastal State has sovereignty there, including over the air space, the seabed and the subsoil. Ships of all States have the right of innocent passage through the territorial sea. The contiguous zone may not extend beyond 24 nautical miles from the baselines. The exclusive economic zone (EEZ) may not extend beyond 200 nautical miles, and there the coastal State has sovereign rights over natural resources, while all States keep the freedoms of navigation, overflight and laying cables and pipelines. Beyond the EEZ lie the high seas, open to all States. Waters on the landward side of the baseline are internal waters.",
  deep: { p: [
    "The continental shelf is a seabed concept, not a water zone. It comprises the seabed and subsoil that extend beyond the territorial sea throughout the natural prolongation of the land territory to the outer edge of the continental margin, or to 200 nautical miles from the baselines where the margin does not reach that distance. Where the shelf extends beyond 200 nautical miles, the outer limits are drawn by straight lines of no more than 60 nautical miles between fixed points, and the information is submitted to the Commission on the Limits of the Continental Shelf.",
    "For bays, UNCLOS allows a closing line of up to 24 nautical miles between the natural entrance points. The waters inside are then internal waters. Where the entrance is wider, a 24 nautical mile straight baseline is drawn inside the bay so that it encloses the maximum possible area."], dg: [
    { type: "zones", title: "Maximum limits measured from the baseline (not to scale)" },
    { type: "bars", title: "Maximum breadth of each zone from the baseline (nautical miles)", unit: "nm", min: 0, items: [["Territorial sea", 12, "up to 12 nm"], ["Contiguous zone", 24, "up to 24 nm"], ["Exclusive economic zone", 200, "up to 200 nm"]] }] },
  sections: [
    { h: "Zones and the coastal State", items: ["Internal waters: landward of the baseline.", "Territorial sea: up to 12 nm, sovereignty, innocent passage for foreign ships.", "Contiguous zone: not beyond 24 nm.", "EEZ: not beyond 200 nm, sovereign rights over resources.", "High seas: open to all States, with freedoms of navigation, overflight, cables and pipelines, artificial islands, fishing and scientific research."] },
    { h: "Continental shelf", items: ["Natural prolongation of the land territory, or 200 nm where the margin is shorter.", "Beyond 200 nm: limits set on information submitted to the Commission on the Limits of the Continental Shelf.", "Payments or contributions in kind apply to exploitation of non-living resources beyond 200 nm."] }],
  mistakes: ["Saying the EEZ is 200 nm wide in every case. 200 nm is the maximum, not a fixed width.", "Treating the contiguous zone as part of the territorial sea.", "Thinking foreign ships need permission to cross the territorial sea. They have the right of innocent passage."],
  images: [
    { f: "c21_u2_1-maritime-zones", cap: "Maritime zones from the coast", d: "A cross-section from internal waters to the high seas, labelled Internal waters, Territorial sea, Contiguous zone, Exclusive Economic Zone and High seas. No distances are shown in the picture, so use the figure on the page for the numbers." },
    { f: "c21_u2_2-continental-shelf", cap: "Continental shelf", d: "A seabed cross-section with the continental shelf, continental slope and deep ocean floor." }],
  src: [S.un2, S.un5, S.un6, S.un7]
},
{
  id: 3, t: "Flag State and Ship Registration", ico: "flag",
  brief: "Nationality of ships, the genuine link, flag State duties and open registries.",
  def: "Every ship has the nationality of the State whose flag it is entitled to fly. That State, the flag State, has exclusive jurisdiction over the ship on the high seas.",
  explain: "Under UNCLOS every State fixes the conditions for granting its nationality to ships, for registering ships and for the right to fly its flag. Ships have the nationality of the State whose flag they are entitled to fly, and there must be a genuine link between the State and the ship. The flag State issues documents showing the ship's right to fly its flag. A ship must sail under the flag of one State only and, save in exceptional cases, is subject to that State's exclusive jurisdiction on the high seas. A ship that uses two or more flags according to convenience may not claim any of the nationalities against other States and may be treated as a ship without nationality. A ship may not change flag during a voyage or while in a port of call, except after a real transfer of ownership or change of registry.",
  deep: { p: [
    "A flag of convenience means that owners register a ship in a State other than their own. The practice is lawful and common: as of 2025, more than half of the world's merchant ships by deadweight tonnage are registered in open registries. The term is often used critically, which is why the quality of flag State supervision matters and why port State control exists as a second check.",
    "In daily practice the flag State registers the ship, surveys it, issues the certificates required by IMO and ILO conventions and investigates serious casualties. Its flag decides which national law applies on board and which law is used if the ship is involved in an admiralty case."], dg: [
    { type: "flow", title: "Life of a registration", steps: ["Owner applies to a State registry", "Registry checks the conditions of nationality", "Certificate of Registry issued", "Ship flies the flag and is subject to that State", "Change of flag only on real transfer of ownership or registry"] },
    { type: "tree", title: "What the flag State controls", top: "Flag State", kids: ["Registration", "Surveys and certificates", "Crew standards", "Casualty investigation", "Applicable law on board"] }] },
  sections: [
    { h: "Key rules from UNCLOS Part VII", items: ["Every State, coastal or land-locked, has the right to sail ships under its flag on the high seas.", "There must be a genuine link between the State and the ship.", "A ship sails under one flag only.", "Two or more flags used by convenience: the ship may be treated as stateless."] },
    { h: "Open registries", items: ["Registering a ship in a State other than the owner's is lawful.", "More than half of world deadweight tonnage is in open registries (2025, per the source cited).", "Supervision quality varies, so port State control checks foreign ships."] }],
  mistakes: ["Confusing the flag State with the State of the owner or the cargo.", "Assuming a flag of convenience is illegal. It is a lawful practice that is often criticised.", "Thinking a ship can swap flags freely during a voyage."],
  images: [
    { f: "c21_u3_1-flag-state", cap: "Flag State and the Certificate of Registry", d: "A cargo ship with a plain flag and a Certificate of Registry. The flag shown is generic, not a real national flag." },
    { f: "c21_u3_2-ship-registration", cap: "Ship registry", d: "A registry desk with a ship model, registration papers and a seal. Registration creates the ship's nationality." }],
  src: [S.un7, S.foc, S.maritimelaw]
},
{
  id: 4, t: "Port State Control", ico: "magnify",
  brief: "Inspection of foreign ships, regional MoUs and the steps up to detention.",
  def: "Port State control (PSC) is the inspection of foreign ships in national ports to verify that the ship, its equipment and its crew comply with international rules.",
  explain: "IMO describes PSC as a safety net: the primary responsibility for ships' standards rests with the flag State, and PSC catches substandard ships that slip through. Many IMO conventions contain provisions that allow inspection of ships visiting foreign ports. Port State control officers (PSCOs) check compliance with conventions such as SOLAS, MARPOL, STCW and the Maritime Labour Convention. To avoid delaying ships with repeat inspections, States cooperate in regional agreements called Memoranda of Understanding (MoUs). IMO lists nine regional agreements, including the Paris MoU for Europe and the north Atlantic and the Tokyo MoU for Asia and the Pacific, and the United States Coast Guard runs a tenth regime.",
  deep: { p: [
    "The Paris MoU began after the Amoco Cadiz sank in 1978. Fourteen European countries agreed the Paris MoU in 1982. Other regions copied the model, which is how the Tokyo MoU and the others came about.",
    "When a PSCO finds deficiencies, the response grows with the seriousness. Minor deficiencies may be rectified within 14 days. Under specific conditions a deficiency can be rectified at the next port. A serious deficiency must be rectified before departure. Detention is the last course of action."], dg: [
    { type: "flow", title: "Typical inspection outcomes (in order of ascending gravity)", steps: ["Inspection in port", "Minor deficiency: rectify within 14 days", "Rectify at the next port (specific conditions)", "Rectify before the ship departs", "Detention"] },
    { type: "bars", title: "Year each milestone happened", unit: "", min: 1975, items: [["Amoco Cadiz sinks", 1978, "1978"], ["Paris MoU agreed", 1982, "1982"]] }] },
  sections: [
    { h: "What an inspector checks", items: ["Certificates and documents.", "The condition of the ship and its equipment.", "Crew qualifications and working and living conditions.", "Compliance with SOLAS, MARPOL, STCW and MLC requirements."] },
    { h: "Regional agreements", items: ["Nine regional MoUs listed by IMO: Paris, Tokyo, Viña del Mar, Caribbean, Abuja, Black Sea, Mediterranean, Indian Ocean and Riyadh.", "The US Coast Guard maintains a tenth regime."] }],
  mistakes: ["Thinking the port State is mainly responsible for the ship's standards. The flag State is.", "Thinking every inspection ends in detention. Detention is the last course of action.", "Forgetting that inspection covers crew and working conditions too, not only equipment."],
  images: [
    { f: "c21_u4_1-port-state-control", cap: "Port State control", d: "A container ship at the quay with an inspection checklist. The picture has no people. A PSC inspection checks certificates, equipment and crew." },
    { f: "c21_u4_2-detention-and-inspection", cap: "From inspection to detention", d: "A flowchart: Inspection, Deficiencies found, then Rectify or Detention." }],
  src: [S.psc, S.pscw]
},
{
  id: 5, t: "Maritime Safety Law", ico: "shield",
  brief: "SOLAS, the ISM Code, ISPS and STCW as legal duties for owners, masters and States.",
  def: "Safety conventions turn good practice into legal duties: ships need certificates, companies need a safety management system and crews need certified training.",
  explain: "SOLAS (International Convention for the Safety of Life at Sea) is the main safety treaty. The current version is from 1974 and entered into force on 25 May 1980. The ISM Code (International Safety Management Code) was adopted as IMO resolution A.741(18) and became mandatory on 1 July 1998 through SOLAS chapter IX. It requires the company to run a safety management system. The ISPS Code (International Ship and Port Facility Security Code) entered into force under SOLAS chapter XI-2 on 1 July 2004. It requires security officers for ships, port facilities and companies. STCW sets minimum standards of training, certification and watchkeeping for seafarers. Breaking these rules can lead to detention, loss of certificates, fines or liability.",
  deep: { p: [
    "From a legal view, these instruments create chains of responsibility. The company holds a Document of Compliance, the ship holds a Safety Management Certificate, and the flag State or its recognised organisations survey and certify. The master has the overriding authority on board, and the company must support the master.",
    "The ISPS Code has a mandatory Part A and a guidance Part B. Its security officers are the Ship Security Officer, the Company Security Officer and the Port Facility Security Officer."], dg: [
    { type: "bars", title: "Year each safety instrument entered into force or became mandatory", unit: "", min: 1975, items: [["SOLAS 1974", 1980, "25 May 1980"], ["ISM Code", 1998, "1 Jul 1998"], ["ISPS Code", 2004, "1 Jul 2004"]] },
    { type: "tree", title: "Security officers under the ISPS Code", top: "ISPS Code (SOLAS XI-2)", kids: ["Ship Security Officer (SSO)", "Company Security Officer (CSO)", "Port Facility Security Officer (PFSO)"] }] },
  sections: [
    { h: "Key instruments", items: ["SOLAS 1974: in force 25 May 1980.", "ISM Code: A.741(18), mandatory 1 July 1998, SOLAS chapter IX.", "ISPS Code: in force 1 July 2004 under SOLAS XI-2, Part A mandatory and Part B guidance.", "STCW: training, certification and watchkeeping standards."] },
    { h: "Who is responsible", items: ["Company: safety management system and resources.", "Flag State: surveys and certificates.", "Master: command on board.", "Security officers: ship, company and port facility."] }],
  mistakes: ["Mixing up ISM (safety management) and ISPS (security).", "Thinking Part B of the ISPS Code is mandatory. Part A is mandatory.", "Believing certificates alone prove compliance. Systems must work in practice."],
  images: [
    { f: "c21_u5_1-solas-legal-duties", cap: "Safety certificates", d: "Certificate folders, a lifebuoy and a gavel on the bridge desk. Safety duties are backed by certificates." },
    { f: "c21_u5_2-isps-and-ism", cap: "Safety management, port security, crew training", d: "A ship with three linked ideas: safety management, port security and crew training." }],
  src: [S.solas, S.ism, S.isps, S.stcw]
},
{
  id: 6, t: "Marine Pollution Law", ico: "drop",
  brief: "MARPOL, the Civil Liability Convention and strict liability for oil spills.",
  def: "Pollution law has two parts: rules that prevent pollution (MARPOL) and rules that decide who pays when it happens (such as the Civil Liability Convention).",
  explain: "MARPOL is the main convention for prevention of pollution from ships, both accidental and from routine operations. It has six technical Annexes: I oil, II noxious liquid substances in bulk, III harmful substances in packaged form, IV sewage, V garbage and VI air pollution. The combined 1973/1978 instrument entered into force on 2 October 1983. The Civil Liability Convention (CLC) places liability for oil pollution damage on the owner of the ship from which the oil escaped. Subject to a few exceptions the liability is strict, so the owner must prove that an exception applies. The ship must carry insurance or other financial security, and ships carrying more than 2,000 tons of oil in bulk must keep insurance for oil pollution damage.",
  deep: { p: [
    "The 1992 Protocol to CLC widened the scope. It covers pollution damage in the exclusive economic zone, covers laden and unladen tankers including bunker oil spills from them, and lets preventive measures be recovered when there was a grave and imminent threat of pollution damage, even if no spill happened.",
    "Under the 1992 Protocol the limits are 3 million SDR for a ship up to 5,000 gross tonnage. For a ship from 5,000 to 140,000 gross tonnage the limit is 3 million SDR plus 420 SDR for each additional unit of tonnage. For ships over 140,000 gross tonnage the limit is 59.7 million SDR. The owner loses the right to limit if the damage resulted from a personal act or omission committed with intent, or recklessly and with knowledge that such damage would probably result."], dg: [
    { type: "bars", title: "Year each MARPOL Annex entered into force", unit: "", min: 1985, items: [["Annex V garbage", 1988, "31 Dec 1988"], ["Annex I and II", 1983, "2 Oct 1983"], ["Annex III packaged", 1992, "1 Jul 1992"], ["Annex IV sewage", 2003, "27 Sep 2003"], ["Annex VI air", 2005, "19 May 2005"]] },
    { type: "flow", title: "Who pays for oil pollution damage (CLC principle)", steps: ["Oil escapes from a tanker", "Owner is liable (strict liability)", "Insurance or financial security backs the claim", "Owner may limit liability up to the CLC limit", "No limit if intent or reckless conduct is proved"] }] },
  sections: [
    { h: "MARPOL Annexes", items: ["I oil, II noxious liquid substances in bulk, III packaged harmful substances.", "IV sewage, V garbage (plastics completely banned at sea), VI air pollution.", "Combined 1973/78 instrument in force 2 October 1983."] },
    { h: "Civil Liability Convention", items: ["Liability rests on the owner of the ship that spilled the oil.", "Strict liability, with limited exceptions.", "Compulsory insurance for ships carrying more than 2,000 tons of oil in bulk."] }],
  mistakes: ["Thinking MARPOL decides who pays. CLC and other compensation rules do that.", "Thinking the owner can always limit liability. Intent or reckless conduct breaks the limit.", "Forgetting that the 1992 Protocol covers the EEZ and preventive measures."],
  images: [
    { f: "c21_u6_1-marpol-law", cap: "Pollution prevention", d: "A tanker with a floating boom around an oil spill. MARPOL aims to prevent this." },
    { f: "c21_u6_2-oil-pollution-liability", cap: "Shipowner liability and compensation", d: "A balance with a tanker on one side and coins on the other, labelled Shipowner liability and Compensation fund. No amounts are shown." }],
  src: [S.marpol, S.clc]
},
{
  id: 7, t: "Collision and Salvage", ico: "buoy",
  brief: "Fault and proportional liability in collisions, and salvage rewards including special compensation.",
  def: "Collision law decides who bears the damage when ships collide. Salvage law rewards those who save ships and cargo in danger at sea.",
  explain: "The Brussels Collision Convention of 1910 sets three rules. If a collision is accidental or of uncertain cause, each party bears its own damage. If one party is at fault, that party is liable for the damage caused. If more than one party is at fault, they are liable in proportion to their faults, and if the proportions cannot be determined, liability is shared equally. The COLREGs (1972) set the navigation rules that are used to judge fault. Salvage law is different: the 1910 Brussels convention used the 'no cure, no pay' principle, under which a salvor is only rewarded if the operation succeeds. The International Convention on Salvage 1989 (in force 14 July 1996) kept that idea but added protection for the environment.",
  deep: { p: [
    "The weakness of 'no cure, no pay' was pollution. A salvor who prevented a major spill, for example by towing a damaged tanker away from a sensitive area, but did not save the ship or the cargo, got nothing. The 1989 Convention introduced special compensation for salvors who fail to earn a reward in the normal way.",
    "Special compensation equals the salvor's expenses, plus up to 30% of them if the salvor minimised or prevented environmental damage. The tribunal or arbitrator may increase it to a maximum of 100% of the expenses if it considers that fair and just. It can be reduced or denied if the salvor was negligent. The reward is paid by the ship and other property interests in proportion to their salved values."], dg: [
    { type: "flow", title: "Collision liability (Brussels 1910)", steps: ["Collision happens", "Accident or unknown cause: each bears its own loss", "One party at fault: that party pays", "Both at fault: liability in proportion to fault", "Proportion unknown: shared equally"] },
    { type: "bars", title: "Special compensation as a share of the salvor's expenses (%)", unit: "%", min: 0, items: [["Expenses only", 100, "100%"], ["Normal uplift if environment protected", 130, "up to 130%"], ["Tribunal maximum", 200, "up to 200%"]] }] },
  sections: [
    { h: "Collision rules", items: ["Accidental or uncertain cause: loss lies where it falls.", "Single fault: the party at fault is liable.", "Mutual fault: proportion to fault, or equal if the proportion cannot be fixed.", "The COLREGs (1972) provide the standard of conduct."] },
    { h: "Salvage rules", items: ["Salvage Convention adopted 28 April 1989, in force 14 July 1996.", "Special compensation: expenses plus up to 30%.", "Maximum 100% of expenses (total 200%) if the tribunal finds it fair and just.", "Reward paid in proportion to salved values."] }],
  mistakes: ["Assuming the larger or faster ship is always at fault.", "Believing a salvor with no saved property is always paid nothing. Special compensation can apply.", "Mixing the 30% uplift with the 100% maximum."],
  images: [
    { f: "c21_u7_1-collision-liability", cap: "Collision rules and liability", d: "Two ships on crossing courses near a buoy with a gavel icon." },
    { f: "c21_u7_2-salvage-law", cap: "Salvage at sea", d: "A salvage tug connected by a tow line to a disabled cargo ship in heavy sea." }],
  src: [S.coll, S.colreg, S.salv]
},
{
  id: 8, t: "General Average", ico: "anchor",
  brief: "Voluntary sacrifice, common danger and sharing the loss under the York-Antwerp Rules.",
  def: "General average is a principle under which all parties in a sea venture share, in proportion, a loss from a voluntary sacrifice made to save the whole in an emergency.",
  explain: "If the crew jettison part of the cargo to lighten a ship in a storm, the loss is shared pro rata by the carrier and the cargo owners, not carried by the owners of the thrown cargo alone. Three elements are needed: a common danger in which ship, cargo and crew all take part; a voluntary sacrifice or expenditure to avoid that danger; and the attempt must succeed in saving the venture. The idea is old. The Lex Rhodia, the Rhodian sea law, included a form of it, and a passage from it was quoted by the jurist Paulus around AD 230 and preserved in Justinian's Digest. The first codification of modern rules is the York-Antwerp Rules of 1890, updated in 1994, 2004 and 2016.",
  deep: { p: [
    "General average avoids arguments at the worst moment. In a storm there is no time to decide whose cargo to throw overboard, so the rule is that everyone whose property arrives safely contributes. In practice an average adjuster calculates each party's share.",
    "United States law takes the shipowner's fault into account, which is different from Rule D of the York-Antwerp Rules. A New Jason Clause is therefore often added to contracts when US law may apply. It says the shipowners are included in general average even when the loss was caused by the negligence of the shipowner or crew."], dg: [
    { type: "flow", title: "Three elements of general average", steps: ["Common danger to ship, cargo and crew", "Voluntary sacrifice to avoid the danger", "The attempt succeeds", "Loss is shared in proportion to values saved"] },
    { type: "bars", title: "Teaching example: who pays a 50,000 sacrifice (total values at risk 1,000,000; rate 5%)", unit: "", min: 0, items: [["Ship (500,000)", 25000, "25,000"], ["Cargo A (200,000)", 10000, "10,000"], ["Cargo B (300,000)", 15000, "15,000"]] }] },
  sections: [
    { h: "Elements", items: ["Common danger.", "Voluntary sacrifice or expenditure.", "Successful result."] },
    { h: "Rules and history", items: ["York-Antwerp Rules 1890, with updates in 1994, 2004 and 2016.", "Roots in the Lex Rhodia.", "New Jason Clause used where US law may apply."] }],
  mistakes: ["Thinking only the owner of the thrown cargo loses. All saved interests contribute.", "Forgetting that the sacrifice must be voluntary and successful.", "Treating the example numbers as a legal formula. They are a simplified teaching example."],
  images: [
    { f: "c21_u8_1-general-average", cap: "Sacrifice and contribution", d: "Crew throw cargo overboard in a storm. The loss is later shared by contribution." },
    { f: "c21_u8_2-york-antwerp-rules", cap: "Average adjustment", d: "An adjuster's desk with a ledger and calculator. The adjuster works out each party's share." }],
  src: [S.ga]
},
{
  id: 9, t: "Carriage of Goods by Sea", ico: "box",
  brief: "The bill of lading and the Hague, Hague-Visby, Hamburg and Rotterdam regimes.",
  def: "Carriage of goods law sets the carrier's duties and limits towards the cargo owner. The bill of lading is the key document.",
  explain: "A bill of lading is issued by the carrier to acknowledge receipt of cargo. It is transferable and has three main functions: it is a receipt that the goods have been loaded, it contains or evidences the terms of the contract of carriage, and it is a document of title to the goods. Four international regimes govern carriage by sea. The Hague Rules (drafted 1924, in force 2 June 1931) were updated by the Visby Protocol of 1968 (in force 23 June 1977) and the SDR Protocol of 1979 (in force 24 February 1982), which together form the Hague-Visby Rules. The Hamburg Rules (signed 31 March 1978, in force 1 November 1992) are a UN convention. The Rotterdam Rules were drafted on 11 December 2008 and signed on 23 September 2009 but are not yet in force.",
  deep: { p: [
    "The idea behind the Hague-Visby Rules is that the carrier usually has far more bargaining power than the shipper, so the law sets minimum duties for the carrier. The carrier's duties are not strict. Article IV lists situations in which the carrier is not liable, such as fire and perils of the sea. Hague-Visby requires the ship to be seaworthy 'before and at the beginning' of the voyage, while the Rotterdam Rules would require the carrier to keep the ship seaworthy throughout the voyage.",
    "The Hague and Hague-Visby Rules cover only 'tackle to tackle' carriage and do not deal with multimodal transport. The Rotterdam Rules were written to cover door-to-door carriage with a sea leg. Five different sets are in use: Hague, Hague-Visby, Hague-Visby with the SDR Protocol, Hamburg and Rotterdam, but the last is not in force."], dg: [
    { type: "tree", title: "Three functions of a bill of lading", top: "Bill of lading", kids: ["Receipt for goods loaded", "Evidence of the contract of carriage", "Document of title to the goods"] },
    { type: "bars", title: "Year each regime entered into force", unit: "", min: 1925, items: [["Hague Rules", 1931, "2 Jun 1931"], ["Hague-Visby", 1977, "23 Jun 1977"], ["Hague-Visby SDR", 1982, "24 Feb 1982"], ["Hamburg Rules", 1992, "1 Nov 1992"]] }] },
  sections: [
    { h: "Parties", items: ["Shipper: sends the goods.", "Carrier: carries them and issues the bill of lading.", "Consignee: receives the goods."] },
    { h: "Regimes", items: ["Hague 1924, Hague-Visby 1968 and 1979.", "Hamburg 1978.", "Rotterdam 2008 and 2009: not yet in force."] }],
  mistakes: ["Thinking the carrier is strictly liable for every loss. Article IV lists exceptions under Hague-Visby.", "Saying the Rotterdam Rules are in force. They are not.", "Confusing a transferable bill of lading with a non-transferable waybill."],
  images: [
    { f: "c21_u9_1-bill-of-lading", cap: "The bill of lading", d: "A bill of lading with its three functions: Receipt, Contract and Title." },
    { f: "c21_u9_2-carriage-of-goods-rules", cap: "Shipper, carrier and consignee", d: "A container loaded onto a ship. The three parties are the shipper, the carrier and the consignee." }],
  src: [S.bol, S.hv, S.ham, S.rot]
},
{
  id: 10, t: "Charterparties", ico: "doc",
  brief: "Voyage, time and bareboat charters, laytime and demurrage.",
  def: "A charterparty is a maritime contract between a shipowner and a charterer for the hire of a ship.",
  explain: "There are three main types. In a voyage charter, the charterer hires the ship for a single voyage and the shipowner provides the master, crew, bunkers and supplies. In a time charter the ship is hired for a set time: the owner manages the ship, but the charterer decides the voyages and ports and gives orders for the employment of the ship. In a demise or bareboat charter, the charterer takes responsibility for crewing and maintaining the ship and assumes the legal responsibilities of the owner, becoming the disponent owner. In voyage and time charters, when the ship is in port the charterer is responsible for loading and unloading within the agreed period of laytime. If the charterer exceeds the laytime, demurrage becomes payable.",
  deep: { p: [
    "A charterparty is a contract between owner and charterer. A contract of carriage is a different relationship, between shipper and carrier, and the carrier gives the shipper a bill of lading. In a demise charter the charterer is the carrier. In time and voyage charters the shipowner is the carrier.",
    "The UK Carriage of Goods by Sea Act 1971 and the US COGSA do not apply to charterparties but do apply to bills of lading. A charterparty may incorporate them by agreement. Suits for breach of a charterparty fall under admiralty jurisdiction."], dg: [
    { type: "stack", title: "How much control the charterer has (least at the top)", layers: ["Voyage charter: fixed single voyage", "Time charter: charterer chooses voyages and ports", "Bareboat charter: charterer crews and manages the ship"] },
    { type: "flow", title: "Laytime and demurrage", steps: ["Ship arrives at the port", "Laytime clock runs during loading or discharge", "Laytime ends", "If exceeded, demurrage is payable"] }] },
  sections: [
    { h: "The three types", items: ["Voyage: owner provides master, crew, bunkers and supplies.", "Time: owner manages the ship, charterer employs it.", "Bareboat: charterer takes full control as disponent owner."] },
    { h: "Key ideas", items: ["Laytime: the agreed period for loading and unloading.", "Demurrage: payable if laytime is exceeded.", "A charterparty is not the same as a bill of lading."] }],
  mistakes: ["Thinking the shipowner crews the ship in a bareboat charter.", "Mixing laytime (time allowed) and demurrage (payment for exceeding it).", "Assuming Hague-Visby rules apply automatically to a charterparty."],
  images: [
    { f: "c21_u10_1-charterparty-types", cap: "Voyage, time and bareboat charter", d: "Three ships labelled Voyage charter, Time charter and Bareboat charter." },
    { f: "c21_u10_2-laytime-and-demurrage", cap: "Laytime and demurrage", d: "A bulk carrier at the berth with a clock and a coin, labelled Laytime and Demurrage. No numbers are shown." }],
  src: [S.cp]
},
{
  id: 11, t: "Maritime Liens and Ship Arrest", ico: "lock",
  brief: "Claims against the ship itself, priority of liens and the arrest of ships.",
  def: "A maritime lien is a privileged claim against a ship for services rendered to it or injury caused by it. Ship arrest holds the ship under court authority to secure a claim.",
  explain: "A maritime lien attaches to the ship (the res) from the moment the cause of action arises. It stays hidden, or inchoate, until a writ is issued. Because it is attached to the property, it can survive a change of ownership, even a sale to a buyer in good faith. Claims that can give rise to a lien include wages of the master and crew, salvage, collision damage and other maritime torts, and, in some systems, preferred ship mortgages and necessaries such as repairs and supplies. Ship arrest is the court procedure by which a ship is detained in a jurisdiction pending determination of present or future claims. Common grounds include cargo damage, collision damage, a mortgage or maritime lien, and unpaid pilotage or towage.",
  deep: { p: [
    "Maritime liens differ from ordinary liens in civil law. In general civil law 'prior in time is prior in right', so the earliest lienholder ranks first. In maritime law the rights of the most recent lienholder are superior. The reason is that the latest service, such as salvage, preserved the ship for everyone else.",
    "The International Convention on Arrest of Ships, 1999 (Geneva, 12 March 1999) entered into force on 14 September 2011, six months after ten States had expressed consent to be bound."], dg: [
    { type: "flow", title: "From claim to arrest", steps: ["Claim arises against the ship", "Lien attaches to the ship (hidden)", "Claimant starts proceedings", "Court orders arrest", "Ship released on security or after judgment"] },
    { type: "stack", title: "Order of priority in maritime law (typical rule: most recent first)", layers: ["Most recent lien", "Earlier liens", "Oldest lien"] }] },
  sections: [
    { h: "Examples of claims", items: ["Wages of the master and crew.", "Salvage operations.", "Collision and other maritime torts.", "Damage or loss of cargo (in some systems).", "Preferred ship mortgages and necessaries (in some systems)."] },
    { h: "Arrest", items: ["Court order that holds the ship.", "Grounds vary between legal systems.", "The 1999 Arrest Convention is in force since 14 September 2011."] }],
  mistakes: ["Assuming the oldest lien always ranks first.", "Thinking a lien disappears when the ship is sold. It can survive.", "Believing the grounds for arrest are the same in every country."],
  images: [
    { f: "c21_u11_1-maritime-liens", cap: "Maritime lien", d: "A chain and padlock on a ship, representing a claim that is attached to the vessel." },
    { f: "c21_u11_2-ship-arrest", cap: "Ship arrest", d: "A ship at the quay with a chain and padlock on a bollard and a sealed legal document on a crate. The picture has no people." }],
  src: [S.lien, S.arrest, S.arrest99]
},
{
  id: 12, t: "Limitation of Liability", ico: "scales",
  brief: "The LLMC 1976, the 1996 Protocol and the 2012 limits, with calculations.",
  def: "Limitation of liability lets a shipowner or salvor cap its liability for certain maritime claims at an amount linked to the ship's tonnage.",
  explain: "The Convention on Limitation of Liability for Maritime Claims (LLMC) was adopted on 19 November 1976 and entered into force on 1 December 1986. It replaced the 1957 Brussels convention. Limits are set for two types of claims: loss of life or personal injury, and property claims such as damage to other ships or harbour works. The right to limit is almost unbreakable: it is lost only if it is proved that the loss resulted from the person's personal act or omission, committed with intent to cause such a loss, or recklessly and with knowledge that such loss would probably result. The 1996 Protocol (adopted 2 May 1996, in force 13 May 2004) raised the amounts, and amendments adopted on 19 April 2012 (in force 8 June 2015) raised them again.",
  deep: { p: [
    "The limit is built in steps. A small ship up to 2,000 gross tonnage has one flat amount. For larger ships, extra amounts per ton are added for each band of tonnage: 2,001 to 30,000 tons, 30,001 to 70,000 tons, and over 70,000 tons.",
    "Under the 2012 amendments, the limit for property claims is 1.51 million SDR for a ship up to 2,000 gross tonnage, plus 604 SDR per ton from 2,001 to 30,000, 453 SDR per ton from 30,001 to 70,000 and 302 SDR per ton above 70,000. For loss of life or personal injury the figures are 3.02 million SDR, 1,208, 906 and 604 SDR. SDR means Special Drawing Rights, the unit of account of the International Monetary Fund."], dg: [
    { type: "bars", title: "Property claims, flat amount for ships up to 2,000 GT (million SDR)", unit: "M SDR", min: 0, items: [["1996 Protocol", 1, "1.0"], ["2012 amendments", 1.51, "1.51"]] },
    { type: "bars", title: "Extra SDR per ton for property claims, 2,001-30,000 GT band", unit: "SDR", min: 0, items: [["1996 Protocol", 400, "400"], ["2012 amendments", 604, "604"]] }] },
  sections: [
    { h: "Key dates", items: ["LLMC 1976: adopted 19 November 1976, in force 1 December 1986.", "1996 Protocol: adopted 2 May 1996, in force 13 May 2004.", "2012 amendments: adopted 19 April 2012, in force 8 June 2015."] },
    { h: "Worked example (2012 limits, property claims, 40,000 GT ship)", items: ["Base amount up to 2,000 GT: 1,510,000 SDR.", "2,001 to 30,000 GT: 28,000 x 604 = 16,912,000 SDR.", "30,001 to 40,000 GT: 10,000 x 453 = 4,530,000 SDR.", "Total: 22,952,000 SDR, about 22.95 million SDR."] }],
  mistakes: ["Applying the per-ton amount to the whole tonnage instead of band by band.", "Mixing property claim figures with personal injury figures.", "Thinking limitation is easy to break. The test is very strict."],
  images: [
    { f: "c21_u12_1-limitation-of-liability", cap: "Claims and the limit of liability", d: "A balance with claims on one side and a ship under a limit line on the other. No numbers are shown." },
    { f: "c21_u12_2-limitation-fund", cap: "Limitation fund", d: "A fund box being filled with coins while claimants wait in line." }],
  src: [S.llmc]
},
{
  id: 13, t: "Marine Insurance and P&I Clubs", ico: "umbrella",
  brief: "Hull, cargo and liability cover, and how mutual P&I clubs work.",
  def: "Marine insurance covers loss or damage to ships, cargo and related property. P&I clubs cover the liability risks that ordinary insurers are reluctant to cover.",
  explain: "Marine insurance covers the physical loss or damage of ships, cargo, terminals and the transport by which property moves between origin and destination. Cargo insurance is a sub-branch of it. A marine insurer gives hull and machinery cover to shipowners and cargo cover to cargo owners. A P&I club (Protection and Indemnity club) is a mutual association that gives open-ended liability cover that traditional insurers are reluctant to insure. It reports only to its members, who were originally shipowners, operators or demise charterers. Instead of a fixed premium, a member pays a 'call' into the pool. If funds remain at year-end, calls the next year can be reduced. If the pool is short, members can be asked to contribute more.",
  deep: { p: [
    "The first protection association is often dated to 1855, the Shipowners' Mutual Protection Society. Clubs grew because ordinary policies had limits for collision liability and excluded personal injury and some other risks.",
    "Several P&I clubs cooperate in the International Group of P&I Clubs, based in London, which has a system to share very large claims."], dg: [
    { type: "tree", title: "Types of cover", top: "Marine insurance and P&I", kids: ["Hull and machinery (owner)", "Cargo (cargo owner)", "Liability (P&I club)"] },
    { type: "cycle", title: "How a mutual club works", nodes: ["Members pay calls", "Calls form the pool", "Claims are paid from the pool", "Year-end result sets next calls"] }] },
  sections: [
    { h: "Cover types", items: ["Hull and machinery: the ship.", "Cargo: goods in transit.", "P&I: liabilities such as personal injury and third-party claims."] },
    { h: "How P&I differs", items: ["Mutual: reports to members, not shareholders.", "Calls instead of fixed premiums.", "International Group of P&I Clubs shares large claims."] }],
  mistakes: ["Thinking P&I and hull insurance cover the same risk.", "Thinking a P&I club has shareholders.", "Believing a call is the same as a fixed premium."],
  images: [
    { f: "c21_u13_1-marine-insurance", cap: "Hull, cargo and liability cover", d: "A container ship under an umbrella with three shields: Hull, Cargo and Liability." },
    { f: "c21_u13_2-pi-clubs", cap: "A mutual P&I club", d: "Members pay into a mutual club shield and claims come out of it." }],
  src: [S.ins, S.pi]
},
{
  id: 14, t: "Seafarers' Rights (MLC 2006) and Dispute Resolution", ico: "gavel",
  brief: "The seafarers' bill of rights and how maritime disputes are settled: courts and arbitration.",
  def: "The Maritime Labour Convention, 2006 sets minimum working and living standards for seafarers. Disputes are settled in courts or, very often, in arbitration.",
  explain: "The MLC, 2006 was adopted by the International Labour Conference in February 2006 and came into force on 20 August 2013. It is known as the seafarers' bill of rights. It sets out in one place seafarers' rights to decent conditions of work on almost every ship and gives fair competition to quality shipowners. It applies to a wide range of ships on international and domestic voyages. Exceptions include ships on inland waters or sheltered waters, fishing vessels, ships of traditional build such as dhows and junks, and warships. For disputes, parties may go to court or to arbitration. The New York Convention (adopted 10 June 1958, in force 7 June 1959) requires courts of contracting States to give effect to arbitration agreements and to recognise and enforce foreign arbitral awards.",
  deep: { p: [
    "The MLC was designed with demanding entry into force rules. It needed ratification by 30 ILO member States representing more than 33 per cent of global gross tonnage, so that it would not be a paper tiger. Port State control officers also check MLC compliance during inspections.",
    "Choosing arbitration in a charterparty or bill of lading is common. The advantage is that an award made in one State can be enforced in other States that are parties to the New York Convention."], dg: [
    { type: "flow", title: "From dispute to enforcement", steps: ["Dispute arises", "Parties follow the contract clause (court or arbitration)", "Judgment or arbitral award", "Enforcement against assets or the ship (arrest if needed)", "Recognition abroad under the New York Convention"] },
    { type: "bars", title: "Year each instrument entered into force", unit: "", min: 1955, items: [["New York Convention", 1959, "7 Jun 1959"], ["MLC, 2006", 2013, "20 Aug 2013"]] }] },
  sections: [
    { h: "MLC, 2006", items: ["Adopted February 2006, in force 20 August 2013.", "Minimum working and living standards for seafarers.", "Some ship types are excluded, for example fishing vessels and warships."] },
    { h: "Dispute resolution", items: ["Courts: admiralty jurisdiction, ship arrest and liens.", "Arbitration: private tribunal chosen by contract.", "New York Convention 1958: recognition and enforcement of foreign arbitral awards."] }],
  mistakes: ["Thinking the MLC only covers wages. It covers working and living conditions.", "Assuming arbitration awards cannot be enforced abroad.", "Forgetting that port State control also checks MLC compliance."],
  images: [
    { f: "c21_u14_1-mlc-seafarers-rights", cap: "Seafarers' rights", d: "Seafarers on deck with a signed employment document in the foreground." },
    { f: "c21_u14_2-dispute-resolution", cap: "Court or arbitration", d: "A conference table with a gavel, arbitration papers and a ship model, labelled Court and Arbitration." }],
  src: [S.mlc, S.nyc, S.pscw]
}
];

// ===== ICONS (glowing, animated line icons, one per unit) =====
const ICONS = {
  book: '<path d="M6 9h15a3 3 0 0 1 3 3v29a3 3 0 0 0-3-3H6zM42 9H27a3 3 0 0 0-3 3v29a3 3 0 0 1 3-3h15z"/>',
  globe: '<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c-8 9-8 27 0 36M24 6c8 9 8 27 0 36"/>',
  flag: '<path d="M10 43V6M10 8h26l-6 9 6 9H10"/>',
  magnify: '<circle cx="20" cy="20" r="13"/><path d="M30 30l13 13M14 20h12M20 14v12"/>',
  shield: '<path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z"/><path d="M17 24l5 5 9-10"/>',
  drop: '<path d="M24 5C16 16 10 22 10 30a14 14 0 0 0 28 0c0-8-6-14-14-25z"/><path d="M17 31a7 7 0 0 0 7 7"/>',
  buoy: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="7"/><path d="M12 12l7 7M36 12l-7 7M12 36l7-7M36 36l-7-7"/>',
  anchor: '<circle cx="24" cy="10" r="4"/><path d="M24 14v28M14 22h20M8 30c1 8 8 12 16 12s15-4 16-12"/>',
  box: '<path d="M6 14l18-8 18 8v20l-18 8-18-8zM6 14l18 8 18-8M24 22v20"/>',
  doc: '<path d="M12 4h18l8 8v32H12z"/><path d="M30 4v8h8M18 22h14M18 29h14M18 36h8"/>',
  lock: '<rect x="9" y="20" width="30" height="22" rx="3"/><path d="M15 20v-6a9 9 0 0 1 18 0v6"/><circle cx="24" cy="31" r="3"/>',
  scales: '<path d="M24 6v34M12 40h24M8 14h32"/><path d="M8 14l-5 12a6 6 0 0 0 10 0zM40 14l-5 12a6 6 0 0 0 10 0z"/>',
  umbrella: '<path d="M4 24C4 13 13 6 24 6s20 7 20 18zM24 24v14a4 4 0 0 1-8 0"/>',
  gavel: '<path d="M26 8l10 10-8 8-10-10zM22 22L8 36M6 42h18"/>'
};
const ICON_ANIM = { book: "bob", globe: "spin", flag: "sway", magnify: "pulse", shield: "pulse", drop: "bob", buoy: "rock", anchor: "rock", box: "bob", doc: "bob", lock: "pulse", scales: "sway", umbrella: "bob", gavel: "rock" };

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
const PROG_KEY = "card21_progress_v1";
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
  zones(d) {
    const W = 640, H = 250, segs = [["Internal waters", "inside baseline", 0, 90, "#2a6f78"], ["Territorial sea", "up to 12 nm", 90, 90, "#2b8f95"], ["Contiguous zone", "up to 24 nm", 180, 90, "#3aa6a0"], ["Exclusive economic zone", "up to 200 nm", 270, 200, "#2d7fa3"], ["High seas", "beyond the EEZ", 470, 170, "#1f4f78"]];
    let s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(d.title) + '"><path d="M0 40H0V120L0 40" fill="none"/>';
    segs.forEach((g, i) => { s += '<rect x="' + g[2] + '" y="60" width="' + g[3] + '" height="130" fill="' + g[4] + '" stroke="#f0d98a" stroke-width="1.2" opacity=".9"/>'; const L = dgLines(g[0], i === 3 ? 22 : 11); s += '<text class="t" x="' + (g[2] + g[3] / 2) + '" y="' + (112 - (L.length - 1) * 8) + '" text-anchor="middle">' + L.map((l, k) => '<tspan x="' + (g[2] + g[3] / 2) + '" dy="' + (k ? 16 : 0) + '">' + esc(l) + "</tspan>").join("") + '</text><text class="t" x="' + (g[2] + g[3] / 2) + '" y="170" text-anchor="middle" opacity=".85" style="font-size:12px">' + esc(g[1]) + "</text>"; });
    s += '<path d="M90 40V200" stroke="#fff" stroke-width="2" stroke-dasharray="5 4"/><text class="t" x="90" y="30" text-anchor="middle" style="font-size:12px">baseline</text><path d="M4 215H636" stroke="#f0d98a" stroke-width="1.5"/><text class="t" x="320" y="238" text-anchor="middle" style="font-size:12px">Widths are not to scale. Distances are maximum limits measured outward from the baseline.</text></svg>';
    return s;
  },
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
      const y = 6 + i * rh, len = Math.max(24, 270 * (it[1] - mn) / ((max - mn) || 1));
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
  { t: "num", q: "UNCLOS: what is the maximum breadth of the territorial sea, in nautical miles, measured from the baselines?", a: 12, tol: 0.001, why: "UNCLOS Article 3: every State may set the breadth of its territorial sea up to a limit not exceeding 12 nautical miles." },
  { t: "num", q: "UNCLOS: the contiguous zone may not extend beyond how many nautical miles from the baselines?", a: 24, tol: 0.001, why: "UNCLOS Article 33: the contiguous zone may not extend beyond 24 nautical miles from the baselines." },
  { t: "num", q: "UNCLOS: the exclusive economic zone may not extend beyond how many nautical miles from the baselines?", a: 200, tol: 0.001, why: "UNCLOS Article 57: the EEZ shall not extend beyond 200 nautical miles from the baselines." },
  { t: "mcq", q: "Which right do ships of all States have in the territorial sea of another State?", o: ["Freedom of fishing", "Right of innocent passage", "Right to explore the seabed", "No right at all"], a: 1, why: "UNCLOS: ships of all States, coastal or land-locked, enjoy the right of innocent passage through the territorial sea." },
  { t: "mcq", q: "Which State has exclusive jurisdiction over a ship on the high seas, save in exceptional cases?", o: ["The coastal State", "The State of the cargo owner", "The flag State", "The nearest port State"], a: 2, why: "UNCLOS Article 92: ships sail under the flag of one State only and are subject to its exclusive jurisdiction on the high seas, save in exceptional cases." },
  { t: "tf", q: "A ship that uses the flags of two or more States according to convenience may claim any of those nationalities against other States.", a: false, why: "UNCLOS: such a ship may not claim any of the nationalities in question with respect to any other State and may be treated as a ship without nationality." },
  { t: "mcq", q: "Which of these is the last course of action a port State control officer would take on finding deficiencies?", o: ["Rectify within 14 days", "Rectify at the next port", "Rectify before departure", "Detention of the ship"], a: 3, why: "Detention is the last course of action, after the lighter responses." },
  { t: "mcq", q: "In maritime law, which maritime lien normally ranks first against a ship?", o: ["The oldest lien", "The most recent lien", "The lien of the largest amount", "All rank equally by law in every case"], a: 1, why: "Unlike ordinary civil liens, in maritime law the rights of the most recent lienholder are superior." },
  { t: "mcq", q: "On what date did the ISPS Code enter into force under SOLAS chapter XI-2?", o: ["1 July 1998", "1 July 2004", "25 May 1980", "20 August 2013"], a: 1, why: "IMO: the ISPS Code entered into force under SOLAS XI-2 on 1 July 2004. 1 July 1998 is the ISM Code, 25 May 1980 is SOLAS 1974 and 20 August 2013 is the MLC." },
  { t: "num", q: "CLC 1992 limit: a tanker of 20,000 gross tonnage. The limit is 3 million SDR plus 420 SDR for each unit of tonnage above 5,000. What is the limit in million SDR?", a: 9.3, tol: 0.001, why: "(20,000 - 5,000) x 420 = 6,300,000. Add 3,000,000 = 9,300,000 SDR = 9.3 million SDR." },
  { t: "tf", q: "Under the Civil Liability Convention, the owner's liability for oil pollution damage is strict, subject to a number of specific exceptions.", a: true, why: "IMO: subject to specific exceptions the liability is strict, and the owner must prove that an exception applies." },
  { t: "mcq", q: "What did the 1989 Salvage Convention introduce to protect the environment?", o: ["Special compensation for salvors", "A ban on salvage by tugs", "General average", "Compulsory arrest of the ship"], a: 0, why: "The 1989 Convention introduced special compensation for salvors who fail to earn a reward in the normal way, to encourage protection of the environment." },
  { t: "num", q: "Salvage special compensation: a salvor's expenses are 100,000. With the normal uplift of up to 30% for environmental protection, what is the highest normal amount?", a: 130000, tol: 0.001, why: "Special compensation is the salvor's expenses plus up to 30%: 100,000 + 30,000 = 130,000. A tribunal may raise it to a maximum of 100% of the expenses only if it is fair and just." },
  { t: "mcq", q: "Two ships collide and both are at fault. Under the Brussels Collision Convention 1910, how is liability shared?", o: ["Equally in every case", "Only the larger ship pays", "In proportion to the faults, or equally if the proportion cannot be determined", "Each ship pays its own loss"], a: 2, why: "If more than one party is at fault they are liable in proportion to their faults. If the proportion cannot be determined, liability is shared equally." },
  { t: "num", q: "General average (simplified teaching example): sacrifice 50,000. Total values at risk 1,000,000. Cargo A is worth 200,000. How much does the owner of Cargo A contribute?", a: 10000, tol: 0.001, why: "Contribution rate = 50,000 / 1,000,000 = 5%. 5% of 200,000 = 10,000. Real adjustments follow the York-Antwerp Rules, this is a simplified example." },
  { t: "mcq", q: "Which of these is NOT one of the three main functions of a bill of lading?", o: ["Receipt for goods loaded", "Evidence of the contract of carriage", "Document of title", "Insurance policy for the cargo"], a: 3, why: "A bill of lading is a receipt, evidence of the contract of carriage and a document of title. An insurance policy is a separate document." },
  { t: "mcq", q: "Which carriage of goods regime is NOT yet in force?", o: ["Hague-Visby Rules", "Hamburg Rules", "Rotterdam Rules", "Hague Rules"], a: 2, why: "The Rotterdam Rules were drafted in 2008 and signed in 2009 but are not yet in force." },
  { t: "mcq", q: "In which charter does the charterer take responsibility for crewing and maintaining the ship?", o: ["Voyage charter", "Time charter", "Bareboat (demise) charter", "None of them"], a: 2, why: "In a bareboat or demise charter the charterer crews and maintains the ship and takes on the owner's legal responsibilities as disponent owner." },
  { t: "num", q: "LLMC 2012 limits for property claims, ship of 40,000 gross tonnage: 1.51 million SDR base, plus 604 SDR per ton for tons 2,001 to 30,000, plus 453 SDR per ton for tons 30,001 to 40,000. What is the limit in million SDR?", a: 22.952, tol: 0.001, why: "28,000 x 604 = 16,912,000. 10,000 x 453 = 4,530,000. 1,510,000 + 16,912,000 + 4,530,000 = 22,952,000 SDR = 22.952 million SDR." },
  { t: "tf", q: "The Maritime Labour Convention, 2006 came into force on 20 August 2013.", a: true, why: "ILO: the MLC, 2006 came into force on 20 August 2013." }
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
  { k: "unclos law sea", a: "UNCLOS is the United Nations Convention on the Law of the Sea. It is the framework for the zones of the sea and the rights and duties of States: territorial sea up to 12 nautical miles, contiguous zone up to 24, exclusive economic zone up to 200, plus the continental shelf and the high seas." },
  { k: "territorial sea twelve innocent passage sovereignty", a: "The territorial sea may extend up to 12 nautical miles from the baselines. The coastal State has sovereignty there, including over the air space, seabed and subsoil. Ships of all States have the right of innocent passage." },
  { k: "contiguous zone", a: "The contiguous zone may not extend beyond 24 nautical miles from the baselines from which the territorial sea is measured." },
  { k: "eez exclusive economic zone 200", a: "The exclusive economic zone may not extend beyond 200 nautical miles from the baselines. The coastal State has sovereign rights over natural resources, and all States keep the freedoms of navigation, overflight and laying cables and pipelines." },
  { k: "continental shelf margin seabed", a: "The continental shelf is the seabed and subsoil beyond the territorial sea along the natural prolongation of the land territory to the outer edge of the continental margin, or to 200 nautical miles where the margin is shorter. Beyond 200 nautical miles the limits are set on information submitted to the Commission on the Limits of the Continental Shelf, using straight lines of no more than 60 nautical miles." },
  { k: "high seas freedom freedoms navigation fishing", a: "The high seas are open to all States. The freedoms are navigation, overflight, laying submarine cables and pipelines, building artificial islands and installations, fishing and scientific research, each with due regard for other States." },
  { k: "flag state nationality registration genuine link", a: "Ships have the nationality of the State whose flag they are entitled to fly, and there must be a genuine link between the State and the ship. The flag State registers the ship, issues documents and has exclusive jurisdiction on the high seas. A ship sails under one flag only." },
  { k: "convenience open registry flag", a: "A flag of convenience means registering a ship in a State other than the owner's. It is lawful and common: as of 2025 more than half of world deadweight tonnage is in open registries. The term is often used critically, which is why port State control exists." },
  { k: "psc port state control inspection detention mou paris tokyo", a: "Port State control is the inspection of foreign ships in port to check the ship, equipment and crew. It is a safety net behind the flag State. IMO lists nine regional MoUs such as the Paris MoU (agreed by fourteen European countries in 1982) and the Tokyo MoU. Responses go from rectifying within 14 days up to detention as the last course of action." },
  { k: "solas safety life sea", a: "SOLAS is the International Convention for the Safety of Life at Sea. The current version is from 1974 and entered into force on 25 May 1980." },
  { k: "ism code safety management", a: "The ISM Code (IMO resolution A.741(18)) became mandatory on 1 July 1998 through SOLAS chapter IX. It requires the company to run a safety management system." },
  { k: "isps security code sso cso pfso", a: "The ISPS Code entered into force under SOLAS chapter XI-2 on 1 July 2004. Part A is mandatory and Part B is guidance. It requires a Ship Security Officer, a Company Security Officer and a Port Facility Security Officer." },
  { k: "stcw training certification watchkeeping", a: "STCW sets minimum standards of training, certification and watchkeeping for seafarers." },
  { k: "marpol pollution annex annexes", a: "MARPOL has six Annexes: I oil, II noxious liquid substances in bulk, III packaged harmful substances, IV sewage, V garbage and VI air pollution. The combined 1973/78 instrument entered into force on 2 October 1983." },
  { k: "clc civil oil pollution tanker strict spill", a: "The Civil Liability Convention puts liability for oil pollution damage on the owner of the ship. It is strict, subject to specific exceptions. Ships carrying more than 2,000 tons of oil in bulk must keep insurance. Under the 1992 Protocol the limit is 3 million SDR up to 5,000 gross tonnage, 3 million plus 420 SDR per unit above 5,000 up to 140,000, and 59.7 million SDR above 140,000." },
  { k: "collision collisions colreg fault proportion brussels", a: "The Brussels Collision Convention 1910 has three rules: accidental or uncertain cause, each bears its own damage; one party at fault, that party pays; more than one at fault, liability in proportion to the faults, or equally if the proportion cannot be fixed. The COLREGs 1972 give the standard of conduct." },
  { k: "salvage reward special compensation cure", a: "The Salvage Convention 1989 (in force 14 July 1996) kept 'no cure, no pay' but added special compensation: the salvor's expenses plus up to 30% where the environment was protected. A tribunal may raise it to a maximum of 100% of the expenses if fair and just. The reward is paid in proportion to salved values." },
  { k: "general average york antwerp sacrifice contribution jettison", a: "General average means that all parties in a sea venture share, in proportion, a loss from a voluntary sacrifice made to save the whole. It needs a common danger, a voluntary sacrifice and a successful result. The York-Antwerp Rules date from 1890 and were updated in 1994, 2004 and 2016." },
  { k: "lading bill bol title receipt", a: "A bill of lading is issued by the carrier. It is a receipt for goods loaded, evidence of (or containing) the contract of carriage and a document of title. It is transferable." },
  { k: "hague visby hamburg rotterdam carriage goods", a: "Hague Rules 1924 (in force 1931), Hague-Visby (Visby Protocol 1968, in force 1977, SDR Protocol 1979, in force 1982), Hamburg Rules (1978, in force 1 November 1992). The Rotterdam Rules (2008, signed 2009) are not yet in force." },
  { k: "charterparty charter voyage time bareboat demise laytime demurrage", a: "A charterparty is a contract between shipowner and charterer. Voyage charter: one voyage, owner provides crew. Time charter: set time, charterer employs the ship. Bareboat or demise charter: charterer crews and manages the ship. Laytime is the agreed loading and unloading time and demurrage is payable if it is exceeded." },
  { k: "lien liens maritime priority", a: "A maritime lien is a privileged claim against the ship that attaches when the cause of action arises and stays hidden until a writ is issued. It can survive a change of ownership. In maritime law the most recent lien ranks first, unlike ordinary civil liens." },
  { k: "arrest ship seize", a: "Ship arrest is a court procedure that holds a ship pending determination of a claim. Common grounds include cargo damage, collision, a mortgage or lien, and unpaid pilotage or towage. The Arrest Convention 1999 entered into force on 14 September 2011." },
  { k: "llmc limitation liability limit sdr", a: "LLMC was adopted on 19 November 1976 and entered into force on 1 December 1986. The 1996 Protocol (in force 13 May 2004) raised the limits and the 2012 amendments (in force 8 June 2015) raised them again. The right to limit is lost only for intent or reckless conduct with knowledge that loss would probably result. For property claims under the 2012 limits: 1.51 million SDR up to 2,000 gross tonnage, plus 604 SDR per ton from 2,001 to 30,000, 453 from 30,001 to 70,000 and 302 above." },
  { k: "insurance hull cargo marine underwriter", a: "Marine insurance covers loss or damage to ships, cargo and related property. Hull and machinery covers the ship, cargo cover protects goods in transit. Liability risks are often covered by a P&I club." },
  { k: "club clubs protection indemnity mutual call", a: "A P&I club is a mutual association that covers open-ended liability risks. It reports to its members, not shareholders. Members pay a call instead of a fixed premium. The International Group of P&I Clubs shares very large claims." },
  { k: "mlc seafarers labour 2006 rights", a: "The Maritime Labour Convention, 2006 is the seafarers' bill of rights. It was adopted in February 2006 and came into force on 20 August 2013. It sets minimum working and living standards for seafarers." },
  { k: "arbitration new york recognition enforcement award dispute", a: "The New York Convention (adopted 10 June 1958, in force 7 June 1959) requires courts of contracting States to give effect to arbitration agreements and to recognise and enforce foreign arbitral awards." },
  { k: "exam pass mark questions quiz score passing", a: "The final exam has 20 questions on all 14 units. The pass mark is 70%, which is 14 correct answers out of 20. After you submit, every question is corrected and explained." },
  { k: "deep dive diagram diagrams drawn geometric", a: "Below the unit cards there is a Deep dive with extra explanation and diagrams drawn in code. It adds to the card text and does not repeat it." }
];
const MARINA_AR = [
  [/قانون|قوانين|تشريع/, "law"],
  [/اتفاقيه|اتفاقية|معاهده|معاهدة/, "unclos convention solas marpol"],
  [/بحر اقليمي|المياه الاقليميه/, "territorial sea"],
  [/منطقه اقتصاديه|اقتصادية/, "eez exclusive economic zone"],
  [/اعالي البحار|اعالى البحار/, "high seas freedom"],
  [/علم|دوله العلم|تسجيل/, "flag state registration"],
  [/تفتيش|ميناء|رقابه الدوله/, "port state control inspection"],
  [/تلوث/, "pollution marpol clc"],
  [/تصادم/, "collision"],
  [/انقاذ|إنقاذ/, "salvage"],
  [/خسائر مشتركه|عواره عامه|متوسط عام/, "general average"],
  [/بوليصه شحن|سند الشحن/, "bill lading"],
  [/ايجار|تشارتر|مشارطه/, "charterparty charter"],
  [/حجز السفينه|حجز سفينه/, "arrest ship"],
  [/امتياز بحري/, "maritime lien"],
  [/تحديد المسؤوليه|حد المسؤوليه/, "limitation liability llmc"],
  [/تامين|تأمين/, "insurance"],
  [/بحارة|بحاره|عمل بحري/, "mlc seafarers"],
  [/تحكيم|نزاع|محكمه/, "arbitration dispute"]
];
const MARINA_FR = [
  [/\b(qanoon|kanon|qanun|law)\b/, "law"],
  [/\b(ettefaqeya|etefaqia|ettifaqia|ittifaqia)\b/, "unclos convention solas marpol"],
  [/\b(7ar|bahr|ba7r)\b/, "territorial sea"],
  [/\b(3alam|alam|tasgeel|tasjeel)\b/, "flag state registration"],
  [/\b(ta2meen|tameen|insurance)\b/, "insurance"],
  [/\b(ta7keem|tahkeem|arbitration)\b/, "arbitration dispute"],
  [/\b(ta3ared|tasadom|tasadum|collision)\b/, "collision"],
  [/\b(enqaz|inqaz|salvage)\b/, "salvage"],
  [/\b(talawos|talawoth|pollution)\b/, "pollution marpol clc"],
  [/\b(bol|taree2|tareeq)\b/, "bill lading"],
  [/\b(7agz|hagz|hagz el safina|arrest)\b/, "arrest ship"]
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
    return { text: "I am Marina, the assistant for Card 21. I can help with any topic in maritime law and regulations: sources of maritime law, the UNCLOS maritime zones, flag State and registration, port State control, safety and security law, pollution law and liability, collision and salvage, general average, carriage of goods and the bill of lading, charterparties, liens and ship arrest, limitation of liability, marine insurance and P&I clubs, seafarers' rights and dispute resolution.", links: [] };
  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening)|salam|salaam|ahlan|ahlen|marhaba|peace|ezayak|ezzayak|izayak|sabah el|3amel eh|a3mel eh|how are you)\b/.test(s) || /^(مرحبا|اهلا|اهلين|السلام|سلام|هاي|هلا|صباح|مساء|ازيك|ازيكم|عامل ايه|اخبارك|كيفك|كيف حالك)/.test(n))
    return { text: "Hello. I am Marina. Ask me anything about maritime law and regulations. You can write in any language and I will answer in the same language.", links: [] };
  if (/^(thanks|thank you|thx|great|ok|okay|cool|shokran|shukran)\b/.test(s) || /^(شكرا|تسلم|متشكر|ميرسي|مرسي|جميل|تمام|حلو|ماشي|اوكي)/.test(n))
    return { text: "You are welcome. Ask me anything else you want to know.", links: [] };
  if (/(help|what can you do|how do you work)/.test(s) || /ساعد|مساعده|بتعمل ايه|تقدر تعمل ايه/.test(n))
    return { text: "I can explain any unit, figure or source in this card, and answer questions on maritime law, for example UNCLOS zones, flag State, port State control, MARPOL and CLC, collision and salvage, general average, bills of lading, charterparties, liens, limitation of liability, P&I clubs and the MLC. Ask in any language.", links: [] };
  return null;
}
function linkOf(r) { return { label: r.item.label, action: r.item.action, unit: r.item.unit, file: r.item.file, href: r.item.href }; }
/* Local answering works on English text (Arabic and Franco are also understood directly). */
function localAnswer(question) {
  const small = marinaSmallEn(question);
  if (small) return small;
  const arabic = marinaHasArabic(question);
  const qTokens = [...new Set(marinaTokens(question + " " + marinaBoost(question)))];
  if (!qTokens.length) return { text: "Ask me about maritime law. For example: what is the limit of the territorial sea, what is general average, or what does a bill of lading do.", links: [] };
  const faq = marinaFaqRank(qTokens);
  const ranked = MARINA_INDEX.map(item => ({ item, score: marinaScore(qTokens, item) })).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 4);
  if (faq.length) return { text: faq[0].f.a, links: ranked.slice(0, 3).map(linkOf) };
  const whole = ranked.length && qTokens.some(t => new RegExp("\\b" + t + "\\b", "i").test(ranked[0].item.text));
  if (!ranked.length || !whole) {
    return { text: "I could not match that to a topic yet. I can help with maritime law and regulations. Try rewording it with a topic word, for example UNCLOS, flag State, port State control, collision, salvage, general average, bill of lading, charterparty, lien, limitation or insurance. These units may help:", links: [1, 2, 7, 9, 12].map(n => UNITS.find(u => u.id === n)).map(u => ({ label: "Unit " + u.id + ": " + u.t, action: "unit", unit: u.id })) };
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
      if (!log.dataset.greeted) { log.dataset.greeted = "1"; add("marina", "I am Marina, the assistant for Card 21. Ask me about any unit, figure or source in this card: SOLAS and MARPOL, the ISM Code, risk assessment, life-saving appliances, fire, flooding, drills, abandon ship, GMDSS and rescue, pollution response, enclosed spaces, rest hours and incident reporting. Write in any language and I will answer in the same language."); }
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
