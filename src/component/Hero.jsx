import { FaArrowRight } from "react-icons/fa";
function Hero({ title, description, cta, url }) {
  return (
    <div
      className="md:h-[29.375rem] h-[20rem] sm:h-[25rem] bg-cover bg-top text-white py-2.5 px-10 lg:py-10 lg:px-40 flex"
      style={{ backgroundImage: `url(./${url})` }}
    >
      <div className="flex flex-col items-start gap-6 justify-center">
        <h1 className="text-3xl sm:text-5xl md:text-[5rem] font-bold lg:leading-[6rem]">
          {title}
        </h1>
        <p className="text-sm sm:text-base md:text-lg font-normal">
          {" "}
          {description}
        </p>
        {cta && (
          <button className="py-2 px-5 sm:py-3 sm:px-7 md:py-4 md:px-9 mt-2 sm:mt-4 md:mt-6 text-sm sm:text-base md:text-lg border rounded-full flex items-center gap-1">
            {cta} <FaArrowRight />
          </button>
        )}
      </div>
      <div className="sm:w-[51%]"></div>
    </div>
  );
}

export default Hero;
