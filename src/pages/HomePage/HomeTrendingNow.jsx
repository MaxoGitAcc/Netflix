import { useState, useEffect } from "react";

import breakingBad from "../../assets/TopMovies/breakingbad.jpg";
import wednesday from "../../assets/TopMovies/wednesdey.jpg";
import dexter from "../../assets/TopMovies/dexter.jpg";
import stranger from "../../assets/TopMovies/stranger.jpg";
import squitgame from "../../assets/TopMovies/squitgame.jpg";
import avangers from "../../assets/TopMovies/avangers.jpg";
import blackwidow from "../../assets/TopMovies/blackwidow.jpg";
import capitanJack from "../../assets/TopMovies/capitan-jack.jpg";
import spiderMan from "../../assets/TopMovies/spider-man.jpg";
import hulk from "../../assets/TopMovies/hulk.jpg";

export function HomeTrendingNow() {
  const movies = [
    breakingBad,
    wednesday,
    stranger,
    squitgame,
    dexter,
    avangers,
    blackwidow,
    capitanJack,
    spiderMan,
    hulk,
  ];

  const [visibleCount, setVisibleCount] = useState(5);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) setVisibleCount(2); // Mobile
      else if (window.innerWidth < 1024) setVisibleCount(3); // Tablet
      else setVisibleCount(5); // Desktop
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? movies.length - visibleCount : prev - 1
    );
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCount >= movies.length ? 0 : prev + 1
    );
  };

  // Slice the array to show only visible movies
  const visibleMovies = movies
    .concat(movies) // duplicate array to handle wrap-around
    .slice(startIndex, startIndex + visibleCount);

  return (
    <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">Trending Now</h2>
      <div className="flex items-center gap-4">
        {/* Left button */}
        <button
          onClick={handlePrev}
          className="p-3 bg-black/50 text-white rounded-full hover:bg-black transition-all text-xl"
        >
          ←
        </button>

        {/* Movies */}
        <div className="flex gap-4 sm:gap-6 overflow-hidden flex-1 justify-center">
          {visibleMovies.map((img, i) => (
            <div
              key={i}
              className="w-40 sm:w-56 md:w-60 h-56 sm:h-72 md:h-80 flex-shrink-0 rounded-md overflow-hidden cursor-pointer"
            >
              <img
                src={img}
                alt="Trending show"
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-105"
              />
            </div>
          ))}
        </div>


        {/* Right button */}
        <button
          onClick={handleNext}
          className="p-3 bg-black/50 text-white rounded-full hover:bg-black transition-all text-xl"
        >
          →
        </button>
      </div>
    </section>
  );
}
