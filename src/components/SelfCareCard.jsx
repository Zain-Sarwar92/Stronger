import React from "react";

const SelfCareCard = ({ image, time, category, label, title, excerpt }) => (
  <div className="bg-white shadow-sm rounded-lg overflow-hidden border group transition-all duration-300 hover:shadow-lg">
    <div className="relative">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover transform transition-transform duration-300 group-hover:-translate-y-8"
      />
      <div className="absolute top-2 left-2 flex space-x-2 text-xs font-medium">
        <span className="bg-yellow-400 text-white px-2 py-0.5 rounded">
          ⏱ {time}
        </span>
        <span className="bg-teal-500 text-white px-2 py-0.5 rounded">
          {category}
        </span>
      </div>
    </div>
    <div className="p-4 flex flex-col justify-start items-start transition-transform duration-300 group-hover:-translate-y-8">
      <span className="text-pink-500 bg-pink-100 text-xs px-2 py-0.5 rounded mb-2">
        {label}
      </span>
      <h3 className="text-md font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600 mt-1 mb-3">{excerpt}</p>
    </div>

    <div className=" text-start p-4 pt-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-4 group-hover:translate-y-0">
      <button className="bg-pink-500 hover:bg-pink-600 text-white text-sm px-4 py-2 rounded ">
        Learn More →
      </button>
    </div>
  </div>
);

export default SelfCareCard;
