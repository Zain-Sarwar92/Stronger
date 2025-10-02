import { useState, useEffect } from "react";

const useResponsiveCards = (data = []) => {
  const [cardsPerPage, setCardsPerPage] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateCardsPerPage = () => {
      const width = window.innerWidth;
      if (width >= 1024) setCardsPerPage(4);
      else if (width >= 768) setCardsPerPage(2);
      else setCardsPerPage(1);
      setStartIndex(0);
    };

    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  const endIndex = startIndex + cardsPerPage;
  const visibleCards = data.slice(startIndex, endIndex);

  const handleNext = () => {
    if (endIndex < data.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return {
    visibleCards,
    handleNext,
    handlePrev,
    startIndex,
    endIndex,
    cardsPerPage,
    isNextDisabled: endIndex >= data.length,
    isPrevDisabled: startIndex === 0,
  };
};

export default useResponsiveCards;
