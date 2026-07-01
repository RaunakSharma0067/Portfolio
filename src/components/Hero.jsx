import profile from "../assets/profile.png";

function Hero() {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center px-6">

        <div>
          <h1 className="text-6xl font-bold text-white">
            Hi, I'm <span className="text-green-400">Raunak Sharma</span>
          </h1>

          <p className="text-gray-300 mt-6 text-xl">
            MERN Stack Developer
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src={profile}
            alt="Raunak Sharma"
            className="w-96 h-96 rounded-full object-cover border-4 border-green-400"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;