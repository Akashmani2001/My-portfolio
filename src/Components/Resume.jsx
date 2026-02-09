import React from "react";
import ResumeImg from "../assets/resume.jpg";

function Resume() {
  return (
    <section
      id="resume"
      className="flex flex-col md:flex-row  justify-around items-center bg_secondary "
    >
      <div className="py-7 md:w-1/2 flex justify-center md:justify-end">
        <img
          className=" w-[250px] md:w-[400px] shadow-lg shadow-black/60 "
          src={ResumeImg}
        />
      </div>
      <div className="md:w-1/2 flex justify-center">
        <div className="flex flex-col  justify-center text-white ">
          <h1 className="text-4xl border-b-4 border-[#5551e3] mb-5 w-[137px] font-bold">
            Resume
          </h1>
          <p className="  pb-5   ">
            you can view my resume{" "}
            <a className="btn" href="/Akash_Mani_Web_Developer_Resume.pdf"  target="_blank"> 
              Download
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Resume;
