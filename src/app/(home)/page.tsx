import Link from "next/link";
import About from "./components/About";
import Banner from "./components/Banner";
import CheckInOutComp from "./components/CheckInOutComp";
import Yatra from "./components/Yatra";
import { FaRegCalendarAlt, FaWhatsapp } from "react-icons/fa";

const message = encodeURIComponent(
  "Hello, I would like to inquire about room availability and rates.\n Check in- \n Check out-"
);

const whatsappUrl = `https://wa.me/9045951195?text=${message}`;

const BannerData = {
  logo: {
    src: "/logo 1.png",
    alt: "logo",
  },
  image: {
    src: "/images/home/HomeBanner.jpg",
    alt: "Home Banner",
  },
};
const HomePage = () => {
  return (
    <div>
      {/* home banner  */}
      <div className="container">
        <Banner {...BannerData} />
      </div>

      {/* Check in out  */}
      <div className="max-w-[1100px] md:px-4 px-0 mx-auto md:py-10 py-0">
        {/* <CheckInOutComp />. */}

        <div className="flex justify-center gap-4 items-center">
          <div>
            <Link
              href="https://live.ipms247.com/booking/book-rooms-thebunkerhousecafeandstay"
              target="_blank"
              className="bg-secondary text-white rounded-full px-6 py-3 flex items-center gap-2"
            >
              <FaRegCalendarAlt /> Book Now
            </Link>
          </div>

          <div>
            <Link
              href={whatsappUrl}
              // href={
              //   "https://wa.me/9045951195?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability%20and%20rates.%0ACheck%20in-%0ACheck%20out-"
              // }
              target="_blank"
              className="bg-secondary text-white rounded-full px-6 py-3 flex items-center gap-2 hover:bg-ternory duration-300"
            >
              <FaWhatsapp size={22} /> Chat with us
            </Link>
          </div>
        </div>
      </div>

      {/* Yatra  */}
      <div className="container md:py-10 py-2">
        <Yatra />
      </div>

      {/* About  */}
      <div className="container md:py-10 py-2">
        <About />
      </div>

      {/* Check in out  */}
      <div className="max-w-[1100px] md:px-4 px-0 mx-auto md:py-10 py-0">
        <CheckInOutComp />.
      </div>
    </div>
  );
};

export default HomePage;

// Hello, I would like to inquire about room availability and rates.Check-in - Check-out;

// 9045951195
