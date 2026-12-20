'use client'
import {useState,useRef,useLayoutEffect} from 'react'
import {ChevronDown} from 'lucide-react'
import type {Prop} from './Props'
import MiniNikhil from './MiniNikhil'
import './journey.css'

export default function Staircase({steps}:{steps:string[][]}){
 const [active,setActive]=useState(0)
 const [open,setOpen]=useState(true)
 const list=useRef<HTMLOListElement>(null)
 const hero=useRef<HTMLDivElement>(null)
 const previous=useRef(0)
 useLayoutEffect(()=>{
  const base=list.current!, figure=hero.current!
  const ledge=base.querySelectorAll<HTMLElement>('.ledge')[active]
  function place(){
   const a=base.getBoundingClientRect(),b=ledge.getBoundingClientRect()
   figure.style.transform='translate('+ (b.left-a.left+2)+'px,'+(b.top-a.top-figure.offsetHeight+2)+'px)'
  }
  place()
  if(previous.current!==active){
   figure.classList.remove('jumping')
   void figure.offsetWidth
   figure.classList.add('jumping')
   previous.current=active
  }
  const observer=new ResizeObserver(place)
  Array.from(base.children).forEach(el=>observer.observe(el))
  window.addEventListener('resize',place)
  return ()=>{observer.disconnect();window.removeEventListener('resize',place)}
 },[active])
 function visit(i:number){setActive(i);setOpen(true)}
 return <div className="stairs">
  <div className="traveler" aria-hidden="true" ref={hero}><MiniNikhil kind={steps[active][0] as Prop}/></div>
  <ol ref={list}>{steps.map(([,date,title,body,url],i)=>{
   const expanded=i===active && open
   return <li key={date+title} style={{'--rise':Math.abs(4-i%8)} as React.CSSProperties} className={expanded?'selected':''}
     onPointerEnter={e=>{if(e.pointerType==='mouse'&&i!==active)visit(i)}}>
    {expanded && title.startsWith('M.Tech graduation')&&<div className="confetti" aria-hidden="true">{Array.from({length:38},(_,j)=><i key={j} style={{left:(j*37%100)+'%',animationDelay:(j%8)*.075+'s',background:['#f3af20','#08bfd5','#ec4888','#7875ff'][j%4]}}/>)}</div>}
    <span className="ledge"  aria-hidden="true"/>
    <button type="button" aria-expanded={expanded} aria-controls={'step-'+i}
      onClick={()=>visit(i)} onFocus={e=>{if(e.target.matches(':focus-visible'))visit(i)}}
      onKeyDown={e=>{
       if(e.key==='Escape'){setOpen(false);return}
       const dir=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0
       if(!dir)return
       e.preventDefault()
       const next=Math.max(0,Math.min(steps.length-1,i+dir))
       visit(next);list.current?.querySelectorAll('button')[next].focus()
      }}>
      <span><small>{date}</small><strong>{title}</strong></span><ChevronDown size={19} aria-hidden="true"/>
    </button>
    <div id={'step-'+i} aria-hidden={!expanded} className="step-body"><div><p>{body}{url && <a href={url} tabIndex={expanded?0:-1} target="_blank" rel="noreferrer" className="block mt-2 text-brand font-semibold underline">{url.includes('easychair')?'Read the preprint':'View publication'} ↗</a>}</p></div></div>
   </li>
  })}</ol>
 </div>
}
