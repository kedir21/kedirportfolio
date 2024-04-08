'use client'
import React from 'react'
import Title from './Title'
import { HoverEffect } from '@/components/ui/card-hover-effect'
import { SiGit, SiJavascript, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiReact, SiSupabase, SiTailwindcss } from 'react-icons/si'

const Skills = () => {
    const skills = [
    {
        text:"React",
        Icon:SiReact
    },
    {
        text:"Next.js",
        Icon:SiNextdotjs
    },
    {
        text:"Tailwind",
        Icon:SiTailwindcss
    },
    {
        text:"JavaScript",
        Icon:SiJavascript
    },
    {
        text:"Supabase",
        Icon:SiSupabase
    },
    {
        text:"Git",
        Icon:SiGit
    },
    {
        text:"Monogodb",
        Icon:SiMongodb
    },
    {
        text:"mySql",
        Icon:SiMysql
    },
    {
        text:"Node",
        Icon:SiNodedotjs
    },

]
  return (
    <div className='max-w-5xl mx-auto px-8'>
        <Title
         text="Skills emoji" 
         className='flex flex-col items-center justify-center -rotate-6'
         />
         <HoverEffect items={skills}  />
    </div>
  )
}

export default Skills