import React from 'react'
import { navLinks } from '../../constants'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

function NavBar() {

    useGSAP(() => {
        const navTween = gsap.timeline({
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top'
            }
        });

        navTween.fromTo('nav' , {backgroundColor: 'transparent'} , {backgroundColor: '#00000050' , backgroundFilter: 'blur(10px)',duration: 1, ease: 'power1.inOut'} )


    })


  return (
    <nav className='flex flex-col fixed z-50 w-full'>
        <div className="flex items-center justify-between ml-2 gap-5 py-5 lg:px-0 px-5 container mx-auto flex-wrap">
            <div className="flex items-center gap-2">
                <img 
                    src="/images/logo.png" 
                    alt="Vite Drinks logo" 
                />
                <p className="font-modern-negra text-3xl -mb-2">Vite Drinks</p>
            </div>

            <ul className="flex lg:gap-12 gap-7 md:mr-4 justify-center w-full md:w-auto">
                {navLinks.map(link => (
                    <li key={link.id}>
                        <a href={`#${link.id}`} className="cursor-pointer text-nowrap md:text-base text-sm">
                            {link.title}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
)
}

export default NavBar
