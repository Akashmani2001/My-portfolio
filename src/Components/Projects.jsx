import React from "react";
import BMiCalculator from "../assets/BMI.jpg";
import FacebookLoginpage from "../assets/Facebook.jpg";
import ImdbClone from "../assets/Imdb.jpg";
import calculator from "../assets/Calculator.jpg";

function Projects() {
  const config = {
    line1:"These are some of my best projects, built using modern frontend technologies including HTML, CSS, Tailwind CSS, J-Query, Bootstrap, JavaScript, and React.",
    bmi: " A basic BMI calculator build with HTML, CSS & JavaScript",
    imdb: "A clone a IMDB website. Built with the help of HTML, CSS,JavaScript, React & Tailwind CSS",
    facebook: "A clone of FaceBook signup page built with HTML, CSS and JQuery for the validation purpose.",
    calc: "Abasic calculator module built with HTML, CSS & Plain JavaScript",
  };
 
  return (
    <section
      id="project"
      className="flex flex-col justify-center py-20 px-5 bg_primary text-white "
    >
      <div className="w-full ">
        <div className="flex flex-col px-14 ">
          <h1 className="text-4xl border-b-4 border-[#2b2d77] mb-2 w-[141px] font-bold">
            Projects
          </h1>
          <p className="py-6">{config.line1}</p>
        </div>
      </div>
      <div className="w-full">
        <div className="flex flex-col md:flex-row px-10 gap-5 justify-around">
          <div className="relative rounded-lg shadow-2xl shadow-black/100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <img
              className="h-[200px] w-[300px] rounded-lg"
              src={BMiCalculator}
            />
            <div className="projet_desc">
              <p className="py-5 px-5 text-center ">{config.bmi}</p>
              <div className="flex justify-center">
                <a
                  className="btn"
                  href="https://eclectic-alfajores-0de9c1.netlify.app/"
                  target="_blank"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>

          <div className="relative rounded-lg shadow-2xl shadow-black/100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <img className="h-[200px] w-[300px] rounded-lg" src={ImdbClone} />
            <div className="projet_desc">
              <p className="py-5 px-5 text-center">{config.imdb}</p>
              <div className="flex justify-center">
                <a
                  className="btn"
                  href="https://imdb-clone-seven-inky.vercel.app/"
                  target="_blank"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>

          <div className="relative rounded-lg shadow-2xl shadow-black/100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <img
              className="h-[200px] w-[300px] rounded-lg"
              src={FacebookLoginpage}
            />
            <div className="projet_desc">
              <p className="py-5 px-5 text-center">{config.facebook}</p>
              <div className="flex justify-center">
                <a
                  className="btn"
                  href="https://silly-granita-f11101.netlify.app/"
                  target="_blank"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>

          <div className="relative rounded-lg shadow-2xl shadow-black/100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <img className="h-[200px] w-[300px] rounded-lg" src={calculator} />
            <div className="projet_desc">
              <p className="py-5 px-5 text-center ">{config.calc}</p>
              <div className="flex justify-center ">
                <a
                  className="btn "
                  href="https://calculatormodule.netlify.app/"
                  target="_blank"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
