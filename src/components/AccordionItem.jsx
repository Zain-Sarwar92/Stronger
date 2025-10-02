import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const AccordionItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white shadow-md rounded-md mb-3 overflow-hidden transition-all duration-300">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full p-4  text-left"
      >
        <span className="font-medium">{question}</span>
        <FaChevronDown
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && <div className="px-4 pb-4 text-gray-600 text-sm">{answer}</div>}
    </div>
  );
};

export default AccordionItem;
