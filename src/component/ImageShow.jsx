function ImageShow({ image, gap, hearderImage }) {
  return (
    <div>
      <img
        src={hearderImage}
        alt="image"
        className="w-full h-[15rem] md:h-[24.375rem] object-cover"
      />

      <div className={`flex mt-5 ${gap}`}>
        {image.map((item, index) => (
          <img
            key={index}
            src={item.image}
            alt="image"
            className="w-full h-full object-cover"
            style={{ width: item.width }}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageShow;
