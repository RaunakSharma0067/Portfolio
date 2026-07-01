import CertificateCard from "./CertificateCard";

import cert1 from "../certificates/1.jpg";
import cert2 from "../certificates/2.jpg";
import cert3 from "../certificates/3.png";
import cert4 from "../certificates/4.png";
import cert5 from "../certificates/5.png";
import cert6 from "../certificates/6.png";
import cert7 from "../certificates/7.png";
import cert8 from "../certificates/8.png";

function Certificate() {

  return (
    <section className="min-h-screen bg-black text-white py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          My <span className="text-green-400">Certificates</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <CertificateCard
            image={cert1}
            title="CODE ALPHA INTERNSHIP OFFER LETTER"
            link="#"
          />

          <CertificateCard
            image={cert2}
            title="THE ISCALE AI FUNDAMENTAL CERTIFICATE"
            link="#"
          />

          <CertificateCard
            image={cert3}
            title="HP LIFE AI FUNDAMENTAL CERTIFICATE"
            link="#"
          />

          <CertificateCard
            image={cert4}
            title="DELOITTE VIRTUAL INTERNSHIP"
            link="#"
          />

          <CertificateCard
            image={cert5}
            title="AWS SOLUTION ARCHITECTURE VIRTUAL JOB SIMULATION"
            link="#"
          />

          <CertificateCard
            image={cert6}
            title="TATA VIRTUAL INTERNSHIP"
            link="#"
          />

          <CertificateCard
            image={cert7}
            title="BE10X AI WORKSHOP"
            link="#"
          />

          <CertificateCard
            image={cert8}
            title="COURSER WORDPRESS FUNDAMENTAL"
            link="#"
          />

        </div>

      </div>

    </section>
  );
}

export default Certificate;