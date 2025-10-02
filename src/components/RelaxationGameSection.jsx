import React, { useState } from "react";
import CardsVisibility from "../components/CustomHooks.js/CardsVisibility";
import GameCard from "./GameCard";

const games = [
  {
    title: "relaxation game #1",
    src: "https://plus.unsplash.com/premium_photo-1719360604085-06a1735d75c1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Z2FtZXN8ZW58MHwxfDB8fHww",
  },
  {
    title: "relaxation game #2",
    src: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2FtZXN8ZW58MHwxfDB8fHww",
  },
  {
    title: "relaxation game #3",
    src: "https://images.unsplash.com/photo-1605296830686-5d00d8d69b96?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdhbWVzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation game #4",
    src: "https://images.unsplash.com/photo-1547638375-ebf04735d792?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdhbWVzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation game #5",
    src: "https://images.unsplash.com/photo-1595744043037-68de3376ed59?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGdhbWVzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation game #6",
    src: "https://images.unsplash.com/photo-1593280359364-5242f1958068?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGdhbWVzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation game #7",
    src: "https://images.unsplash.com/photo-1663787591774-c1829054084c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGdhbWVzfGVufDB8MXwwfHx8MA%3D%3D",
  },
  {
    title: "relaxation game #8",
    src: "https://media.istockphoto.com/id/2175814533/photo/3d-rendering-set-of-games-icon-video-game-and-e-sports-game-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=pfFHH8ZydLKBa9pjoF3yskkG8h6iw43--T_nEv2giko=",
  },
];

