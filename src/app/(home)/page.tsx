import About from "./components/About";
import Banner from "./components/Banner";
import CheckInOutComp from "./components/CheckInOutComp";
import Yatra from "./components/Yatra";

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
        <CheckInOutComp />.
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
