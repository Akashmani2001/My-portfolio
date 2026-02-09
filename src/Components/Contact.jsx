function Contact() {
  const config = {
    Tittle: "Let’s build something great together. Reach out if you’re looking for a passionate frontend developer to bring ideas to life.",
    Email: "akashmani2001am@gmail.com",
    phone: "+91 6369140851",
  };

  return (
    <section
      id="contact"
      className="flex flex-col bg_primary px-5 py-22 md:py-32 text-white"
    >
      <div className=" flex flex-col items-center">
        <h1 className="text-4xl text-white border-b-4 border-[#2b2d77] mb-5 w-[137px] font-bold">
          Contact
        </h1>
        <p className="pb-5">{config.Tittle}</p>
        <p className="py-2">
          <span className="font-bold">Email: </span>
          {config.Email}
        </p>
        <p className="py-2">
          <span className="font-bold">Phone: </span>
          {config.phone}
        </p>
      </div>
    </section>
  );
}

export default Contact;
