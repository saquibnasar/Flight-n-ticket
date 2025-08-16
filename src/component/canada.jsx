import React from "react";
import Hero from "./Hero";
import ImageShow from "./ImageShow";
import Faq from "./Faq";

function canada() {
  const text = [
    {
      text: "Experience the grandeur of Canada, a land adorned with nature’s finest tapestry, where breathtaking beauty unfolds at every turn. Flight Fare Services invites you to behold the enchanting allure of this vast country, renowned for its stunning landscapes and captivating charm.",
    },
    {
      text: "Known as the Great White North, Canada boasts a wealth of natural wonders, from the lush coastal landscapes of the Atlantic and Pacific to the untamed wilderness that stretches as far as the eye can see. Discover towering mountain ranges, pristine lakes, vast forests, and picturesque coastlines that will leave you in awe.",
    },
    {
      text: "Within this land of wonder, adventure awaits. Explore the ethereal wonders of Banff National Park, witness the awe-inspiring power of Niagara Falls, and wander through the cobblestone streets of historic Quebec City, where the echoes of centuries past can still be heard. Whether you seek thrills, immerse yourself in nature, or embrace the vibrant urban lifestyle, Canada offers something special for everyone.",
    },
    {
      text: "flight fare services invites you to indulge in the following top attractions and activities in Canada:",
    },
    {
      text: "Explore Banff National Park: Immerse yourself in the breathtaking beauty of Banff National Park, where majestic mountains, turquoise lakes, and abundant wildlife create a mesmerizing landscape.",
    },
  ];
  const orderText1 = [
    {
      text: "Explore Banff National Park: Immerse yourself in the breathtaking beauty of Banff National Park, where majestic mountains, turquoise lakes, and abundant wildlife create a mesmerizing landscape.",
    },
    {
      text: " Visit Niagara Falls: Experience the sheer power and beauty of Niagara Falls, one of the world’s most iconic natural wonders. Feel the mist on your face and hear the thunderous roar as millions of gallons of water cascade over the falls.",
    },
    {
      text: "Discover Old Quebec: Step back in time as you explore the enchanting streets of Old Quebec, a UNESCO World Heritage site. Delight in the historic architecture, charming cafes, and vibrant culture that make this city a true gem.",
    },
    {
      text: "Explore Vancouver: Immerse yourself in the vibrant and diverse city of Vancouver, where towering mountains meet the sparkling Pacific Ocean. Discover the city’s thriving culinary scene, visit Stanley Park, and soak in the breathtaking views from atop Grouse Mountain.",
    },
    {
      text: "Experience the Canadian Rockies: Embark on an unforgettable journey through the Canadian Rockies, where jaw-dropping vistas, pristine lakes, and exhilarating outdoor activities await. Marvel at the beauty of Lake Louise, hike through scenic trails, and breathe in the fresh mountain air.",
    },
  ];
  const text2 = [
    {
      text: "Discover the majestic beauty of the Atlantic Coast, engage in thrilling outdoor activities in British Columbia, attend vibrant festivals and cultural events, and immerse yourself in Canadian history.",
    },
    {
      text: "When it comes to travel, Canada boasts several major airports that provide convenient connections. Trust flight fare services to guide you through the following prominent airports in Canada:",
    },
  ];
  const text3 = [
    {
      text: "Toronto Pearson International Airport (YYZ): Canada’s largest and busiest airport, serving as a key gateway to the country and beyond.",
    },
    {
      text: "Vancouver International Airport (YVR): Located on the picturesque west coast, this airport offers excellent connectivity and modern amenities.",
    },
    {
      text: "Montreal-Pierre Elliott Trudeau International Airport (YUL): Serving the vibrant city of Montreal, this airport connects travelers to the rich culture and history of Quebec.",
    },
    {
      text: "Calgary International Airport (YYC): Situated in the heart of Alberta, this airport serves as a gateway to the Canadian Rockies and beyond.",
    },
    {
      text: "Edmonton International Airport (YEG): Providing convenient access to the capital city of Alberta and the surrounding natural beauty.",
    },
    {
      text: "Ottawa Macdonald-Cartier International Airport (YOW): Serving the capital city of Canada, this airport offers efficient travel connections and services.",
    },
  ];
  const image = [
    {
      image: "./canada/image2.png",
      width: "20%",
    },

    {
      image: "./canada/image3.png",
      width: "20%",
    },
    {
      image: "./canada/image4.png",
      width: "20%",
    },
    {
      image: "./canada/image5.png",
      width: "20%",
    },
  ];
  return (
    <div>
      <Hero
        title="Canada"
        description="The Great White North Offers Majestic Mountains, Black-Blue Lakes, Forests & Valleys, Rolling Plains And Dominating Glaciers."
        cta="Learn more "
        url="france/banner.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40">
        {text.map((item, index) => (
          <div className="mt-5 text-lg text-medium-gray" key={index}>
            {item.text}
          </div>
        ))}

        <ol className="list-decimal ml-10">
          {orderText1.map((item, index) => (
            <li className="mt-5 text-lg text-medium-gray" key={index}>
              {item.text}
            </li>
          ))}
        </ol>
        {text2.map((item, index) => (
          <div className="mt-5 text-lg text-medium-gray" key={index}>
            {item.text}
          </div>
        ))}
        <div className="ml-10">
          {text3.map((item, index) => (
            <li className="mt-5 text-lg text-medium-gray" key={index}>
              {item.text}
            </li>
          ))}
        </div>
        <div className="mt-5 text-lg text-medium-gray">
          Trust flight fare services to assist you in exploring the wonders of
          Canada, from its awe-inspiring landscapes to its major airports. Let
          us be your companion on an unforgettable Canadian adventure.
        </div>
        <div className="mt-9">
          <ImageShow image={image} gap="5" hearderImage="./canada/image1.png" />
        </div>

        <div className="mt-12">
          <ul className="text-2xl font-semibold">Major airports in Canada</ul>
          <div className="mt-5 text-lg text-medium-gray">
            Canada has several major airports that serve domestic and
            international flights. Here are some of the busiest and most
            prominent airports in Canada:
          </div>
          <div className="mt-5 ml-10">
            <li className="text-lg text-medium-gray">
              Toronto Pearson International Airport (YYZ)
            </li>
            <li className="text-lg text-medium-gray">
              Vancouver International Airport (YVR)
            </li>
            <li className="text-lg text-medium-gray">
              Montreal-Pierre Elliott Trudeau International Airport (YUL)
            </li>
            <li className="text-lg text-medium-gray">
              Calgary International Airport (YYC)
            </li>
            <li className="text-lg text-medium-gray">
              Edmonton International Airport (YEG)
            </li>
            <li className="text-lg text-medium-gray">
              Ottawa Macdonald-Cartier International Airport (YOW)
            </li>
          </div>
        </div>
        <Faq />
      </div>
    </div>
  );
}

export default canada;
