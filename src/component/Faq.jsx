import { MdArrowRight } from "react-icons/md";

function Faq() {
  const faqs = [
    {
      title: "Which airlines are the best for international flights?",
    },
    { title: "Which U.S. airlines fly internationally?" },
    {
      title: "What city has the cheapest international flights from the U.S.?",
    },
    { title: "Which are the cheapest places to fly from the USA?" },
    { title: "Which countries allow US citizens to visit without a visa?" },
  ];
  return (
    <div className="py-[3.125rem]">
      <h3 className="text-3xl font-semibold">Frequently Asked Questions</h3>
      <div className="accordion">
        {faqs.map((item, index) => (
          <div
            key={index}
            className="accordion-item py-3 px-[0.9375rem] border-b border-[#D5D8DC]"
          >
            <h2 className="accordion-header flex items-center">
              <MdArrowRight className="w-5 h-5 " />
              <button>{item.title}</button>
            </h2>
            <div className="hidden">
              <div className="accordion-body"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Faq;
