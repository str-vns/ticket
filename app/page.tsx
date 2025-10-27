"use client";

import Carousel from "./components/Carousels";
import Cards from "./components/Cards";
import Footer from "./components/Footer";
import Pagination from "./components/Pagination";
import { moviesInfo } from "./data/ticketInfo";
import { useState } from "react";

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPages = 9;
  const totalPages = Math.ceil(moviesInfo.length / itemsPerPages);
  const startIndex = (currentPage - 1) * itemsPerPages;
  const currentMovies = moviesInfo.slice(
    startIndex,
    startIndex + itemsPerPages,
  );

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black ">
      <div className="flex px-10 pt-5">
        <Carousel />
      </div>
      <div className="justify-center text-center mt-5 font-bold text-2xl">
        <h1>🎬 Now Showing</h1>
      </div>
      <div className="flex justify-center mt-5 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-6">
          {currentMovies.map((movie, index) => (
            <Cards
              key={index}
              title={movie.title}
              details={movie.details}
              image={movie.image}
            />
          ))}
        </div>
      </div>
      <div className="flex justify-center mb-5">
        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>

      <Footer />
    </div>
  );
}
