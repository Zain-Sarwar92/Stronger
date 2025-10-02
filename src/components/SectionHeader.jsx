import React from "react";

const SectionHeader = () => (
  <div className="text-center mb-10">
    <p className="text-sm font-medium text-pink-500 uppercase">My Care Plan</p>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
      Your <span className="text-teal-500">Next Steps</span> to Empower Your
      Mental Health.
    </h2>
    <div className="w-40 h-6 m-2 flex justify-center mx-auto">
      <svg
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        className="w-full h-full text-teal-500"
      >
        <path
          d="M5 15 Q100 -5 195 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
    <p className="mt-2 text-gray-500">
      We Setup For You A Care Plan That Will Empower Your Mental Health
    </p>
  </div>
);

export default SectionHeader;
