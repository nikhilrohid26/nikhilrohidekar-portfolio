interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  highlight?: boolean;
}

interface ExperienceCardProps {
  company: string;
  position: string;
  duration: string;
  description: string[];
  icon?: string;
}

interface SkillCardProps {
  category: string;
  skills: string[];
  icon?: string;
}

export function ProjectCard({ title, description, tags, link, highlight = false }: ProjectCardProps) {
  return (
    <a
      href={link}
      className={`group relative block p-6 rounded-lg transition-all duration-300 ${
        highlight
          ? 'bg-gradient-to-br from-primary/20 via-transparent to-primary/20 border border-primary/40 hover:border-primary/60'
          : 'bg-card border border-border/40 hover:border-primary/60'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
      <div className="relative z-10">
        <h3 className="font-playfair text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition">
          {title}
        </h3>
        <p className="font-inter text-sm text-foreground/70 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="font-poppins text-xs px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export function ExperienceCard({ company, position, duration, description, icon }: ExperienceCardProps) {
  return (
    <div className="relative pl-8 pb-8 border-l-2 border-primary/40 hover:border-primary/80 transition-colors group">
      <div className="absolute -left-3 top-0 w-4 h-4 rounded-full bg-primary border-2 border-background group-hover:bg-primary transition-colors" />
      
      <div className="bg-card rounded-lg p-6 border border-border/40 group-hover:border-primary/40 transition-colors">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-playfair text-lg font-semibold text-foreground">{position}</h3>
            <p className="font-poppins text-sm text-primary">{company}</p>
          </div>
          <span className="font-inter text-xs text-foreground/60 whitespace-nowrap">{duration}</span>
        </div>
        
        <ul className="space-y-2">
          {description.map((item, idx) => (
            <li key={idx} className="font-inter text-sm text-foreground/70 flex items-start gap-2">
              <span className="text-primary mt-1">▸</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SkillCard({ category, skills, icon }: SkillCardProps) {
  return (
    <div className="bg-gradient-to-br from-card to-background rounded-lg p-6 border border-border/40 hover:border-primary/60 transition-all group">
      <div className="mb-4">
        {icon && <span className="text-3xl mb-2 block">{icon}</span>}
        <h3 className="font-playfair text-lg font-semibold text-foreground group-hover:text-primary transition">
          {category}
        </h3>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="font-poppins text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/30 group-hover:bg-primary/20 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CertificationCard({ title, issuer, date }: { title: string; issuer: string; date: string }) {
  return (
    <div className="bg-card rounded-lg p-6 border border-border/40 hover:border-primary/60 transition-all group">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-playfair text-lg font-semibold text-foreground group-hover:text-primary transition flex-1">
          {title}
        </h3>
        <span className="text-2xl">📜</span>
      </div>
      <p className="font-poppins text-sm text-primary mb-1">{issuer}</p>
      <p className="font-inter text-xs text-foreground/60">{date}</p>
    </div>
  );
}
