import Hero from "./Hero";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { FaMapMarked } from "react-icons/fa";
import { Link } from "react-router";
function ContactUs() {
  return (
    <div className="mb-10">
      <Hero
        title="Contact Us"
        description="Our mission is to inspire a maplifelonglove of learning with a focus on
scholarship. For 23 years of existence,Ed hasmore."
        cta="Learn more "
        url="contactUs/banner.jpg"
      />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40 mt-5 flex gap-4 flex-col md:flex-row">
        <div className="w-full">
          <h4 className="text-[1.375rem] font-semibold">Submit an inquiry</h4>
          <p className="text-lg mt-5 text-medium-gray">
            *You will be contacted within 2 business days
          </p>
          <div className="grid gap-2.5">
            {[{ name: "Name" }, { name: "Email" }].map((item) => (
              <div className="">
                <label
                  className="text-medium-gray text-lg"
                  for="exampleInputEmail1"
                >
                  {item.name}
                </label>
                <input
                  type="email"
                  class="w-full border border-[#69727D] px-2.5 py-3 text-[0.9375rem] rounded-sm"
                  id="exampleInputEmail1"
                  aria-describedby="emailHelp"
                  placeholder={item.name}
                ></input>
              </div>
            ))}
            <div className="">
              <label
                className="text-medium-gray text-lg"
                for="exampleInputEmail1"
              >
                Message
              </label>
              <textarea
                class="w-full border border-[#69727D] px-2.5 py-3 text-[0.9375rem] rounded-sm"
                id="exampleFormControlTextarea1"
                rows="3"
                placeholder="Message"
              ></textarea>
              <button className="bg-[#61CE70] text-white py-3 w-full rounded-sm">
                Send
              </button>
            </div>
          </div>
        </div>
        <div className="">
          <h3 className="text-[1.375rem] font-semibold">Contact Details</h3>
          <div className="mt-5 grid gap-1">
            <div className="text-lg flex items-center gap-3.5">
              <MdEmail className="w-3.5 h-3.5" />
              <p className="text-medium-gray">
                <Link to="mailto:info@flightnflight.com">
                  info@flightnflight.com
                </Link>
              </p>
            </div>
            <div className="text-lg flex items-center gap-3.5">
              <FaPhoneAlt className="w-3.5 h-3.5" />
              <p className="text-medium-gray">
                <Link to="mailto:info@flightnflight.com">
                  +1 (877) 418-3652
                </Link>
              </p>
            </div>
            <div className="text-lg flex items-center gap-3.5">
              <FaMapMarked className="w-7 h-3.5" />
              <p className="text-medium-gray">
                <Link to="mailto:info@flightnflight.com">
                  2717 Commercial Center Blvd., Suite E200, Katy, Texas, 77494,
                  United States of America
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
