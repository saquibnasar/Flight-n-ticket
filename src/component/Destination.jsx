function Destination() {
  const destinations = [
    {
      title: "Europe",
      description:
        "Discover the allure of Europe, a captivating continent that sparkles with enchantment. Its breathtaking landscapes, timeless architectural wonders, and vibrant cultures combine to create a realm where dreams effortlessly transform into reality, leaving you with cherished memories to treasure forever.",
      background:
        "https://blog.dookinternational.com/images/post-media/vgPj71682334633.jpg",
    },
    {
      title: "Canada",
      description:
        "Immerse yourself in the breathtaking beauty of Canada, a country renowned for its awe-inspiring natural landscapes. Prepare to be captivated by towering mountain ranges, serene lakes, expansive forests, cutting-edge cities, and picturesque coastlines. Flight Fare Services invites you to embark on a remarkable journey through this diverse and enchanting land.",
      background:
        "https://images.herzindagi.info/image/2022/Sep/cananda-tour-and-travel.jpg",
    },
    {
      title: "France",
      description:
        "Indulge in the allure of France, a captivating destination that embodies art, fashion, gastronomy, iconic monuments, and romance. It has the power to captivate the hearts of millions of visitors annually. Flight Fare Services invites you to experience the enchantment of this remarkable country.",
      background:
        "https://www.planetware.com/wpimages/2020/02/france-in-pictures-beautiful-places-to-photograph-eiffel-tower.jpg",
    },
    {
      title: "Mexico",
      description:
        "Mexico's coastline boasts stunning beaches bathed in golden sunlight, inviting you to relax and unwind. From the turquoise waters of Cancun to the laid-back charm of Tulum, the country's sun-drenched shores offer the perfect backdrop for a dreamy beach getaway.",
      background:
        "https://media.cnn.com/api/v1/images/stellar/prod/200525090601-05-mexico-tourism-coronavirus-chichen-itza.jpg",
    },
    {
      title: "Bahamas",
      description:
        "Indulge in the turquoise waters of Cancun, where pristine beaches meet vibrant nightlife and a lively atmosphere. Immerse yourself in the laid-back charm of Tulum, where white sands, swaying palm trees, and ancient ruins create a picturesque paradise. These sun- drenched shores provide the perfect backdrop for your dreamy beach escape.",
      background:
        "https://upload.wikimedia.org/wikipedia/commons/a/a1/BHA_Nassau%2C_Paradise_Island%2C_Atlantis_Bridge_001.jpg",
    },
    {
      title: "United Kingdom",
      description:
        "Immerse yourself in the beauty of Mexico's captivating coastal destinations with flight fare services as your guide. Discover the allure of Cancun, where turquoise waters meet pristine beaches, vibrant nightlife, and an electric atmosphere.",
      background:
        "https://upload.wikimedia.org/wikipedia/commons/8/8b/Tower_bridge_London_Twilight_-_November_2006.jpg",
    },
  ];
  return (
    <div className="pt-[3.75rem] pb-[5.625rem] grid">
      <h1 className="text-[#292929] text-4xl font-bold text-center ">
        POPULAR DESTINATIONS
      </h1>

      <div className="grid grid-rows-6 sm:grid-rows-3 lg:grid-rows-2 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-20 mx-auto">
        {destinations.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4 rounded-lg shadow-[-1.21px 6.89px 15px 0px #00000012] bg-white  w-2xs sm:w-3xs md:w-xs lg:w-3xs xl:w-[22.0625rem]"
          >
            <div
              className="w-full h-[15.0625rem] bg-cover bg-top"
              style={{ backgroundImage: `url(${item.background})` }}
            ></div>
            <div className="p-[1.875rem]">
              <h3 className="text-black text-lg">{item.title}</h3>
              <p className="text-[#333333] text-base">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Destination;
