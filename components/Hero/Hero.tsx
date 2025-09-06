"use client"

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <div className='h-screen w-full relative overflow-hidden'>
      {/* Background Image */}
      <div className="absolute inset-0 md:hidden" style={{ 
        width: '100vh', 
        height: '100vw',
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%) rotate(-90deg)'
      }}>
        <Image 
          src='/images/hero.jpeg' 
          alt='Hero Image' 
          fill
          className='object-cover'
          priority
        />
      </div>
      <div className="absolute inset-0 hidden md:block">
        <Image 
          src='/images/hero.jpeg' 
          alt='Hero Image' 
          fill
          className='object-cover'
          priority
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          
          {/* Main Heading */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Step Into
            <span className="block text-white">
              Elegance
            </span>
          </h1>
          
          {/* Subheading */}
          <p className="text-lg md:text-xl lg:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover our exquisite collection of ladies&apos; footwear
          </p>
          
          {/* CTA Button */}
          <div className="flex justify-center">
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-semibold px-8 py-3 text-base">
              Shop Collection
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </div>
  )
}
 
export default Hero;