const RelaxationGamesSection = () => {
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  const { visibleCards, handleNext, handlePrev } = CardsVisibility(games);

  const [playingIndex, setPlayingIndex] = useState(null);

  const togglePlay = (index) => {
    setPlayingIndex(index === playingIndex ? null : index);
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
            <g opacity="0.4">
              <path
                d="M35.9375 18.8345C35.9375 19.2489 35.7729 19.6463 35.4799 19.9393C35.1868 20.2324 34.7894 20.397 34.375 20.397C33.9606 20.397 33.5632 20.2324 33.2701 19.9393C32.9771 19.6463 32.8125 19.2489 32.8125 18.8345C32.8125 18.4201 32.9771 18.0226 33.2701 17.7296C33.5632 17.4366 33.9606 17.272 34.375 17.272C34.7894 17.272 35.1868 17.4366 35.4799 17.7296C35.7729 18.0226 35.9375 18.4201 35.9375 18.8345ZM31.25 23.522C31.6644 23.522 32.0618 23.3574 32.3549 23.0643C32.6479 22.7713 32.8125 22.3739 32.8125 21.9595C32.8125 21.5451 32.6479 21.1476 32.3549 20.8546C32.0618 20.5616 31.6644 20.397 31.25 20.397C30.8356 20.397 30.4382 20.5616 30.1451 20.8546C29.8521 21.1476 29.6875 21.5451 29.6875 21.9595C29.6875 22.3739 29.8521 22.7713 30.1451 23.0643C30.4382 23.3574 30.8356 23.522 31.25 23.522ZM39.0625 21.9595C39.0625 22.3739 38.8979 22.7713 38.6049 23.0643C38.3118 23.3574 37.9144 23.522 37.5 23.522C37.0856 23.522 36.6882 23.3574 36.3951 23.0643C36.1021 22.7713 35.9375 22.3739 35.9375 21.9595C35.9375 21.5451 36.1021 21.1476 36.3951 20.8546C36.6882 20.5616 37.0856 20.397 37.5 20.397C37.9144 20.397 38.3118 20.5616 38.6049 20.8546C38.8979 21.1476 39.0625 21.5451 39.0625 21.9595ZM34.375 26.647C34.7894 26.647 35.1868 26.4824 35.4799 26.1893C35.7729 25.8963 35.9375 25.4989 35.9375 25.0845C35.9375 24.6701 35.7729 24.2726 35.4799 23.9796C35.1868 23.6866 34.7894 23.522 34.375 23.522C33.9606 23.522 33.5632 23.6866 33.2701 23.9796C32.9771 24.2726 32.8125 24.6701 32.8125 25.0845C32.8125 25.4989 32.9771 25.8963 33.2701 26.1893C33.5632 26.4824 33.9606 26.647 34.375 26.647ZM14.0625 17.272H17.1875V20.397H20.3125V23.522H17.1875V26.647H14.0625V23.522H10.9375V20.397H14.0625V17.272Z"
                fill="#1AB69D"
              />
              <path
                d="M9.53436 10.1875C9.48099 9.98904 9.46727 9.78204 9.494 9.57831C9.52073 9.37458 9.58738 9.17813 9.69014 9.00019C9.7929 8.82225 9.92974 8.66633 10.0928 8.54135C10.2559 8.41637 10.4421 8.32479 10.6406 8.27184L16.6781 6.65309C16.8857 6.59778 17.1024 6.58586 17.3148 6.61807C17.5271 6.65028 17.7306 6.72593 17.9124 6.8403C18.0942 6.95468 18.2505 7.10531 18.3715 7.28279C18.4925 7.46028 18.5756 7.6608 18.6156 7.87184C20.6625 7.62497 22.8344 7.50622 25 7.50622C27.25 7.50622 29.5094 7.63434 31.625 7.89997C31.6615 7.68573 31.7423 7.48146 31.8623 7.30023C31.9822 7.119 32.1387 6.96478 32.3216 6.84743C32.5045 6.73009 32.7099 6.65219 32.9247 6.61873C33.1394 6.58527 33.3588 6.59697 33.5687 6.65309L39.6062 8.27184C39.8366 8.33351 40.0498 8.4471 40.2295 8.6039C40.4092 8.7607 40.5506 8.95655 40.6429 9.17645C40.7352 9.39635 40.776 9.63446 40.762 9.87254C40.7481 10.1106 40.6798 10.3423 40.5625 10.55C41.0021 10.8333 41.3906 11.1427 41.7281 11.4781C43.0031 12.7531 44.1656 14.7593 45.15 17.0156C46.15 19.3062 47.0219 21.9875 47.6656 24.7218C48.3094 27.4562 48.7281 30.2843 48.8031 32.8656C48.8781 35.4156 48.6187 37.8718 47.7781 39.7718C47.3948 40.6249 46.7517 41.3349 45.9408 41.8008C45.1298 42.2665 44.1925 42.4642 43.2625 42.3656C41.275 42.1562 39.7781 41.1343 38.5344 39.95C37.7687 39.225 36.9844 38.3062 36.225 37.425C35.8312 36.9625 35.4437 36.5125 35.075 36.1031C32.8 33.5906 30.0844 31.3312 25 31.3312C19.9156 31.3312 17.2 33.5906 14.925 36.1031C14.5531 36.5125 14.1687 36.9625 13.775 37.425C13.0156 38.3062 12.2312 39.2218 11.4656 39.95C10.2219 41.1375 8.72499 42.1562 6.73749 42.3656C5.80751 42.4642 4.87014 42.2665 4.0592 41.8008C3.24826 41.3349 2.60521 40.6249 2.22186 39.7718C1.37811 37.8718 1.12186 35.4125 1.19374 32.8656C1.26874 30.2843 1.69374 27.4593 2.33436 24.7218C2.97811 21.9875 3.85311 19.3062 4.84999 17.0156C5.83436 14.7593 6.99686 12.7531 8.26874 11.4781C8.67649 11.0765 9.13075 10.7251 9.62186 10.4312L9.53436 10.1875ZM15.8969 11.475C13.1562 12.0531 11.3062 12.8593 10.4812 13.6875C9.61874 14.55 8.64686 16.1343 7.71561 18.2656C6.73143 20.5845 5.94935 22.984 5.37811 25.4375C4.7797 27.903 4.42487 30.4213 4.31874 32.9562C4.24999 35.3156 4.51249 37.2312 5.07811 38.5062C5.19395 38.7546 5.38461 38.9604 5.62335 39.0949C5.86209 39.2294 6.13694 39.2858 6.40936 39.2562C7.43124 39.15 8.31561 38.6343 9.31249 37.6875C9.97499 37.0562 10.5625 36.3656 11.2344 35.5812C11.65 35.0937 12.0969 34.5718 12.6094 34.0062C15.1906 31.1531 18.6812 28.2093 25 28.2093C31.3187 28.2093 34.8094 31.1531 37.3906 34.0062C37.9031 34.5718 38.35 35.0937 38.7656 35.5812C39.4344 36.3656 40.025 37.0562 40.6875 37.6875C41.6812 38.6343 42.5656 39.15 43.5906 39.2593C43.8634 39.2887 44.1385 39.2318 44.3773 39.0967C44.6161 38.9616 44.8065 38.7551 44.9219 38.5062C45.4844 37.2312 45.75 35.3187 45.6812 32.9562C45.5751 30.4213 45.2203 27.903 44.6219 25.4375C44.0506 22.984 43.2686 20.5845 42.2844 18.2656C41.3531 16.1343 40.3781 14.5468 39.5187 13.6875C38.6937 12.8593 36.8437 12.0531 34.1031 11.475C31.4469 10.9156 28.2375 10.6312 25 10.6312C21.7625 10.6312 18.5531 10.9156 15.8969 11.475Z"
                fill="#1AB69D"
              />
            </g>
          </svg>

          <h2 className="text-[45px] font-semibold">Relaxation Games</h2>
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
          {visibleCards.map((game, idx) => (
            <GameCard
              key={idx}
              {...game}
              isPlaying={idx === playingIndex}
              onPlayToggle={() => togglePlay(idx)}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="absolute right-[-35px]  top-[40%] z-10 bg-white shadow-md p-2 rounded-full"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32.0833 25L19.5833 12.5L16.6667 15.4167L26.25 25L16.6667 34.5833L19.5833 37.5L32.0833 25Z"
              fill="#666666"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default RelaxationGamesSection;
