import React from "react";
import Hero from "./Hero";

function RefundPolicy() {
  const text = [
    {
      text: "ZERO Cancellation service is valid only on selected flights booked on www.flightnticket.com",
    },
    {
      text: "Amount collected for availing cancellation service Fee will be non-refundable.",
    },
    {
      text: "Customer will be eligible for the complete waiver for selected flights only if he cancels the ticket 24 hours prior to departure.",
    },
    {
      text: "In case of cancellation, waiver will not be given & normal cancelation penalties will be charged.",
    },
    {
      text: "In the event of any misuse or abuse of the offer by the customer of travel agent, flightfareservices reserve the rights to deny the offer or cancel the booking. flightfareservices shall not refund the booking amount in such cases.",
    },
    {
      text: "Customers, who are travel agents by occupation, are barred from making bookings for their customers and flightfareservices reserve the rights to deny the offer or cancel the booking. flightfareservices shall not refund the booking amount in such cases.",
    },
    {
      text: "flightfareservices is the sole authority for interpretation of these terms",
    },
  ];
  return (
    <>
      <Hero title="Refund Policy" url="refundPolicy.jpg" />
      <div className="px-8 sm:px-16 md:-px-24 lg:px-32 xl:px-40 mt-7.5 mb-6">
        <div className="ml-10">
          {text.map((item, index) => (
            <li className=" text-lg text-medium-gray" key={index}>
              {item.text}
            </li>
          ))}
        </div>
      </div>
    </>
  );
}

export default RefundPolicy;
