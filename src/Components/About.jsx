import Aboutimg from '../assets/About.png'

function About() {

  const config ={
    line1:'I’m Akash Manibalan, a Frontend Developer and Designer with over 2 years of experience in building responsive and engaging web applications. I have a strong eye for design and a passion for creating intuitive user experiences using modern frontend tools and frameworks.',
    line2:'I am proficient in Frontend skills like React.js, Axios, Tailwind CSS, Css3 and many more.'

  }

  return (
    <section  id='about' className='flex flex-col md:flex-row justify-around items-center bg_secondary '>
      <div className=' pb-2 md:w-1/2'>
        <img src={Aboutimg}/>
      </div>
      <div className=' pl-3 md:w-1/2 flex justify-center '>
          <div className='flex flex-col justify-center text-white'>
            <h1 className='text-4xl border-b-4 border-[#5551e3] mb-5 w-[170px] font-bold'>About Me</h1>
          <p className='pb-5'>{config.line1}</p>
          {/* <p className='pb-5'>{config.line2}</p> */}
          </div>
      </div>
    </section>
  )
}

export default About