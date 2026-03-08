import React from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import  { SplitText , ScrollTrigger} from 'gsap/all'

const Hero = () => {

    useGSAP(() => {

        const titleSplit = new SplitText('.title' , {type: 'chars , words'});
        const subtitleSplit = new SplitText('.subtitle' , {type: 'lines'});

        titleSplit.chars.forEach((char) => char.classList.add('text-gradient'))

        gsap.from(titleSplit.chars , {
            yPercent: 100,
            opacity: 0,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.07

        })

        gsap.from(subtitleSplit.lines , {
            yPercent: 100,
            duration: 1.8,
            opacity: 0,
            ease: 'expo.out',
            stagger: 0.07,
            delay: 1
        })

        gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        })
        .to('.right-leaf',  { y: 200  } , 0)
        .to('.left-leaf' , { y:-200 , rotation: -15 , x:-30 } , 0);

    }, [])
  return (
    <>
        <section id='hero' className='noisy'>
            <h1 className='title'>MOJITO</h1>

            <img src="/images/hero-left-leaf.png" alt="left-leaf image" className='left-leaf' />
            <img src="/images/hero-right-leaf.png" alt="right-leaf image" className='right-leaf' />



            <div className='body'>
                <div className='content'>
                    <div className=' space-y-5 hidden md:block'>
                        <p>Cool. Crisp. Classic.</p>
                        <p className='subtitle'>
                            Sip the Spirit <br />
                            of Summer
                        </p>
                    </div>


                    <div className='view-cocktails'>
                        <p className='subtitle'>
                            Every cocktail on our menu is a blend of premium ingredients, Creative flair , And timeless
                            recipes - designed to delight your senses

                        </p>
                        <a href="#cocktails">View Cocktails</a>

                    </div>

                </div>

            </div>

        </section>
    </>
  )
}

export default Hero
