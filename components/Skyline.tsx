export default function Skyline(){
 return <div className="skyline"><svg viewBox="0 0 1100 145" role="img" aria-label="Bengaluru skyline with Vidhana Soudha and the city towers">
 <defs><pattern id="windows" width="14" height="12" patternUnits="userSpaceOnUse"><rect width="6" height="5" fill="var(--windows)" x="3" y="3"/></pattern></defs>
 <circle cx="846" cy="46" r="29" fill="var(--sun)"/>
 <g className="stars" fill="white">{Array.from({length:42},(_,i)=><circle key={i} cx={i*157%1100} cy={i*i*31%80} r={i%3*.6+.6}/>)}</g>
 <path d="M0 97L40 69L130 88L210 67L310 100L450 72L580 98L720 56L830 93L990 70L1100 93V145H0Z" fill="var(--brand)" opacity=".24"/>
 {Array.from({length:29},(_,i)=>{const h=22+(i*43)%66;return <g key={i} transform={'translate('+i*39+' '+(145-h)+')'}><rect width="36" height={h} fill="var(--city)"/><rect width="36" height={h} fill="url(#windows)"/></g>})}
 <g fill="var(--city)" stroke="var(--city)" strokeWidth="3">
 <path d="M176 142V49H166V39H188L198 19L208 39H230V49H220V142Z M198 20V4"/>
 <path d="M380 145V87H474V73H521V56H579V73H626V87H720V145Z"/>
 {[404,550,696].map((x,i)=><g key={x} transform={'translate('+x+','+(i===1?56:88)+')'}><path d="M-21 0Q-22 -23 0 -30Q22 -23 21 0ZM0 -29V-42"/></g>)}
 <path d="M550 17V3L571 7L550 12"/>
 </g>
 <path d="M370 94H730M480 82H620M380 132H720M174 45H222" stroke="var(--windows)" strokeWidth="4"/>
 {Array.from({length:23},(_,i)=><rect key={i} x={393+i*14} y="100" width="6" height="26" fill="var(--windows)"/>)}
 <path d="M0 142H1100" stroke="var(--city)" strokeWidth="8"/>
 </svg><span>Bengaluru, India</span></div>
}
