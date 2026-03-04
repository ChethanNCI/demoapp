import React, { useEffect, useState } from "react";
import { getProjects } from "../services/api";
import { motion } from "framer-motion";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProjects()
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching projects:", err);
        setError("Failed to load projects");
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Title */}
        <h2 className="text-3xl font-bold border-l-4 border-blue-500 pl-4 mb-16">
          Projects
        </h2>

        {loading && <p className="text-gray-400">Loading projects...</p>}
        {error && <p className="text-red-400">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="text-gray-400">No projects added yet.</p>
        )}

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-800/70 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-slate-700 hover:border-blue-500 transition duration-300"
            >
              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              {/* Tech Stack (If you store tech_stack in DB) */}
              {project.tech_stack && (
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tech_stack.split(",").map((tech, i) => (
                    <span
                      key={i}
                      className="bg-blue-600/80 px-3 py-1 rounded-full text-sm"
                    >
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <p className="text-gray-300 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* GitHub Link */}
              {project.github_link && (
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg font-medium transition"
                >
                  View on GitHub →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;