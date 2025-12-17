import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { Button } from './ui/button';

const projects = [
  {
    title: 'Melora',
    subtitle: 'Music Recommendation System',
    description: 'Full-stack recommendation engine with bidirectional Spotify playlist synchronization, secure OAuth 2.0 authentication, and dynamic audio feature visualization.',
    techStack: ['Spring Boot', 'React.js', 'Spotify API', 'OAuth 2.0'],
    year: '2025',
    github: 'https://github.com/RitikRaj108/Music-Recommender',
    featured: true,
  },
  {
    title: 'Finance Assistant',
    subtitle: 'AI-Powered Management',
    description: 'Financial management platform with automated receipt scanning using Google Gemini Vision API, natural language query processing, and real-time spending insights.',
    techStack: ['React.js', 'TypeScript', 'PostgreSQL', 'Google Gemini'],
    year: '2025',
    github: 'https://github.com/RitikRaj108/finance-tracker',
    featured: true,
  },
  {
    title: 'SnapEntry',
    subtitle: 'Student Entry/Exit System',
    description: 'Progressive Web App for real-time student tracking with QR-based check-ins, offline capability, handling 1000+ student records with reduced manual errors.',
    techStack: ['React.js', 'Express.js', 'PWA', 'Netlify'],
    year: '2025',
    github: 'https://github.com/RitikRaj108/SnapEntry-PWA',
    demo: 'https://692efd95d4f68c130ec8971f--kaleidoscopic-snickerdoodle-d02eef.netlify.app/',
    featured: true,
  },
  {
    title: 'EV Battery Health',
    subtitle: 'ML Prediction System',
    description: 'Machine learning system for predicting electric vehicle battery health using Random Forest and XGBoost algorithms achieving 94% accuracy.',
    techStack: ['Python', 'Machine Learning', 'XGBoost', 'Random Forest'],
    year: '2024',
    github: 'https://github.com/RitikRaj108/ev-battery-management',
    featured: false,
  },
];

export function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 lg:py-40 relative" ref={ref}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-20">
            <div>
              <motion.span
                className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
              >
                Selected Works
              </motion.span>
              <motion.h2
                className="font-heading text-display-sm lg:text-display leading-none"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Projects that
                <br />
                <span className="text-muted-foreground">make impact.</span>
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Button variant="premiumOutline" size="lg" asChild className="mt-8 lg:mt-0">
                <a href="https://github.com/RitikRaj108" target="_blank" rel="noopener noreferrer">
                  View All
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Projects Grid */}
          <div className="space-y-8">
            {projects.filter(p => p.featured).map((project, index) => (
              <motion.article
                key={project.title}
                className="group relative"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              >
              <a
                  href={project.demo || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                  data-cursor="View"
                >
                  <div className="p-8 lg:p-12 rounded-3xl border border-border bg-card/50 hover:bg-card hover:border-foreground/20 transition-all duration-500 group-hover:shadow-xl">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                      {/* Left - Project Info */}
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <span className="text-xs tracking-widest text-muted-foreground">
                            {project.year}
                          </span>
                          <span className="w-8 h-px bg-border" />
                          <span className="text-xs text-muted-foreground">
                            {project.subtitle}
                          </span>
                        </div>
                        
                        <h3 className="font-heading text-2xl lg:text-4xl font-bold text-foreground group-hover:text-foreground/80 transition-colors">
                          {project.title}
                        </h3>
                        
                        <p className="text-muted-foreground text-base lg:text-lg leading-relaxed max-w-2xl">
                          {project.description}
                        </p>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-2 pt-4">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1.5 text-xs font-medium border border-border/50 rounded-full text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right - Arrow */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:text-background group-hover:border-foreground transition-all duration-300">
                          <ArrowUpRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
                
                {/* GitHub Link */}
                <div className="absolute top-8 right-8 lg:top-12 lg:right-24 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Other Projects - Minimal List */}
          <motion.div
            className="mt-16 pt-16 border-t border-border"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-8">
              Other Projects
            </h3>
            <div className="space-y-4">
              {projects.filter(p => !p.featured).map((project) => (
                <a
                  key={project.title}
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-4 border-b border-border/50 group hover:border-foreground/30 transition-colors"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                    <span className="font-medium text-foreground group-hover:text-muted-foreground transition-colors">
                      {project.title}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
