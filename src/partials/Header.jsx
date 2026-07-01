import { Link } from "react-router-dom";

function Header() {
  return (
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-white transition-all duration-300 hover:text-green-400 hover:drop-shadow-[0_0_15px_#39FF14]"
        >
          Raunak Sharma<span className="text-green-400"> | MERN STACK DEVELOPER </span>
        </Link>

        {/* Navigation */}
        <nav>
          <ul className="flex items-center gap-8 text-white font-medium">

            <li>
              <Link
                to="/"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/about"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/skills"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                Skills
              </Link>
            </li>

            <li>
              <Link
                to="/projects"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                Projects
              </Link>
            </li>

            <li>
              <Link
                to="/certificate"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                Certificates
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                Contact Me
              </Link>
            </li>

            {/* <li>
              <Link
                to="/contact"
                className="cursor-pointer transition-all duration-300 hover:text-green-400 hover:scale-110 inline-block"
              >
                Contact
              </Link>
            </li> */}

          </ul>
        </nav>

      </div>
    
  );
}

export default Header;