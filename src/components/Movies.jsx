import React, { useState } from 'react';
import { movies } from './data';

const Movies = () => {
  const [movieList, setMovieList] = useState(movies);

  const filterByCat = (cat) => {
    setMovieList(movies.filter((data) => data.category === cat));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center pt-24 px-4 sm:px-6 lg:px-8">
      {/* Navbar */}
      <div className="fixed top-0 w-full bg-gray-800 z-50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center p-4 gap-2 sm:gap-0">
          <h3 className="text-xl font-bold">Movi_Zone</h3>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            <button
              onClick={() => setMovieList(movies)}
              className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-700 transition text-sm sm:text-base"
            >
              All
            </button>
            
            <button
              onClick={() => filterByCat('Hinde')}
              className="px-3 py-1 rounded bg-green-600 hover:bg-green-700 transition text-sm sm:text-base"
            >
              Hinde
            </button>
            <button
              onClick={() => filterByCat('English')}
              className="px-3 py-1 rounded bg-green-600 hover:bg-green-700 transition text-sm sm:text-base"
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-6xl mt-8">
        {movieList.map((data) => (
          <div
            key={data.id}
            className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition"
          >
            <img
              src={data.poster_path}
              alt={data.title}
              className="w-full h-64 sm:h-72 md:h-64 lg:h-72 "
            />
            <div className="p-3 sm:p-4 text-center">
              <h4 className="text-base sm:text-lg font-semibold mb-1">{data.title}</h4>
              <p className="text-xs sm:text-sm text-gray-400">{data.release_date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;
