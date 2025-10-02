import React from "react";

const BreathingCard = ({ image, title, description, duration }) => {
  return (
    <div className="bg-white shadow-sm rounded-md overflow-hidden ">
      <div className="relative flex ">
        <img
          src={image}
          alt={title}
          className="w-full sm:w-[120%] sm:h-80 h-48 object-cover"
        />

        <div className="absolute top-2 left-2 bg-yellow-400 text-white text-xs font-medium px-2 py-0.5 rounded">
          ⏱ {duration}
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center">
            <svg
              width="80"
              height="80"
              viewBox="0 0 80 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M40 73.3334C58.4095 73.3334 73.3334 58.4096 73.3334 40.0001C73.3334 21.5906 58.4095 6.66675 40 6.66675C21.5905 6.66675 6.66669 21.5906 6.66669 40.0001C6.66669 58.4096 21.5905 73.3334 40 73.3334Z"
                stroke="white"
                stroke-width="4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M33.3334 26.6667L53.3334 40.0001L33.3334 53.3334V26.6667Z"
                stroke="white"
                stroke-width="4"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="py-4 flex flex-col items-start justify-center space-x-1">
        <h3 className="font-semibold  px-1 text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
    </div>
  );
};

export default BreathingCard;
