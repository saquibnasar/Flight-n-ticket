import Hero from "./component/Hero";
import { MdComputer } from "react-icons/md";
import { RiTodoLine } from "react-icons/ri";
import { RiMoneyDollarCircleFill } from "react-icons/ri";
import { CiSettings } from "react-icons/ci";
import { Ri24HoursFill } from "react-icons/ri";

function About() {
  const whyBookWithUs = [
    {
      icon: <MdComputer className="w-9 h-9" />,
      title: "24/7 SUPPORT",
    },
    {
      icon: <RiTodoLine className="w-9 h-9" />,
      title: "COMPARE & PLAN",
    },
    {
      icon: <RiMoneyDollarCircleFill className="w-9 h-9" />,
      title: "BUDGET SELECTION",
    },
    {
      icon: <CiSettings className="w-9 h-9" />,
      title: "SECURE BOOKING",
    },
    {
      icon: <Ri24HoursFill className="w-9 h-9" />,
      title: "24/7 SUPPORT COMPARE & PLAN BUDGET SELECTION SECURE BOOKING",
    },
  ];
  return (
    <div className="">
      <Hero
        title="About US"
        description="Flight Fare Services: Your ticket to seamless travel. Book now for unbeatable
prices and personalized service. Elevate your journey with flight fare
services."
        cta="Learn more "
        url="about/banner.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40 mb-5">
        <div className="flex mt-5 items-start gap-5 flex-col md:flex-row">
          <img
            className="sm:w-[50%] md:w-[30%] "
            src="./about/image.jpg"
            alt="image1"
          />
          <div className="grid gap-5">
            <p className="text-base ">
              At Flight n Ticket, we are devoted to being your trusted provider
              for all of your vacation requirements, offering comprehensive and
              inclusive services that span from meticulously crafted tour
              packages and exquisite hotel accommodations to seamless flight
              ticket reservations, thrilling excursions, and hassle-free car
              rentals. With our extensive experience in the travel industry, we
              have proudly established ourselves as one of the premier vacation
              companies in the United States, renowned for our exceptional
              services.
            </p>
            <p>
              Our area of expertise lies in curating and organizing Non-stop
              Exclusive Vacation Flights to highly coveted destinations across
              North America, South America, Central America, Mexico, the
              enchanting Hawaiian Islands, and the captivating Caribbean.
            </p>
            <p>
              Our unwavering commitment revolves around delivering the highest
              level of personalized service, placing utmost emphasis on ensuring
              the complete satisfaction of our esteemed customers. Our mission
              centers around providing unparalleled value and creating an
              opulent and awe-inspiring experience for our valued clientele, all
              while offering our best price guarantee. Our team of seasoned
              vacation specialists is readily available to cater to every facet
              of your vacation planning, leaving no stone unturned to ensure
              that your getaway surpasses all expectations and becomes a truly
              extraordinary affair.
            </p>
          </div>
        </div>
        <div className="mt-[2.375rem]">
          <h3 className="text-[2rem] font-semibold">Why Book with US</h3>

          <div className="grid grid-rows-3 grid-cols-2 md:grid-rows-2 md:grid-cols-3 gap-5 mt-[3.125rem]">
            {whyBookWithUs.map((item, index) => (
              <div
                key={index}
                className="flex flex-col justify-center items-center gap-4 border rounded-md border-[#848484]"
              >
                {item.icon}
                <h3 className="text-lg text-center">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
