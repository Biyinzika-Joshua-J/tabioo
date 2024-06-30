import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Play } from 'lucide-react';

const BGPill = ({ left, top }: { left: string; top: string }) => {
  return (
    <div className={` absolute top-${top} left-${left} w-auto`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="457"
        height="525"
        viewBox="0 0 457 525"
        fill="none"
      >
        <rect
          x="-37"
          y="77.4062"
          width="183.103"
          height="620.785"
          rx="91.5514"
          transform="rotate(-38.6688 -37 77.4062)"
          fill="url(#paint0_linear_3_8)"
          fill-opacity="0.32"
        />
        <defs>
          <linearGradient
            id="paint0_linear_3_8"
            x1="54.5514"
            y1="77.4062"
            x2="86.384"
            y2="657.84"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.236111" stop-color="#7373FF" />
            <stop offset="1" stop-color="#7373FF" stop-opacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

const Hero = () => {
  return (
    <div className=" h-screen w-full bg-white -z-50">
      <div className="h-[100%] w-full bg-gradient-to-r from-[#6B50FF] to-[#A145FF]  relative">
        <div className="relative w-full h-full max-lg:hidden">
          <div className={` absolute top-[10%] left-[20%] w-auto`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="457"
              height="525"
              viewBox="0 0 457 525"
              fill="none"
            >
              <rect
                x="-37"
                y="77.4062"
                width="183.103"
                height="620.785"
                rx="91.5514"
                transform="rotate(-38.6688 -37 77.4062)"
                fill="url(#paint0_linear_3_8)"
                fill-opacity="0.32"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_3_8"
                  x1="54.5514"
                  y1="77.4062"
                  x2="86.384"
                  y2="657.84"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.236111" stop-color="#7373FF" />
                  <stop offset="1" stop-color="#7373FF" stop-opacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className={` absolute top-[25%] left-[50%] w-auto`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="457"
              height="525"
              viewBox="0 0 457 525"
              fill="none"
            >
              <rect
                x="-37"
                y="77.4062"
                width="183.103"
                height="620.785"
                rx="91.5514"
                transform="rotate(-38.6688 -37 77.4062)"
                fill="url(#paint0_linear_3_8)"
                fill-opacity="0.32"
              />
              <defs>
                <linearGradient
                  id="paint0_linear_3_8"
                  x1="54.5514"
                  y1="77.4062"
                  x2="86.384"
                  y2="657.84"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.236111" stop-color="#7373FF" />
                  <stop offset="1" stop-color="#7373FF" stop-opacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex justify-center">
          <div className="h-1/2 mb-48 text-center">
            <h2 className="text-white text-4xl font-bold pb-4">DB Schema designer</h2>
            <p className="py-2 text-gray-100">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque, non!
            </p>
            <div className="flex space-x-6 justify-center items-center pt-4">
              <Button className="px-6 rounded-full cursor-pointer !z-50" asChild>
                {/* TODO: When the user is logged in, link to dashboard */}
                <Link href={'/sign-up'}>Get started</Link>
              </Button>
              <Button
                variant={'outline'}
                className="px-6 rounded-full cursor-pointer !z-50 flex space-x-2 items-center"
              >
                <span>Watch Demo</span>
                <span className="">
                  <Play className="h-3 w-3" fill="#000" />
                </span>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute w-full bottom-0 left-0 max-lg:hidden ">
          <svg viewBox="0 0 1440 320" className="w-full">
            <path
              fill="#fff"
              fillOpacity="1"
              d="M0,128C480,0,960,0,1440,128L1440,320L0,320Z"
            ></path>
          </svg>
          <div className="absolute lg:-top-4 2xl:-top-10 left-1/2 transform -translate-x-1/2  z-50">
            <Image src={'/assets/hero-image.png'} alt="Hero image" width={1000} height={1000} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
