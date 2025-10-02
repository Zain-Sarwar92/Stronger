import React, { useState } from "react";
import CardsVisibility from "../components/CustomHooks.js/CardsVisibility";
import PodcastCard from "./PodcastCard";

const podcastData = [
  {
    title: "Daily habits for mental health",
    src: "https:images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9kY2FzdHxlbnwwfDF8MHx8fDA%3D",
  },
  {
    title: "Cognitive Behavioral Therapy Basics!",
    src: "https://images.unsplash.com/photo-1615458318132-1f151a3d18f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cG9kY2FzdHxlbnwwfDF8MHx8fDA%3D",
  },
  {
    title: "How to improve your mental health 🧠✨",
    src: "https://plus.unsplash.com/premium_photo-1679079456115-2354ce1d5277?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cG9kY2FzdHxlbnwwfDF8MHx8fDA%3D",
  },
  {
    title: "The FASTEST Way to Lower STRESS",
    src: "https://images.unsplash.com/photo-1580280785800-23d12b76445e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBvZGNhc3R8ZW58MHwxfDB8fHww",
  },
  {
    title: "5 Ways to Protect Your Mind",
    src: "https://images.unsplash.com/photo-1601856254555-a9c0ebef8af3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBvZGNhc3R8ZW58MHwxfDB8fHww",
  },
  {
    title: "Cognitive Behavioral Therapy Basics!",
    src: "https://plus.unsplash.com/premium_photo-1679079456784-54204468783f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHBvZGNhc3R8ZW58MHwxfDB8fHww",
  },
  {
    title: "How to improve your mental health 🧠✨",
    src: "https://images.unsplash.com/photo-1601856254555-a9c0ebef8af3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBvZGNhc3R8ZW58MHwxfDB8fHww",
  },
  {
    title: "5 Ways to Protect Your Mind",
    src: "https://images.unsplash.com/photo-1601856254555-a9c0ebef8af3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBvZGNhc3R8ZW58MHwxfDB8fHww",
  },
];

const PodcastsSection = () => {
  const { visibleCards, handleNext, handlePrev } = CardsVisibility(podcastData);

  const [playingIndex, setPlayingIndex] = useState(null);

  const togglePlay = (index) => {
    setPlayingIndex(index === playingIndex ? null : index);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.9375 20.3125C11.3519 20.3125 11.7493 20.4771 12.0424 20.7701C12.3354 21.0632 12.5 21.4606 12.5 21.875V25C12.5 28.3152 13.817 31.4946 16.1612 33.8388C18.5054 36.183 21.6848 37.5 25 37.5C28.3152 37.5 31.4946 36.183 33.8388 33.8388C36.183 31.4946 37.5 28.3152 37.5 25V21.875C37.5 21.4606 37.6646 21.0632 37.9576 20.7701C38.2507 20.4771 38.6481 20.3125 39.0625 20.3125C39.4769 20.3125 39.8743 20.4771 40.1674 20.7701C40.4604 21.0632 40.625 21.4606 40.625 21.875V25C40.625 28.8735 39.1863 32.609 36.5879 35.4817C33.9895 38.3544 30.4166 40.1595 26.5625 40.5469V46.875H35.9375C36.3519 46.875 36.7493 47.0396 37.0424 47.3326C37.3354 47.6257 37.5 48.0231 37.5 48.4375C37.5 48.8519 37.3354 49.2493 37.0424 49.5424C36.7493 49.8354 36.3519 50 35.9375 50H14.0625C13.6481 50 13.2507 49.8354 12.9576 49.5424C12.6646 49.2493 12.5 48.8519 12.5 48.4375C12.5 48.0231 12.6646 47.6257 12.9576 47.3326C13.2507 47.0396 13.6481 46.875 14.0625 46.875H23.4375V40.5469C19.5834 40.1595 16.0105 38.3544 13.4121 35.4817C10.8137 32.609 9.37495 28.8735 9.375 25V21.875C9.375 21.4606 9.53962 21.0632 9.83265 20.7701C10.1257 20.4771 10.5231 20.3125 10.9375 20.3125Z"
              fill="#1AB69D"
            />
            <path
              d="M31.25 25C31.25 26.6576 30.5915 28.2473 29.4194 29.4194C28.2473 30.5915 26.6576 31.25 25 31.25C23.3424 31.25 21.7527 30.5915 20.5806 29.4194C19.4085 28.2473 18.75 26.6576 18.75 25V9.375C18.75 7.7174 19.4085 6.12769 20.5806 4.95558C21.7527 3.78348 23.3424 3.125 25 3.125C26.6576 3.125 28.2473 3.78348 29.4194 4.95558C30.5915 6.12769 31.25 7.7174 31.25 9.375V25ZM25 0C22.5136 0 20.129 0.98772 18.3709 2.74587C16.6127 4.50403 15.625 6.8886 15.625 9.375V25C15.625 27.4864 16.6127 29.871 18.3709 31.6291C20.129 33.3873 22.5136 34.375 25 34.375C27.4864 34.375 29.871 33.3873 31.6291 31.6291C33.3873 29.871 34.375 27.4864 34.375 25V9.375C34.375 6.8886 33.3873 4.50403 31.6291 2.74587C29.871 0.98772 27.4864 0 25 0Z"
              fill="#1AB69D"
            />
          </svg>

          <h2 className="text-[45px] font-semibold">Podcasts</h2>
        </div>
      </div>
      <div className="border-t border-dotted border-teal-300 mb-6" />

      <div className="relative">
        <button
          onClick={handlePrev}
          className="absolute lg:left-[-6px]  md:left-[2px] sm:left-[48px] left-[-15px] top-[40%] z-10 bg-white shadow-md p-2 rounded-full"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.9166 25L30.4166 12.5L33.3333 15.4167L23.75 25L33.3333 34.5833L30.4166 37.5L17.9166 25Z"
              fill="#666666"
            />
          </svg>
        </button>

        <div className="flex justify-center items-center  gap-6 overflow-x-auto scroll-smooth px-10 scrollbar-hide md:gap-8">
          {visibleCards.map((item, idx) => (
            <PodcastCard
              key={idx}
              {...item}
              isPlaying={idx === playingIndex}
              onPlayToggle={() => togglePlay(idx)}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="absolute lg:right-[-6px] md:right-[2px] sm:right-[48px] right-[-17px] top-[40%] z-10 bg-white shadow-md p-2 rounded-full"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32.0833 25L19.5833 37.5L16.6666 34.5833L26.25 25L16.6666 15.4167L19.5833 12.5L32.0833 25Z"
              fill="#666666"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default PodcastsSection;
