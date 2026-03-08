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
    <nav>
        <div>
            <img src="/images/logo.png" alt="" />
            <a href="#home" className='flex items-center gap-2'><p>Vite Drinks</p></a>
        </div>

        <ul>
            {
                navLinks.map(link => (
                    <li key={link.id}>
                        <a href={`#${link.id}`}>{link.title}</a>
                    </li>
                ))
            }
        </ul>
    </nav>
  )
}

export default NavBar
