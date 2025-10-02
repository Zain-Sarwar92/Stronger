import React from "react";

const CareCard = ({
  icon,
  title,
  desc,
  buttonText,
  color,
  buttonColor,
  bgColor,
}) => (
  <div
    className={`py-8 px-4 rounded-lg shadow-sm flex flex-col items-center h-96 transition-colors duration-200 ${color} `}
  >
    <div
      className={`w-12 h-12 mb-6 flex items-center justify-center rounded-full ${bgColor} text-2xl`}
    >
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
      {title}
    </h3>
    <p className="text-md text-gray-600 mb-6 text-center">{desc}</p>
    <button
      className={`${buttonColor} text-white px-4 py-2 rounded text-sm font-medium`}
    >
      {buttonText}
    </button>
  </div>
);

export default CareCard;
