// hooks/useMouseParallax.js
import { useEffect, useState } from "react";

const useMouseParallax = (scale = 40) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX - innerWidth / 2) / scale;
      const y = (e.clientY - innerHeight / 2) / scale;
      setOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [scale]);

  return offset;
};

export default useMouseParallax;
