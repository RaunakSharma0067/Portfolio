import ProjectCard from "./ProjectCard";


function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold text-center">
          My <span className="text-green-400">Projects</span>
        </h1>

        <p className="text-center text-gray-400 mt-4">
          Here are some of my featured full-stack projects.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 mt-16">

          <ProjectCard
            title="My Personal Portfolio"
            description="A full-stack Learning Management System with secure authentication, course management, and student dashboard."
            frontend="HTML, CSS, JavaScript, React.js, Tailwind CSS"
            backend="Node.js, Express.js, JWT, bcrypt"
            database="MongoDB, Mongoose"
            // github="https://github.com/yourusername/project"
            // live="https://yourproject.vercel.app"
          />

          <ProjectCard
            title="Learning Management System"
            description="A full-stack Learning Management System with secure authentication, course management, and student dashboard."
            frontend="HTML, CSS, JavaScript, React.js, Tailwind CSS"
            backend="Node.js, Express.js, JWT, bcrypt"
            database="MongoDB, Mongoose"
            // github="https://github.com/yourusername/project"
            // live="https://yourproject.vercel.app"
          />

          <ProjectCard
            title="Library Management System"
            description="A full-stack Learning Management System with secure authentication, course management, and student dashboard."
            frontend="HTML, CSS, JavaScript, React.js, Tailwind CSS"
            backend="Node.js, Express.js, JWT, bcrypt"
            database="MongoDB, Mongoose"
            // github="https://github.com/yourusername/project"
            // live="https://yourproject.vercel.app"
          />

          <ProjectCard
            title="Student Crud"
            description="A full-stack Learning Management System with secure authentication, course management, and student dashboard."
            frontend="HTML, CSS, JavaScript, React.js, Tailwind CSS"
            backend="Node.js, Express.js, JWT, bcrypt"
            database="MongoDB, Mongoose"
            // github="https://github.com/yourusername/project"
            // live="https://yourproject.vercel.app"
          />

          <ProjectCard
            title="Weather App"
            description="A full-stack Learning Management System with secure authentication, course management, and student dashboard."
            frontend="HTML, CSS, JavaScript, React.js, Tailwind CSS"
            backend="Node.js, Express.js, JWT, bcrypt"
            database="MongoDB, Mongoose"
            // github="https://github.com/yourusername/project"
            // live="https://yourproject.vercel.app"
          />

          <ProjectCard
            title="Image Gallery"
            description="A full-stack Learning Management System with secure authentication, course management, and student dashboard."
            frontend="HTML, CSS, JavaScript, React.js, Tailwind CSS"
            backend="Node.js, Express.js, JWT, bcrypt"
            database="MongoDB, Mongoose"
            // github="https://github.com/yourusername/project"
            // live="https://yourproject.vercel.app"
          />

        </div>

      </div>
    </section>
  );
}

export default Projects;