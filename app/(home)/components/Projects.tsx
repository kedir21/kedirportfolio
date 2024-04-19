import React from 'react'
import { SiBootstrap, SiFirebase, SiJavascript, SiMysql, SiNextdotjs, SiNodedotjs, SiOpenai, SiReact, SiStripe, SiTailwindcss, SiThemoviedatabase, SiTypescript, SiVite, SiYoutube } from 'react-icons/si'
import Title from './Title'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { DirectionAwareHover } from '@/components/ui/direction-aware-hover'

const Projects = () => {
    const projects = [
        {
            title:"Apple Clone",
            tech:[SiReact,SiBootstrap,SiJavascript,],
            link:"https://644be8cc5394690053711363--coruscating-choux-8db943.netlify.app/",
            cover:"/appleClone.png",
            background:"bg-green-500",
        },
        {
            title:"AI Summerizer",
            tech:[SiReact,SiBootstrap,SiOpenai,SiVite],
            link:"https://lighthearted-peony-04f64f.netlify.app/",
            cover:"/openAiSummerizer.png",
            background:"bg-indigo-500",
        },
        {
            title:"Amazon Clone",
            tech:[SiFirebase,SiReact,SiStripe,SiJavascript,],
            link:"https://clone-6d4b4.firebaseapp.com/",
            cover:"/amazonClone.png",
            background:"bg-indigo-500",
        },
        {
            title:"Evangadi Forum",
            tech:[SiReact,SiNodedotjs,SiMysql,],
            link:"https://forum-frontend-7wi.pages.dev/login",
            cover:"/evangadiForum.png",
            background:"bg-green-500",
        },
        {
            title:"Netflix Clone",
            tech:[SiReact,SiThemoviedatabase,SiYoutube,],
            link:"https://netflixcloneapp-82223.firebaseapp.com/",
            cover:"/netflixClone.jpg",
            background:"bg-indigo-500",
        },
        {
            title:"Zoom Clone",
            tech:[SiReact,SiNextdotjs,SiTypescript],
            link:"https://zoom-clone-next.vercel.app/",
            cover:"/zoomclone.png",
            background:"bg-indigo-500",
        },
        {
            title:"Instagram Clone",
            tech:[SiReact,SiTailwindcss,SiJavascript,],
            link:"https://insta-clone-nextjs.vercel.app/",
            cover:"/instagramClone.png",
            background:"bg-green-500",
        },

    ]
  return (
    <div className='py-10 p-5 sm:p-0'>
        <Title 
            text="Projects 💡"
            className='flex flex-col items-center justify-center -rotate-6'
        />
        <div className='grid grid-cols-1 sm:grid-cols-2 pt-20 gap-5'>
            {projects.map((project, index) => {
              return <Link key={index} href={project.link} target="_blank"> 
                <div className={cn("p-5 rounded-md", project.background)}>
                <DirectionAwareHover
                imageUrl={project.cover}
                className='w-full space-y-5 cursor-pointer'
                >
                    <div className='space-y-5'>
                    <h1 className='text-2xl font-bold'> {project.title}</h1>
                    <div className='flex items-center gap-5'>
                        {project.tech.map((Icon,index) => {
                            return <Icon className='w-8 h-8' key={index}/> 
                        })}
                    </div>
                    </div>
                </DirectionAwareHover>
                </div>
              </Link> ;
            })}
        </div>
    </div>
  )
}

export default Projects