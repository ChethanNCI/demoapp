import React, { useEffect, useState } from "react";
import { getExperience } from "../services/api";
import { motion } from "framer-motion";

function Experience() {
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    getExperience().then(data => setExperience(data));
  }, []);

  return (
    <section id="experience" className="py-24 bg-slate-900 text-white">
      <div className="max-w-5xl mx-auto px-6 relative">

        {/* Vertical Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-1 bg-blue-500 opacity-30"></div>

        <h2 className="text-3xl font-bold border-l-4 border-blue-500 pl-4 mb-16">
          Experience
        </h2>

        {experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="relative pl-12 mb-16"
          >

            {/* Timeline Dot */}
            <div className="absolute left-2 top-2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900"></div>

            <div className="bg-slate-800/70 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-700 hover:border-blue-500 transition">

              {/* Company */}
              <h3 className="text-2xl font-semibold mb-2">
                {exp.company}
              </h3>

              {/* Role */}
              <p className="text-blue-400 font-medium mb-3">
                {exp.role}
              </p>

              {/* Country Tags */}
              <div className="flex gap-3 mb-6">
                <span className="bg-green-700 px-3 py-1 rounded-full text-sm">
                  Kenya 🇰🇪
                </span>
                <span className="bg-yellow-600 px-3 py-1 rounded-full text-sm">
                  Uganda 🇺🇬
                </span>
                <span className="bg-blue-700 px-3 py-1 rounded-full text-sm">
                  Tanzania 🇹🇿
                </span>
              </div>

              {/* Metrics */}
              <div className="flex flex-wrap gap-4 mb-6">
                <span className="bg-blue-600 px-4 py-1 rounded-full text-sm font-semibold">
                  7 Production Clusters
                </span>
                <span className="bg-purple-600 px-4 py-1 rounded-full text-sm font-semibold">
                  99.9% Availability
                </span>
                <span className="bg-teal-600 px-4 py-1 rounded-full text-sm font-semibold">
                  280+ VMs Managed
                </span>
              </div>

              {/* Bullet Points */}
              <div className="space-y-3 text-gray-300 leading-relaxed">
                {exp.description
                  .split("•")
                  .filter((point) => point.trim() !== "")
                  .map((point, index) => (
                    <p key={index}>
                      • {point.trim()}
                    </p>
                  ))}
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;