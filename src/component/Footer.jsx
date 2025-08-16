import React from "react";
import { Link } from "react-router";

function Footer() {
  const imageClass = "w-[3.5rem] md:w-[3.875rem] ";
  return (
    <div className="bg-[#10365F] text-white ">
      <div className="flex flex-col justify-between pt-[3.125rem] pb-16 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 md:flex-row gap-4">
        <div className="md:w-[25%]">
          <img
            className="w-[50%] md:w-[100%]"
            src="./footer/logo.png"
            alt="logo"
          />
          <p className="text-base mt-9">
            Flight Fare Services: Your ticket to seamless travel. Book now for
            unbeatable prices and personalized service. Elevate your journey
            with flightfareservices.
          </p>

          <div className="grid gap-3 mt-11">
            <h4 className="text-base font-bold">
              Phone No: <span className="font-normal">+1 (877) 418-3652</span>
            </h4>
            <h4 className="text-base font-bold">
              Address:{" "}
              <span className="font-normal">
                2717 Commercial Center Blvd., Suite E200, Katy, Texas, 774 94,
                United States of America
              </span>
            </h4>
            <h4 className="text-base font-bold">
              Email: <span className="font-normal">info@flightnticket.com</span>
            </h4>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="">
            <h3 className="text-xl font-black">Destinations</h3>
            <div className="flex flex-col gap-[1.375rem] items-start mt-[1.625rem]">
              <Link to="/france" className="text-[0.9375rem]">
                France
              </Link>
              <Link to="/canada" className="text-[0.9375rem]">
                Canada
              </Link>
              <Link to="/europe" className="text-[0.9375rem]">
                Europe
              </Link>
              <Link to="/" className="text-[0.9375rem]">
                Mexico
              </Link>
              <Link to="/" className="text-[0.9375rem]">
                Bahamas
              </Link>
              <Link to="/" className="text-[0.9375rem]">
                United Kingdom
              </Link>
            </div>
          </div>
          <div className="">
            <h3 className="text-xl font-black">Quick Links</h3>
            <div className="flex flex-col gap-[1.375rem] items-start mt-[1.625rem]">
              <Link to="/about" className="text-[0.9375rem]">
                About
              </Link>
              <Link to="/contact-us" className="text-[0.9375rem]">
                Contact
              </Link>
              <Link to="/terms-conditions" className="text-[0.9375rem]">
                Term & Conditions
              </Link>
              <Link to="/privacy-policy" className="text-[0.9375rem]">
                Privacy Policy
              </Link>
              <Link to="/refund-policy" className="text-[0.9375rem]">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
        <div className="grid gap-4 items-start md:w-[30%]">
          <h3 className="text-xl font-black">Disclaimer</h3>
          <h4 className="text-base">
            Disclaimer:{" "}
            <span className="font-normal">
              www.flightnticket.com, brand of Flights Expo Inc, is an
              independent Travel service provider that provides affordable
              travel services. We are not associated with Airlines in any way,
              all branding is purely for demonstrative purposes only and does
              not signify any association with any Airlines or organization.
            </span>
          </h4>
          <div className="mt-8 flex items-start flex-row  md:flex-col xl:flex-row">
            <img className={imageClass} src="./footer/image1.png" alt="logo" />
            <img className={imageClass} src="./footer/image6.png" alt="logo" />
            <img className={imageClass} src="./footer/image2.png" alt="logo" />

            <img className={imageClass} src="./footer/image3.png" alt="logo" />
            <img className={imageClass} src="./footer/image4.png" alt="logo" />
            <img className={imageClass} src="./footer/image5.png" alt="logo" />
          </div>
        </div>
      </div>
      <div className="bg-[#353535] text-base font-medium text-center p-2.5">
        flightnticket.com ©2025 All Rights Reserved.
      </div>
    </div>
  );
}

export default Footer;
