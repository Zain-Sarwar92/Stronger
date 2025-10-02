import React, { useState } from "react";
import ShortsCard from "./ShortsCard";
import CardsVisibility from "../components/CustomHooks.js/CardsVisibility";

const shortsData = [
  {
    title: "Cognitive Behavioral Therapy Basics!",
    src: "https://plus.unsplash.com/premium_photo-1664543649372-6e2ec0e0bfff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2Frb29ufGVufDB8MXwwfHx8MA%3D%3D",
  },

  {
    title: "Cognitive Behavioral Therapy Basics!",
    src: "https://images.unsplash.com/photo-1592288801240-7b18bb06e94f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGxhbmR8ZW58MHwxfDB8fHww",
  },
  {
    title: "The FASTEST Way to Lower STRESS",
    src: "https://plus.unsplash.com/premium_photo-1696703640683-7955e837fb4a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGxhbmR8ZW58MHwxfDB8fHww",
  },
  {
    title: "The FASTEST Way to Lower STRESS",
    src: "https://media.istockphoto.com/id/2162941502/photo/new-life-young-sprout-makes-its-way-through-soil.webp?a=1&b=1&s=612x612&w=0&k=20&c=4rxaXRcMemeKNJCGUEr_97MBejcX7-pir414e7K7DKc=",
  },
  {
    title: "5 Self-Care Tips That Actually Work",
    src: "https://media.istockphoto.com/id/2160078318/photo/close-up-of-a-farmer-planting-a-lettuce-seedling-on-a-community-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=F022UBczsIpDndAciq8BqQejQBUJktj-70ebJpDv2yg=",
  },
  {
    title: "The FASTEST Way to Lower STRESS",
    src: "https://plus.unsplash.com/premium_photo-1675864662977-25121af608fb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGxhbnRzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "5 Self-Care Tips That Actually Work",
    src: "https://images.unsplash.com/photo-1601985705806-5b9a71f6004f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGxhbnRzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "5 Self-Care Tips That Actually Work",
    src: "https://plus.unsplash.com/premium_photo-1669869250186-37a3f06180ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHBsYW50c3xlbnwwfDF8MHx8fDA%3D",
  },
];

const ShortsSection = () => {
  const {
    visibleCards,
    handleNext,
    handlePrev,
    isNextDisabled,
    isPrevDisabled,
  } = CardsVisibility(shortsData);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center space-x-3 mb-4">
        <svg
          width="40"
          height="40"
          viewBox="0 0 50 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 sm:w-12 sm:h-12"
        >
          <g clipPath="url(#clip0_76_106)">
            <path
              d="M25 46.875C19.1984 46.875 13.6344 44.5703 9.53204 40.468C5.42968 36.3656 3.125 30.8016 3.125 25C3.125 19.1984 5.42968 13.6344 9.53204 9.53204C13.6344 5.42968 19.1984 3.125 25 3.125C30.8016 3.125 36.3656 5.42968 40.468 9.53204C44.5703 13.6344 46.875 19.1984 46.875 25C46.875 30.8016 44.5703 36.3656 40.468 40.468C36.3656 44.5703 30.8016 46.875 25 46.875ZM25 50C31.6304 50 37.9893 47.3661 42.6777 42.6777C47.3661 37.9893 50 31.6304 50 25C50 18.3696 47.3661 12.0107 42.6777 7.32233C37.9893 2.63392 31.6304 0 25 0C18.3696 0 12.0107 2.63392 7.32233 7.32233C2.63392 12.0107 0 18.3696 0 25C0 31.6304 2.63392 37.9893 7.32233 42.6777C12.0107 47.3661 18.3696 50 25 50Z"
              fill="#1AB69D"
            />
            <path
              d="M19.5969 15.7969C19.8524 15.6653 20.1394 15.6067 20.4261 15.6277C20.7128 15.6486 20.9881 15.7483 21.2219 15.9156L32.1594 23.7281C32.3619 23.8727 32.527 24.0635 32.6409 24.2847C32.7548 24.506 32.8143 24.7512 32.8143 25C32.8143 25.2488 32.7548 25.4941 32.6409 25.7153C32.527 25.9365 32.3619 26.1274 32.1594 26.2719L21.2219 34.0844C20.9882 34.2516 20.713 34.3512 20.4264 34.3721C20.1399 34.3931 19.8531 34.3346 19.5976 34.2032C19.3421 34.0717 19.1278 33.8723 18.9783 33.627C18.8288 33.3817 18.7498 33.0998 18.75 32.8125V17.1875C18.7497 16.9003 18.8286 16.6185 18.978 16.3732C19.1274 16.1278 19.3415 15.9284 19.5969 15.7969Z"
              fill="#1AB69D"
            />
          </g>
          <defs>
            <clipPath id="clip0_76_106">
              <rect width="50" height="50" fill="white" />
            </clipPath>
          </defs>
        </svg>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          Shorts
        </h2>
      </div>
      <div className="border-t border-dotted border-teal-300 mb-4" />

      <div className="relative">
        <button
          onClick={handlePrev}
          disabled={isPrevDisabled}
          className="absolute  lg:left-[-2%] md:left-[-20px] sm:left-[2px] left-[-16px]  top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full disabled:opacity-50"
        >
          <svg width="24" height="24" viewBox="0 0 50 50" fill="none">
            <path
              d="M17.9166 25L30.4166 12.5L33.3333 15.4167L23.75 25L33.3333 34.5833L30.4166 37.5L17.9166 25Z"
              fill="#666666"
            />
          </svg>
        </button>

        <div className="flex justify-center gap-6 overflow-hidden">
          {visibleCards.map((item, idx) => (
            <ShortsCard key={idx} {...item} />
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={isNextDisabled}
          className="absolute lg:right-[-2%] md:right-[-20px] sm:right-[2px] right-[-16px] top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full disabled:opacity-50"
        >
          <svg width="24" height="24" viewBox="0 0 50 50" fill="none">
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

export default ShortsSection;
