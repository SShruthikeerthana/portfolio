"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Github, ExternalLink, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Healthcare Risk Prediction & Decision Support System",
    description: "A comprehensive ML-based system for predicting healthcare risks with actionable recommendations. Features data cleaning with median imputation, EDA for key predictors, and a probabilistic risk scoring system.",
    tech: ["Python", "Scikit-learn", "Pandas", "Logistic Regression"],
    highlights: [
      "Cleaned clinical data using median imputation",
      "Trained Logistic Regression with StandardScaler",
      "Applied 5-fold cross-validation using Pipeline",
      "Developed probabilistic risk scoring system",
    ],
    year: "2026",
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    title: "Smart Slot Booking System",
    description: "A web-based slot booking application using Flask with features to book, view, and cancel slots. Containerized the application using Docker and implemented CI/CD pipelines for automated deployment. Deployed on Kubernetes to ensure scalability and reliability.",
    tech: ["Flask", "Docker", "Kubernetes", "CI/CD", "Python"],
    highlights: [
      "Built web-based slot booking with Flask",
      "Containerized application using Docker",
      "Implemented CI/CD pipelines for automated deployment",
      "Deployed on Kubernetes for scalability",
      "Gained hands-on experience with DevOps workflows",
    ],
    year: "2025",
    color: "from-sky-500/20 to-blue-500/20",
  },
  {
    title: "Handwriting Emotion Detection System",
    description: "A machine learning-based web application to classify emotions from handwritten text using OpenCV and a Random Forest model. Built full-stack architecture with Node.js, Express, and MongoDB, including API integration and real-time prediction.",
    tech: ["Python", "OpenCV", "Random Forest", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Built ML model using OpenCV and Random Forest",
      "Classified emotions from handwritten text images",
      "Developed full-stack architecture with Node.js & Express",
      "Integrated MongoDB for data persistence",
      "Implemented real-time prediction API",
    ],
    year: "2025",
    color: "from-purple-500/20 to-indigo-500/20",
  },
  {
    title: "CO2 Emissions Prediction",
    description: "Regression model comparison project predicting vehicle CO2 emissions. Implements Linear, Ridge, and Lasso regression with preprocessing pipeline for missing values and normalization.",
    tech: ["Python", "Scikit-learn", "Pandas", "Regression Models"],
    highlights: [
      "Built and compared Linear, Ridge, Lasso regression",
      "Designed preprocessing pipeline for missing values",
      "Evaluated using RMSE, MAE, and R²",
    ],
    year: "2024",
    color: "from-cyan-500/20 to-sky-500/20",
  },
  {
    title: "Job Portal Website",
    description: "Full-stack job portal with JWT authentication, role-based dashboards, and resume upload functionality. Features RESTful APIs and MongoDB schemas for efficient job listing management.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Multer"],
    highlights: [
      "JWT authentication with role-based dashboards",
      "Resume upload functionality via Multer",
      "RESTful APIs with MongoDB schemas",
      "Application tracking workflows",
    ],
    year: "2024",
    color: "from-indigo-500/20 to-violet-500/20",
  },
  {
    title: "LinkMind – AI Productivity Assistant",
    description: "AI-powered productivity assistant integrating Gemini API with structured prompt handling. Features modular OOP components for scalability and contextual insights for enhanced productivity.",
    tech: ["Python", "Gemini API", "OOP"],
    highlights: [
      "Integrated Gemini API with structured prompts",
      "Built modular OOP components for scalability",
      "Developed task reminders and contextual insights",
    ],
    year: "2024",
    color: "from-slate-500/20 to-zinc-500/20",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <motion.div
        whileHover={{ y: -5 }}
        className="relative bg-card border border-border rounded-xl p-6 h-full hover:border-primary/50 transition-all"
      >
        <div className="flex items-start justify-between mb-4">
          <span className="text-primary font-mono text-sm">{project.year}</span>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <ExternalLink size={20} />
            </motion.button>
          </div>
        </div>

        <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <motion.div
          initial={false}
          animate={{ height: isExpanded ? "auto" : 0 }}
          className="overflow-hidden"
        >
          <ul className="mb-4 space-y-2">
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <ChevronRight size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-primary text-sm font-medium hover:underline mb-4"
        >
          {isExpanded ? "Show less" : "Show more"}
        </button>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-primary font-mono text-sm mb-2">03.</p>
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mt-4 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://github.com/SShruthikeerthana"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2" size={20} />
              View More on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
