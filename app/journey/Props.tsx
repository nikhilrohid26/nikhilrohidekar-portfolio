import {PawPrint,Heart,Cloud,Globe2,Rocket,ChartColumn,School,FileCheck2,ClipboardCheck,Users,FlaskConical} from 'lucide-react'
const symbols={animal:PawPrint,service:Heart,cloud:Cloud,exchange:Globe2,space:Rocket,data:ChartColumn,school:School,certificate:FileCheck2,review:ClipboardCheck,leader:Users,science:FlaskConical}
export type Prop=keyof typeof symbols|'trophy'|'book'|'graduate'|'laptop'
export function Accessory({kind}:{kind:Prop}){
 const icon=kind in symbols?symbols[kind as keyof typeof symbols]:null
 const Icon=icon||Heart
 return <>
 {kind==='graduate'&&<g stroke="#0c233a" strokeWidth="2"><path fill="#112e59" d="M18 2h44v12Q40 4 18 14Z"/><path d="M4 0L40 -12L76 0L40 10Z" fill="#244b81"/><path d="M40 0L72 2V20" fill="none" stroke="#ffc03b" strokeWidth="3"/><circle cx="72" cy="20" r="4" fill="#ffc03b"/></g>}
 <g className="souvenir" key={kind}>
 <path d="M17 65L27 77M64 65L53 77" stroke="#264868" strokeWidth="12" strokeLinecap="round"/>
 {kind==='book'?<g stroke="#152e53" strokeWidth="2.5">
 <path d="M12 54L40 60L68 54V81L40 87L12 81Z" fill="#007dbb"/>
 <path fill="#fffbdf" d="M15 51Q29 48 40 55Q50 48 65 51V76Q52 74 40 81Q28 74 15 76Z"/>
 <path d="M40 55V80M20 58L34 61M20 65L34 68M46 61L60 58M46 68L59 65" stroke="#7a5b34"/>
 </g>:kind==='trophy'?<g stroke="#8f4809" strokeWidth="2">
 <path d="M26 56H14Q14 72 32 71M54 56H66Q66 72 48 71" stroke="#ed910b" strokeWidth="5" fill="none"/>
 <path d="M23 51H57Q56 71 44 74V80H53V86H27V80H36V74Q24 71 23 51Z" fill="#ffbe16"/>
 <path d="M40 53L43 59L50 60L45 64L46 70L40 67L34 70L35 64L30 60L37 59Z" fill="#fff8b6" stroke="none"/>
 </g>:kind==='laptop'?<g><rect x="14" y="52" width="52" height="30" rx="4" fill="#14345a" stroke="#72dfff" strokeWidth="3"/><path d="M33 61L26 67L33 73M47 61L54 67L47 73M43 58L37 76" stroke="#82faff" strokeWidth="3" fill="none"/><rect x="9" y="81" width="62" height="5" rx="2" fill="#85cfe8"/></g>:kind==='graduate'?<g transform="rotate(-16 40 68)"><rect x="14" y="60" width="52" height="17" rx="6" fill="#fffbda" stroke="#a17a35" strokeWidth="2"/><path d="M35 61H45V86L40 81L35 86Z" fill="#cd3434"/></g>:<g>
 <rect x="19" y="49" width="42" height="39" rx="9" stroke="#173958" strokeWidth="2" fill="#f3faff"/>
 <Icon x="24" y="52" width="32" height="32" color={['service','animal'].includes(kind)?'#ce324a':'#075889'} strokeWidth={2.8} fill={kind==='service'?'#fb5472':'none'}/>
 </g>}
 <g fill="#d88c57" stroke="#96502d" strokeWidth="1.5">
 <ellipse cx={kind==='trophy'?29:18} cy={kind==='trophy'?80:74} rx="6" ry="5"/><ellipse cx={kind==='trophy'?51:62} cy={kind==='trophy'?80:74} rx="6" ry="5"/>
 </g>
 </g></>
}
