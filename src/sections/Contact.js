import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import AnimatedSection from "../components/AnimatedSection";

function Contact() {
  return (
    <AnimatedSection id="contact" eyebrow="Contact" title="Let us build something useful">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <motion.form 
          className="glass-panel rounded-3xl p-6 sm:p-8" 
          aria-label="Contact form"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid gap-5">
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Name
              <input
                type="text"
                name="name"
                className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                placeholder="Your name"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Email
              <input
                type="email"
                name="email"
                className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                placeholder="your.email@example.com"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-slate-200">
              Message
              <textarea
                name="message"
                rows="6"
                className="resize-none rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                placeholder="Write your message"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3 text-sm font-black text-black shadow-glow transition hover:-translate-y-1 hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100"
          >
            <FaPaperPlane /> Send Message
          </button>
        </motion.form>

        <motion.aside 
          className="glass-panel rounded-3xl p-6 sm:p-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-extrabold text-white mb-8">Contact Info</h3>
          <div className="mt-6 flex flex-col gap-4">
            <motion.a 
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/35 hover:bg-white/[0.075] hover:text-cyan-200" 
              href="mailto:debmalyaguchait@gmail.com"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              whileHover={{ x: 8 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300">
                <FaEnvelope />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">Email</p>
                <p className="text-sm font-bold text-white">debmalyaguchait@gmail.com</p>
              </div>
            </motion.a>

            <motion.a
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/35 hover:bg-white/[0.075] hover:text-cyan-200"
              href="https://github.com/DEBMALYA2004"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ x: 8 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300">
                <FaGithub />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">GitHub</p>
                <p className="text-sm font-bold text-white">github.com/DEBMALYA2004</p>
              </div>
            </motion.a>

            <motion.a 
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition hover:border-cyan-300/35 hover:bg-white/[0.075] hover:text-cyan-200"
              href="#contact"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              whileHover={{ x: 8 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300">
                <FaLinkedin />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">LinkedIn</p>
                <p className="text-sm font-bold text-white">Profile coming soon</p>
              </div>
            </motion.a>

            <motion.div 
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-300/10 text-xl text-cyan-300">
                <FaMapMarkerAlt />
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-slate-400 uppercase">Location</p>
                <p className="text-sm font-bold text-white">Midnapore, West Bengal, India</p>
              </div>
            </motion.div>
          </div>
        </motion.aside>
      </div>
    </AnimatedSection>
  );
}

export default Contact;
