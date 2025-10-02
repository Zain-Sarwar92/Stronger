import React from "react";
import SectionHeaderWithLink from "./SectionHeaderWithLink";
import SelfCareCard from "./SelfCareCard";

const ResumeSection = () => {
  const cards = [
    {
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      time: "5 min",
      category: "Anxiety",
      label: "Definition: What is Anxiety?",
      title: "What is anxiety?",
      excerpt: "screen except",
    },
    {
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      time: "50 min",
      category: "Stress",
      label: "Definition: What is Anxiety?",
      title: "Recognize anxiety",
      excerpt: "screen except",
    },
    {
      image:
        "https://images.unsplash.com/photo-1710425469131-a4d2777113c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5hdHVyZWwlMjBtb3VudGFpbnxlbnwwfHwwfHx8MA%3D%3D",
      time: "50 min",
      category: "Work-Life Balance",
      label: "Definition: What is Anxiety?",
      title: "Physical Symptoms Of Anxiety",
      excerpt: "dsdsadas",
    },
  ];

  return (
    <section className="px-2 sm:px-4 py-6 sm:py-10 max-w-full sm:max-w-6xl mx-auto">
      <SectionHeaderWithLink
        title="Resume Self-Care"
        linkText="Explore All >"
        linkUrl="#"
      />

      <div className="border-t border-dotted border-teal-300 mb-4" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {cards.map((card, idx) => (
          <SelfCareCard key={idx} {...card} />
        ))}
      </div>
    </section>
  );
};

export default ResumeSection;
