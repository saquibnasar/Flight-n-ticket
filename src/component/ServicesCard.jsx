function ServicesCard({ image, title, description }) {
  return (
    <div className="flex flex-col px-5 py-6 shadow-[-5px_8px_16px_0px_#00000026] rounded-lg justify-center items-center gap-4">
      <img className="w-[4.25rem]" src={image} alt="" />
      <div className="">
        <h3 className="text-xl text-deep-navy font-medium">{title}</h3>
        <p className="text-medium-gray text-base">{description}</p>
      </div>
    </div>
  );
}

export default ServicesCard;
