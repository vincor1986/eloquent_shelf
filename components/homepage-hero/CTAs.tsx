import Link from "next/link";
import Image from "next/image";

import baroquePattern from "@/public/images/graphics/baroque.jpg";

const CTAs = () => {
  return (
    <div className="row-span-3 col-span-1 mx-auto flex flex-col items-center gap-2">
      <div className="curve relative rounded-4xl bg-linear-to-tr from-dark-primary to-primary py-8 px-4 pb-12">
        <Image
          src={baroquePattern}
          alt="Baroque pattern"
          className="absolute inset-0 w-full h-full object-cover opacity-5"
          width={350}
          priority
        />
        <p className="text-white text-center text-lg">
          Discover the world&apos;s most insightful books — curated, summarized,
          and connected by theme, idea, and relevance.
        </p>
        <br />
        <p className="text-gold text-center text-lg">
          An eloquent shelf is an eloquent self.
        </p>
      </div>
      <Link href="/topics" className="mt-8">
        <button className="bg-linear-to-tr from-dark-primary to-primary text-white rounded-full shadow-md px-6 py-2 cursor-pointer hover:bg-primary/80 transition-colors duration-300">
          Explore the shelves
        </button>
      </Link>
      <div className="relative my-4 w-5/6 h-0.5 rounded-full bg-light-gold">
        <p className="px-3 py-1 bg-white absolute top-0 left-1/2 -translate-1/2 text-primary text-2xl">
          &
        </p>
      </div>
      <Link href="#newsletter">
        <button className="bg-gold/30 border-amber-500 shadow-md border text-primary rounded-full px-4 py-2 cursor-pointer hover:bg-gold transition-colors duration-300">
          Subscribe to our newsletter
        </button>
      </Link>
      <p className="text-zinc-500 italic text-xs mb-6">
        Free. Thought-provoking. Delivered weekly.
      </p>
    </div>
  );
};

export default CTAs;
