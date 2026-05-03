import { motion } from "framer-motion";
import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJava,
  FaMicrophoneAlt,
  FaPhp,
  FaPython,
  FaReact,
  FaLaptopCode,
} from "react-icons/fa";
import { SiCplusplus, SiMysql } from "react-icons/si";
import AnimatedSection from "../components/AnimatedSection";

const skillGroups = [
  {
    title: "Programming Languages",
    groupIcon: FaCode,
    skills: [
      { name: "C++", icon: SiCplusplus, color: "text-cyan-300" },
      { name: "Java", icon: FaJava, color: "text-orange-300" },
      { name: "C", icon: FaCode, color: "text-sky-300" },
      { name: "Python", icon: FaPython, color: "text-yellow-300" },
      { name: "PHP", icon: FaPhp, color: "text-violet-300" },
    ],
  },
  {
    title: "Web Technologies",
    groupIcon: FaLaptopCode,
    skills: [
      { name: "React JS", icon: FaReact, color: "text-cyan-300" },
      { name: "HTML", icon: FaHtml5, color: "text-orange-300" },
      { name: "CSS", icon: FaCss3Alt, color: "text-blue-300" },
    ],
  },
  {
    title: "Database",
    groupIcon: FaDatabase,
    skills: [
      { name: "SQL", icon: FaDatabase, color: "text-lime-300" },
      { name: "MySQL", icon: SiMysql, color: "text-sky-300" },
    ],
  },
  {
    title: "Other Skills",
    groupIcon: FaMicrophoneAlt,
    skills: [{ name: "Recitation", icon: FaMicrophoneAlt, color: "text-pink-300" }],
  },
];

function Skills() {
  return (
    <AnimatedSection id="skills" eyebrow="Skills" title="Tools and technologies I work with">
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:justify-between lg:gap-3">
        {skillGroups.map((group, groupIndex) => {
          const GroupIcon = group.groupIcon;
          return (
          <motion.article
            key={group.title}
            className="glass-panel rounded-2xl p-4 flex-1 lg:flex-0 lg:w-[calc(25%-0.6rem)]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: groupIndex * 0.1, duration: 0.6 }}
          >
            <div className="flex flex-col items-start justify-start gap-2 mb-4 pb-3 border-b border-white/10">
              {GroupIcon && <GroupIcon className="text-2xl text-cyan-300" />}
              <h3 className="text-sm font-extrabold text-white text-left">{group.title}</h3>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-2">
              {group.skills.map((skill, index) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    className="rounded-lg border border-white/10 bg-white/[0.045] p-3 text-center transition hover:border-cyan-300/35 hover:bg-white/[0.075]"
                    initial={{ opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ delay: groupIndex * 0.1 + index * 0.05, duration: 0.5 }}
                    whileHover={{ y: -4 }}
                  >
                    <Icon className={`mx-auto text-3xl ${skill.color}`} aria-hidden="true" />
                    <p className="mt-2 text-xs font-bold text-slate-100">{skill.name}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.article>
          );
        })}
      </div>
    </AnimatedSection>
  );
}

export default Skills;
