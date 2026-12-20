'use client'
import {useState} from 'react'
import MiniNikhil from '@/app/journey/MiniNikhil'
const eras=[
 [2004,'school','Kensri School','Nursery through Class 10 in Bengaluru.'],
 [2018,'trophy','Technology Excellence Corp Award','I finished Class 10 at Kensri and began PCMB at Sindhi PU College.'],
 [2019,'science','Science and programming','I studied physics, chemistry, mathematics and biology alongside programming at Stravan.'],
 [2020,'book','Presidency University','I started my B.Tech in Computer Science and Engineering.'],
 [2021,'graduate','Diploma in Computer Applications','I completed my diploma with an A+ and joined NSS and Student Affairs.'],
 [2022,'service','Community leadership','I became an NSS unit leader and joined Rotaract.'],
 [2023,'data','Data science and exchange','I interned at Stravan, studied at Universiti Kuala Lumpur and became Rotaract Community Service Director.'],
 [2024,'trophy','From university to DXC','I completed my B.Tech, earned two DXC awards as an IT Analyst and began my M.Tech at Ramaiah.'],
 [2025,'review','Graduate Intern at Archer','I joined Archer, reviewed papers for two IEEE conferences and contributed to our Award of the Quarter.'],
 [2026,'laptop','Engineer 1 at Archer','I completed my M.Tech, received research recognition and moved into full-time SaaS operations.'],
] as const
export default function Career(){
 const [year,setYear]=useState(2026)
 const [,prop,title,body]=[...eras].reverse().find(e=>e[0]<=year)!
 return <section className="studio" id="time-machine">
 <div className="eyebrow">Career time machine</div>
 <div className="flex gap-5 items-center my-5">
 <div key={prop} className="shrink-0 w-20 md:w-28 pt-3" style={{transform:'scale('+(year<2018?.78:1)+')'}}><MiniNikhil kind={prop}/></div>
 <div aria-live="polite"><p className="text-brand text-3xl font-bold">{year}</p><h3>{title}</h3><p>{body}</p></div>
 </div>
 <input aria-label="Career year" type="range" min="2004" max="2026" value={year} onChange={e=>setYear(+e.target.value)} className="w-full cursor-pointer accent-cyan-600"/>
 <div className="flex justify-between text-sm">{[2004,2018,2020,2023,2026].map(y=><button key={y} onClick={()=>setYear(y)}>{y}</button>)}</div>
 </section>
}
