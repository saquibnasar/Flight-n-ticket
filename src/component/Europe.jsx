import Faq from "./Faq";
import Hero from "./Hero";
import ImageShow from "./ImageShow";

function Europe() {
  const text = [
    {
      text: "Discover the enchantment of Europe, a continent steeped in history and brimming with allure. flightfareservices.com invites you to immerse yourself in captivating landscapes, timeless architecture, and vibrant cultures that make Europe an extraordinary destination. Uncover the secrets of centuries-old castles, listen as cobblestone streets whisper tales of the past, and let every corner reveal a new marvel to behold.",
    },
    {
      text: "From the sun-kissed shores of the Mediterranean to the snow-capped peaks of the Alps, Europe’s natural beauty will leave you in awe. Emerald-green rolling hills adorned with vineyards, pristine lakes reflecting majestic mountains, and dramatic coastal cliffs meeting the endless expanse of the sea paint a picture of breathtaking splendor.",
    },
    {
      text: "Europe’s cultural tapestry is a harmonious symphony of diversity. Delight in the haunting melodies of classical music in Vienna, sway to the flamenco rhythms of Seville, explore avant-garde art galleries in Berlin, and lose yourself in the timeless masterpieces of the Louvre. Europe nourishes the soul of those seeking inspiration in every form of art.",
    },
    {
      text: "And let us not forget the delectable cuisine that tantalizes the taste buds. Indulge in delicate pastries in Vienna, savor the aromatic spices of Istanbul, relish hearty stews in Ireland, and experience the exquisite flavors of Italian cuisine. Europe’s gastronomic delights are a journey in themselves, inviting travelers to savor each and every bite.",
    },
    {
      text: "Europe, a continent of dreams, beckons you to explore, ignites your passions, and leaves an indelible mark on those fortunate enough to wander its storied lands. It is a place where history comes alive, where art and beauty intertwine, and where the richness of the region entices travelers to uncover its secrets and create their own unforgettable stories.",
    },
    {
      text: "Discover the best of Europe with flight fare services:",
    },
  ];
  const text2 = [
    {
      text: "Stroll around Florence’s panoramic views for an unforgettable experience.",
    },
    {
      text: "Plan a day at Roman Beach, just outside Budapest, for a tranquil escape.",
    },
    {
      text: "Witness the mesmerizing Northern Lights in Finnish Lapland.",
    },
    {
      text: "Get ahead of time and watch the sunrise over the iconic Charles Bridge.",
    },
    {
      text: "Declare your love during a romantic canal cruise in Amsterdam.",
    },
  ];
  const image = [
    {
      image: "./europe/image2.jpg",
      width: "20%",
    },

    {
      image: "./europe/image3.jpg",
      width: "20%",
    },
    {
      image: "./europe/image4.jpg",
      width: "20%",
    },
    {
      image: "./europe/image5.jpg",
      width: "20%",
    },
    {
      image: "./europe/image6.jpg",
      width: "20%",
    },
  ];
  return (
    <div>
      <Hero
        title="Europe"
        description="The World Full Of Fascination"
        cta="Learn more "
        url="europe/banner.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40">
        {text.map((item, index) => (
          <div className="mt-5 text-lg text-medium-gray" key={index}>
            {item.text}
          </div>
        ))}
        <div className="ml-10">
          {text2.map((item, index) => (
            <li className=" text-lg text-medium-gray" key={index}>
              {item.text}
            </li>
          ))}
        </div>
        <div className="mt-5 text-lg text-medium-gray">
          Let flight fare services be your guide to an extraordinary European
          adventure, where every moment is filled with wonder and every
          destination awaits your exploration.
        </div>
        <div className="mt-9">
          <ImageShow image={image} gap="5" hearderImage="./europe/image1.jpg" />
        </div>
        <div className="mt-12">
          <ul className="text-2xl font-semibold">Major airports in Europe</ul>
          <div className="mt-5 ml-10">
            <li className="text-lg text-medium-gray">
              London Heathrow Airport, UK
            </li>
            <li className="text-lg text-medium-gray">
              Paris Charles De Gaulle Airport, France
            </li>
            <li className="text-lg text-medium-gray">Nice Airport (NCE)</li>
            <li className="text-lg text-medium-gray">
              Amsterdam Airport Schiphol, the Netherlands
            </li>
            <li className="text-lg text-medium-gray">
              Frankfurt Airport, Germany
            </li>
            <li className="text-lg text-medium-gray">
              Adolfo Suarez Madrid – Barajas Airport, Spain
            </li>
          </div>
        </div>
        <Faq />
      </div>
    </div>
  );
}

export default Europe;
