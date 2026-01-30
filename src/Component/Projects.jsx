import { useGSAP } from '@gsap/react'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import ProjectCard from './ProjectCard'


const Projects = () => {

  const projects = [{
    image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
  }, {
    image1: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj7KnS8c3CScNwcTg_AFJ9Wu2IHhGghqBv8C7r7g_sfJX6uzyUawLuroikhKqelx2pwjbZ0ZPGLPzya-AYrSHOobfOpYY0TK1f7sHkCRTHGcfcELNK3yvMDmswV0c71OPDGM_njSvwz40jcF6_QXrm51d4n5m5KZjJg3y9KKFccG3EkI0zbcxPY5ewlOQ/s832/image_search_1682613005719.png',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  }]


  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero', {
      height: '100px',
      stagger: {
        amount: 1
      },
      scrollTrigger: {
        trigger: '.lol',
        start: 'top 100%',
        end: 'top -150%',
        scrub: true
      }
    })
  })

  return (
    <div className='lg:p-4 p-2 mb-[100vh] relative overflow-hidden'>
     <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://wallpaperaccess.com/full/4230678.jpg')",
        }}
      />
          <div className="absolute inset-0 bg-black/70" />

      <div className='relative text-white min-h-screen mx-10  pt-[25vh]'>
        <h2 className='font-[font2] lg:text-[9.5vw] text-7xl uppercase font-mono'>Projets</h2>
      </div>
      <div className='-lg:mt-20 lol'>
        {projects.map(function (elem, idx) {
          return <div key={idx} className='hero w-full lg:h-[800px] mb-4 flex lg:flex-row flex-col lg:gap-4 gap-8'>
            <ProjectCard image1={elem.image1} image2={elem.image2} />
          </div>
        })}

      </div>
    </div>
  )
}

export default Projects