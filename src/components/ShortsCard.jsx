import React from "react";

const ShortsCard = ({ title, src }) => {
  return (
    <div
      className={`
        h-[350px] sm:h-[400px] md:h-[450px]
        w-[300px] sm:w-[500px] md:w-[320px] lg:w-full
       
      `}
    >
      <div className="w-full h-full rounded-lg mb-2">
        <img
          className="w-full h-[90%] object-cover rounded-lg"
          src={src}
          alt={title}
        />
        <p className=" pt-2 text-sm font-semibold text-black ">{title}</p>
      </div>
    </div>
  );
};

export default ShortsCard;
