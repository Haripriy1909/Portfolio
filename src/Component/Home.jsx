import React, { useEffect, useRef, useState } from "react";
import portfolio from '../assets/portfolio.jpeg'
import Linkedin from '../assets/Linkedin.jpeg'
import github from '../assets/github.png'

const Home = () => {



  const titleRef = useRef(null);
  const [loading,setloading]=useState(true)

  useEffect(() => {
    const text = "Full Stack developer";
    let index = 0;

    const typeEffect = () => {
      if (titleRef.current && index < text.length) {
        titleRef.current.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
      }
    };

    if (titleRef.current) {
      titleRef.current.innerHTML = "";
      typeEffect();
    }
  }, []);

  return (
    <div id="home" className="relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://wallpaperaccess.com/full/4230678.jpg')",
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center">
        <div className="mx-auto w-full max-w-9xl px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-20 text-white">
            <div className="flex justify-center lg:justify-evenly">
              <div className="relative">
                <div className="absolute inset-4 rounded-full bg-emerald-500/20 blur-2xl  " />
                <img
                  src={portfolio}
                  alt="Developer"
                  className=" relative w-100 border-fuchsia-400 hover:border-blue-500 focus:border-amber-400 h-85 md:w-72 md:h-200 lg:w-96  mt-20 lg:h-96 object-cover rounded-full border-5 "
                />
              </div>
            </div>

            {/* Left Content */}
            <div className="text-center mt-10 lg:text-left">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-emerald-400 mb-3">
                Hello, I'm
              </h3>

              <h1 className="text-4xl  md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-5">
                HARIPRIY DARJI
              </h1>

              <h2
        ref={titleRef}
        className="text-xl md:text-2xl lg:text-4xl font-bold text-emerald-400 mb-6 tracking-wide min-h-[2em]"
      ></h2>

              <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 mb-3 leading-relaxed">
                Creating authentic, animated UI applications using React.js,
                Tailwind CSS, and GSAP — focused on performance and user
                experience.
              </p>

              <div className="flex  sm:flex-row gap-4 flex-col justify-center lg:justify-start">
                <button className="bg-emerald-500 text-black px-7 py-3 rounded-lg hover:text-white font-semibold text-lg hover:bg-emerald-400 transition">
                <a href="/resume.pdf" download>  Download CV
                </a></button>
                <div className="flex scale-90  flex-row items-center justify-center gap-4 mx-7">
              <a className="hover:scale-95" href="https://www.linkedin.com/in/haripriy-darji" target="_blank"><img src={Linkedin} width="60" alt="logo" /></a>
              <a className="hover:scale-95"  href="https://github.com/Haripriy1909" target="_blank"><img src={github} alt="logo"width="60" /></a>
              </div>
              </div>
            </div>

            {/* Right Image */}
            

          </div>
        </div>
      </section>
    
    </div>
  );
};

export default Home;
