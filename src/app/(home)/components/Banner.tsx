import Image from "next/image";
import React from "react";

type BannerProps = {
  title?: string;
  subTitle?: string;
  description?: string;
  logo?: {
    src: string;
    alt: string;
  };
  image: {
    src: string;
    alt: string;
  };
};
const Banner: React.FC<BannerProps> = ({ logo, image }) => {
  return (
    <div className="py-4">
      <div className="relative">
        {logo && logo.src && (
          <div className="absolute top-0 left-0 w-full z-50 md:mt-4 mt-2">
            <div className="relative lg:w-36 md:w-24 sm:w-20 w-13 aspect-[4/4] mx-auto">
              <Image
                src={logo.src}
                alt={logo.alt}
                className="object-cover"
                loading="eager"
                fill
                priority={true}
                quality={100}
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>
          </div>
        )}

        <div className="relative w-full md:aspect-[16/8] aspect-[16/9.5]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;
