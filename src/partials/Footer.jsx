function Footer() {
  return (
    <footer className="bg-white/5 backdrop-blur-xl border-t border-white/10 mt-20">

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between">

        <h2 className="text-white text-xl font-semibold cursor-pointer transition-all duration-300 hover:text-green-400 hover:drop-shadow-[0_0_15px_#39FF14]">
          © 2026 Raunak Sharma
        </h2>

        <div className="flex gap-6 mt-5 md:mt-0">

          <span className="text-white cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110">
            GitHub
          </span>

          <span className="text-white cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110">
            LinkedIn
          </span>

          <span className="text-white cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110">
            Email
          </span>

        </div>

      </div>

    </footer>
  );
}

export default Footer;