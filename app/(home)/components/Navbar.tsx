import { ModeToggle } from '@/components/DarkModeBtn'
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { SiGithub } from "react-icons/si";
import { SiLinkedin } from "react-icons/si";
import { SiX } from "react-icons/si";

const Navbar = ({className,className1}:{className?:string,className1?:string}) => {
    const socials = [
        {
        link:"https://www.linkedin.com/in/kedir-nasir/",
        label:"Linkedin",
        Icon:SiLinkedin,
        },
        {
        link:"https://github.com/kedir21",
        label:"Github",
        Icon:SiGithub,
        },
        {
        link:"linkden.com",
        label:"X",
        Icon:SiX,
        },
]
  return (

    <nav className={cn('flex justify-between items-center py-10',className)}>
    <h1 className='text-2xl font-bold underline underline-offset-8 decoration-green-500 -rotate-2'>{"Kedir Nasir 🧑🏻‍💻"}</h1>
    
    <div className='flex justify-between items-center gap-5'>
    <div className={cn('',className1)}>
    <ModeToggle />
    </div>
      {socials.map((social) => {
         const Icon = social.Icon 
      return <Link href={social.link} key={social.label} area-label={social.label} target="_blank">

          <Icon className='w-5 h-5' />
      </Link>
    })}
    </div>
    </nav>
  )
}

export default Navbar