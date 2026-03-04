import React from "react";

function Contact() {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/ChethanNCI", // Replace with your link
      icon: "💻", 
      color: "hover:text-white"
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/chethanmp1999", // Replace with your link
      icon: "🔗",
      color: "hover:text-blue-400"
    },
    {
      name: "Email",
      url: "mailto:mpchethan584@gmail.com", // Replace with your email
      icon: "📧",
      color: "hover:text-red-400"
    }
  ];

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
        
        <div className="flex justify-center space-x-12">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-slate-400 transition-all duration-300 transform hover:scale-110 ${link.color}`}
            >
              <div className="text-4xl mb-2">{link.icon}</div>
              <span className="text-sm font-medium uppercase tracking-widest">
                {link.name}
              </span>
            </a>
          ))}
        </div>

        <p className="mt-16 text-slate-500 text-sm">
          © {new Date().getFullYear()} Chethan Mundigehalla Prabhakar. Built with Django & React.
        </p>
      </div>
    </section>
  );
}

export default Contact;