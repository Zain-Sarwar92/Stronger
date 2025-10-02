import React, { useState } from "react";
import CardsVisibility from "../components/CustomHooks.js/CardsVisibility";
import RelaxationCard from "./RelaxationCard";

const relaxationData = [
  {
    title: "relaxation music #1",
    src: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bXVzaWN8ZW58MHwxfDB8fHww",
  },
  {
    title: "relaxation music #2",
    src: "https://images.unsplash.com/photo-1525362081669-2b476bb628c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bXVzaWN8ZW58MHwxfDB8fHww",
  },
  {
    title: "relaxation music #3",
    src: "https://plus.unsplash.com/premium_photo-1682125765650-8a7baa2d4bf4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bXVzaWN8ZW58MHwxfDB8fHww",
  },
  {
    title: "relaxation music #4",
    src: "https://images.unsplash.com/photo-1541689592655-f5f52825a3b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG11c2ljfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation music #5",
    src: "https://images.unsplash.com/photo-1518893883800-45cd0954574b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG11c2ljfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation music #6",
    src: "https://plus.unsplash.com/premium_photo-1682125502633-bfe1762ce8df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fG11c2ljfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation music #7",
    src: "https://images.unsplash.com/photo-1516916759473-600c07bc12d4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG11c2ljfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation music #3",
    src: "https://plus.unsplash.com/premium_photo-1682125765650-8a7baa2d4bf4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bXVzaWN8ZW58MHwxfDB8fHww",
  },
];

const RelaxationMusicSection = () => {
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  const { visibleCards, handleNext, handlePrev } =
    CardsVisibility(relaxationData);

  const [playingIndex, setPlayingIndex] = useState(null);

  const togglePlay = (index) => {
    setPlayingIndex(playingIndex === index ? null : index);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-4">
          <svg
            width="50"
            height="50"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.75 40.625C18.75 44.0781 15.25 46.875 10.9375 46.875C6.625 46.875 3.125 44.0781 3.125 40.625C3.125 37.1719 6.625 34.375 10.9375 34.375C15.25 34.375 18.75 37.175 18.75 40.625ZM46.875 34.375C46.875 37.8281 43.375 40.625 39.0625 40.625C34.75 40.625 31.25 37.8281 31.25 34.375C31.25 30.9219 34.75 28.125 39.0625 28.125C43.375 28.125 46.875 30.9219 46.875 34.375Z"
              fill="#1AB69D"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M43.75 34.375V6.25H46.875V34.375H43.75ZM18.75 9.375V40.625H15.625V9.375H18.75Z"
              fill="#1AB69D"
            />
            <path
              d="M15.625 9.07816C15.625 8.30346 15.9127 7.55637 16.4324 6.98183C16.9521 6.40729 17.6667 6.04626 18.4375 5.96879L43.4375 3.46879C43.872 3.42512 44.3109 3.47301 44.7258 3.60939C45.1407 3.74577 45.5224 3.9676 45.8463 4.26058C46.1702 4.55355 46.4291 4.91117 46.6063 5.31035C46.7835 5.70953 46.875 6.14143 46.875 6.57816V9.37504L15.625 12.5V9.07816Z"
              fill="#1AB69D"
            />
          </svg>

          <h2 className="text-[45px] font-semibold">Relaxation Music</h2>
        </div>
      </div>

      <div className="border-t border-dotted border-teal-300 mb-6" />

      <div className="relative">
        <button
          onClick={handlePrev}
          className="absolute left-[-35px] top-[40%] z-10 bg-white shadow-md p-2 rounded-full"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M17.9167 25L30.4167 12.5L33.3333 15.4167L23.75 25L33.3333 34.5833L30.4167 37.5L17.9167 25Z"
              fill="#666666"
            />
          </svg>
        </button>

        <div className="flex justify-center items-center  gap-6 overflow-x-auto scroll-smooth px-10 scrollbar-hide md:gap-8">
          {visibleCards.map((item, index) => (
            <RelaxationCard
              key={index}
              {...item}
              isPlaying={playingIndex === index}
              onPlayToggle={() => togglePlay(index)}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="absolute right-[-35px] top-[40%] z-10 bg-white shadow-md p-2 rounded-full"
        >
          <svg
            width="28"
            height="28"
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

export default RelaxationMusicSection;
