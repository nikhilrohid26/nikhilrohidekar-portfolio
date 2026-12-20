export const metadata = {title:'Credentials | Nikhil K Rohidekar'}
const groups = [
 ['2026','LinkedIn Learning','Advanced Terraform|Running Kubernetes on AWS (EKS)|Introduction to IT Automation|Learning PowerShell|Kubernetes for Java Developers|Jira: Basic Administration|Kubernetes: GitOps with ArgoCD'],
 ['2025','Microsoft','GitHub Copilot Challenge'],
 ['2025','IBM','Cybersecurity Fundamentals|Cloud Computing Fundamentals'],
 ['2024','Microsoft','Microsoft Certified: Azure AI Fundamentals|Career Essentials in Data Analysis with LinkedIn'],
 ['2024','LinkedIn Learning','Learning Data Analytics 1: Foundations|Learning Data Analytics 2: Extending and Applying Core Knowledge|Introduction to Career Skills in Data Analytics'],
 ['2023','Programming Hub','Unity Certificate|Hacking Advance'],
 ['2022','Programming Hub','Ethical Hacking|Fundamentals Computers|Cyber Security|Cryptography|Building a Website'],
 ['2022','Presidency University','Building Self Confidence'],
 ['2022','Kerala Blockchain Academy','Ethereum Fundamentals Program'],
 ['2022','SkillUp Online','Machine Learning'],
 ['2022','Stravan Technologies','Data Science Using Python'],
 ['2021','Stravan Technologies','Diploma in Computer Applications|Core and Advanced Python|HTML, CSS and JavaScript|Oracle Certified Expert Database SQL|Java J2EE|C and C++'],
 ['2021','Presidency University','Effective Communication'],
]
export default function Credentials(){
 return <main className="bg-paper text-ink px-6 pt-28 pb-12"><div className="max-w-5xl mx-auto">
 <h1 className="text-4xl md:text-6xl font-playfair font-bold">Credentials &amp; training</h1>
 <p className="my-5 text-copy">Professional certifications, courses and challenges from my <a className="text-brand underline" href="https://www.linkedin.com/in/nikhilrohid/details/certifications/">LinkedIn profile</a>.</p>
 {Array.from(new Set(groups.map(g=>g[0]))).map(year=><section key={year} className="py-6 border-t border-line md:grid md:grid-cols-[110px_1fr]"><h2 className="text-brand text-2xl mb-3">{year}</h2><ul className="grid sm:grid-cols-2 gap-3">{groups.filter(g=>g[0]===year).flatMap(([,issuer,list])=>list.split('|').map(title=><li key={title} className="bg-panel rounded-xl px-5 py-4"><h3 className="font-semibold">{title}</h3><p className="text-copy text-sm mt-1">{issuer}</p></li>))}</ul></section>)}
 <a className="text-brand" href="/skills#certifications">Archer, Coralogix and additional training →</a>
 </div></main>
}
