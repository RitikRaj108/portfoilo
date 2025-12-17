import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const experiences = [
  {
    type: 'work',
    title: 'Web Developer Intern',
    company: 'AshwaQuant Pvt. Ltd.',
    period: 'May 2025 – July 2025',
    location: 'Remote, India',
    description: [
      'Built and deployed a fully responsive company website from scratch using React.js',
      'Integrated Node.js backend with RESTful APIs for contact forms and automated responses',
      'Developed course pages with pricing setup and purchase workflow for customer access',
    ],
    technologies: ['React.js', 'Node.js', 'REST APIs', 'UI/UX'],
  },
];

const leadership = {
  title: 'Core Member – Sponsorship & Operations',
  organization: 'Yuvaan College Fest',
  achievements: [
    { value: '₹1.5L', label: 'Sponsorship Secured' },
    { value: '300+', label: 'Event Attendees Managed' },
  ],
};

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'IIIT Guwahati',
    period: '2021 – 2025',
  },
  {
    degree: 'Class XII (BSEB)',
    institution: 'R.P.S. College Harnaut, Nalanda',
    period: '2020',
  },
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 lg:py-40 relative bg-surface/50" ref={ref}>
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
              Experience
            </span>
            <h2 className="font-heading text-display-sm lg:text-display leading-none">
              Professional
              <br />
              <span className="text-muted-foreground">journey.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left - Work Experience */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.article
                  key={exp.title}
                  className="relative"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-heading text-xl font-bold text-foreground">
                          {exp.title}
                        </h3>
                        <p className="text-muted-foreground">{exp.company}</p>
                      </div>
                      <span className="text-xs tracking-widest text-muted-foreground">
                        {exp.period}
                      </span>
                    </div>
                    
                    <ul className="space-y-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs border border-border rounded-full text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}

              {/* Leadership */}
              <motion.div
                className="pt-8 border-t border-border"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
                  Leadership
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-heading text-lg font-bold text-foreground">
                      {leadership.title}
                    </h4>
                    <p className="text-muted-foreground">{leadership.organization}</p>
                  </div>
                  <div className="flex gap-8">
                    {leadership.achievements.map((achievement) => (
                      <div key={achievement.label}>
                        <div className="text-2xl font-heading font-bold text-foreground">
                          {achievement.value}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {achievement.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right - Education */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-8">
                Education
              </h3>
              <div className="space-y-8">
                {education.map((edu, index) => (
                  <div
                    key={edu.degree}
                    className="relative pl-6 border-l-2 border-border hover:border-foreground transition-colors duration-300"
                  >
                    <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full bg-foreground" />
                    <div className="space-y-1">
                      <h4 className="font-heading text-lg font-bold text-foreground">
                        {edu.degree}
                      </h4>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Coursework */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-6">
                  Relevant Coursework
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['Data Structures', 'Operating Systems', 'DBMS', 'AI/ML', 'Computer Networks', 'Data Analytics'].map((course) => (
                    <span
                      key={course}
                      className="px-4 py-2 text-sm border border-border rounded-full text-muted-foreground hover:bg-foreground hover:text-background hover:border-foreground transition-all duration-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
