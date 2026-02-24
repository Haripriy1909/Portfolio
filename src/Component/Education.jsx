
import arrow from '../assets/upward-arrow.png'
const Education = () => {
  
  return (
 <section className="bg-neutral-950 min-h-screen text-gray-200 py-16 sm:py-20 px-4 sm:px-8 lg:px-20">
      
      
      <div className="mb-16 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-semibold tracking-wide">
          My Education
        </h2>
        <p className="text-gray-400 mt-4 text-base sm:text-lg">
          Academic journey highlighting strong fundamentals and continuous learning.
        </p>
      </div>


      <div className="flex flex-col gap-12 max-w-4xl mx-auto items-center">

     
        <div className="w-full flex flex-col gap-4 border border-gray-800
                        bg-neutral-900 rounded-xl p-6 sm:p-8 text-center shadow-md">
          <h3 className="text-xl sm:text-2xl font-semibold text-white">
            Bachelor’s Degree
          </h3>

          <p className="text-gray-300 text-lg">
            Bachelor of Computer Application (BCA)
          </p>

          <p className="text-gray-400 text-sm sm:text-base">
            Shree Hemchandracharya North Gujarat University (HNGU) <br />
            <span className='text-gray-300 font-bold'>Timeline: 2024 – 2027</span>
          </p>

          <div className="flex flex-col gap-2 text-gray-400 text-sm sm:text-base mt-2">
            <span>• Studied core subjects: DSA, OOPS, DBMS, OS, Web Development</span>
            <span>• Worked on academic and personal projects</span>
            <span>• Developed strong problem-solving and analytical skills</span>
          </div>
        </div>

        <img 
          src={arrow} 
          width="60" 
          className='opacity-60 mx-auto' 
          alt="arrow" 
        />

       
        <div className="w-full flex flex-col gap-4 border border-gray-800
                        bg-neutral-900 rounded-xl p-6 sm:p-8 text-center shadow-md">
          <h3 className="text-xl sm:text-2xl font-semibold text-white">
            Higher Secondary (12th Standard)
          </h3>

          <p className="text-gray-300 text-lg">
            Commerce Stream
          </p>

          <p className="text-gray-400 text-sm sm:text-base">
            N.M Nootan Seva Vidhyalay, Visnagar <br />
            <span className='text-gray-300 font-bold'> Timeline: 2022 – 2024</span>
          </p>

          <div className="flex flex-col gap-2 text-gray-400 text-sm sm:text-base mt-2">
            <span>• Built strong understanding of business fundamentals</span>
            <span>• Developed interest in computers and technology</span>
          </div>
        </div>

        <img 
          src={arrow} 
          width="60" 
          className='opacity-60 mx-auto' 
          alt="arrow" 
        />

        <div className="w-full flex flex-col gap-4 border border-gray-800
                        bg-neutral-900 rounded-xl p-6 sm:p-8 text-center shadow-md">
          <h3 className="text-xl sm:text-2xl font-semibold text-white">
            Secondary School (10th Standard)
          </h3>

          <p className="text-gray-400 text-sm sm:text-base">
            Shree Sheth M.J Sarvoday High School, Kada <br />
            <span className='text-gray-300 font-bold '> Timeline: 2022</span>
          </p>

          <div className="flex flex-col gap-2 text-gray-400 text-sm sm:text-base mt-2">
            <span>• Completed secondary education with strong academic performance</span>
            <span>• Developed curiosity towards technology and logical thinking</span>
          </div>
        </div>

      </div>
    </section>

  )
}

export default Education

