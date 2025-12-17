import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skills = {
  'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'SQL'],
  'Frontend': ['React.js', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
  'Backend': ['Node.js', 'Express.js', 'Spring Boot', 'REST APIs'],
  'Database': ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma'],
  'Cloud & Tools': ['AWS', 'Docker', 'Git', 'Postman', 'Netlify'],
  'AI/ML': ['Machine Learning', 'NLP', 'Data Analytics', 'Pandas'],
};

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 lg:py-40 relative bg-surface/50" ref={ref}>
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-4">
              Technologies
            </span>
            <h2 className="font-heading text-display-sm lg:text-display leading-none">
              Tech Stack
            </h2>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {Object.entries(skills).map(([category, items], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm border border-border rounded-full text-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Marquee - Tech Stack */}
          <motion.div
            className="mt-24 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex gap-8 animate-marquee">
              {[...Object.values(skills).flat(), ...Object.values(skills).flat()].map((skill, index) => (
                <span
                  key={`${skill}-${index}`}
                  className="text-6xl lg:text-8xl font-heading font-bold text-muted/30 whitespace-nowrap"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}
