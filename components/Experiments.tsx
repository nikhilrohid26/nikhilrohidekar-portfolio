'use client'
import {useState} from 'react'
const papers=[
 ['Cloud scheduling','How can a scheduler distribute incoming tasks across different machines? The dots illustrate jobs moving from a queue to three workers.','https://ieeexplore.ieee.org/document/11280907'],
 ['Sleep classification','How can a model distinguish sleep patterns? The colored points represent sample feature groups, with a separating boundary.','https://doi.org/10.1109/NQComp68334.2026.11497707'],
 ['Video prediction','How can previous frames help predict the next one? The dotted circle shows a predicted position from a short motion sequence.','https://doi.org/10.1109/NMITCON65824.2025.11188146']
]
export function ResearchLab(){
 const [active,set]=useState(0)
 return <section className="studio" id="experiments"><div className="eyebrow">Research laboratory</div><h2>Explore an experiment</h2>
 <div className="choices">{papers.map(([label],i)=><button key={label} aria-pressed={i===active} onClick={()=>set(i)}>{label}</button>)}</div>
 <svg className="diagram" viewBox="0 0 500 185" role="img" aria-label={papers[active][0]+' illustration'} key={active}>
 <defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#264563"/></pattern></defs><rect width="500" height="185" fill="url(#grid)"/>
 {active===0?<g><text x="28" y="98">Queue</text>{[35,92,150].map((y,i)=><g key={y}><path d={'M86 92 C220 92 245 '+y+' 365 '+y} stroke="#60cdee" fill="none" strokeWidth="2"/><circle className="job-packet" r="6" style={{offsetPath:'path("M86 92 C220 92 245 '+y+' 365 '+y+'")',animationDelay:-i*.65+'s'}} fill="#ffcc69"/><rect x="368" y={y-18} width="109" height="36" rx="7" fill="#1b4961"/><text x="382" y={y+6}>Worker {i+1}</text></g>)}</g>
 :active===1?<g>{Array.from({length:48},(_,i)=><circle key={i} cx={55+i*41%155+(i%2)*220} cy={37+(i*i*7)%115} r="5" fill={i%2?'#ffce76':'#43dcfa'} className="pulse-point" style={{animationDelay:-i*.18+'s'}}/>)}<path d="M288 12L215 174" stroke="white" strokeDasharray="6 5" strokeWidth="2" className="flowline"/></g>
 :<g>{[0,1,2,3].map(i=><g key={i} transform={'translate('+(12+i*123)+' 26)'}><rect width="106" height="104" rx="8" fill="#18344d" stroke="#68d6f7"/><circle cx={21+i*21} cy={78-i*16} r="14" fill={i===3?'none':'#71e7fd'} stroke={i===3?'#ffd071':'#71e7fd'} strokeWidth="3" strokeDasharray={i===3?'4 3':undefined} className="frame-ball" style={{animationDelay:i*.55+'s'}}/><text x="53" y="130" textAnchor="middle">{i===3?'Predicted':'Frame '+(i+1)}</text></g>)}</g>}
 </svg>
 <p aria-live="polite">{papers[active][1]}</p>
 <div className="flex flex-wrap justify-between gap-2 mt-4 text-sm"><small>Illustration with sample data</small><a className="font-bold text-brand" href={papers[active][2]} target="_blank" rel="noreferrer">Read IEEE paper ↗</a></div>
 </section>
}
const stacks=[
 ['Deployments','GitLab CI/CD','Git','Terraform','Docker','AWS EKS'],
 ['Reliability','Incident response','Datadog','Coralogix','SQL Server','Jira'],
 ['Research','Python','Qiskit','TensorFlow','NumPy','OpenCV']
]
export function SkillMap(){
 const [i,set]=useState(0)
 return <section className="studio mb-8" id="skill-map"><div className="eyebrow">Connected skills</div>
 <div className="choices">{stacks.map(([label],j)=><button key={label} aria-pressed={i===j} onClick={()=>set(j)}>{label}</button>)}</div>
 <svg viewBox="0 0 480 200" className="diagram" key={i} aria-label={stacks[i].slice(1).join(', ')} role="img">
 {[[85,42],[395,42],[85,158],[395,158],[240,100]].map(([x,y],j)=><g key={j}>
 {j<4&&<line x1="240" y1="100" x2={x} y2={y} stroke="#67deff" strokeDasharray="6 6" strokeWidth="2" className="flowline"/>}
 <rect x={x-72} y={y-21} width="144" height="42" rx="18" fill={j===4?'#075e77':'#1e3854'} stroke="#70dfff"/>
 <text x={x} y={y+5} textAnchor="middle">{stacks[i][j===4?1:j+2]}</text></g>)}</svg></section>
}
