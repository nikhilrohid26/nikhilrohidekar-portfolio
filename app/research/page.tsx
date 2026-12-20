import {ResearchLab} from '@/components/Experiments'
import ColorBends from '@/components/ColorBends';
import { BookOpen, GraduationCap, Link as LinkIcon, ExternalLink } from 'lucide-react';

export default function Research() {
  const publications = [
    {
      title: 'Sequence-Based Image Prediction Using GAN and LSTM',
      conference: 'IEEE NMITCON 2025',
      url: 'https://doi.org/10.1109/NMITCON65824.2025.11188146',
      details: 'Paper ID 729, ISBN: 979-8-3315-1308-5/25/2025',
      tags: ['GAN', 'LSTM', 'Computer Vision'],
    },
    {
      title: 'Enhancing Data Security and Scalability in NoSQL Databases for Banking Applications',
      conference: 'MRTM 2023',
      details: 'Research into distributed database architectures for high-compliance financial systems.',
      tags: ['NoSQL', 'Database Security', 'Scalability'],
    },
    {
      title: 'Security, Privacy and Trust in Blockchain',
      conference: 'EasyChair preprint 10179',
      url: 'https://easychair.org/publications/preprint/XMDZ',
      details: 'A comprehensive study on decentralized trust models and cryptographic privacy in ledger systems.',
      tags: ['Blockchain', 'Cybersecurity', 'Privacy'],
    },
    {
      title: 'Intelligent Resource Scheduling Using Proximal Policy Optimization in Heterogeneous Cloud Environments',
      conference: 'Cloud Computing Research',
      url: 'https://ieeexplore.ieee.org/document/11280907',
      details: 'We used proximal policy optimization (PPO) to distribute workloads dynamically across different cloud environments.',
      tags: ['Cloud Computing', 'PPO', 'Reinforcement Learning'],
    },
    {
      title: 'Quantum-Enhanced Sleep Disorder Prediction: Leveraging VQC and QSVM for Improved Diagnosis',
      conference: 'IEEE NQComp 2026 · pp. 711–717',
      url: 'https://doi.org/10.1109/NQComp68334.2026.11497707',
      details: 'Utilizing Variational Quantum Circuits and Support Vector Machines for medical time-series analysis.',
      tags: ['Quantum ML', 'VQC', 'QSVM', 'Healthcare'],
    },
    {
      title: 'Adaptive Phishing Email Detection with Incremental Learning',
      conference: 'Research project',
      details: 'Hybrid Quantum-Classical learning models for real-time malicious email detection using NLP.',
      tags: ['NLP', 'Quantum Hybrid', 'Incremental Learning'],
    },
  ];

  const academicProfiles = [
    {
      name: 'Semantic Scholar',
      id: '2385065716',
      url: 'https://www.semanticscholar.org/author/Nikhil-K-Rohidekar/2385065716',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      name: 'Google Scholar',
      id: 'J43mcLoAAAAJ',
      url: 'https://scholar.google.com/citations?user=J43mcLoAAAAJ',
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      name: 'ORCID',
      id: '0009-0003-4307-5774',
      url: 'https://orcid.org/0009-0003-4307-5774',
      icon: <LinkIcon className="w-5 h-5" />,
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

      <section className="pt-24 md:pt-28 pb-12 max-w-5xl mx-auto px-6 relative z-10">
        <div className="mb-8 space-y-3">
          <p className="font-inter text-brand text-xs font-black tracking-widest uppercase">Academic Contributions</p>
          <h1 className="font-inter text-4xl md:text-6xl font-black text-ink leading-tight">
            Research & <br/>Publications
          </h1>
          <p className="font-inter text-base md:text-lg text-copy max-w-2xl leading-relaxed font-medium">
            Bridging the gap between theoretical research and industrial engineering, with a focus on Quantum AI and Cloud security.
          </p>
        </div>

        {/* Academic Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {academicProfiles.map((profile, idx) => (
            <a 
              key={idx} 
              href={profile.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group p-8 bg-panel border border-line rounded-none hover:bg-tint hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-[#3AD4FF]/10 text-brand group-hover:scale-110 transition-transform">
                  {profile.icon}
                </div>
                <div>
                  <p className="font-inter text-[10px] text-copy uppercase tracking-[0.2em] font-bold">Identifier</p>
                  <p className="font-inter text-xs text-copy font-bold">{profile.id}</p>
                </div>
              </div>
              <h3 className="font-inter text-xl font-black text-ink group-hover:text-brand transition-colors uppercase tracking-tight">{profile.name}</h3>
              <div className="mt-4 flex items-center gap-2 text-[10px] text-copy font-black uppercase tracking-widest group-hover:text-copy transition-colors">
                <span>View Profile</span>
                <ExternalLink size={10} />
              </div>
            </a>
          ))}
        </div>

        <div className="mb-8"><ResearchLab/></div>
        {/* Publications List */}
        <div className="space-y-8">
          <h2 className="font-inter text-[10px] font-black uppercase tracking-[0.3em] text-copy mb-12 border-b border-line pb-8">Papers, preprints &amp; research projects</h2>
          {publications.map((pub, idx) => (
            <div key={idx} className="group relative space-y-4">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-2 max-w-3xl">
                  <h3 className="font-inter text-xl font-bold text-copy group-hover:text-brand transition-colors duration-300 leading-tight">
                    {pub.url ? <a className="underline underline-offset-4" href={pub.url} target="_blank" rel="noreferrer">{pub.title} ↗</a> : pub.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-inter text-[10px] text-brand font-black uppercase tracking-widest">{pub.conference}</span>
                  </div>
                  <p className="font-inter text-base text-copy leading-relaxed">{pub.details}</p>
                  {pub.url?.includes('ieeexplore.ieee.org') && <a href={pub.url} target="_blank" rel="noreferrer" className="inline-block text-brand font-semibold hover:underline">Read on IEEE Xplore ↗</a>}
                </div>
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {pub.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-panel border border-line text-copy text-[9px] font-bold uppercase tracking-tight group-hover:border-primary/20 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute -left-6 top-2 w-1 h-0 bg-primary group-hover:h-full transition-all duration-500 opacity-50" />
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-line text-center">
          <p className="font-inter text-sm text-copy leading-relaxed italic">
            I also reviewed manuscripts for IEEE INDISCON and IEEE iSSSC in 2025.
          </p>
        </div>
      </section>
    </main>
  );
}
