import gsap from "gsap"
import Navigation from "./navigation"
import { useGSAP } from "@gsap/react"



const Hero = () => {

  function heroAnimation ():gsap.core.Timeline {
    const hero = document.querySelector(".hero")
    const creative = document.querySelector(".creative")
    const possibilities = document.querySelector(".new")
    const brands = document.querySelector(".brands")
    const description = document.querySelector(".description")
    const project = document.querySelector(".project")
    const duration = 0.7

    const tl = gsap.timeline()
    .set(hero, {autoAlpha: 1})
    .from(creative, {duration:1, x:90, ease:"none", opacity:0})
    .from(possibilities, {opacity:0, x:-80, duration:1,
      ease:"back"}, "-=0.5")
    .from(brands, {opacity:0, x:80, duration:1,
      ease:"none"},0)
    .from(description, {opacity:0, duration:duration, y:80,
      ease:"back"},"-=0.4")
    .from(project, {scale:0.3, x:100, opacity:0, duration:duration},"-=0.3")

    return tl;
  }

  useGSAP ( ()=> { heroAnimation() }, [])

  return (

    <div>
      {/* hero section */}
      <section id="hero"
      className="min-h-screen h-auto p-6 bg-[url('/hero3.webp')]
      bg-cover bg-center relative hero ">
        <div aria-hidden="true"
        className="absolute inset-0 bg-charcoal-brown/45 "></div>
        <div aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r
        from-charcoal-brown/80 via-charcoal-brown/60 to-transparent "></div>
        {/* the content div  */}
        <div className="relative z-10 font-charon p-6 text-dusty-grey
        text-left ">
          {/* navigation component */}
          <Navigation/>
          {/* creative developer*/}
          <p className="pt-36 pb-3 font-kempt lowercase font-black
          text-[20px] text-[wheat] md:text-[2rem] md:pt-32
          creative
           ">creative developers</p>
          {/* title */}
          <h1 className="py-3 capitalize text-[1.3rem] leading-[2.5rem]
          capitalize font-glitch font-thin tracking-widest
          md:text-[3rem] md:leading-[4rem] ">
            <span className="text-[burlywood] saturate-200 new
            inline-block">new possibilities for</span> <br />
            <span className="brands inline-block
             ">&nbsp;ambitious brands</span>
          </h1>
          {/* description */}
          <p className="py-4 text-[18px] leading-[2rem] md:text-[2rem]
          tracking-wide md:pr-[22rem] md:leading-[3rem] description ">
          We create modern software that strengthens your image,
          attracts clients and turn your business goals into
          real growth.
          </p>
          {/* start a project */}
          <a href="#contacts"
          className=" bg-olive-leaf px-2 py-1 inline-block mt-6
          rounded font-nunito tracking-wide text-[18px]
          md:text-[1.4rem] project ">start a project</a>
        </div>
      </section>
    </div>

  )

}

export default Hero

