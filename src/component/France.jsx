import Faq from "./Faq";
import Hero from "./Hero";
import ImageShow from "./ImageShow";

function France() {
  const text = [
    {
      text: "Experience the captivating allure of France, known as ‘La Belle France’ (The Beautiful France), with flightfareservices.com as your guide. This enchanting country, nestled in Western Europe, is a haven of charm, elegance, and a rich cultural heritage that leaves a lasting impression on every visitor.",
    },
    {
      text: "France’s diverse landscape is a feast for the senses. From the rolling vineyards of Bordeaux to the rugged beauty of the French Alps and the sun-kissed beaches of the French Riviera, the country offers a remarkable variety of natural splendor. Picture-perfect countryside, adorned with charming villages, chateaux, and fields of lavender, transport you to a postcard-like setting, where time stands still.",
    },
    {
      text: "Paris, the capital city, epitomizes grandeur and seamlessly blends history with modernity. The iconic Eiffel Tower, the Louvre Museum housing priceless artworks including the enigmatic Mona Lisa, and the majestic Notre-Dame Cathedral are just a glimpse of the landmarks that embody the city’s timeless appeal. Beyond Paris, France boasts an exceptional cultural tapestry. Throughout history, the country has nurtured legendary artists, philosophers, writers, and musicians, establishing itself as a cultural powerhouse.",
    },
    {
      text: "Embark on a remarkable journey through France with flightfareservices.com and indulge in a wealth of extraordinary activities and attractions. Capture the Eiffel Tower at night, embark on a leisurely stroll along the Seine River, and immerse yourself in the glamorous atmosphere of the French Riviera’s cities, such as Nice, Cannes, and Saint-Tropez. Explore the glorious Chateau de Chambord and Chateau de Chenonceau in the Loire Valley, or venture to Provence and be enchanted by the breathtaking landscapes of lavender fields, vineyards, and olive groves. Wine enthusiasts can delight in Bordeaux, where world-renowned wineries await for unforgettable wine tasting experiences.",
    },
    {
      text: "Discover the opulence of the Palace of Versailles and its magnificent gardens, or embark on a scenic road trip through regions like Burgundy, Alsace, or the Cote d’Or, immersing yourself in the beauty of the French countryside.",
    },
    {
      text: "flightfareservices.com invites you to unlock the treasures of France, where charm, elegance, and cultural wonders await at every turn. Let us be your trusted companion as you create lifelong memories in the enchanting land of ‘La Belle France’.",
    },
  ];
  const image = [
    {
      image: "./france/image2.jpg",
      width: "20%",
    },

    {
      image: "./france/image3.jpg",
      width: "20%",
    },
    {
      image: "./france/image4.jpg",
      width: "20%",
    },
    {
      image: "./france/image5.jpg",
      width: "20%",
    },
    {
      image: "./france/image6.jpg",
      width: "20%",
    },
  ];
  return (
    <div>
      <Hero
        title="France"
        description="A Country That Has 246 Varieties Of Cheese, Catacombs, Cuisines To Die For, Charming Country-Side And Cafe-Culture—Is Definitely Worth Visiting."
        cta="Learn more "
        url="france/banner.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40">
        {text.map((item, index) => (
          <div className="mt-5 text-lg text-medium-gray" key={index}>
            {item.text}
          </div>
        ))}
        <div className="mt-9">
          <ImageShow image={image} gap="5" hearderImage="./france/image1.jpg" />
        </div>
        <div className="mt-12">
          <ul className="text-2xl font-semibold">Major airports in France</ul>
          <div className="mt-5 ml-10">
            <li className="text-lg text-medium-gray">
              Paris Charles de Gaulle Airport (CDG)
            </li>
            <li className="text-lg text-medium-gray">
              Paris Orly Airport (ORY)
            </li>
            <li className="text-lg text-medium-gray">Nice Airport (NCE)</li>
            <li className="text-lg text-medium-gray">
              Lyon-Saint Exupery Airport (LYS)
            </li>
          </div>
        </div>
        <Faq />
      </div>
    </div>
  );
}

export default France;
