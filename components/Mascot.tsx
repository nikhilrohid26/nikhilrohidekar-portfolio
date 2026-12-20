import MiniNikhil from '@/app/journey/MiniNikhil'
export default function Mascot({pose}:{pose:'walk'|'wave'|'work'|'mail'|'ride'}){
 return <span className={'mascot '+pose} aria-hidden="true">
  <MiniNikhil kind="laptop"/>
  {pose==='wave'&&<svg className="hello-arm" viewBox="0 0 80 106"><path d="M61 65L74 46" stroke="#20426b" strokeWidth="10" strokeLinecap="round"/><path d="M72 45L67 38M72 44L71 34M75 44L76 34M77 44L81 37" stroke="#d89260" strokeWidth="4" strokeLinecap="round"/><circle cx="74" cy="43" r="6" fill="#d89260"/></svg>}
  {pose==='mail'&&<svg viewBox="0 0 80 106"><rect x="12" y="52" width="56" height="32" rx="4" fill="#fff" stroke="#0877ad" strokeWidth="3"/><path d="M13 54L40 73L67 54" stroke="#0877ad" strokeWidth="3" fill="none"/></svg>}
 </span>
}
