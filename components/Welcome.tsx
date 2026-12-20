'use client'
import {useEffect,useRef} from 'react'
import {RotateCcw} from 'lucide-react'
import './welcome.css'

let greeted=false
export default function Welcome(){
 const modal=useRef<HTMLDialogElement>(null)
 const photo=useRef<HTMLImageElement>(null)
 const actor=useRef<HTMLDivElement>(null)
 const asset=useRef<HTMLImageElement>(null)
 async function play(auto=false){
  const dialog=modal.current, person=actor.current, portrait=photo.current
  if(!dialog||!person||!portrait||dialog.open)return
  try{await asset.current?.decode()}catch{return}
  if(!dialog.isConnected||dialog.open||document.hidden)return
  const r=portrait.getBoundingClientRect()
  if(auto && (location.hash||scrollY>20||r.bottom<0||matchMedia('(prefers-reduced-motion: reduce)').matches))return
  dialog.showModal()
  const w=person.offsetWidth
  const x=r.left+r.width*.33-(innerWidth*.5-w*.07)
  const y=r.top+r.height*.22-(person.offsetTop+w*.22)
  person.style.setProperty('--launch','translate('+x+'px,'+y+'px) scale('+(r.width*.5/w)+')')
  dialog.classList.add('welcoming')
  greeted=true
 }
 useEffect(()=>{
  if(greeted)return
  if(performance.getEntriesByType('navigation').some(e=>(e as PerformanceNavigationTiming).type==='reload') && !location.hash) window.scrollTo(0,0)
  const timer=setTimeout(()=>play(true),350)
  return ()=>clearTimeout(timer)
 },[])
 return <>
  <button className="relative block w-full cursor-pointer" onClick={()=>play()} aria-label="Replay Nikhil’s welcome" aria-haspopup="dialog">
   <img ref={photo} src="/nikhilpic.jpg" width="800" height="533" alt="Nikhil K Rohidekar" className="w-full h-auto block"/>
   <span className="absolute bottom-2 right-3 bg-slate-950/90 text-white text-xs flex gap-1 items-center rounded-full py-1.5 px-3"><RotateCcw size={13}/>Replay</span>
  </button>
  <dialog ref={modal} className="hello-stage" aria-labelledby="hello-title" onClose={e=>e.currentTarget.classList.remove('welcoming')} onClick={()=>modal.current?.close()}>
    <button type="button" className="hello-skip" onClick={()=>modal.current?.close()}>Skip intro →</button>
    <h2 id="hello-title" className="font-playfair">Hey, I’m <span>Nikhil.</span></h2>
    <div ref={actor} className="hello-actor" aria-hidden="true" onAnimationEnd={e=>{if(e.target===actor.current)modal.current?.close()}}>
      <img ref={asset} className="hello-body" src="/welcome.png" alt=""/>
      <img className="hello-hand" src="/welcome.png" alt=""/>
    </div>
  </dialog>
 </>
}
