import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: '4+', label: 'Projects Built' },
    { value: '1', label: 'Internship' },
    { value: '10+', label: 'Technologies' },
    { value: '1K+', label: 'Users Served' },
  ];

  return (
    <section id="about" className="py-32 lg:py-40 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />
      
      <div className="container mx-auto px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto">
          {/* Section Label */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
              About
            </span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left Column - Main Content */}
            <div className="space-y-8">
              <motion.h2
                className="font-heading text-display-sm lg:text-display leading-none"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                Crafting digital
                <br />
                <span className="text-muted-foreground">experiences.</span>
              </motion.h2>

              <motion.div
                className="space-y-6 text-muted-foreground text-lg leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p>
                  I'm a Computer Science graduate from <span className="text-foreground font-medium">IIIT Guwahati</span>, 
                  passionate about building software that makes an impact. My expertise spans full-stack development, 
                  AI/ML integration, and creating scalable enterprise solutions.
                </p>
                <p>
                  I believe in clean code, thoughtful architecture, and user-centric design. 
                  Every project is an opportunity to push boundaries and deliver meaningful results.
                </p>
              </motion.div>

              {/* Stats Grid */}
              <motion.div
                className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {stats.map((stat, index) => (
                  <div key={stat.label} className="text-center lg:text-left">
                    <div className="text-3xl lg:text-4xl font-heading font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column - Details */}
            <motion.div
              className="space-y-10"
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Current Focus */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
                  Current Focus
                </h3>
                <p className="text-foreground text-lg">
                  Seeking Associate Software Engineer positions where I can contribute to innovative 
                  projects and continue growing as a developer.
                </p>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
                  Education
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-foreground font-medium">B.Tech in Computer Science</p>
                    <p className="text-muted-foreground">IIIT Guwahati • 2021 – 2025</p>
                  </div>
                </div>
              </div>

              {/* Expertise */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
                  Core Expertise
                </h3>
                <div className="flex flex-wrap gap-3">
                  {['Full-Stack Development', 'React.js', 'Node.js', 'AI/ML', 'System Design', 'Database Architecture'].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 text-sm border border-border rounded-full text-foreground hover:bg-foreground hover:text-background transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div>
                <h3 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">
                  Location
                </h3>
                <p className="text-foreground">
                  Guwahati, India • Open to Remote
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
