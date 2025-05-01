import TwoColSection2 from "@/components/TwoColSection2";

const ExploreGlampData = [
  {
    title: "YAMUNOTRI TEMPLE",
    subTitle: "The Char Dham Yatra",
    desc: "Yamunotri is the sacred source of the Yamuna River and the starting point of the Char Dham Yatra. Located in a remote, scenic valley, it’s famous for hot springs near the temple—especially Surya Kund. Devotees cook rice in the spring as prasad!",
    price: "Price starting @ ₹8999/-",
    benifts: [
      "Origin of River Yamuna and sacred hot springs",
      "Altitude: 3,293 meters (10,804 ft).",
      "Scenic valley with rugged trails and thermal springs.",
    ],
    button: {
      label: "contact us",
    },
    images: [
      {
        src: "/images/home/Chardham1.png",
        alt: "Northwind-image",
      },
    ],
  },
  {
    title: "GANGOTRI TEMPLE",
    subTitle: "The Char Dham Yatra",
    desc: "Gangotri, nestled in the Garhwal Himalayas, marks the origin of the holy Ganga River. Legend says Goddess Ganga descended here to cleanse the earth. Surrounded by snow peaks and pine forests, it’s not just a pilgrimage—it's a soul-stirring journey.",
    button: {
      label: "contact us",
      href: "/",
    },
    images: [
      {
        src: "/images/home/Chardham2.png",
        alt: "Northwind-image",
      },
    ],
    benifts: [
      "Birthplace of the holy Ganga River.",
      "Altitude: 3,100 meters (10,200 ft).",
      "Surrounded by pine forests and snow-clad peaks.",
    ],
  },
  {
    title: "KEDARNATH TEMPLE",
    subTitle: "The Char Dham Yatra",
    desc: "Kedarnath is where spirituality meets raw Himalayan power. Home to one of Lord Shiva’s twelve Jyotirlingas, the temple sits at 11,755 feet, surrounded by snow-clad peaks. Reaching it means a 16 km trek, but the journey is half the magic. After the 2013 floods, it stands resilient—like faith itself.",
    button: {
      label: "contact us",
      href: "/",
    },
    images: [
      {
        src: "/images/home/Chardham3.png",
        alt: "Northwind-image",
      },
    ],
    benifts: [
      "Home to one of Lord Shiva’s 12 Jyotirlingas.",
      "Altitude: 3,583 meters (11,755 ft).",
      "Nestled amid towering Himalayan mountains.",
    ],
  },
  {
    title: "BADRINATH TEMPLE",
    subTitle: "The Char Dham Yatra",
    desc: "Badrinath, devoted to Lord Vishnu, is pure spiritual bliss tucked between the Nar and Narayan ranges. The colorful temple, the Alaknanda River, and the crisp mountain air create a divine vibe. According to mythology, Vishnu meditated here for ages.",
    button: {
      label: "contact us",
      href: "/",
    },
    images: [
      {
        src: "/images/home/Chardham4.png",
        alt: "Northwind-image",
      },
    ],
    benifts: [
      "Sacred shrine of Lord Vishnu in meditation.",
      "Altitude: 3,133 meters (10,279 ft).",
      "Set in a lush valley along the Alaknanda River.",
    ],
  },
];

const Yatra = () => {
  return (
    <div className="bg-bg">
      <div className="space-y-10">
        {ExploreGlampData?.map((data, index: number) => (
          <TwoColSection2 {...data} index={index} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Yatra;
