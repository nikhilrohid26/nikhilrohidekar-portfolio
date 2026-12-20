import Career from '@/components/Career'
import Link from 'next/link'
import Staircase from './Staircase'

export const metadata = {title:'My Journey | Nikhil K Rohidekar'}
const steps = [
 ['laptop','Jul 2026 – Present','Engineer 1 · SaaS Operations at Archer','Archer promoted me from Graduate Intern to Engineer 1 on July 6, 2026. I automate deployments with PowerShell, GitLab CI/CD and Terraform, manage SaaS environments and troubleshoot application and SQL Server performance.'],
 ['graduate','Jul 2026','M.Tech graduation · Ramaiah Institute of Technology','I completed my M.Tech in Computer Network Engineering with a grade of 8.75. During my final year, I balanced my graduate internship at Archer with research in cloud scheduling, quantum machine learning and phishing detection.'],
 ['trophy','2026','Research recognition','Ramaiah Institute of Technology awarded me the Certificate of Outstanding Achievement for Journal and Conference Publications. I had the highest publication count among students in my department.'],
 ['cloud','Jul 2026','Cloud automation training','I completed Advanced Terraform, Running Kubernetes on AWS (EKS), Introduction to IT Automation and Learning PowerShell. Earlier in the year I studied Jira administration and GitOps with Argo CD.'],
 ['book','2026 · IEEE NQComp','Quantum sleep research','I presented our work on sleep disorder prediction using variational quantum classifiers and quantum support vector machines. The paper appears on pages 711–717 of the NQComp proceedings.','https://doi.org/10.1109/NQComp68334.2026.11497707'],
 ['book','During my M.Tech','Scheduling workloads across cloud environments','My co-authors and I applied proximal policy optimization to distribute workloads across heterogeneous cloud environments.','https://ieeexplore.ieee.org/document/11280907'],
 ['trophy','Nov 2025','Award of the Quarter at Archer','My team received the Award of the Quarter for operational stability and service delivery. I contributed to infrastructure automation and incident response.'],
 ['laptop','Aug 2025 – Jul 2026','Graduate Intern at Archer','From August 4, 2025 to July 3, 2026, I worked on site reliability and platform engineering in DevOps and SaaS Operations. I automated AWS provisioning, supported database restores and set up on-call alerts. I built an incident triage chatbot using Lambda and Amazon Bedrock.'],
 ['book','2025 · IEEE NMITCON','Predicting the next video frame','My paper on sequence-based image prediction combined generative adversarial networks with LSTM models to predict what comes next in a video.','https://doi.org/10.1109/NMITCON65824.2025.11188146'],
 ['review','Aug 2025 · IEEE iSSSC','Technical paper reviewer','I reviewed manuscripts on sustainable energy, signal processing and cybersecurity for the third International Symposium on Sustainable Energy, Signal Processing, and Cybersecurity.'],
 ['cloud','May – Jul 2025','Cloud, security and AI tools','I completed IBM Cloud Computing Fundamentals and Cybersecurity Fundamentals, followed by the Microsoft GitHub Copilot Challenge.'],
 ['review','May 2025 · IEEE INDISCON','Technical paper reviewer','I evaluated research in computing, communications and interdisciplinary technologies for the sixth IEEE India Council International Subsections Conference.'],
 ['book','Dec 2024','Started my M.Tech at Ramaiah Institute of Technology','I began postgraduate study in Computer Network Engineering. My coursework included cloud computing and big data.'],
 ['certificate','Nov 2024','Microsoft Azure AI Fundamentals','I earned the Microsoft Azure AI Fundamentals certification after studying data analytics through Microsoft and LinkedIn Learning.'],
 ['trophy','Nov 2024','Outstanding Dedication & Resilience','DXC Technology recognized my contributions to the Microsoft project with its Outstanding Dedication & Resilience Award.'],
 ['trophy','Oct 2024','Rising Star at DXC','I received the Rising Star Award for Dedication & Excellence while working in infrastructure services.'],
 ['laptop','Jun – Dec 2024','IT Analyst at DXC Technology','I supported Microsoft client infrastructure across servers, storage, Active Directory, networking and cloud environments. I also worked on device management and migrations.'],
 ['graduate','2024','B.Tech graduation · Presidency University','I completed my degree in Computer Science and Engineering with a specialization in blockchain. My undergraduate work included research into security and privacy in distributed systems.'],
 ['trophy','May 2024','Community service awards','The Rotaract Club of Presidency University recognized my work with Best Board of Director and Outstanding Public Engagement honors for community service.'],
 ['animal','Dec 2023','People for Animals','I volunteered with People for Animals, extending my community service work to animal welfare.'],
 ['book','2023 · MRTM','Banking database research','I studied how NoSQL databases can scale while protecting banking data. The work focused on security and scalability for banking applications.'],
 ['book','2023 · EasyChair','Security, privacy and trust in blockchain','In this preprint, we explored how decentralized ledgers handle trust and privacy.','https://easychair.org/publications/preprint/XMDZ'],
 ['exchange','Aug 2023','Universiti Kuala Lumpur','After receiving an exchange offer from Presidency University, I studied computer systems networking and telecommunications in Malaysia.'],
 ['leader','Jul 2023 – Jul 2024','Rotaract Community Service Director','I led community service campaigns at the Rotaract Club of Presidency University and coordinated public engagement initiatives across RI District 3192.'],
 ['data','Mar – Sep 2023','Data Scientist Intern at Stravan','I prepared datasets, trained predictive models in Python using scikit-learn and TensorFlow, and built Tableau dashboards to explain the results.'],
 ['service','Jan 2023 – Jun 2024','Sahana Shakthi Trust','I volunteered with Sahana Shakthi Trust alongside my undergraduate studies and community leadership roles.'],
 ['space','Jan 2023','Space astronomy recommendation','At Presidency University I received a faculty recommendation for a summer program in space astronomy at the Space Telescope Science Institute.'],
 ['leader','Oct 2022 – Sep 2023','NSS Unit Leader','I coordinated student teams at Presidency University and led community outreach drives. I was recognized as Most Active Leader for 2022–23.'],
 ['service','Sep 2022','Peoples Trust','I volunteered with Peoples Trust while studying at Presidency University.'],
 ['service','Aug 2022 – Jul 2023','Rotaract member','I volunteered on community service projects and was recognized as the most active member of the club before taking on a director role.'],
 ['laptop','2022','Machine learning and blockchain','I studied Python for data science at Stravan, machine learning through SkillUp Online and Ethereum fundamentals at Kerala Blockchain Academy.'],
 ['graduate','Nov 2021','Diploma in Computer Applications','I completed my diploma at Stravan Technologies with an A+ grade. My training included Python, Java, SQL and web development.'],
 ['service','Feb 2021 – Oct 2022','NSS volunteer','I joined the National Service Scheme at Presidency University to work on student-led community outreach. I later became a unit leader.'],
 ['leader','2021 – 2024','Department of Student Affairs','As a student member at Presidency University, I coordinated academic and cultural events with faculty and administrators.'],
 ['book','2020','Started my B.Tech at Presidency University','I began studying computer science in Bengaluru, with a focus on programming, data mining and computer networks.'],
 ['graduate','2020','Completed pre-university studies','I completed the PCMB program at Sindhi PU College before moving into computer science and engineering.'],
 ['laptop','Aug 2018','Started programming at Stravan Technologies','Alongside my pre-university studies, I began learning programming fundamentals in C and C++.'],
 ['science','2018','Sindhi PU College','I took the PCMB combination for my pre-university studies, covering physics, chemistry, mathematics and biology.'],
 ['trophy','2018 · Class 10, Kensri School','Technology Excellence Corp Award','I received the Technology Excellence Corp Award during my final year at Kensri School.'],
 ['school','2004 – 2018','Kensri School','My journey began in nursery at Kensri School, where I studied through Class 10 under the CBSE curriculum.'],
]
export default function Journey(){
 return <main className="bg-paper text-ink pt-24 pb-12 px-4">
  <div className="max-w-4xl mx-auto">
   <p className="text-brand text-xs uppercase tracking-widest">Bengaluru · Present to 2004</p>
   <h1 className="font-playfair text-5xl md:text-6xl font-bold my-2">My Journey</h1>
   <p className="text-copy text-sm">Hover or tap a step to explore it. Use the arrow keys to move between steps.</p>
   <div className="mt-4"><Career/></div>
   <Staircase steps={steps}/>
   <div className="flex flex-wrap gap-6 text-brand mt-8"><Link href="/experience">Experience →</Link><Link href="/research">Research →</Link><Link href="/certifications">Credentials →</Link></div>
  </div>
 </main>
}
