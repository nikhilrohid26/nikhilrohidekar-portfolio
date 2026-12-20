import { Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-6">
            <h3 className="font-inter text-2xl font-black text-ink leading-tight uppercase tracking-tighter">Nikhil K <br/><span className="text-brand">Rohidekar</span></h3>
            <p className="font-inter text-sm text-copy max-w-[200px] leading-relaxed font-medium">Engineer 1 at Archer · DevOps &amp; SaaS Operations</p>
          </div>
          
          <div>
            <h4 className="font-inter text-xs font-black uppercase tracking-[0.2em] mb-8 text-copy">System Navigation</h4>
            <ul className="space-y-4 font-inter text-sm font-bold">
              <li><a href="/explore" className="text-brand">Explore</a></li>
              <li><a href="/" className="text-copy hover:text-brand transition-colors duration-300">Home</a></li>
              <li><a href="/about" className="text-copy hover:text-brand transition-colors duration-300">About</a></li>
              <li><a href="/journey" className="text-copy hover:text-brand transition-colors duration-300">My Journey</a></li>
              <li><a href="/experience" className="text-copy hover:text-brand transition-colors duration-300">Experience</a></li>
              <li><a href="/projects" className="text-copy hover:text-brand transition-colors duration-300">Projects</a></li>
              <li><a href="/skills" className="text-copy hover:text-brand transition-colors duration-300">Skills</a></li>
              <li><a href="/certifications" className="text-copy hover:text-brand transition-colors duration-300">Credentials</a></li>
              <li><a href="/research" className="text-copy hover:text-brand transition-colors duration-300">Research</a></li>
              <li><a href="/contact" className="text-copy hover:text-brand transition-colors duration-300">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-inter text-xs font-black uppercase tracking-[0.2em] mb-8 text-copy">External Links</h4>
            <ul className="space-y-4 font-inter text-sm font-bold">
              <li>
                <a href="https://linkedin.com/in/nikhilrohid" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-copy hover:text-brand transition-colors duration-300">
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com/nikhilrohid26" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-copy hover:text-brand transition-colors duration-300">
                  <Github size={16} />
                  GitHub
                </a>
              </li>
              <li>
                <a href="mailto:nikhilrohid@gmail.com" className="flex items-center gap-3 text-copy hover:text-brand transition-colors duration-300">
                  <Mail size={16} />
                  nikhilrohid@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-inter text-xs font-black uppercase tracking-widest text-copy">
            © {currentYear} Nikhil K Rohidekar
          </p>
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-[#3AD4FF] animate-pulse shadow-[0_0_8px_rgba(58,212,255,1)]" />
            <p className="font-inter text-xs font-black uppercase tracking-widest text-copy">
              System Status: Optimal
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

