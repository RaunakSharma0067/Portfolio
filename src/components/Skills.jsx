function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Java", "Python", "JavaScript"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "Tailwind CSS", "React.js", "EJS"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "REST API", "JWT", "bcrypt"],
    },
    {
      title: "Database",
      skills: ["MongoDB", "Mongoose"],
    },
    {
      title: "Version Control & Deployment",
      skills: ["Git", "GitHub", "Vercel"],
    },
    {
      title: "Operating System",
      skills: ["Windows 10", "Windows 11"],
    },
    {
      title: "Additional Skills",
      skills: [
        "Responsive Web Design",
        "Problem Solving",
        "Authentication",
        "AI Fundamentals",
        "Virtual Internship",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-black text-white px-6 py-24"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}

        <h2 className="text-4xl md:text-5xl font-bold text-center">
          My <span className="text-green-400">Skills</span>
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-3xl mx-auto">
          My technical expertise covers programming fundamentals, frontend,
          backend, database management, authentication, deployment, and modern
          web development technologies used to build responsive and scalable
          applications.
        </p>

        {/* Skills Grid */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 transition-all duration-300 hover:border-green-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(57,255,20,0.18)]"
            >
              <h3 className="text-2xl font-semibold text-green-400 mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full bg-black/40 border border-green-400/30 text-white cursor-pointer transition-all duration-300 hover:bg-green-400 hover:text-black hover:scale-110"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;