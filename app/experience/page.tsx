import {Trophies} from '@/components/Showcase'
import ColorBends from '@/components/ColorBends';

export default function Experience() {
  const experiences = [
    {
      company: 'Archer Integrated Risk Management',
      position: 'Engineer 1 · DevOps & SaaS Operations',
      duration: 'Jul 2026 – Present',
      description: [
        'Manage production SaaS environments at Archer, including upgrades, incident response and performance troubleshooting.',
        'Automate deployments and infrastructure tasks with AWS Systems Manager, Terraform and GitLab CI/CD.',
        'Build monitors and alerts in Datadog and Coralogix. Investigate SQL Server performance and application issues.',
        'Manage Archer instances, Advanced Workflow, LDAP and single sign-on through the Archer Control Panel and related tools.',
      ],
    },
    {
      company: 'Archer Integrated Risk Management',
      position: 'Graduate Intern · DevOps & SaaS Operations',
      duration: 'Aug 2025 – Jul 2026',
      description: [
        'Supported site reliability and platform engineering across AWS Lambda, EKS, S3, IAM, CloudWatch and Route 53. Automated provisioning with Terraform and GitLab CI/CD.',
        'Built an incident triage chatbot with AWS Lambda and Amazon Bedrock. Connected pipeline and on-call alerts to Jira and Microsoft Teams.',
        'Handled service requests and change tickets, supported deployments and upgrades, and managed feature flags, environment refreshes and field history cleanup.',
        'Restored and sanitized databases, reviewed access permissions and investigated performance using SQL Server, Oracle, MySQL and SolarWinds DPA.',
        'Contributed to the team that earned the November 2025 Award of the Quarter for contributions to service delivery and operational stability.',
      ],
    },
    {
      company: 'IEEE',
      position: 'Technical Paper Reviewer · Freelance',
      duration: 'May – Oct 2025',
      description: [
        'Reviewed computing and communications research for IEEE INDISCON 2025.',
        'Provided manuscript feedback on sustainable energy, signal processing and cybersecurity for IEEE iSSSC 2025.',
      ],
    },
    {
      company: 'DXC Technology (Microsoft Vendor)',
      position: 'IT Analyst - Infrastructure Services',
      duration: 'Jun 2024 – Dec 2024',
      description: [
        'Designed, deployed, and managed enterprise-grade infrastructure spanning servers, storage, networking, Active Directory, SAP Basis, and public/private cloud environments for large-scale Microsoft enterprise clients.',
        'Administered containerized workloads using Kubernetes and Docker, supporting high-availability, fault-tolerant deployments across hybrid cloud architectures.',
        'Delivered Modern Device Management (MDM) and Intelligent Collaboration solutions, maintaining SLA compliance for a large global end-user base within the Microsoft ecosystem.',
        'Worked with global teams on infrastructure migrations, data center consolidation and upgrades.',
        'Received the Rising Star Award for Dedication & Excellence in October 2024 and the Outstanding Dedication & Resilience Award for the Microsoft project in November 2024.',
      ],
    },
    {
      company: 'Stravan Technologies',
      position: 'Data Scientist Intern',
      duration: 'Mar 2023 – Sep 2023',
      description: [
        'Built and deployed machine learning models for predictive analytics using Python, Scikit-learn, and TensorFlow, generating actionable business insights from large and complex datasets.',
        'Conducted end-to-end data pipelines encompassing collection, cleaning, preprocessing, and feature engineering to deliver production-ready datasets for model training and evaluation.',
        'Developed data visualizations and executive dashboards using Python and Tableau, translating analytical findings into clear stakeholder-facing reports.',
        'Collaborated with senior data scientists on NLP and AI research projects, improving model accuracy through iterative experimentation, hyperparameter optimization, and cross-validation.',
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-paper selection:bg-primary/30 selection:text-brand relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <ColorBends 
          colors={['#3AD4FF', '#2E57A5', '#0f172a']} 
          speed={0.15} 
          intensity={0.8}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-paper/40 via-paper to-paper z-[1] pointer-events-none" />

      
      <section className="pt-24 md:pt-28 pb-12 max-w-5xl mx-auto px-6 relative z-10">
        <div className="mb-8 space-y-3">
          <p className="font-inter text-brand text-xs font-black tracking-widest uppercase">Career Journey</p>
          <h1 className="font-inter text-4xl md:text-6xl font-black text-ink leading-tight uppercase">
            Career journey
          </h1>
          <p className="font-inter text-base md:text-lg text-copy max-w-2xl leading-relaxed font-medium">
            My path from data science and infrastructure support to DevOps and SaaS operations at Archer.
          </p>
        </div>

        <div className="space-y-0 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-cyan-300/40">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-10 md:pl-16 pb-10 last:pb-0 group">
              {/* Timeline Dot */}
              <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-paper border border-line flex items-center justify-center group-hover:border-primary/50 transition-colors duration-500">
                <div className="w-1.5 h-1.5 rounded-full bg-panel group-hover:bg-primary group-hover:shadow-[0_0_8px_rgba(58,212,255,1)] transition-all duration-500" />
              </div>

              <div className="space-y-6 rounded-2xl border border-line bg-panel p-5 md:p-8">
                <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2">
                  <div className="space-y-1">
                    <h3 className="font-inter text-2xl font-bold text-ink tracking-tight uppercase">{exp.position}</h3>
                    <p className="font-inter text-brand font-black text-xs uppercase tracking-[0.2em]">{exp.company}</p>
                  </div>
                  <div className="font-inter text-xs font-black uppercase tracking-widest shrink-0 text-brand">
                    {exp.duration}
                  </div>
                </div>
                
                <ul className="space-y-3">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-4 font-inter text-copy text-sm leading-relaxed font-medium">
                      <span className="text-brand mt-1.5 w-1 h-1 rounded-full bg-[#3AD4FF]/40 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Community Leadership & Impact */}
        <div className="mt-12 pt-8 border-t border-line">
          <div className="mb-8 space-y-3">
            <p className="font-inter text-brand text-xs font-black tracking-widest uppercase">Social Impact</p>
            <h2 className="font-inter text-3xl md:text-5xl font-black text-ink leading-tight">
              Community Leadership
            </h2>
            <p className="font-inter text-base text-copy max-w-2xl leading-relaxed font-medium">
              Driving student leadership, social impact, volunteering, and public engagement initiatives across university and district-level organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                org: 'National Service Scheme (NSS)',
                role: 'Unit Leader',
                duration: 'Oct 2022 – Sep 2023',
                desc: 'Presidency University. Led social impact drives and managed student teams for community outreach.',
              },
              {
                org: 'Department of Student Affairs (DSA)',
                role: 'Student Member',
                duration: '2021 – 2024',
                desc: 'Coordinated university-level academic and cultural activities with faculty and administration.',
              },
              {
                org: 'Rotaract Club of Presidency University',
                role: 'Community Service Director',
                duration: 'Jul 2023 – Jul 2024',
                desc: 'Led community service campaigns and district-level public engagement initiatives.',
              },
              { org: 'Rotaract Club of Presidency University', role: 'Rotaractor', duration: 'Aug 2022 – Jul 2023', desc: 'Participated in community service projects and received recognition as the most active club member.' },
              { org: 'National Service Scheme', role: 'Volunteer', duration: 'Feb 2021 – Oct 2022', desc: 'Participated in community outreach before becoming a unit leader.' },
              { org: 'People for Animals', role: 'Volunteer', duration: 'Dec 2023', desc: 'Animal welfare.' },
              { org: 'Sahana Shakthi Trust', role: 'Volunteer', duration: 'Jan 2023 – Jun 2024', desc: '' },
              { org: 'Peoples Trust', role: 'Volunteer', duration: 'Sep 2022', desc: '' },
            ].map((impact, idx) => (
              <div key={idx} className="p-8 bg-panel border border-line rounded-none hover:bg-tint transition-all duration-300 space-y-4">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="space-y-1">
                    <p className="font-inter text-[10px] text-brand font-black uppercase tracking-widest">{impact.role}</p>
                    <h3 className="font-inter text-lg font-bold text-ink leading-tight">{impact.org}</h3>
                  </div>
                  <span className="font-inter text-[9px] font-black text-copy uppercase tracking-widest shrink-0">{impact.duration}</span>
                </div>
                <p className="font-inter text-sm text-copy leading-relaxed">{impact.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10"><Trophies/></div>
      </section>

    </main>
  );
}

