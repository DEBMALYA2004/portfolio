import { motion } from "framer-motion";
import { FaDownload, FaEnvelope, FaRocket } from "react-icons/fa";
import useTypingEffect from "../hooks/useTypingEffect";

function Hero() {
  const typedText = useTypingEffect(["Computer science student", "Web Development", "interested in IoT"]);

  const downloadResume = () => {
    const resume = `Debmalya Guchait
Computer Science Student | Web Development | IoT Enthusiast

Email: debmalyaguchait@gmail.com
GitHub: https://github.com/DEBMALYA2004
Location: Midnapore, West Bengal, India

Profile
I am pursuing a Computer Science honours with a strong interest in IT. I love to code and enjoy building modern and efficient applications.

Skills
C++, Java, C, Python, PHP, React JS, HTML, CSS, SQL, MySQL

Projects
Auto Soil Irrigation Using Soil Moisture Detection
Retail Management System - https://github.com/DEBMALYA2004/retail_management_system.git
`;
    const blob = new Blob([resume], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Debmalya_Guchait_Resume.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="home" className="relative flex min-h-screen items-center px-4 pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">
            <FaRocket className="text-cyan-300" /> Future-focused developer
          </p>
          <h1 className="max-w-4xl text-4xl font-black tracking-normal text-white sm:text-6xl lg:text-7xl">
            Hi, I am{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-violet-200 to-lime-200 bg-clip-text text-transparent">
              Debmalya Guchait
            </span>
          </h1>
          <div className="mt-6 min-h-10 text-xl font-semibold text-cyan-200 sm:text-2xl">
            <span>{typedText}</span>
            <span className="ml-1 animate-pulse text-violet-200">|</span>
          </div>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            I am pursuing a Computer Science honours with a strong interest in IT. I love to code and enjoy
            building modern and efficient applications.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-black shadow-glow transition hover:-translate-y-1 hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-violet focus:outline-none focus:ring-2 focus:ring-violet-200"
            >
              <FaEnvelope /> Contact Me
            </a>
            <button
              type="button"
              onClick={downloadResume}
              className="inline-flex items-center gap-2 rounded-full border border-lime-200/30 bg-lime-200/10 px-6 py-3 text-sm font-bold text-lime-100 transition hover:-translate-y-1 hover:border-lime-200 hover:shadow-[0_0_30px_rgba(163,230,53,0.22)] focus:outline-none focus:ring-2 focus:ring-lime-200"
            >
              <FaDownload /> Download Resume
            </button>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="absolute -inset-8 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="absolute -right-8 top-10 h-24 w-24 rounded-full border border-violet-200/30 bg-violet-300/10 blur-sm" />
          <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full border border-lime-200/30 bg-lime-300/10 blur-sm" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="glass-panel glow-border relative overflow-hidden rounded-[2rem] p-4"
          >
            <img
              src="/photo.jpg"
              alt="Debmalya Guchait"
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
