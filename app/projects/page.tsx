import Deploy from '@/components/Deploy'
import ColorBends from '@/components/ColorBends';

export default function Projects() {
  const projects = [
    {
      title: 'Quantum Analysis for Heart Disease Detection',
      description: 'Developed a quantum-enhanced heart disease prediction system using Variational Quantum Classifier (VQC) and Quantum Support Vector Machine (QSVM) models for accurate healthcare classification.',
      tags: ['Python', 'Qiskit', 'Quantum ML', 'QSVM', 'VQC'],
      highlight: true,
    },
    {
      title: 'Adaptive Phishing Email Detection',
      description: 'Developed an adaptive framework integrating Quantum-Classical Hybrid Learning, CNN-LSTM, XGBoost, and SVM models. Applied incremental learning and NLP to adapt to evolving cyber threats.',
      tags: ['Python', 'CNN-LSTM', 'XGBoost', 'Quantum Hybrid', 'NLP'],
      highlight: true,
    },
    {
      title: 'Quantum Sleep Disorder Classification',
      description: 'Built a quantum-enhanced model using VQC and QSVM to detect sleep disorder patterns, surpassing classical ML baselines. Applied signal processing to transform medical time-series data.',
      tags: ['Python', 'Qiskit', 'Signal Processing', 'Quantum ML'],
      highlight: false,
    },
    {
      title: 'Federated Learning Mobility Simulation',
      description: 'Simulated 50 mobile devices moving between 5–40 base stations and measured latency, jitter and signal quality. Trained a distributed Federated MLP model using FedAvg aggregation across clients.',
      tags: ['Python', 'FedAvg', 'MLP', 'Network Simulation'],
      highlight: false,
    },
    {
      title: 'GAN-Based Next Video Frame Prediction',
      description: 'Engineered a GAN pipeline for sequential video frame prediction, achieving 99.16% accuracy. Research findings published as an IEEE conference paper (NMITCON 2025).',
      tags: ['TensorFlow', 'Keras', 'OpenCV', 'GAN'],
      highlight: true,
    },
    {
      title: 'Sign Language Detection for Math',
      description: 'Built a CV pipeline to detect mathematical sign language gestures, automating dataset collection from YouTube. Integrated Google Drive API for scalable cloud storage.',
      tags: ['Computer Vision', 'Google Drive API', 'Pytube', 'Python'],
      highlight: false,
    },
    {
      title: 'Integrated Health Care Application',
      description: 'Built an Android app with Firebase for finding hospitals, booking consultations and managing profiles and medical records.',
      tags: ['Kotlin', 'Android Studio', 'Firebase', 'Material Design'],
      highlight: false,
    },
  ];

  return (
    <main className="min-h-screen bg-paper selection:bg-primary/30 selection:text-brand relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <ColorBends 
          colors={['#3AD4FF', '#2E57A5', '#0f172a']} 
          speed={0.25} 
          intensity={1.2}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-paper/50 via-paper to-paper z-[1] pointer-events-none" />

      
      <section className="pt-32 pb-12 max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-8 space-y-3">
          <p className="font-inter text-brand text-xs font-black tracking-widest uppercase">Portfolio Showcase</p>
          <h1 className="font-playfair text-4xl md:text-6xl font-black text-ink leading-tight">
            My Projects
          </h1>
          <p className="font-inter text-lg text-copy max-w-2xl leading-relaxed font-medium">
            Engineering solutions that scale. A collection of cloud architectures, automation engines, and infrastructure frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative bg-panel border border-line rounded-2xl p-8 hover:bg-tint hover:border-primary/20 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-playfair text-2xl font-bold text-ink group-hover:text-brand transition-colors duration-300 leading-tight">{project.title}</h3>
                  {project.highlight && (
                    <span className="shrink-0 px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-brand text-[8px] font-black uppercase tracking-widest">Featured</span>
                  )}
                </div>
                <p className="font-inter text-copy text-sm leading-relaxed font-medium">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 rounded-md bg-panel border border-line text-copy text-[9px] font-bold tracking-tight uppercase group-hover:border-primary/10 transition-colors">{tag}</span>
                  ))}
                </div>
              </div>
              
            </div>
          ))}
        </div>

        <Deploy/>
        {/* Architectural Principles */}
        <div className="mb-10 pt-8 border-t border-line">
          <h2 className="font-playfair text-3xl font-bold text-ink mb-8 text-center lg:text-left">Architectural Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { title: 'Performance', desc: 'Optimized for ultra-low latency and rapid boot times.', icon: '🚀' },
              { title: 'Security', desc: 'Secure-by-default blueprints with automated hardening.', icon: '🔒' },
              { title: 'Reliability', desc: 'Fault-tolerant designs with zero-touch recovery.', icon: '🛡️' },
              { title: 'Observability', desc: 'Deep visibility into every layer of the stack.', icon: '📊' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="text-3xl grayscale group-hover:grayscale-0 transition-all">{item.icon}</div>
                <h3 className="font-playfair text-xl font-bold text-ink">{item.title}</h3>
                <p className="font-inter text-sm text-copy font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <h2 className="font-playfair text-4xl font-black text-ink">Let&apos;s Build the Future.</h2>
          <p className="font-inter text-base text-copy font-medium leading-relaxed">
            Interested in one of these projects? Get in touch to discuss how it works.
          </p>
          <a
            href="/contact"
            className="inline-block px-10 py-3.5 rounded-full bg-action text-label text-xs font-black uppercase tracking-widest hover:shadow-[0_20px_40px_rgba(255,255,255,0.1)] transition-all duration-300 hover:-translate-y-1 active:scale-95 shadow-xl"
          >
            Get in Touch
          </a>
        </div>
      </section>

    </main>
  );
}

