'use client'
import {useEffect,useState} from 'react'
import {CheckCircle2,LoaderCircle,Circle} from 'lucide-react'
const jobs=[['Build','Package the service and build a container image.'],['Test','Run unit tests and validate Terraform configuration.'],['Plan','Preview infrastructure changes in a sandbox.'],['Deploy','Apply the plan and roll out the new service.'],['Verify','Check service health and response times.']]
export default function Deploy(){
 const [step,setStep]=useState(-1)
 const busy=step>=0&&step<jobs.length
 useEffect(()=>{if(!busy)return;const timer=setTimeout(()=>setStep(i=>i+1),1150);return ()=>clearTimeout(timer)},[step,busy])
 return <section className="studio" id="deploy"><div className="eyebrow">Simulation · GitLab CI/CD</div>
 <h2>Deploy a service</h2>
 <p>Follow a sample release. No cloud resources are created.</p>
 <ol className="jobs">{jobs.map(([title],i)=><li key={title} className={step>=i?'text-brand':''}>{step>i?<CheckCircle2/>:step===i?<LoaderCircle className="spin-job"/>:<Circle/>}{title}</li>)}</ol>
 <p role="status" className="min-h-14 font-mono text-sm">{step<0?'Ready to run.':busy?jobs[step][1]:'All five checks passed. The simulated service is healthy.'}</p>
 <button className="studio-btn" disabled={busy} onClick={()=>setStep(0)}>{busy?'Running…':step<0?'Deploy':'Deploy again'}</button>
 {busy&&<button className="ml-5" onClick={()=>setStep(-1)}>Reset</button>}
 </section>
}
