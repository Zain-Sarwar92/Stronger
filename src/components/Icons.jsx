import React from "react";
import { FaHeart, FaUsers } from "react-icons/fa";

const Icons = () => (
  <div className="flex items-center space-x-4 text-gray-700 text-lg">
    <FaHeart className="cursor-pointer hover:text-teal-500 rounded" />
    <FaUsers className="cursor-pointer hover:text-teal-500 rounded" />
  </div>
);

export default Icons;
