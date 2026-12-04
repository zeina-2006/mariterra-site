// Edit file names here if your card pages are named differently.
const CARDS={
 nav:{t:'Maritime Navigation',f:'maritime-navigation.html'},
 enav:{t:'Electronic Navigation',f:'electronic-navigation.html'},
 diesel:{t:'Marine Diesel Engines',f:'marine-diesel-engines.html'},
 prop:{t:'Marine Propulsion Systems',f:'marine-propulsion-systems.html'},
 naval:{t:'Naval Architecture',f:'naval-architecture.html'},
 stab:{t:'Ship Stability & Hydrodynamics',f:'ship-stability.html'},
 design:{t:'Ship Design & Construction',f:'ship-design-construction.html'},
 transport:{t:'Maritime Transport & Logistics',f:'maritime-transport-logistics.html'},
 port:{t:'Port Operations',f:'port-operations.html'},
 cargo:{t:'Cargo Handling & Stowage',f:'cargo-handling-stowage.html'},
 safety:{t:'Maritime Safety & Emergency',f:'maritime-safety.html'},
 law:{t:'Maritime Law & Regulations',f:'maritime-law.html'},
 auto:{t:'Automation & Control Systems',f:'automation-control-systems.html'},
 aux:{t:'Auxiliary Machinery',f:'auxiliary-machinery.html'},
 celnav:{t:'Celestial Navigation',f:'celestial-navigation.html'},
 hydro:{t:'Hydrography',f:'hydrography.html'},
 elec:{t:'Marine Electrical Engineering',f:'marine-electrical-engineering.html'},
 met:{t:'Marine Meteorology',f:'marine-meteorology.html'},
 radar:{t:'Radar & ARPA',f:'radar-arpa.html'},
 struct:{t:'Ship Structures',f:'ship-structures.html'},
 thermo:{t:'Thermodynamics & Fluid Mechanics',f:'thermodynamics-fluid-mechanics.html'},
 env:{t:'Marine Environment & Oceanography',f:'marine-environment-oceanography.html'}
};
const link=k=>`<a class="tag" href="${CARDS[k].f}">${CARDS[k].t}</a>`;
function filter(inputId,selector){
 const i=document.getElementById(inputId),all=[...document.querySelectorAll(selector)],e=document.querySelector('.empty');
 const run=()=>{const q=i.value.toLowerCase().trim();let n=0;
  all.forEach(x=>{const ok=x.textContent.toLowerCase().includes(q)&&(!window.cat||window.cat==='all'||x.dataset.cat===window.cat);x.style.display=ok?'':'none';if(ok)n++});
  if(e)e.style.display=n?'none':'block'};
 i.addEventListener('input',run);window.runFilter=run;
}