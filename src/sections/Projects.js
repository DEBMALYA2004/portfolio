import { motion } from "framer-motion";
import { FaCode, FaSeedling, FaShoppingCart, FaTools } from "react-icons/fa";
import AnimatedSection from "../components/AnimatedSection";

const projects = [
  {
    title: "Auto Soil Irrigation Using Soil Moisture Detection",
    description:
      "Smart irrigation system that automatically waters plants based on soil moisture levels using sensors and microcontroller.",
    icon: FaSeedling,
    github: "#",
  },
  {
    title: "Retail Management System",
    description:
      "A localhost-based mini project for managing products, orders, and customer records in a retail shopping system.",
    icon: FaShoppingCart,
    github: "https://github.com/DEBMALYA2004/retail_management_system.git",
  },
  {
    title: "Project Name",
    description: "A future project card reserved for your next application, experiment, or featured technical build.",
    icon: FaTools,
    github: "#",
  },
];

function Projects() {
  return (
    <AnimatedSection id="projects" eyebrow="Projects" title="Selected work and experiments">
      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <motion.article
              key={project.title}
              className="glass-panel flex min-h-[360px] flex-col rounded-3xl p-6 shadow-lg shadow-cyan-300/10 border border-cyan-300/10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, boxShadow: "0 20px 50px rgba(34, 211, 238, 0.15)" }}
            >
              <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/15 bg-cyan-300/5 text-2xl text-cyan-200">
                <Icon />
              </div>
              <h3 className="text-xl font-extrabold text-white">{project.title}</h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target={project.github === "#" ? "_self" : "_blank"}
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-sm font-bold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 hover:shadow-glow"
                >
                  <FaCode /> View Code
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

export default Projects;
