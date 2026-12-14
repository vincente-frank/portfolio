import { useGSAP } from "@gsap/react";
import gsap from "gsap"

  
  
  
  const SplashScreen = () => {

    function splashAnimation ():gsap.core.Timeline {
      const tl = gsap.timeline()
      .from("img", {scale:0.3, opacity:0, duration:1, ease:"back"})
      return tl;
    }

    useGSAP ( ()=> { splashAnimation() }, []);

    return (

      <div>
        <section className="h-screen text-charcoal-brown
        bg-dusty-grey flex items-center justify-center flex-col">
          <img src="/vinjo-logo2.svg" alt="company logo"
          className="rounded-full w-full h-[26rem] md:h-[34rem] "/>
        </section>
      </div>

    )

  }
  
  export default SplashScreen

