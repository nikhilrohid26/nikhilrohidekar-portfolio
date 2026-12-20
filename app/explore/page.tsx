import Career from '@/components/Career'
import Deploy from '@/components/Deploy'
import {ResearchLab} from '@/components/Experiments'
import {BusinessCard,Trophies} from '@/components/Showcase'
export const metadata={title:'Explore | Nikhil K Rohidekar'}
export default function Explore(){
 return <main className="max-w-5xl mx-auto px-4 pt-28 pb-12">
 <p className="eyebrow">Nikhil K Rohidekar</p><h1 className="font-playfair text-5xl font-bold mt-2">Explore my work</h1>
 <div className="choices mb-6">{[['time-machine','Career'],['deploy','Deploy'],['trophies','Awards'],['experiments','Research'],['business-card','Contact card']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</div>
 <div className="grid md:grid-cols-2 gap-5"><Career/><Deploy/></div>
 <div className="grid gap-5 mt-5"><ResearchLab/><Trophies/><div className="max-w-xl w-full mx-auto"><BusinessCard/></div></div>
 </main>
}
