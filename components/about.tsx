"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Brain, Database, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Building predictive models with Scikit-learn, implementing cross-validation, and developing decision support systems.",
  },
  {
    icon: Code2,
    title: "Full-Stack Development",
    description: "Creating end-to-end applications with MERN stack, RESTful APIs, JWT authentication, and responsive interfaces.",
  },
  {
    icon: Database,
    title: "Data Analytics",
    description: "Performing EDA, data cleaning, statistical modeling, and visualization with Pandas, NumPy, and Tableau.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description: "Solved 300+ DSA problems with strong foundation in algorithms, OOP, and system design fundamentals.",
  },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2">01.</p>
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I&apos;m a <span className="text-foreground font-medium">Computer Science student</span> at 
              Dayananda Sagar College of Engineering, Bangalore, with hands-on experience in machine learning, 
              data analytics, and full-stack development.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              My passion lies in building <span className="text-primary">end-to-end data-driven applications</span> that 
              solve real-world problems. From healthcare risk prediction systems to AI productivity assistants, 
              I enjoy tackling complex challenges with elegant solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              When I&apos;m not coding, you&apos;ll find me exploring new technologies, contributing to open-source projects, 
              or expanding my knowledge through certifications from Google Cloud, Oracle, and other industry leaders.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-card p-6 rounded-xl border border-border hover:border-primary/50 transition-all"
              >
                <item.icon className="text-primary mb-4" size={28} />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
