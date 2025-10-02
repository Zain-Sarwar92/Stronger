import React, { useEffect, useState } from "react";
import AccordionItem from "./AccordionItem";
import useMouseAnimation from "./CustomHooks.js/useMouseAnimation";

const FaqSection = () => {
  const offset = useMouseAnimation();

  const faqs = [
    { question: "question one sdfs", answer: "Answer to question one..." },
    { question: "question two sfdsd", answer: "Answer to question two..." },
    { question: "question three", answer: "Answer to question three..." },
  ];

  return (
    <section className="relative max-w-7xl mx-auto px-4 py-20 flex flex-col lg:flex-row items-center gap-10 overflow-hidden">
      {/* Left Image Grid */}
      <div className="grid grid-cols-2 gap-4 relative z-10 p-2 sm:p-4 lg:p-6 xl:p-8 w-full max-w-md">
        {/* --- Shape 02: Moves WITH cursor --- */}
        <div
          className="absolute -top-10 left-1/2 transform -translate-x-1/2 z-20 transition-all duration-200 ease-out"
          style={{
            transform: `translate(calc(-50% + ${offset.x}px), ${offset.y}px)`,
          }}
        >
          <img
            src="https://development.strongerr.health/images/faq/shape-02.png"
            alt="decorative shape"
            className="w-24 h-auto md:w-32"
          />
        </div>

        {/* Image 1 */}
        <div className="aspect-[4/3]">
          <img
            src="https://plus.unsplash.com/premium_vector-1711987848637-85c1dfa3f85a?w=352&dpr=2&h=367&auto=format&fit=crop&q=60&ixlib=rb-4.1.0"
            className="w-full h-full object-cover rounded-tl-[9999px] rounded-bl-[9999px] rounded-tr-[9880px] rounded-br-[32px]"
            alt="img1"
          />
        </div>

        {/* Image 2 + Shape 03 */}
        <div className="aspect-[4/3] relative">
          {/* --- Shape 03: */}
          <div
            className="absolute top-[-12px] right-[-80px] lg:right-[-130px] z-0 size-28 lg:size-44  transition-all duration-200 ease-out"
            style={{
              transform: `translate(calc(-60% - ${offset.x}px), -${offset.y}px)`,
            }}
          >
            <img
              src="https://development.strongerr.health/images/faq/shape-03.png"
              alt="shape bg"
              className="w-full h-full object-contain opacity-70"
            />
          </div>

          <img
            src="https://plus.unsplash.com/premium_vector-1711987873007-a2697a515df8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHZlY3RvcnxlbnwwfDF8MHx8fDA%3D"
            className="w-full h-full mt-10 object-cover z-10 relative rounded-tl-[4444px] rounded-bl-[32px] rounded-tr-[5555px] rounded-br-[5555px]"
            alt="img2"
          />
        </div>

        {/* Image 3 + Shape 04 */}
        <div className="aspect-[4/3] relative">
          <img
            src="https://plus.unsplash.com/premium_vector-1737467276537-9a23a4c41cfd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8M0R8ZW58MHwxfDB8fHww"
            className="w-full h-full -mt-6 object-cover rounded-tl-[5555px] rounded-bl-[5555px] rounded-tr-[32px] rounded-br-[4444px]"
            alt="img3"
          />

          {/* --- Shape 04: Moves WITH cursor --- */}
          <div
            className="absolute -bottom-[20px] left-[0px]  lg:size-38 size-24 transform z-0 transition-all duration-200 ease-out"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
            }}
          >
            <img
              src="https://development.strongerr.health/images/faq/shape-04.png"
              alt=""
            />
          </div>
        </div>

        {/* Image 4 */}
        <div className="aspect-[4/3]">
          <img
            src="https://images.unsplash.com/photo-1586810724476-c294fb7ac01b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aW1hZ2VzfGVufDB8MXwwfHx8MA%3D%3D"
            className="w-full h-full object-cover rounded-tl-[32px] rounded-bl-[9999px] rounded-tr-[9999px] rounded-br-[9080px]"
            alt="img4"
          />
        </div>
      </div>

      {/* Right Text + FAQ */}
      <div className="flex-1 z-10 w-full lg:w-auto">
        <p className="text-sm tracking-wide uppercase text-gray-500 mb-2 text-start">
          FAQ’s
        </p>
        <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-start">
          All You Need to Know to <br />
          Get Your <span className="text-pink-500">Mental Health</span>
          <br />
          Empowered
        </h2>

        <div className="w-full max-w-xl">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
