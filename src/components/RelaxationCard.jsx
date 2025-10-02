import React from "react";

const RelaxationCard = ({ title, src, isPlaying, onPlayToggle }) => {
  return (
    <div className="flex flex-col items-center  mx-4">
      <div className="relative flex items-center justify-center w-[250px] h-[250px] lg:w-52 lg:h-52 md:w-[450px] md:h-[450px] sm:w-[350px] sm:h-[350px]  mb-2 overflow-hidden">
        <img className="w-full h-full object-cover" src={src} alt="" />

        <div className="absolute top-2 left-2 bg-yellow-400 text-white text-xs font-semibold px-2 py-0.5 rounded">
          ⏱ 5 min
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <button
            className="w-20 h-20  rounded-full flex items-center justify-center"
            onClick={onPlayToggle}
          >
            {isPlaying ? (
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M33.3334 50.0001V30.0001M46.6667 50.0001V30.0001M73.3334 40.0001C73.3334 58.4096 58.4095 73.3334 40 73.3334C21.5905 73.3334 6.66669 58.4096 6.66669 40.0001C6.66669 21.5906 21.5905 6.66675 40 6.66675C58.4095 6.66675 73.3334 21.5906 73.3334 40.0001Z"
                  stroke="white"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            ) : (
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
            )}
          </button>
        </div>
      </div>

      <p className="text-sm font-medium text-center mt-2">{title}</p>
    </div>
  );
};

export default RelaxationCard;
