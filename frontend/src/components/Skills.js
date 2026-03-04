import React, { useEffect, useState } from "react";
import { getSkills } from "../services/api";
import { motion } from "framer-motion";

function Skills() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    getSkills().then(data => setSkills(data));
  }, []);

  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-3xl font-bold border-l-4 border-blue-500 pl-4 mb-16">
          Technical Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800/70 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-700 hover:border-blue-500 transition"
            >

              {/* Category Title */}
              <h3 className="text-xl font-semibold text-blue-400 mb-6">
                {skill.category}
              </h3>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-3">
                {skill.skills.split(",").map((item, index) => (
                  <span
                    key={index}
                    className="bg-blue-600/80 px-4 py-1 rounded-full text-sm hover:bg-blue-500 transition"
                  >
                    {item.trim()}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;