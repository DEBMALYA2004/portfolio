import { motion } from "framer-motion";
import { FaAward } from "react-icons/fa";
import AnimatedSection from "../components/AnimatedSection";

const certificates = ["Certificate Name", "Certificate Name"];

function Certificates() {
  return (
    <AnimatedSection id="certificates" eyebrow="Certificates" title="Learning milestones">
      <div className="grid gap-5 md:grid-cols-2">
        {certificates.map((certificate, index) => (
          <motion.article
            key={`${certificate}-${index}`}
            className="glass-panel rounded-3xl p-6 shadow-lg shadow-lime-300/10 border border-lime-300/10"
            initial={{ opacity: 0, x: index === 0 ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8, boxShadow: "0 20px 50px rgba(163, 230, 53, 0.15)" }}
          >
            <FaAward className="mb-5 text-4xl text-lime-200" />
            <h3 className="text-2xl font-extrabold text-white">{certificate}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Add your certificate provider, completion date, and credential link here.
            </p>
          </motion.article>
        ))}
      </div>
    </AnimatedSection>
  );
}

export default Certificates;
