import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";

import { Book } from "@/types/book";
import CTAs from "./CTAs";
import Featured from "./Featured";
import HomePageSearch from "./HomepageSearch";

import desktopHeroImage from "@/public/images/graphics/hero-image-desktop.png";
import mobileHeroImage from "@/public/images/graphics/hero-image-mobile.png";

type Props = {
  featuredSummary: Book | null;
}

const WaveCurve = () => (
  <svg className="absolute hidden min-[1600px]:block w-screen h-30 bottom-0 left-0"
       viewBox="0 0 1440 180"
       preserveAspectRatio="none"
       xmlns="http://www.w3.org/2000/svg">
    <path
      d="M0,90
         C0,90 360,0 720,90
         C720,90 1080,180 1440,90
         L1440,180 L0,180 Z"
      fill="var(--color-parchment)"
    />
  </svg>
);

const Hero = ({ featuredSummary }: Props) => {
  return (
    <>
      <div className="relative -mt-8 w-screen min-[1600px]:flex flex-col left-1/2 -translate-x-1/2 bg-dark-primary flex justify-center">
        <Image
          src={desktopHeroImage}
          alt="Enchanted library"
          className="hidden min-[1600px]:block h-auto w-3/5 ml-120 opacity-80"
          preload

        />
        <Image
          src={mobileHeroImage}
          alt="Enchanted library"
          className="block min-[1600px]:hidden h-auto w-full mask:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%) [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)]"
          preload
        />
        {/* Large screen hero content */}
        <div className="absolute min-[1600px]:flex hidden h-full w-full top-0 left-0">
          <div className="relative left-1/2 -top-8 -translate-x-full p-6 flex flex-col justify-center h-full w-160">
            <p className="text-white italic text-3xl"><Quote className="inline text-transparent fill-gold rotate-180 mr-1 h-6 relative -top-4" />Read only the best books first, lest there not be time enough to read them all.<Quote className="inline text-transparent fill-gold ml-1 h-6 relative -top-4" /></p>
            <div className="flex gap-2 mt-4 text-lg text-white items-center">
              <div className="w-8 h-0.5 rounded-full bg-gold"/>
              <p className="text-sm">HENRY DAVID THOREAU</p>
              <div className="w-8 h-0.5 rounded-full bg-gold"/>
            </div>
            <div className="mt-4 flex gap-2">
              <Link href="/topics">
                <button className="bg-linear-to-r from-gold to-light-gold text-primary px-6 py-1 text-lg text-bold rounded-full cursor-pointer">Explore the shelves</button>
            </Link>
            </div>
          </div>
        </div>
        {/* Smaller screen (below 1600px) hero content */}
        <div className="relative flex min-[1600px]:hidden w-full flex-col items-center bg-dark-primary px-6 py-8 text-center">
          <p className="max-w-4/5 text-white italic text-xl md:text-2xl"><Quote className="inline text-transparent fill-gold rotate-180 mr-1 h-4 relative -top-3" />Read only the best books first, lest there not be time enough to read them all.<Quote className="inline text-transparent fill-gold ml-1 h-4 relative -top-3" /></p>
          <div className="flex gap-2 mt-4 text-lg text-white items-center">
            <div className="w-8 h-0.5 rounded-full bg-gold"/>
            <p className="text-sm">HENRY DAVID THOREAU</p>
            <div className="w-8 h-0.5 rounded-full bg-gold"/>
          </div>
          <div className="mt-4 flex gap-2">
            <Link href="/topics">
              <button className="bg-linear-to-r from-gold to-light-gold text-primary px-6 py-1 text-lg text-bold rounded-full cursor-pointer">Explore the shelves</button>
            </Link>
          </div>
        </div>
        <WaveCurve />
      </div>
      <div className="w-full relative mt-4 min-[1600px]:mt-0 min-[1600px]:-top-[84px] min-[1600px]:-mb-32">
        <HomePageSearch />
      </div>
      <div className="bg-white rounded-3xl p-6 relative shadow-xl z-10 mx-auto max-w-full grid gap-4 grid-cols-1 lg:grid-cols-2 grid-rows-3 min-[1600px]:mt-18">
          <CTAs />
          {featuredSummary && <Featured {...featuredSummary} />}
      </div>
    </>
  );
};

export default Hero;
