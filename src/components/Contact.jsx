import resume from "../assets/Resume.pdf";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-black flex items-center justify-center px-6 py-24"
    >
      <div className="max-w-5xl w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-[0_0_30px_rgba(57,255,20,0.08)]">

        <h2 className="text-5xl font-bold text-center text-white">
          Contact <span className="text-green-400">Me</span>
        </h2>

        <p className="text-center text-gray-400 mt-4 mb-12">
          Feel free to connect with me for opportunities, collaborations, or
          any frontend/full-stack development projects.
        </p>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Email */}
          <a
            href="mailto:yourmail@gmail.com"
            className="bg-black/40 border border-white/10 rounded-2xl p-6 hover:border-green-400 transition-all duration-300 hover:scale-105"
          >
            <h3 className="text-green-400 text-xl font-semibold mb-2">
              📧 Email
            </h3>

            <p className="text-white break-all">
              anshulsharma0067@gmail.com
            </p>
          </a>

          {/* Phone */}
          <a
            href="tel:+91 9839107549"
            className="bg-black/40 border border-white/10 rounded-2xl p-6 hover:border-green-400 transition-all duration-300 hover:scale-105"
          >
            <h3 className="text-green-400 text-xl font-semibold mb-2">
              📱 Phone
            </h3>

            <p className="text-white">
              +91 9839107549
            </p>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/raunak-sharma-b37177292/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black/40 border border-white/10 rounded-2xl p-6 hover:border-green-400 transition-all duration-300 hover:scale-105"
          >
            <h3 className="text-green-400 text-xl font-semibold mb-2">
              💼 LinkedIn
            </h3>

            <p className="text-white break-all">
            Visit My Linkedin Profile
            </p>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/RaunakSharma0067"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black/40 border border-white/10 rounded-2xl p-6 hover:border-green-400 transition-all duration-300 hover:scale-105"
          >
            <h3 className="text-green-400 text-xl font-semibold mb-2">
              💻 GitHub
            </h3>

            <p className="text-white">
              Visit My Github Profile
            </p>
          </a>

        </div>

        {/* Resume */}

        <div className="flex justify-center mt-12">
          <a
            href={resume}
            download="resume.pdf"
            className="px-8 py-4 rounded-xl bg-green-400 text-black font-bold hover:bg-white transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/30"
          >
            📄 Download My Resume
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;