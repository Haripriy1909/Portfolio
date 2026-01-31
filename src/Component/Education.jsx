
import arrow from '../assets/upward-arrow.png'
const Education = () => {
  
  return (
    <section className="bg-black min-h-screen  text-white py-16 sm:py-20 px-4 sm:px-8 lg:px-20">
      
      {/* Heading */}
      <div className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-mono
                       bg-gradient-to-r from-cyan-400 to-cyan-300
                       text-transparent bg-clip-text">
          My Education
        </h2>
        <p className="text-gray-400 mt-4 text-xl sm:text-xl font-mono">
          Academic journey highlighting strong fundamentals and continuous learning.
        </p>
      </div>

      {/* Education Container */}
      <div className="flex flex-col gap-12 max-w-4xl mx-auto items-center">

        {/* Degree */}
        <div className="w-full flex flex-col gap-3 border-l-4 border-r-4 border-purple-500
                        bg-white/5 rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="text-2xl sm:text-4xl font-semibold text-purple-300">
            * Bachelor’s Degree
          </h3>

          <p className="text-green-300 text-lg sm:text-2xl">
            → Bachelor of Computer Application (BCA)
          </p>

          <p className=" text-sm sm:text-2xl">
            → Shree Hemchandracharya North Gujarat University (HNGU) <br />
              <span className='text-amber-300 font-bold'>Timeline</span> → (2024–2027)
          </p>

          <div className="flex flex-col gap-2 text-gray-300 text-sm sm:text-base mt-3">
            <span className='text-2xl'>→ Studied core subjects: <span className='text-amber-500 text-xl uppercase font-bold'>DSA, OOPS, DBMS, OS, Web Development</span></span>
            <span>→ Worked on academic and personal projects</span>
            <span>→ Developed strong problem-solving and analytical skills</span>
          </div>
        </div>
<img src={arrow} width="80" className=' hover:animate-bounce bg-transparent backdrop-blur-2xl' alt="arrow" />
        {/* 12th Standard */}
        <div className="w-full flex flex-col gap-3 border-l-4 border-r-4 border-pink-500
                        bg-white/5 rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="text-2xl sm:text-4xl font-semibold text-pink-300">
           * Higher Secondary (12th Standard)
          </h3>

          <p className="text-white text-2xl font-bold sm:text-2xl">
            Commerce Stream
          </p>

          <p className=" text-sm sm:text-2xl">
            → N.M Nootan Seva Vidhyalay, Visnagar <br />
              <span className='text-amber-300 font-bold'>Timeline</span> → (2022–2024)
          </p>

          <div className="flex flex-col gap-2 text-gray-300 text-sm sm:text-lg mt-3">
            <span>→ Built strong understanding of business & fundamentals</span>
            <span>→ Developed interest in computers and technology</span>
          </div>
        </div>
<img src={arrow} width="80" className='hover:animate-bounce bg-transparent backdrop-blur-2xl' alt="arrow" />
        {/* 10th Standard */}
        <div className="w-full flex flex-col gap-3 border-l-4 border-r-4 border-green-400
                        bg-white/5 rounded-2xl p-6 sm:p-8 text-center">
          <h3 className="text-2xl sm:text-4xl font-semibold text-blue-300">
            * Secondary School (10th Standard)
          </h3>

          <p className=" text-sm sm:text-2xl">
            → Shree Sheth M.J Sarvoday High School, Kada <br />
            <span className='text-amber-300 font-bold'>Timeline</span> →  (2022)
          </p>

          <div className="flex flex-col gap-2 text-gray-300 text-sm sm:text-lg mt-3">
            <span>→ Completed secondary education with strong academic performance</span>
            <span>→ Developed curiosity towards technology and logical thinking</span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Education
