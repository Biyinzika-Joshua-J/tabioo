'use client';
import { Button } from '@/components/ui/button';
import { Link } from 'lucide-react';
import React, { useState } from 'react';

const Demo = () => {
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoSrc, setVideoSrc] = useState('');
  const src = `https://www.youtube.com/embed/Q5F4-f6UZkY?si=kegEVIQJB3-9FkBG?playsinline=1&iv_load_policy=3&rel=0&showinfo=0&controls=1&fs=0&start=0&autoplay=1&enablejsapi=1&widgetid=1`;

  const handleVideoClick = () => {
    setVideoOpen(true);
    setVideoSrc(src);
  };

  const handleVideoClose = () => {
    setVideoOpen(false);
    setVideoSrc('');
  };

  return (
    <div className="z-50">
      <Button onClick={handleVideoClick} className="z-50">
        Watch demo
      </Button>

      {videoOpen && (
        <div
          className="fixed top-0 left-0 z-50 flex h-screen w-full items-center justify-center bg-black bg-opacity-70"
          onClick={handleVideoClose}
        >
          <div className="mx-auto w-full max-w-[550px] bg-white">
            <iframe
              id="video"
              className="h-[320px] w-full"
              src={videoSrc}
              title="Embedded Video"
            ></iframe>
          </div>

          <button
            onClick={handleVideoClose}
            className="absolute top-0 right-0 flex h-20 w-20 cursor-pointer items-center justify-center text-body-color hover:bg-primary"
          >
            <svg viewBox="0 0 16 15" className="h-8 w-8 fill-current text-white ">
              <path d="M3.37258 1.27L8.23258 6.13L13.0726 1.29C13.1574 1.19972 13.2596 1.12749 13.373 1.07766C13.4864 1.02783 13.6087 1.00141 13.7326 1C13.9978 1 14.2522 1.10536 14.4397 1.29289C14.6272 1.48043 14.7326 1.73478 14.7326 2C14.7349 2.1226 14.7122 2.24439 14.6657 2.35788C14.6193 2.47138 14.5502 2.57419 14.4626 2.66L9.57258 7.5L14.4626 12.39C14.6274 12.5512 14.724 12.7696 14.7326 13C14.7326 13.2652 14.6272 13.5196 14.4397 13.7071C14.2522 13.8946 13.9978 14 13.7326 14C13.6051 14.0053 13.478 13.984 13.3592 13.9375C13.2404 13.8911 13.1326 13.8204 13.0426 13.73L8.23258 8.87L3.38258 13.72C3.29809 13.8073 3.19715 13.8769 3.08559 13.925C2.97402 13.9731 2.85405 13.9986 2.73258 14C2.46737 14 2.21301 13.8946 2.02548 13.7071C1.83794 13.5196 1.73258 13.2652 1.73258 13C1.73025 12.8774 1.753 12.7556 1.79943 12.6421C1.84586 12.5286 1.91499 12.4258 2.00258 12.34L6.89258 7.5L2.00258 2.61C1.83777 2.44876 1.74112 2.23041 1.73258 2C1.73258 1.73478 1.83794 1.48043 2.02548 1.29289C2.21301 1.10536 2.46737 1.1 2.73258 1.27Z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Demo;
