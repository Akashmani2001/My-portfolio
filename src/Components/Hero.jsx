import Hero1 from "../assets/hero.png";
import { FaInstagram, FaLinkedin, FaFacebookSquare } from "react-icons/fa";
import { FaSquareGithub } from "react-icons/fa6";

function Hero() {
  const config = {
    SubTittle: "A Frontend Developer & Designer with 2 years of experience building responsive, modern web applications using HTML, CSS, JavaScript, React, and Tailwind CSS.",
    insta: "https://www.instagram.com/akash_mani_as/",
    facebook: "https://www.facebook.com/akash.as.5439087",
    linkedin: "https://www.linkedin.com/in/akash-mani-0b339b23a/",
    github: "https://github.com/Akashmani2001",
  };

  return (
    <section className="flex flex-col md:flex-row px-5 py-32 bg_primary justify-center font-display">
      <div className="md:w-1/2 flex flex-col">
        <h1 className=" text-white text-6xl">
          Hi, <br /> Im <span className="text-black">Akash</span> Manibalan
          <p className="text-2xl pt-2">{config.SubTittle}</p>
        </h1>

        <div className="flex py-9">
          <a
            href={config.insta}
            target="_blank"
            className="pr-5  hover:text-white hover:-translate-y-2 transition-all duration-100"
          >
            <FaInstagram size={35} />
          </a>
          <a
            href={config.linkedin}
            target="_blank"
            className="pr-5 hover:text-white hover:-translate-y-2 transition-all duration-100"
          >
            <FaLinkedin size={35} />
          </a>
          <a
            href={config.facebook}
            target="_blank"
            className="pr-5 hover:text-white hover:-translate-y-2 transition-all duration-100"
          >
            <FaFacebookSquare size={35} />
          </a>
          <a
            href={config.github}
            target="_blank"
            className="pr-5 hover:text-white hover:-translate-y-2 transition-all duration-100 "
          >
            <FaSquareGithub size={35} />
          </a>
        </div>
      </div>
      <img className="md:w-1/3" src={Hero1} />
    </section>
  );
}

export default Hero;
