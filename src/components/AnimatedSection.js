import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

function AnimatedSection({ id, eyebrow, title, children, className = "" }) {
  return (
    <motion.section
      id={id}
      className={`section-shell scroll-mt-24 ${className}`}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      {(eyebrow || title) && (
        <motion.div 
          className="mb-10 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-3xl font-black tracking-normal text-white sm:text-4xl lg:text-5xl">
              {title}
            </h2>
          )}
        </motion.div>
      )}
      {children}
    </motion.section>
  );
}

export default AnimatedSection;
