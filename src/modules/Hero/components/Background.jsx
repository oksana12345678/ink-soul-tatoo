import Image from "next/image";
import React from "react";
import hero from "../../../../public/ink_soul.jpg";

const Background = () => {
  return (
    <div className="relative w-[1440px] h-[800px] mx-auto">
      <Image
        src={hero}
        alt="ink soul hero image"
        priority={true}
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex items-center justify-start h-full text-white p-6">
        <h1 className="text-4xl font-bold">Ink soul tattoo</h1>
      </div>
    </div>
  );
};

export default Background;
