'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
const areas=[
 [44,19,'AWS infrastructure','I use Terraform and GitLab CI/CD to provision AWS environments.','/experience'],
 [68,33,'Container operations','I work with Docker and Kubernetes to deploy containerized services.','/skills'],
 [42,68,'Monitoring','I use Datadog and Coralogix to trace production issues and investigate performance.','/experience'],
 [86,66,'Quantum research','I studied sleep disorder prediction using quantum classifiers.','/research']
] as const
export default function EngineeringLab(){
 const video=useRef<HTMLVideoElement>(null)
 const [playing,setPlaying]=useState(false)
 useEffect(()=>{
  const media=video.current!
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>{if(motion.matches) media.pause(); else media.play().catch(()=>{})}
  sync()
  motion.addEventListener('change',sync)
  return ()=>motion.removeEventListener('change',sync)
 },[])
 const [active,setActive]=useState(0)
 const [,,title,detail,url]=areas[active]
 return <figure id="engineering-lab" className="scroll-mt-24 w-full max-w-[570px] mx-auto lg:row-span-2 lg:col-start-1 lg:row-start-1">
  <div className="relative">
   <video ref={video} loop muted playsInline preload="auto" poster="/engineering-lab.png" width="1254" height="1254"
    onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}
    className="block w-full h-auto rounded-2xl" src="/engineering-lab.mp4"
    aria-label="Animated engineering lab with Nikhil, flowing network lights, server monitors and quantum computing equipment."/>
   <button type="button" className="absolute bottom-3 right-3 bg-slate-950/90 text-white text-xs font-semibold rounded-full px-4 py-2 cursor-pointer border border-white/60"
    onClick={()=>{const el=video.current!;if(el.paused)el.play().catch(()=>{});else el.pause()}}>
    {playing?'Pause animation':'Play animation'}
   </button>
   <span aria-hidden="true" className="lab-sky"/>
   {areas.map(([x,y,label],i)=><button key={label} type="button" aria-label={label} aria-pressed={i===active} aria-controls="lab-detail"
    onPointerEnter={e=>{if(e.pointerType==='mouse')setActive(i)}} onClick={()=>setActive(i)} onFocus={()=>setActive(i)}
    style={{left:x+'%',top:y+'%'}} className="absolute -translate-x-1/2 -translate-y-1/2 size-11 grid place-items-center cursor-pointer rounded-full focus-visible:ring-4 ring-white">
    <span className="size-7 rounded-full grid place-items-center border-2 border-white shadow-lg bg-slate-950 text-white font-bold text-sm" style={i===active?{background:'#78ecff',color:'#082235'}:{}}>{i+1}</span>
   </button>)}
  </div>
  <figcaption id="lab-detail" aria-live="polite" className="pt-3 text-sm text-copy">
   <div className="flex items-center justify-between gap-2"><Link href={url} className="font-bold text-brand">{title} →</Link><a href="/engineering-lab.mp4" target="_blank" rel="noreferrer" className="text-brand underline">Full size ↗</a></div>
   <p className="mt-1">{detail}</p>
  </figcaption>
 </figure>
}
