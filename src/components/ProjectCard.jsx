function ProjectCard({
  title,
  description,
  frontend,
  backend,
  database,
  // github,
  // live,
}) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-green-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]">

      
      <div className="p-6">

        <h2 className="text-2xl font-bold text-green-400 mb-4">
          {title}
        </h2>

        <p className="text-gray-300 leading-7 mb-6">
          {description}
        </p>

        <div className="space-y-3">

          <p className="text-white">
            <span className="text-green-400 font-semibold">
              Frontend :
            </span>{" "}
            {frontend}
          </p>

          <p className="text-white">
            <span className="text-green-400 font-semibold">
              Backend :
            </span>{" "}
            {backend}
          </p>

          <p className="text-white">
            <span className="text-green-400 font-semibold">
              Database :
            </span>{" "}
            {database}
          </p>

        </div>

        <div className="flex gap-4 mt-8">

          {/* <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center bg-green-400 text-black py-3 rounded-xl font-semibold hover:bg-white transition"
          >
            GitHub
          </a>

          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center border border-green-400 text-green-400 py-3 rounded-xl hover:bg-green-400 hover:text-black transition"
          >
            Live Demo
          </a> */}

        </div>

      </div>

    </div>
  );
}

export default ProjectCard;