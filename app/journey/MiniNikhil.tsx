import {useId} from 'react'
import {Accessory,type Prop} from './Props'
export default function MiniNikhil({kind}:{kind:Prop}){
 const id=useId()
 return <svg viewBox="0 0 80 106" width="100%" height="100%" aria-hidden="true">
  <ellipse cx="40" cy="102" rx="24" ry="3" fill="#0a3456" opacity=".2"/>
  <g stroke="#132639" strokeWidth="11" strokeLinecap="round" fill="none">
   <path className="legA" d="M34 76L31 96H26"/><path className="legB" d="M46 76L49 96H55"/>
  </g>
  <path d="M30 55L17 66M50 55L63 66" stroke="#203b55" strokeWidth="12" strokeLinecap="round"/>
  <path fill="#14283d" d="M25 53Q40 43 55 53L58 80H22Z"/>
  <path fill="#2383a4" d="M31 51H49L42 77H38Z"/><path fill="#33516a" d="M24 53L32 50L39 78L26 62L30 59ZM56 53L48 50L41 78L54 62L50 59Z"/>
  <rect x="34" y="41" width="12" height="14" rx="5" fill="#a95e3a"/>
  <defs><clipPath id={id}><path d="M13 19 Q12 1 38 0 Q67 0 66 25 L62 37 Q57 50 40 51 Q20 50 16 37 Z"/></clipPath></defs>
  <g clipPath={"url(#"+id+")"}>
    <svg x="12" y="0" width="56" height="52" viewBox="171 16 165 171" preserveAspectRatio="xMidYMid slice">
      <image href="/nikhilpic.jpg" width="800" height="533"/>
    </svg>
  </g>
  <Accessory kind={kind}/>
 </svg>
}
