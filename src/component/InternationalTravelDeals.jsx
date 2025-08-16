import Faq from "./Faq";
import Hero from "./Hero";
import ImageShow from "./ImageShow";

function InternationalTravelDeals() {
  const image = [
    {
      image: "./InternationalTravelDeals/image2.jpg",
      width: "14.2857142857%",
    },
    {
      image: "./InternationalTravelDeals/image3.jpg",
      width: "14.2857142857%",
    },
    {
      image: "./InternationalTravelDeals/image4.jpg",
      width: "14.2857142857%",
    },
    {
      image: "./InternationalTravelDeals/image5.jpg",
      width: "14.2857142857%",
    },
    {
      image: "./InternationalTravelDeals/image6.jpg",
      width: "14.2857142857%",
    },
  ];
  return (
    <div>
      <Hero
        title="International
Travel Deals"
        description="Make Your Traveling Easier And Happier"
        cta="Learn more "
        url="InternationalTravelDeals/banner.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40">
        <div className="mt-[1.875rem] grid gap-5">
          <h2 className="text-2xl font-semibold">
            Discover Unbeatable Deals on International Flights
          </h2>
          <p className="text-base mt-0.5">
            Are you seeking to embark on a journey overseas? Secure highly
            affordable tickets for international flights, soar through the skies
            with top-tier airlines courtesy of TravelOblue.com, and relish in
            remarkable discounts. With our extensive collection of the most
            economical flight offers and an impressive selection of airlines,
            traversing any corner of the world becomes effortlessly attainable
            with just a few clicks.
          </p>
          <p className="text-base">
            Acquiring international flights is far from being a complex task.
            Leveraging our wealth of experience and expertise, we present
            outstanding deals that cater to the needs of every traveler. Whether
            you are captivated by the allure of Paris, eager to explore the
            vibrant cities of Dubai or Bangkok, planning a reunion with your
            extended family in London, or longing to revisit a cherished
            destination, our dedicated team of travel specialists tirelessly
            strive to provide you with the finest and most cost-effective flight
            packages that won’t put a strain on your finances.
          </p>
          <p className="text-base">
            Contemplating the optimal time to secure the best international
            flights? It’s no secret that airfare prices undergo fluctuations
            from time to time. To play it safe, it is prudent to book your
            international flights during the “Goldilocks window,” which spans
            from two to eight months in advance—neither too early nor too late,
            but precisely in the middle.
          </p>
          <p className="text-base">
            So, whether you are devising a vacation plan or embarking on a
            joyous journey with your loved ones, the range of international
            flights offered by TravelOblue will transport you to your desired
            destination in absolute style. Gain access to a plethora of
            reputable airlines and prime destinations. With a multitude of
            budget-friendly international flights at your disposal, you can
            relish in the perfect combination of value and choice, a testament
            to our reputation in both domestic and international travel.
          </p>
          <p className="text-base">
            [Please note: Due to the lack of information provided for
            “flightfareservices.com.us,” I am unable to rewrite the content for
            that specific website. Please provide more details or rephrase your
            request accordingly.
          </p>
        </div>
        <div className="mt-9">
          <ImageShow
            image={image}
            gap="gap-5"
            hearderImage="https://images.unsplash.com/photo-1752662742861-fb76c71576d7?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          />
        </div>
        <Faq />
      </div>
    </div>
  );
}

export default InternationalTravelDeals;
