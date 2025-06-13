"use client";

import SliderSwip from "@/components/SliderSwip";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

const AboutSliderData = [
  {
    images: [
      {
        src: "/images/home/DeluxeRoom (7).webp",
        alt: "Room",
      },
      {
        src: "/images/home/DeluxeRoom (1).webp",
        alt: "Room",
      },
      {
        src: "/images/home/DeluxeRoom (2).webp",
        alt: "Room",
      },
      {
        src: "/images/home/DeluxeRoom (3).webp",
        alt: "Room",
      },
      {
        src: "/images/home/DeluxeRoom (4).webp",
        alt: "Room",
      },
      {
        src: "/images/home/DeluxeRoom (5).webp",
        alt: "Room",
      },
      {
        src: "/images/home/DeluxeRoom (6).webp",
        alt: "Room",
      },
    ],

    title: "BUNKER HOUSE STAYS",
    subTitle: "Private Deluxe Room",
    description:
      "Nestled in the heart of the mountains, The Bunker House offers a private deluxe room designed for ultimate comfort and relaxation. Featuring a luxurious king-size bed, a spacious wardrobe for all your essentials, and warm, inviting lights that create a cozy atmosphere, this room is the perfect sanctuary for those seeking a peaceful mountain retreat.",
  },

  {
    images: [
      {
        src: "/images/home/BunkRoom (4).webp",
        alt: "Room",
      },

      {
        src: "/images/home/BunkRoom (1).webp",
        alt: "Room",
      },
      {
        src: "/images/home/BunkRoom (2).webp",
        alt: "Room",
      },
      {
        src: "/images/home/BunkRoom (3).webp",
        alt: "Room",
      },

      {
        src: "/images/home/BunkRoom (5).webp",
        alt: "Room",
      },
    ],

    title: "BUNKER HOUSE STAYS",
    subTitle: "Hostel / Bunk Room",
    description:
      "Perfect for backpackers and friends travelling in a group, it is a Quad or Penta sharing space that combines the fun of cohabitation with the choice of relative privacy. With a spectacular view of the rising sun amongst the snow-clad peaks from the open gallery, start your mornings with the lush greenery that Chopta has to offer all year long.",
  },

  {
    images: [
      {
        src: "/images/home/FamilyRoom (1).webp",
        alt: "Room",
      },
      {
        src: "/images/home/FamilyRoom (2).webp",
        alt: "Room",
      },
      {
        src: "/images/home/FamilyRoom (3).webp",
        alt: "Room",
      },
      {
        src: "/images/home/FamilyRoom (4).webp",
        alt: "Room",
      },
    ],

    title: "BUNKER HOUSE STAYS",
    subTitle: "Family Room",
    description:
      "True to its name, the Lavasa rooms display the amalgamation of arts and planning with a gateway to the scenic yet majestic mountains and the splendid stars of the night sky, an experience that becomes even more pleasant with the earthy tones of the surroundings.",
  },
];
const About = () => {
  return (
    <div>
      <div className="max-w-[1016px] mx-auto flex flex-col items-center space-y-2">
        <h1 className="text-secondary text-sm font-semibold">ABOUT</h1>
        <h2 className="md:text-3xl text-lg text-secondary font-bold">
          The Bunker House
        </h2>
        <p className="text-text text-center">
          The Bunker House in an unparalleled Cafe and Stay property located in
          this very ‘Mini Switzerland of Uttarakhand. It empowers its visitors
          to experience the spectacular beauty of Chopta without compromising on
          the comfort.
        </p>
      </div>

      <div className="bg-ternory mt-16 md:p-2 p-3 rounded-2xl">
        <div className="">
          <SliderSwip
            data={AboutSliderData}
            slidesPerView={1}
            spaceBetween={22}
            classNameSwiper="w-full about-room-swiper"
            classNameSwiperSlide="p-1"
            modules={[Navigation, Pagination, Autoplay]}
            speed={1000}
            autoplay={{ delay: 15000 }}
            pagination={{
              clickable: true,
              el: ".about-room-pagination",
            }}
          >
            {(item) => (
              <div className="grid lg:grid-cols-6 grid-cols-1 items-center gap-4">
                <div className="col-span-4 relative aspect-[16/10]">
                  <SliderSwip
                    data={item.images}
                    slidesPerView={1}
                    spaceBetween={22}
                    classNameSwiper="w-full about-room-navigation"
                    classNameSwiperSlide="p-1"
                    modules={[Navigation]}
                    navigation={true}
                    speed={1000}
                  >
                    {(item) => (
                      <div className="w-full aspect-[16/10]">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          className="object-cover rounded-2xl"
                        />
                      </div>
                    )}
                  </SliderSwip>
                </div>

                <div className="lg:col-span-2 col-span-1 text-white space-y-3">
                  <h1 className="font-medium text-sm">{item.title}</h1>
                  <h2 className="md:text-3xl text-lg font-bold">
                    {item?.subTitle}
                  </h2>
                  <p className="text-dark-light-text text-sm leading-6">
                    {item.description}
                  </p>

                  <div>
                    <Link
                      href={
                        "https://live.ipms247.com/booking/book-rooms-thebunkerhousecafeandstay"
                      }
                      target="_blank"
                      className="px-4 py-2 bg-secondary text-white rounded-lg"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </SliderSwip>
        </div>
      </div>

      <div className="about-room-pagination flex justify-center items-center mt-4"></div>
    </div>
  );
};

export default About;
