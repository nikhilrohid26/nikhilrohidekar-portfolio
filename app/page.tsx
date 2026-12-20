import Welcome from '@/components/Welcome';
import Link from 'next/link';
import EngineeringLab from '@/components/EngineeringLab';
import { Mail } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/30 selection:text-brand">
      
      <section className="flex flex-col items-center justify-center px-6 relative overflow-x-hidden bg-paper pt-16 pb-5 lg:pt-28 lg:pb-7">
        <div className="absolute inset-0 bg-gradient-to-b from-tint to-paper" />
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-4 items-center z-10 pt-5 lg:pt-0">
          {/* Left: Content (Order 2 on mobile) */}
          <div className="space-y-3 lg:space-y-5 order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-4 lg:space-y-3">
              <h1 className="font-playfair text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-ink leading-[1.1] lg:leading-[1] tracking-tighter">
                Nikhil K
                <br />
                <span className="inline-block pr-6 text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand to-end">Rohidekar</span>
              </h1>
              <p className="font-inter text-sm md:text-xl text-copy leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium px-4 lg:px-0">
                I&apos;m a Bengaluru-based Engineer 1 at Archer Integrated Risk Management. I work in DevOps and SaaS Operations, automating AWS deployments and keeping production systems reliable.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-row flex-wrap gap-2 justify-center lg:justify-start pt-2 px-0 lg:px-0">
              <Link
                href="/journey"
                className="group relative font-inter px-4 py-3 rounded-full bg-action text-label text-xs font-black uppercase tracking-widest transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] shadow-xl w-auto"
              >
                <span className="relative z-10">My Journey</span>
              </Link>
              <Link href="/contact?request=resume"
                className="group flex items-center justify-center gap-3 font-inter px-4 py-3 rounded-full border border-line text-ink text-xs font-black uppercase tracking-widest hover:bg-tint transition-all duration-300  bg-panel w-auto"
              >
                <Mail size={14} className="text-brand" />
                <span>Request Resume</span>
              </Link>
            </div>
            <Link href="/explore" className="block font-semibold text-brand text-sm">Explore my interactive portfolio →</Link>
          </div>

          {/* Right: Image Container (Order 1 on mobile) */}
          <div className="order-1 lg:order-2 flex flex-col items-center lg:items-end space-y-3 lg:space-y-5">
            <div className="relative w-full max-w-[260px] lg:max-w-[400px] group px-6 lg:px-0">

              <div className="relative rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden border border-line shadow-2xl  bg-panel p-1.5">
                <div className="rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden">
                  <Welcome/>
                </div>
              </div>
            </div>
            
            {/* Specialized Tagline */}
            <div className="w-full max-w-sm lg:max-w-md text-center lg:text-right px-6 lg:px-0">
              <p className="font-inter text-[9px] md:text-xs font-black uppercase tracking-[0.15em] text-brand leading-relaxed">
                Cloud Infrastructure • DevOps • SaaS Operations • SRE • Networking • Quantum AI Research
              </p>
            </div>
          </div>
        </div>

      </section>

      {/* About Preview Section */}
      <section className="pt-4 pb-6 px-5 relative overflow-hidden bg-paper">

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-x-10 lg:grid-rows-[auto_auto_auto] lg:items-end">
          <div className="lg:col-start-2 lg:row-start-1">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold">DevOps &amp; <span className="text-brand">SaaS Operations</span></h2>
            <p className="text-sm text-copy mt-2">Select a number to explore my work.</p>
          </div>
          <EngineeringLab/>
          <div className="space-y-3 lg:col-start-2 lg:row-start-2 lg:self-start">
            <p className="text-base leading-relaxed text-copy">I joined Archer as a graduate intern in August 2025 and moved into a full-time Engineer 1 role in July 2026. Today I manage upgrades, automate infrastructure changes and investigate production incidents.</p>
            <p className="text-copy leading-relaxed">Alongside my internship, I completed an M.Tech in Computer Network Engineering at Ramaiah Institute of Technology and reviewed papers for two IEEE conferences.</p>
            <Link href="/experience" className="inline-block text-brand font-semibold">Explore my experience →</Link><Link href="/journey" className="block text-brand font-semibold">My Journey · School to Archer →</Link>
          </div>
          <ol className="relative border-l border-cyan-300/40 ml-3 lg:col-span-2 lg:grid lg:grid-cols-5 lg:border-l-0 lg:border-t lg:mt-6">
            {[
              ['Jul 2026 – Present','Engineer 1','Archer · DevOps & SaaS Operations'],
              ['Aug 2025 – Jul 2026','Graduate Intern','Archer · DevOps & SaaS Operations'],
              ['May – Oct 2025','Technical Paper Reviewer','IEEE · INDISCON and iSSSC'],
              ['Jun – Dec 2024','IT Analyst','DXC Technology · Infrastructure Services'],
              ['Mar – Sep 2023','Data Scientist Intern','Stravan Technologies'],
            ].map(([date,role,company],i)=><li key={role} className="relative pl-5 pb-3 lg:pl-0 lg:pr-4 lg:pt-6 lg:pb-0 last:pb-0">
              <span className={i===0?'absolute -left-2 top-1 lg:-top-2 lg:left-0 h-4 w-4 rounded-full bg-cyan-300 ring-4 ring-cyan-300/20':'absolute -left-1.5 top-1 lg:-top-1.5 lg:left-0 h-3 w-3 rounded-full bg-paper border border-cyan-300'}/>
              <p className="text-xs tracking-widest uppercase text-brand">{date}</p>
              <h3 className="text-xl font-bold my-1">{role}</h3><p className="text-copy text-sm">{company}</p>
            </li>)}
          </ol>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-7 px-5 bg-tint/40 relative">
        <div className="max-w-6xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-4">
              <p className="font-inter text-xs text-brand font-black tracking-[0.3em] uppercase">Portfolio</p>
              <h2 className="font-playfair text-4xl md:text-6xl font-black text-ink">
                Selected Work
              </h2>
            </div>
            <Link
              href="/projects"
              className="px-8 py-3 rounded-full border border-line font-inter font-black uppercase tracking-widest text-[10px] text-ink hover:bg-action hover:text-label transition-all duration-300"
            >
              View All Systems
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: 'Quantum Heart Disease Detection',
                desc: 'A quantum-enhanced prediction system using VQC and QSVM models for high-accuracy healthcare classification.',
                tags: ['Python', 'Qiskit', 'Quantum ML'],
              },
              {
                title: 'Adaptive Phishing Detection',
                desc: 'An intelligent threat classification framework integrating CNN-LSTM and Quantum-Classical Hybrid Learning.',
                tags: ['NLP', 'XGBoost', 'TensorFlow'],
              },
              {
                title: 'GAN Video Frame Prediction',
                desc: 'Predictive modeling for sequential video frames with 99.16% accuracy. Published in IEEE NMITCON 2025.',
                tags: ['TensorFlow', 'OpenCV', 'Keras'],
              },
              {
                title: 'Federated Network Simulation',
                desc: 'SLA-aware mobility simulation using distributed FedAvg aggregation across heterogeneous clients.',
                tags: ['NumPy', 'Network Sim', 'MLP'],
              },
            ].map((project, idx) => (
              <div
                key={idx}
                className="group relative rounded-[2rem] p-1 bg-gradient-to-br from-white/10 to-transparent hover:from-primary/40 transition-all duration-500"
              >
                <div className="relative h-full rounded-[1.9rem] p-5 bg-panel space-y-4 flex flex-col justify-between overflow-hidden border border-line">

                  <div className="space-y-3">
                    <h3 className="font-playfair text-2xl font-bold text-ink group-hover:text-brand transition-colors duration-300 leading-tight">
                      {project.title}
                    </h3>
                    <p className="font-inter text-base text-copy leading-relaxed font-medium">
                      {project.desc}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-wrap pt-1">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="font-inter text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg bg-panel border border-line text-copy group-hover:border-primary/30 group-hover:text-brand transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-7 px-5 relative overflow-hidden bg-paper">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          <div className="space-y-3">
            <h2 className="font-playfair text-5xl md:text-7xl font-black text-ink leading-tight">
              Let&apos;s Build the <br/><span className="text-brand italic font-medium">Next Big Thing</span>
            </h2>
            <p className="font-inter text-lg text-copy max-w-xl mx-auto font-medium leading-relaxed">
              Have a complex infrastructure challenge? I&apos;d love to help you automate, scale, and optimize your cloud operations.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-block font-inter px-12 py-4 rounded-full bg-action text-label font-black uppercase tracking-[0.2em] text-sm hover:shadow-[0_20px_60px_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-300 shadow-2xl active:scale-95"
          >
            Start a Conversation
          </Link>
        </div>
      </section>

    </main>
  );
}

