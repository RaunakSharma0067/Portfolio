function CertificateCard({ image, title, link }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden transition-all duration-300 hover:border-green-400 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(57,255,20,0.2)]">

      <img
        src={image}
        alt={title}
        className="w-full h-56 object-cover"
      />

      <div className="p-6">

        <h3 className="text-xl text-center text-green-400 font-semibold mb-5">
          {title}
        </h3>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center bg-green-400 text-black py-3 rounded-xl font-semibold hover:bg-white transition duration-300"
        >
          View Certificate
        </a>

      </div>

    </div>
  );
}

export default CertificateCard;