import React, { useEffect, useState } from "react";
import { getEducation } from "../services/api";

function Education() {
  const [education, setEducation] = useState([]);

  useEffect(() => {
    getEducation().then(data => setEducation(data));
  }, []);

  return (
    <section className="bg-slate-900 text-white py-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold border-l-4 border-blue-500 pl-4 mb-10">
          Education
        </h2>

        {education.map(edu => (
          <div key={edu.id} className="bg-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="text-xl font-semibold">{edu.degree}</h3>
            <p className="text-blue-400">{edu.institution}</p>
            <p className="text-gray-400">{edu.location}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;