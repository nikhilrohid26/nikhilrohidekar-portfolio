'use client'
import {useState,useEffect} from 'react'
import {ArrowUp,Rocket} from 'lucide-react'
import Mascot from './Mascot'
export default function Companion(){
 const [pose,setPose]=useState<'walk'|'wave'|'work'>('wave')
 const [hidden,setHidden]=useState(false)
 const [top,setTop]=useState(false)
 const [flight,setFlight]=useState(false)
 useEffect(()=>{
  const scroll=()=>setTop(window.scrollY>450)
  scroll();window.addEventListener('scroll',scroll,{passive:true})
  const sequence=['wave','walk','walk','work','walk','walk'] as const
  let index=0
  const clock=setInterval(()=>{index=(index+1)%sequence.length;setPose(sequence[index])},3200)
  return ()=>{clearInterval(clock);window.removeEventListener('scroll',scroll)}
 },[])
 useEffect(()=>{if(!flight)return
  const timer=setTimeout(()=>setFlight(false),1050)
  return ()=>clearTimeout(timer)
 },[flight])
 return <>
  {!hidden&&<div className="buddy-strip" aria-hidden="true"><div className={'walker '+(pose==='walk'?'walking':'waiting')} style={{visibility:flight?'hidden':'visible'}}><Mascot pose={pose}/></div></div>}
  <button className="buddy-toggle" aria-label={hidden?'Show Mini Nikhil':'Hide Mini Nikhil'} title={hidden?'Show Mini Nikhil':'Hide Mini Nikhil'} onClick={()=>setHidden(!hidden)}>{hidden?'Show Mini':'Hide Mini'}</button>
  {(top||flight)&&<button aria-label="Back to top" className={'lift '+(flight?'launch':'')} onClick={()=>{
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   if(!reduced)setFlight(true)
   window.scrollTo({top:0,behavior:reduced?'instant':'smooth'})
  }}><Mascot pose="ride"/><Rocket size={28}/><ArrowUp size={14}/></button>}
 </>
}
