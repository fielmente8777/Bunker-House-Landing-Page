"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Logo = "/logo 1.png";

const Footer = () => {
  const pathName = usePathname();
  if(pathName === "/thank-you/") return null;
  return (
    <footer className="md:py-10 py-2 px-6 container">
      <div className="text-white bg-secondary rounded-lg !px-0">
        <div className="flex flex-col justify-center items-center gap-5">
          <div className="relative max-w-64 w-full mx-auto aspect-[6/2] mt-8">
            <Image src={Logo} alt="Logo" fill className="object-contain" />
          </div>

          <div className="flex flex-col items-center gap-4 text-sm mt-4">
            <p
              // href={"#"}
              // target="_blank"
              className="text-center max-w-[400px] px-2"
            >
              The Bunker House, Photibasa, Ukhimath, Road, Chopta, Uttarakhand
              246469
            </p>

            <Link
              href={"mailto:harjihospitalities@gmail.com"}
              target="_blank"
              className="hover:text-primary"
            >
              Email: harjihospitalities@gmail.com
            </Link>

            <Link
              href={"tel:+91-90459 51195"}
              target="_blank"
              className="hover:text-primary"
            >
              Contact Us: +91-90459 51195
            </Link>
          </div>
        </div>

        <div className="bg-primary py-4 mt-10 w-full rounded-b-lg">
          <div className="flex md:flex-row flex-col justify-center gap-2 text-text text-sm ">
            <div className="flex md:flex-row flex-col justify-center gap-2">
              <p className="text-center">© Bunker House</p>
              <p className="text-center">• All rights reserved</p>
            </div>

            <ul className="flex justify-center gap-2">
              <li className="">
                <Link
                  href="https://eazotel.com"
                  target="_blank"
                  className=" hover:text-white description1 transition-all duration-300"
                >
                  • Designed & developed by eazotel
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
