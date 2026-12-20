'use client'
import {useState} from 'react'
import {Trophy,Medal,Award,Sparkles,ArrowLeftRight} from 'lucide-react'
const honors=[
 ['Publication achievement','Ramaiah Institute of Technology · 2026','Certificate of Outstanding Achievement for Journal and Conference Publications during my M.Tech.'],
 ['Award of the Quarter','Archer · November 2025','Team recognition for operational stability and service delivery.'],
 ['Dedication & Resilience','DXC Technology · November 2024','Outstanding Dedication & Resilience Award for contributions to the Microsoft project.'],
 ['Rising Star','DXC Technology · October 2024','Recognized for dedication and excellence in infrastructure services.'],
 ['Board of Directors','Rotaract · 2024','Best Board of Director recognition for community service.'],
 ['Public engagement','Rotaract · 2024','Outstanding Public Engagement Initiative for the community service team.'],
 ['Most Active Leader','NSS · 2022–2023','Recognized for student leadership in community outreach.'],
 ['Most Active Member','Rotaract · 2022–2023','Recognized for active participation in club activities.'],
 ['Technology Excellence','Kensri School · Class 10','Technology Excellence Corp Award.']
]
export function Trophies(){
 const [active,set]=useState(0)
 return <section className="studio" id="trophies"><div className="eyebrow">Recognition</div><h2>Trophy room</h2>
 <p>Choose an award to see its story.</p>
 <div className="shelf">{honors.map(([title],i)=>{
 const Icon=[Award,Trophy,Medal][i%3]
 return <button key={title} aria-pressed={i===active} onClick={()=>set(i)} onFocus={()=>set(i)} onMouseEnter={()=>set(i)}>
 <Sparkles className="glint"/><Icon size={40} strokeWidth={1.7}/><span>{title}</span></button>})}</div>
 <div aria-live="polite" className="mt-5"><h3>{honors[active][1]}</h3><p>{honors[active][2]}</p></div>
 </section>
}
export function BusinessCard(){
 const [back,set]=useState(false)
 return <section className="studio" id="business-card">
 <div className="eyebrow">Digital business card</div>
 <button className="contact-flip" aria-label="Flip business card" aria-pressed={back} onClick={()=>set(!back)}>
 <span className="flip-inner">
 <span className="card-side"><img src="/nikhilpic.jpg" alt="" className="rounded-full object-cover object-left w-16 h-16 mb-3"/><strong>Nikhil K Rohidekar</strong><span>Engineer 1 · SaaS Operations</span><span>Archer Integrated Risk Management</span><span className="mt-3 text-cyan-200">Bengaluru, India</span></span>
 <span className="card-side card-back"><img src="/contact-qr.png" alt="Scan to save Nikhil’s contact details" width="184" height="184"/><span>Scan to save my contact</span></span>
 </span></button>
 <div className="flex gap-x-5 gap-y-3 flex-wrap items-center text-brand font-semibold text-sm">
 <button className="inline-flex gap-2" onClick={()=>set(!back)}><ArrowLeftRight size={18}/>{back?'Show profile':'Show QR code'}</button>
 <a href="/Nikhil.vcf" download>Save contact</a><a href="mailto:nikhilrohid@gmail.com">Email</a><a href="https://www.linkedin.com/in/nikhilrohid/">LinkedIn ↗</a><a href="/contact">Message</a>
 </div></section>
}
