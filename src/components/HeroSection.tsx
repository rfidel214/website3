"use client";

import { ArrowRight, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import VideoPlayer from "./VideoPlayer";
import { useEffect, useRef, useState } from "react";

// Free abstract tech video - network/connections theme
const HERO_VIDEO_WEBM = "https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4";
const HERO_VIDEO_MP4 = "https://videos.pexels.com/video-files/853889/853889-hd_1920_1080_25fps.mp4";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      if (video.readyState >= 3) {
        setIsVideoLoaded(true);
      }
      const handleLoaded = () => setIsVideoLoaded(true);
      video.addEventListener("loadeddata", handleLoaded);
      return () => video.removeEventListener("loadeddata", handleLoaded);
    }
  }, []);

  return (
    <div className="flex flex-col items-start w-full relative z-10">
      {/* Hero section with video background */}
      <section className="relative flex flex-col items-center pt-24 pb-0 w-full min-h-[600px] overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? "opacity-100" : "opacity-0"
              }`}
          >
            <source src={HERO_VIDEO_WEBM} type="video/webm" />
            <source src={HERO_VIDEO_MP4} type="video/mp4" />
          </video>

          {/* Light gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/50 to-white/70" />
          {/* Purple tint overlay */}
          <div className="absolute inset-0 bg-brand-100/30" />

          {/* Fallback background color while video loads */}
          <div
            className={`absolute inset-0 bg-brand-50 transition-opacity duration-1000 ${isVideoLoaded ? "opacity-0" : "opacity-100"
              }`}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col gap-0 items-center max-w-[1280px] px-8 w-full">
          <div className="flex flex-col gap-12 items-center w-full">
            {/* Heading and supporting text */}
            <div className="flex flex-col gap-6 items-center max-w-[1024px] w-full">
              {/* Heading and badge */}
              <div className="flex flex-col gap-4 items-center w-full">
                {/* Badge group */}
                <div className="flex items-center gap-2 pl-1 pr-2 py-1 bg-white/80 backdrop-blur-sm border border-brand-200 rounded-full shadow-sm">
                  <span className="px-2.5 py-0.5 bg-white border border-brand-200 rounded-full text-sm font-medium text-brand-700">
                    New feature
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-medium text-brand-700">
                      Check out the team dashboard
                    </span>
                    <ArrowRight className="w-4 h-4 text-brand-500" />
                  </div>
                </div>

                {/* Main headline */}
                <h1 className="text-brand-900 text-[60px] leading-[72px] font-semibold text-center tracking-[-1.2px] w-full drop-shadow-sm">
                  High-performing remote teams.
                  <br />
                  The future of work.
                </h1>
              </div>

              {/* Supporting text */}
              <p className="text-brand-700 text-xl leading-[30px] font-normal text-center max-w-[768px] w-full">
                Powerful, self-serve team engagement tools and analytics.
                Supercharge your managers & keep employees engaged from anywhere.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex items-start gap-3">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/90 backdrop-blur-sm border-gray-300 text-gray-700 font-semibold px-[18px] py-3 h-auto shadow-md hover:bg-white"
              >
                <PlayCircle className="w-5 h-5 text-gray-400 mr-2" />
                Demo
              </Button>
              <Button
                size="lg"
                className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-[18px] py-3 h-auto shadow-md border-2 border-white/10"
              >
                Sign up
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative diagonal lines overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 z-[5] overflow-hidden pointer-events-none">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1920 128"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0"
          >
            <path
              d="M0 64L960 128L1920 0V128H0V64Z"
              fill="white"
              fillOpacity="0.5"
            />
          </svg>
        </div>
      </section>

      {/* Video player section */}
      <section className="flex flex-col items-center pb-24 pt-12 w-full bg-white relative z-10">
        <div className="flex flex-col items-start max-w-[1280px] px-8 w-full">
          <div className="flex flex-col items-center w-full">
            <VideoPlayer />
          </div>
        </div>
      </section>
    </div>
  );
}
