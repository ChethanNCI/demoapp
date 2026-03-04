import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  const [visitorCount, setVisitorCount] = useState(null);

  useEffect(() => {
    fetch("/api/visit/", {
      method: "POST",
    })
      .then((res) => res.json())
      .then((data) => {
        setVisitorCount(data.total_visitors);
      })
      .catch((err) => console.error("Visitor API error:", err));
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white py-32 overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),transparent_50%)]"></div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
        >
          Chethan Mundigehalla Prabhakar
        </motion.h1>

        {/* Animated Role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-blue-400 text-xl font-medium mb-6"
        >
          <TypeAnimation
            sequence={[
              "DevOps Engineer",
              2000,
              "Cloud Infrastructure Engineer",
              2000,
              "Kubernetes Specialist",
              2000,
            ]}
            wrapper="span"
            speed={40}
            repeat={Infinity}
          />
          {" | CKA | RHCSA | AZ-104"}
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed"
        >
          Cloud Infrastructure Engineer specializing in Kubernetes, CI/CD,
          Security Hardening, and multi-cloud architecture with CKA.
          Experienced in designing production-grade infrastructure
          across international enterprise environments.
        </motion.p>

        {/* Visitor Counter */}
        {visitorCount && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 text-gray-400"
          >
            👀 {visitorCount} engineers have viewed this portfolio
          </motion.p>
        )}

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-12 flex justify-center gap-6 flex-wrap"
        >
          <a
            href="#experience"
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition shadow-lg"
          >
            View Experience
          </a>

          <a
            href="#projects"
            className="border border-gray-400 hover:border-white px-8 py-3 rounded-lg transition"
          >
            View Projects
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;