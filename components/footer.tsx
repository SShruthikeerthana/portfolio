"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Code2, Mail, Heart } from "lucide-react";

const leetcodeUrl = "https://leetcode.com/u/Shruthikeerthana19/";

export function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p className="text-muted-foreground text-sm">
              Designed & Built by{" "}
              <span className="text-primary font-medium">Shruthi Keerthana</span>
            </p>
            <p className="text-muted-foreground text-xs mt-1 flex items-center justify-center md:justify-start gap-1">
              Made with <Heart size={12} className="text-red-500" /> using Next.js & Tailwind CSS
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-4"
          >
            <motion.a
              href="https://github.com/SShruthikeerthana"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
            >
              <Github size={18} />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/shruthi-keerthana-18b6182b2/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
            >
              <Linkedin size={18} />
            </motion.a>
            <motion.a
              href={leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -3 }}
              className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
            >
              <Code2 size={18} />
            </motion.a>
            <motion.a
              href="mailto:shruthikeerthana698@gmail.com"
              whileHover={{ y: -3 }}
              className="w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-all"
            >
              <Mail size={18} />
            </motion.a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-xs"
          >
            © {new Date().getFullYear()} All Rights Reserved
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
