import { motion } from "framer-motion";
import { FaCode, FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import AnimatedSection from "../components/AnimatedSection";

function About() {
  return (
    <AnimatedSection id="about" eyebrow="About" title="Building skills for modern technology">
      <motion.div 
        className="glass-panel rounded-3xl p-6 sm:p-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="grid gap-4 sm:grid-cols-2">
            <motion.div 
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -4 }}
            >
              <FaGraduationCap className="mb-4 text-3xl text-cyan-300" />
              <h3 className="text-lg font-bold text-white">Studying in BSc Computer Science</h3>
            </motion.div>
            <motion.div 
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
              initial={{ opacity: 0, scale: 0.88 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -4 }}
            >
              <FaLaptopCode className="mb-4 text-3xl text-violet-300" />
              <h3 className="text-lg font-bold text-white">IT Professional</h3>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <p className="text-base leading-8 text-slate-300">
              I am a passionate Computer Science student with a deep interest in IT, programming, and emerging
              technologies. I enjoy transforming ideas into practical digital solutions, learning new tools, and writing
              clean code that solves real problems. My goal is to keep growing as a developer while building
              applications that are efficient, reliable, and useful.
            </p>
            <motion.div 
              className="mt-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-5 py-3 text-sm font-semibold text-cyan-100"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <FaCode /> Coding, Web, IoT, and IT systems
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatedSection>
  );
}

export default About;
