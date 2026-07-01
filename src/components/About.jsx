function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-6xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_30px_rgba(57,255,20,0.08)] transition-all duration-500 hover:shadow-[0_0_40px_rgba(57,255,20,0.18)]">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          About <span className="text-green-400">Me</span>
        </h2>

        <div className="w-24 h-1 bg-green-400 mx-auto rounded-full mb-10"></div>

        {/* About */}
        <p className="text-gray-300 text-lg leading-9 text-justify">
          Hi, I'm{" "}
          <span className="text-green-400 font-semibold">
            Raunak Sharma
          </span>
          , a passionate{" "}
          <span className="text-green-400 font-semibold">
            MERN Stack Developer
          </span>{" "}
          who enjoys building modern, responsive, and user-friendly web
          applications. I have a solid understanding of programming fundamentals
          and continuously improve my skills by working on real-world projects
          and exploring new technologies.
        </p>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <div className="bg-black/30 rounded-2xl p-6 border border-white/10 hover:border-green-400 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-green-400 mb-4">
              Programming Fundamentals
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>✔ C</li>
              <li>✔ C++</li>
              <li>✔ Java</li>
              <li>✔ Python</li>
              <li>✔ JavaScript</li>
            </ul>
          </div>

          <div className="bg-black/30 rounded-2xl p-6 border border-white/10 hover:border-green-400 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-green-400 mb-4">
              MERN Stack
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>✔ React.js</li>
              <li>✔ Node.js</li>
              <li>✔ Express.js</li>
              <li>✔ MongoDB</li>
              <li>✔ Mongoose</li>
              <li>✔ EJS</li>
            </ul>
          </div>

          <div className="bg-black/30 rounded-2xl p-6 border border-white/10 hover:border-green-400 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-green-400 mb-4">
              Authentication & Tools
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>✔ JWT Authentication</li>
              <li>✔ bcrypt</li>
              <li>✔ Git</li>
              <li>✔ GitHub</li>
              <li>✔ Vercel</li>
            </ul>
          </div>

          <div className="bg-black/30 rounded-2xl p-6 border border-white/10 hover:border-green-400 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-green-400 mb-4">
              Additional Knowledge
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>✔ Windows 10 / 11</li>
              <li>✔ Responsive Web Design</li>
              <li>✔ REST APIs</li>
              <li>✔ AI Fundamentals Certifications</li>
              <li>✔ Virtual Internship Experience</li>
            </ul>
          </div>

        </div>

        {/* Closing */}
        <p className="text-gray-400 text-center text-lg leading-8 mt-10">
          I am always eager to learn new technologies, solve real-world
          problems, and contribute to impactful software projects. My goal is
          to grow as a Full Stack Developer while creating secure, scalable,
          and high-performance web applications.
        </p>

      </div>
    </section>
  );
}

export default About;