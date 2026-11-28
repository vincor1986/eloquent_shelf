import Image from "next/image";
import Link from "next/link";

import { MoveRight } from "lucide-react";
import { Topic } from "@/types/ui";

const TopicCard = ({ topic, description, image, slug }: Topic) => {
  return (
    <Link href={`/topics/${slug}`} className="group">
      <div
        className={`relative rounded-sm shadow-md col-span-1 flex flex-col p-4 h-70 md:h-60 pt-16 pb-5 bg-primary text-white hover:scale-105 hover:z-20 cursor-pointer transition-all duration-500 `}
      >
        <Image
          src={image}
          alt={`${topic} topic image`}
          className="absolute top-4 right-4 h-1/4 w-auto opacity-10"
        />
        <h1 className={`relative z-10 text-lg lg:text-2xl`}>
          {topic}
        </h1>
        <div className={`w-full h-0.75 relative z-10 bg-gold`} />
        <p
          className={`text-zinc-300 italic relative text-sm lg:text-lg z-10 mt-2`}
        >
          {description}
        </p>
      </div>
    </Link>
  );
};

export default TopicCard;
