import { MovingBorderBtn } from "@/components/ui/moving-border";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import Title from "./Title";

const Hero = () => {
  return (
    <div className="min-h-[60vh] flex flex-col-reverse lg:flex-row lg:gap-0 gap-14 items-center justify-between">
      <div className="space-y-10 lg:text-left text-center">
        <h1 className="text-4xl lg:text-6xl font-bold">
          Nice to meet you! 👋
          <br />
          <span className="underline underline-offset-8 decoration-green-500">{"I'm Kedir"}</span>
        </h1>
        <p className=" md:w-96 text-lg text-gray-500">
        A 💻 developer from Addis Ababa, Ethiopia. I love writing neat, fast code and staying updated with the newest tech tools. This helps me specialize in React, Next.js, and Full Stack development. 🚀
        </p>
        <div className="flex flex-col gap-2 ">
          <Link href={"mailto:kedir.nasir.mohammed@gmail.com"} className="inline-block group">
          <Title text="Contact Me 📪 " className=" text-xl fontno" />
      
        </Link>
        <Link href="/cv.pdf" download="my_cv.pdf"className="inline-block group">
          <p className="mb-5 text-2xl font-bold underline underline-offset-8 decoration-green-500 -rotate-2">Download CV</p>
        </Link>
          
     
        </div>
       

      </div>
      <div className="relative">
        <div className="w-72 h-72 space-y-3 -rotate-[0deg] relative rounded-full">
        <MovingBorderBtn borderRadius="50%" className="p-3 font-semibold bg-inher">
        <Image className="border rounded-full" src='/p.jpg' width='760' height='760' alt="profile" />
            </MovingBorderBtn>
            
          {/* <div className="flex gap-3 translate-x-8">
            <div className="w-32 h-32 rounded-2xl bg-green-500"></div>
            <div className="w-32 h-32 rounded-full bg-indigo-500"></div>
          </div>

          <div className="flex gap-3 -translate-x-8">
            <div className="w-32 h-32 rounded-2xl bg-indigo-500"></div>
            <div className="w-32 h-32 rounded-full bg-green-500"></div>
          </div> */}
        <div className="glow absolute top-[40%] right-1/2 -z-10"></div>
        </div>
        <div className="absolute bottom-5 sm:bottom-14 left-0 sm:-left-10">
        <MovingBorderBtn borderRadius="0.5rem" className="p-3 font-semibold">
           <p>📢  Available for Work</p> 
            </MovingBorderBtn>
        </div>
      
      </div>
    </div>
  );
};

export default Hero;
