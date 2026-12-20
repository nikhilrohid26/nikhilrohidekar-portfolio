import {SkillMap} from '@/components/Experiments'
import ColorBends from '@/components/ColorBends';

export default function Skills() {
  const skillCategories = [
    {category: 'Network Engineering', icon: '🌐', skills: ['ns-3', 'TCP/IP', 'OSPF', 'Wireshark', 'DNS', 'Python sockets']},
    {category: 'Applied AI & Research', icon: '🔬', skills: ['Qiskit', 'Federated learning', 'TensorFlow', 'scikit-learn', 'OpenCV', 'Tableau']},
    {category: 'IoT & Applications', icon: '📡', skills: ['AWS IoT Core', 'MQTT', 'Sensor integration', 'Kotlin', 'Firebase', 'Java', 'C++']},

    {category: 'SaaS Operations', icon: '⚙️', skills: ['Archer ACP', 'Advanced Workflow', 'LDAP', 'SSO', 'Feature flags', 'Instance upgrades']},
    {category: 'Production Support', icon: '📊', skills: ['Datadog', 'Coralogix', 'SolarWinds DPA', 'Jira', 'Incident response', 'Change management']},
    {category: 'Automation & Data', icon: '💻', skills: ['PowerShell', 'AWS Systems Manager', 'Amazon Bedrock', 'SQL Server', 'Oracle', 'MySQL']},

    {
      category: 'Cloud Orchestration',
      icon: '☁️',
      skills: ['Kubernetes (EKS/GKE)', 'Docker', 'Helm', 'Terraform', 'Istio', 'AWS/GCP'],
    },
    {
      category: 'Automation & CI/CD',
      icon: '⚙️',
      skills: ['GitLab CI', 'GitHub Actions', 'ArgoCD', 'Jenkins', 'Ansible', 'Python'],
    },
    {
      category: 'Observability',
      icon: '📊',
      skills: ['Prometheus', 'Grafana', 'ELK Stack', 'Datadog', 'New Relic', 'CloudWatch'],
    },
    {
      category: 'Infrastructure',
      icon: '🏗️',
      skills: ['Linux Admin', 'Networking', 'Security Hardening', 'DNS/TLS', 'Load Balancing', 'CDN'],
    },
    {
      category: 'Backend & APIs',
      icon: '🔧',
      skills: ['Node.js', 'Go', 'REST APIs', 'gRPC', 'PostgreSQL', 'Redis'],
    },
    {
      category: 'Security (DevSecOps)',
      icon: '🛡️',
      skills: ['Snyk', 'Trivy', 'Vault', 'IAM', 'Compliance-as-Code', 'Network Policies'],
    },
  ];

  return (
    <main className="min-h-screen bg-paper selection:bg-primary/30 selection:text-brand relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <ColorBends 
          colors={['#3AD4FF', '#2E57A5', '#0f172a']} 
          speed={0.1} 
          intensity={0.6}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-paper/60 via-paper to-paper z-[1] pointer-events-none" />

      
      <section className="pt-24 md:pt-28 pb-12 max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-8 md:mb-10 space-y-3">
          <p className="font-inter text-brand text-xs font-black tracking-widest uppercase">Technical Arsenal</p>
          <h1 className="font-inter text-5xl md:text-8xl font-black text-ink leading-tight uppercase">
            Skills
          </h1>
          <p className="font-inter text-base md:text-xl text-copy max-w-2xl leading-relaxed font-medium">
            A specialized stack focused on automation, scalability, and cloud-native resilience.
          </p>
        </div>

        <SkillMap/>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-12 mb-10">
          {skillCategories.map((cat, idx) => (
            <div key={idx} className="space-y-6 group">
              <div className="flex items-center gap-4">
                <span className="text-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0">{cat.icon}</span>
                <h3 className="font-playfair text-xl font-bold text-ink tracking-tight">{cat.category}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map(skill => (
                  <span key={skill} className="px-2.5 py-1 rounded-md bg-panel border border-line text-copy text-[10px] font-bold tracking-tight uppercase hover:text-brand hover:border-primary/20 transition-all duration-300">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div id="certifications" className="scroll-mt-24 mb-10 pt-8 border-t border-line">
          <h2 className="font-inter text-xs font-black uppercase tracking-[0.3em] text-copy mb-8">Certifications &amp; Training</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Microsoft Certified: Azure AI Fundamentals', issuer: 'Microsoft' },
              { title: 'GitLab DevOps CI/CD Pipelines', issuer: 'DevOps training' },
              { title: 'Jira Project Administration', issuer: 'Atlassian' },
              { title: 'Archer Certified Associate', issuer: 'Admin 1 & Admin 2' },
              { title: 'AWS Cloud Practitioner exam prep', issuer: 'Udemy' },
              { title: 'AWS Solutions Architect exam prep', issuer: 'Udemy' },
              { title: 'AWS SysOps Administrator exam prep', issuer: 'Udemy' },
              { title: 'Jira Service Management (Basic & Advanced)', issuer: 'Atlassian' },
              { title: 'Coralogix Certified User', issuer: 'Monitoring & Observability' },
              { title: 'Generative AI & Prompt Engineering', issuer: 'Specialization' },
              { title: 'Career Essentials in Data Analysis', issuer: 'Microsoft & LinkedIn' },
              { title: 'Data Science: Statistics, NLP, Tableau, ML & AI', issuer: 'Stravan Technologies' },
              { title: 'Ethereum Fundamentals', issuer: 'Kerala Blockchain Academy' },
              { title: 'Core Java & J2EE (Advanced Java)', issuer: 'Technical' },
              { title: 'Core Python & Advanced Python', issuer: 'Technical' },
            ].map((cert, idx) => (
              <div key={idx} className="group p-6 bg-panel border border-line rounded-none hover:bg-tint hover:border-[#3AD4FF]/20 transition-all duration-300 flex flex-col justify-center">
                <p className="font-inter text-[10px] text-brand font-black uppercase tracking-widest mb-3">{cert.issuer}</p>
                <h3 className="font-inter text-sm md:text-base font-bold text-ink group-hover:text-ink transition-colors leading-snug tracking-tight">{cert.title}</h3>
              </div>
            ))}
          </div>
        </div>

        <a href="/certifications" className="text-brand font-semibold">Explore credentials by year →</a>
      </section>
    </main>
  );
}

