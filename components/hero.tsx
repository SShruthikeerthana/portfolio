"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowDown, ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const backgroundElements = [
  { width: 160, height: 280, left: "82%", top: "12%", duration: 8 },
  { width: 300, height: 240, left: "58%", top: "76%", duration: 7 },
  { width: 220, height: 320, left: "10%", top: "52%", duration: 9 },
  { width: 140, height: 180, left: "25%", top: "18%", duration: 6 },
  { width: 260, height: 260, left: "74%", top: "44%", duration: 10 },
];

export function Hero() {
  const handleViewResume = () => {
    window.open("https://blobs.vusercontent.net/blob/Shruthi_Keerthana_DSCE-xpqZLftOXmWaz8Te5IkEtmLeLtzLhK.pdf", "_blank");
  };

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {backgroundElements.map((element, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/5"
            style={{
              width: element.width,
              height: element.height,
              left: element.left,
              top: element.top,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: element.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Profile Photo Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mb-6"
            >
              <div className="relative inline-block">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-primary/30 overflow-hidden bg-card relative">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/profile-9r7lgt0Ozk7G9WL1W6pzqN5ouZQjDR.jpeg"
                    alt="Shruthi Keerthana"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <motion.div
                  className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-primary font-mono text-sm mb-4"
            >
              Hello, I&apos;m
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold mb-4 text-balance"
            >
              Shruthi Keerthana
              <span className="text-primary">.</span>
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground mb-6"
            >
              Computer Science Engineer & ML Enthusiast
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-muted-foreground leading-relaxed mb-8 max-w-lg"
            >
              Computer Science student with a <span className="text-primary font-semibold">9.4 CGPA</span> specializing in 
              machine learning, data analytics, and full-stack development. Building end-to-end 
              data-driven applications that make a real impact.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-2 text-muted-foreground mb-8"
            >
              <MapPin size={18} className="text-primary" />
              <span>Bangalore, India</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Button type="button" size="lg" className="group" onClick={handleContactClick}>
                Get in Touch
                <motion.span
                  className="ml-2"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </Button>
              <Button variant="outline" size="lg" onClick={handleViewResume}>
                <FileText size={18} className="mr-2" />
                View Resume
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#projects">
                  View Projects
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <p className="text-4xl font-bold text-primary">9.4</p>
                <p className="text-sm text-muted-foreground mt-1">CGPA / 10</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <p className="text-4xl font-bold text-primary">300+</p>
                <p className="text-sm text-muted-foreground mt-1">DSA Problems</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <p className="text-4xl font-bold text-primary">6+</p>
                <p className="text-sm text-muted-foreground mt-1">Major Projects</p>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <p className="text-4xl font-bold text-primary">4</p>
                <p className="text-sm text-muted-foreground mt-1">Certifications</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="text-xs font-mono">Scroll Down</span>
            <ArrowDown size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
