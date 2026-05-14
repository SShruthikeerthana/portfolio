"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    institution: "Dayananda Sagar College of Engineering",
    location: "Bangalore",
    degree: "B.E. Computer Science and Engineering",
    period: "2023 – 2027",
    grade: "CGPA: 9.416/10",
    current: true,
  },
  {
    institution: "Sri Chaitanya Junior College",
    degree: "Class XII",
    period: "2021 – 2023",
    grade: "98%",
    current: false,
  },
  {
    institution: "St. Joseph's English School",
    degree: "Class X",
    period: "2020 – 2021",
    grade: "98%",
    current: false,
  },
];

const certifications = [
  {
    name: "Google Cloud Career Launchpad",
    issuer: "Google Cloud",
    focus: "Computing Foundations",
  },
  {
    name: "OCI AI Foundations",
    issuer: "Oracle",
    focus: "AI & Machine Learning",
  },
  {
    name: "Python for Data Science",
    issuer: "Cognitive AI",
    focus: "Data Science",
  },
  {
    name: "Unix/Linux Fundamentals",
    issuer: "Industry Certification",
    focus: "System Administration",
  },
];

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 bg-card/50" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2">04.</p>
          <h2 className="text-3xl md:text-4xl font-bold">Education & Certifications</h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl font-semibold mb-8 flex items-center gap-3"
            >
              <GraduationCap className="text-primary" />
              Education
            </motion.h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

              {education.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="relative pl-12 pb-8 last:pb-0"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-2.5 w-3 h-3 rounded-full ${edu.current ? 'bg-primary animate-pulse' : 'bg-border'}`} />
                  
                  <div className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                      <h4 className="font-semibold">{edu.institution}</h4>
                      {edu.current && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm mb-2">{edu.degree}</p>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        {edu.period}
                      </span>
                      <span className="text-primary font-semibold">{edu.grade}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl font-semibold mb-8 flex items-center gap-3"
            >
              <Award className="text-primary" />
              Certifications
            </motion.h3>

            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="bg-card border border-border rounded-lg p-5 hover:border-primary/50 transition-all cursor-default"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-semibold mb-1">{cert.name}</h4>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    </div>
                    <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full whitespace-nowrap">
                      {cert.focus}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
