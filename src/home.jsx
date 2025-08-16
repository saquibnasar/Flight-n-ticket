import ServicesCard from "./component/ServicesCard";
import Faq from "./component/Faq";
import Hero from "./component/Hero";
import Destination from "./component/Destination";
function home() {
  const ServicesCardItems = [
    {
      title: "Best Price Guarantee",
      description: "Book Your best car rental With us at best Price",
      image: "./ServicesCard/image1.png",
    },
    {
      title: "Easy Booking",
      description: "Simple & Easy Flight Ticket Booking Service",
      image: "./ServicesCard/image2.png",
    },
    {
      title: "Last Minute Deal",
      description: "Last minute deals are available at lowest fare",
      image: "./ServicesCard/image3.png",
    },
    {
      title: "Flexible Rentals",
      description:
        "Cancel or change most bookings for free up to 48 hours before pick-up",
      image: "./ServicesCard/image4.png",
    },
    {
      title: "No hidden fees",
      description: "Know exactly what you’re paying",
      image: "./ServicesCard/image5.png",
    },
    {
      title: "Price Match Guarantee",
      description: "Found the same deal for less? We’ll match the price.",
      image: "./ServicesCard/image6.png",
    },
  ];
  return (
    <div className="">
      <Hero
        title="Save BIG on flight tickets"
        description="Flight n Ticket: Your ticket to seamless travel. Book now for unbeatable
prices and personalized service. Elevate your journey with Flight n Ticket."
        cta="Call Now +1 (877) 418-3652 "
        url="hero/hero1.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40 flex justify-center items-center">
        <div className="grid grid-rows-3 sm:grid-rows-2 grid-cols-2 sm:grid-cols-3  gap-5 mt-[3.125rem]">
          {ServicesCardItems.map((item, index) => (
            <ServicesCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
      </div>
      <div className="mt-[3.125rem] px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40 bg-[#F2F3F6] ">
        <Destination />
      </div>
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40">
        <Faq />
      </div>
    </div>
  );
}

export default home;
