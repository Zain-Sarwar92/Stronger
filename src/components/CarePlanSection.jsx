import React from "react";
import CareCard from "./CareCard";
import SectionHeader from "./SectionHeader";
import { FaBookOpen, FaComments, FaWind, FaCalendarAlt } from "react-icons/fa";
import ThemeToggle from "./ThemeToogle";

const CarePlanSection = () => {
  const cards = [
    {
      icon: <FaBookOpen className="text-teal-500 text-2xl md:text-3xl" />,
      bgColor: "bg-teal-200",
      title: "Self-Care",
      desc: "Lorem ipsum dolor consec tur elit adicing sed umod tempor.Lorem ipsum dolor consec tur elit adicing sed umod tempor.",
      buttonText: "Start",
      color: "bg-teal-50",
      buttonColor: "bg-teal-500",
    },
    {
      icon: <FaComments className="text-pink-500 text-2xl md:text-3xl" />,
      bgColor: "bg-pink-200",
      title: "Chat with a Coach",
      desc: "Lorem ipsum dolor consec tur elit adicing sed umod tempor.Lorem ipsum dolor consec tur elit adicing sed umod tempor.",
      buttonText: "Chat Now",
      color: "bg-pink-50",
      buttonColor: "bg-pink-500",
    },
    {
      icon: <FaWind className="text-orange-400 text-2xl md:text-3xl" />,
      bgColor: "bg-orange-200",
      title: "Breathing Exercises",
      desc: "Lorem ipsum dolor consec tur elit adicing sed umod tempor.Lorem ipsum dolor consec tur elit adicing sed umod tempor.",
      buttonText: "Take a Breath",
      color: "bg-orange-50",
      buttonColor: "bg-orange-400",
    },
    {
      icon: <FaCalendarAlt className="text-indigo-500 text-2xl md:text-3xl" />,
      bgColor: "bg-indigo-200",
      title: "Book with a Therapist",
      desc: "Lorem ipsum dolor consec tur elit adicing sed umod tempor.Lorem ipsum dolor consec tur elit adicing sed umod tempor.",
      buttonText: "Book Now",
      color: "bg-indigo-50",
      buttonColor: "bg-indigo-500",
    },
  ];

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeader />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <CareCard key={idx} {...card} />
          ))}
        </div>

        <ThemeToggle />
      </div>
    </section>
  );
};

export default CarePlanSection;
