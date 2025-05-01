"use client";
import Image from "next/image";
import { Autoplay, Navigation } from "swiper/modules";
import SliderSwip from "./SliderSwip";
import Link from "next/link";
import { useEffect, useState } from "react";
import CheckInOutForm from "@/app/(home)/components/Check-in-out-Form";

export interface TwoColSectionProps {
  title: string;
  subTitle?: string;
  desc?: string;
  price?: string;
  benifts?: string[];
  images: {
    src: string;
    alt: string;
  }[];
  button?: {
    label: string;
    href?: string;
  };
  btnCss?: boolean;
  index?: number;
  key?: number;
}

const TwoColSection2: React.FC<TwoColSectionProps> = ({
  title,
  subTitle,
  desc,
  benifts,
  images,
  index,
  button,
}) => {
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [openModal]);
  return (
    <div>
      <div className="grid lg:grid-cols-6 items-center grid-cols-1 gap-4 md:gap-6">
        <div
          className={`w-full md:col-span-4 col-span-2 room-button  ${
            index && index % 2 === 0 ? "md:order-1" : "md:order-2"
          }`}
        >
          <SliderSwip
            data={images}
            slidesPerView={1}
            spaceBetween={22}
            modules={[Autoplay, Navigation]}
            navigation={true}
            classNameSwiper={`w-full ${
              index && index % 2 !== 0
                ? "border-shadow-right"
                : "border-shadow-left"
            }`}
          >
            {(card) => (
              <div
                className={`relative max-w-full md:aspect-[3/1.85] aspect-[4/2.5]`}
              >
                <Image
                  src={card?.src}
                  alt={card?.alt}
                  fill
                  className="object-cover rounded-2xl"
                />
              </div>
            )}
          </SliderSwip>
        </div>

        <div
          className={`flex flex-col gap-4 col-span-2 ${
            index !== undefined && index % 2 === 0 ? "md:order-2" : "md:order-1"
          }`}
        >
          <h1 className="text-secondary font-semibold text-sm">{title}</h1>

          {subTitle && (
            <h2 className="md:text-3xl text-2xl text-secondary font-extrabold">
              {subTitle}
            </h2>
          )}

          <p className="text-text font-normal leading-7">{desc}</p>

          {benifts && (
            <ul className="space-y-2 list-disc text-sm text-ligth px-4">
              {benifts.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}

          {button && (
            <div>
              {button.href ? (
                <Link
                  href={button?.href}
                  className="font-bold text-secondary underline capitalize hover:text-primary duration-300"
                >
                  {button.label}
                </Link>
              ) : (
                <button
                  className="text-secondary font-black underline text-lg capitalize cursor-pointer hover:text-primary duration-300"
                  onClick={() => setOpenModal(true)}
                >
                  {button.label}
                </button>
              )}
            </div>
          )}

          {openModal && (
            <div className="fixed inset-0 bg-bg2/30 z-50 flex justify-center items-center">
              <div className="relative">
                <CheckInOutForm />

                <div
                  className="absolute -top-5 -right-3 cursor-pointer text-white w-10 h-10 bg-secondary rounded-full flex justify-center items-center"
                  onClick={() => setOpenModal(false)}
                >
                  X
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TwoColSection2;
