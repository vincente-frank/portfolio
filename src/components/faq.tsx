import { useState } from "react"
import Questions from "../utils/questions"
import { ChevronRightIcon, MinusCircleIcon, PlusCircleIcon } from "lucide-react"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion"



gsap.registerPlugin(ScrollTrigger)

const FAQ = () => {

    const [active, setActive] = useState<number | null>(null)

    function faqAnimation ():gsap.core.Timeline {
        let faqSection = document.querySelector(".faq")
        let title = document.querySelector(".faq-title")
        let description = document.querySelector(".faq-description")
        let faqContainer = document.querySelector(".faq-container")
        let duration = 0.7
        gsap.defaults({duration:duration})
        const faqTimeline = gsap.timeline()
        .from(title, {opacity:0, y:80, ease:"back"})
        .from(description, {opacity:0, y:80})
        .from(faqContainer, {opacity:0, y:80})

        // scroll triggered animation
        ScrollTrigger.create({
            animation: faqTimeline,
            trigger: faqSection,
            start: "top 80%",
            end: "bottom 10%",
            toggleActions: "restart none none reverse"
        })
        return faqTimeline;
    }

    useGSAP ( ()=> { faqAnimation() }, [] )

  return (

    <div>
        {/* faq section */}
        <section id="faq"
        className="min-h-screen h-auto p-6 text-dusty-grey faq ">
            {/* about me heading */}
            <h2 className="font-glitch font-thin pt-12 pb-3 text-[26px]
            capitalize tracking-widest text-left md:text-center md:text-[4rem]
            faq-title "> frequently asked questions </h2>
            {/* about description */}
            <p className="pt-3 pb-12 tracking-widest leading-[2rem] text-left
            text-[18px] md:text-center md:text-[32px] md:leading-[3rem]
            md:px-[4rem] faq-description ">
                The key information about our process, collaboration and
                outcomes before you start a project.
            </p>
            
            {/* the accordion for FAQ */}
            <Accordion multiple={false} defaultValue={["item-1"]} >
                { Questions.map( (question) => {
                    return (
                        <div>
                            <AccordionItem key={question.value}
                            value={question.value} >
                                {/* the trigger question */}
                                <AccordionTrigger className="flex-row-reverse
                                items-center justify-end gap-3 py-3 hover:no-underline
                                *:data-[slot=accordion-trigger-icon]:hidden">
                                    <span className="text-white font-medium md:text-[1.6rem]
                                    "> {question.trigger} </span>
                                    <ChevronRightIcon className="text-muted-foreground
                                    size-4 shrink-0 transition-transform duration-200
                                    group-aria-expanded/accordion-trigger:rotate-90"/>
                                </AccordionTrigger>
                                {/* accordion content ie the answer */}
                                <AccordionContent className="text-muted-foreground ps-7
                                leading-relaxed">
                                    <p className="md:text-[1.3rem] md:leading-[2rem]
                                    md:pr-[26rem] "> {question.content} </p>
                                </AccordionContent>
                            </AccordionItem>
                        </div>
                    )
                }) }
            </Accordion>


        </section>
    </div>

  )

}

export default FAQ

