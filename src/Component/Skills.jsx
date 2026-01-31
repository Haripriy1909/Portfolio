import React from "react";
import { gsap } from "gsap";
import python from "../assets/python.png";
import nodejs from "../assets/nodejs.png";
import reactjslogo from "../assets/react-js-logo.png";
import tailwind from "../assets/tailwind.png";
import typescript from "../assets/typescript.png";
import javascript from '../assets/javascript.png'
import github from "../assets/github.png";
import c from '../assets/c.png';
import php from '../assets/php.png'
import mongodb from '../assets/mongo-db.png'


const skills = [
  { name: "Python", img: python,  progress: 90 },
  {name:"C programming", img:c, progress:85},
  {name:"JavaScript",img:javascript,progress:97},
  { name: "Node.js", img: nodejs, progress: 85 },
  { name: "React.js", img: reactjslogo,  progress: 95 },
  { name: "Tailwind CSS", img: tailwind,  progress: 90 },
  { name: "TypeScript", img: typescript,  progress: 80 },
  {name:"Mongodb",img:mongodb,progress:87},
  {name:"PHP",img:php,progress:80},
  { name: "GitHub", img: github,  progress: 95 },

];

const Skills = () => {
  const handleMouseMove = (e, card) => {
    const { width, height, left, top } = card.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const rotateX = ((y - height / 2) / height) * 15;
    const rotateY = ((x - width / 2) / width) * -15;

    gsap.to(card, {
      rotateX,
      rotateY,
      scale: 1.05,
      transformPerspective: 600,
      transformOrigin: "center",
      duration: 0.3,
    });
  };

  const handleMouseLeave = (card) => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-20 px-4">
      <h1 className="text-2xl lg:text-5xl font-bold mb-12 hover:animate-pulse uppercase bg-transparent text-amber-400 shadow-md">Pogramming/Framworks</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full max-w-6xl">
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`flex flex-col items-center justify-center rounded-xl bg-transparent shadow-xl p-6 ${skill.color} cursor-pointer`}
            onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
            onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
          >
            <img src={skill.img} alt={skill.name} className="w-30 h-30 mb-4" />
            <h2 className="text-white font-semibold text-3xl mb-2">{skill.name}</h2>

            {/* Progress Bar */}
            <div className="w-full bg-gray-800 rounded-full h-3">
              <div
                className="h-3 rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${skill.progress}%` }}
              ></div>
            </div>
            <span className="mt-1  text-amber-300 text-2xl ">{skill.progress}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
