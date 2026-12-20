import ColorBends from '@/components/ColorBends';

export default function About() {
  return (
    <main className="min-h-screen bg-paper selection:bg-primary/30 selection:text-brand relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <ColorBends 
          colors={['#3AD4FF', '#2E57A5', '#0f172a']} 
          speed={0.2} 
          intensity={1.0}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-paper to-paper z-[1] pointer-events-none" />

      <section className="pt-24 md:pt-28 pb-12 max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-8 md:mb-10 space-y-4">
          <p className="font-inter text-brand text-xs md:text-sm font-black tracking-widest uppercase">Engineer 1 · Archer</p>
          <h1 className="font-inter text-5xl md:text-8xl font-black text-ink leading-tight">
            About Me
          </h1>
          <p className="font-inter text-base md:text-xl text-copy max-w-3xl leading-relaxed font-medium">
            I joined Archer as a graduate intern in site reliability and platform engineering.
            Today I work in DevOps and SaaS Operations as an Engineer 1.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10 items-center">
          <div className="space-y-8">
            <h2 className="font-playfair text-4xl font-bold text-ink">How I work</h2>
            <div className="space-y-6 font-inter text-copy leading-relaxed text-lg font-medium">
              <p className="font-inter text-base md:text-lg text-copy leading-relaxed font-medium">
                At Archer, I use Terraform and GitLab CI/CD to make AWS environments reproducible. I also work directly with the systems those pipelines support, from database restores to access management.
              </p>
              <p>
                When a service slows down, I use Coralogix to investigate application logs and SolarWinds DPA to look for database bottlenecks.
              </p>
              <p>
                My earlier work in data science still shapes what I build. I used AWS Lambda and Amazon Bedrock to build a chatbot that helps engineers triage incidents.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="group relative bg-panel backdrop-blur-xl rounded-3xl p-8 border border-line hover:border-primary/40 transition-all duration-500 hover:-translate-y-2">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-500 rounded-3xl opacity-0 group-hover:opacity-20 transition duration-500 blur" />
              <h3 className="font-playfair text-2xl font-bold mb-3 text-ink">Delivery automation</h3>
              <p className="font-inter text-copy leading-relaxed">
                I use GitLab CI/CD to automate infrastructure changes and report pipeline failures.
              </p>
            </div>

            <div className="group relative bg-panel backdrop-blur-xl rounded-3xl p-8 border border-line hover:border-primary/40 transition-all duration-500 hover:-translate-y-2">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-500 rounded-3xl opacity-0 group-hover:opacity-20 transition duration-500 blur" />
              <h3 className="font-playfair text-2xl font-bold mb-3 text-ink">Cloud infrastructure</h3>
              <p className="font-inter text-copy leading-relaxed">
                I work with AWS services including EKS, Lambda, S3 and Route 53.
              </p>
            </div>

            <div className="group relative bg-panel backdrop-blur-xl rounded-3xl p-8 border border-line hover:border-primary/40 transition-all duration-500 hover:-translate-y-2">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-blue-500 rounded-3xl opacity-0 group-hover:opacity-20 transition duration-500 blur" />
              <h3 className="font-playfair text-2xl font-bold mb-3 text-ink">Access management</h3>
              <p className="font-inter text-copy leading-relaxed">
                I manage permissions across AWS, Archer and relational databases.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 text-copy leading-relaxed">
          <h2 className="text-ink text-3xl font-playfair font-bold">Education &amp; research</h2>
          <p>I completed my B.Tech in Computer Science and Engineering at Presidency University in 2024 and my M.Tech in Computer Network Engineering at Ramaiah Institute of Technology in 2026. I also studied networking and telecommunications at Universiti Kuala Lumpur in August 2023.</p>
          <p>At Ramaiah, I received the Certificate of Outstanding Achievement for Journal and Conference Publications. I also reviewed research for IEEE INDISCON and iSSSC in 2025.</p>
          <a className="inline-block text-brand" href="/journey">My Journey · Explore all milestones →</a>
          <h2 className="text-ink text-3xl font-playfair font-bold">Teaching &amp; mentorship</h2>
          <div className="grid md:grid-cols-2 gap-4">{[
            ['Programming and databases','PowerShell scripting, SQL Server, stored procedures, query plans, backups and recovery.'],
            ['Cloud and operations','Networking, operating systems, AWS, Kubernetes, DevOps, SRE and SaaS support.'],
            ['AI and research','Machine learning, quantum computing, cybersecurity fundamentals and academic research methods.'],
            ['Student development','School tutoring, technical communication, career preparation and mentorship.'],
          ].map(([name,body])=><div className="rounded-xl bg-panel p-5" key={name}><h3 className="text-brand font-bold mb-1">{name}</h3><p>{body}</p></div>)}</div>
          <h2 className="text-ink text-3xl font-playfair font-bold">Languages</h2>
          <p>English and Kannada · Full professional proficiency<br/>Hindi · Limited working proficiency</p>
        </div>
      </section>
    </main>
  )
}
