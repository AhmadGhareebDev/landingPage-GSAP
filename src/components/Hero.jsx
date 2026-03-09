import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP  } from '@gsap/react'
import  { SplitText , ScrollTrigger} from 'gsap/all'
import { useMediaQuery } from 'react-responsive'

const Hero = () => {

    const videoRef = useRef()
    const isMobile = useMediaQuery({maxWidth: 767});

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

        const startVal = isMobile ? 'top 50%' : 'center 60%';
        const endVal = isMobile ? '120% top' : 'bottom top';

        let vtl = gsap.timeline({
            scrollTrigger: {
                trigger: 'video',
                start: startVal,
                end: endVal,
                scrub: true,
                pin: true
                
            }
        });

        videoRef.current.onloadedmetadata = () => {
            vtl.to(videoRef.current , {
                currentTime: videoRef.current.duration
            })
        }
        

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

        <div className=' absolute inset-0 video'>
            <video 

            ref={videoRef}
            src="/videos/output.mp4"
            muted
            playsInline
            preload='auto'
             />


        </div>
    </>
  )
}

export default Hero
