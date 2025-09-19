import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { genres } from "../utils/genres";
import { FaLongArrowAltUp } from "react-icons/fa";
import { FaLongArrowAltDown } from "react-icons/fa";




const WatchList = ({ watchlist, removeFromWatchlist, setWatchlist }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [genreList, setGenreList] = useState([]);
  const [curGenre, setCurGenre] = useState("All Genre");

  // sorting watchlist by ratings in descending order using function

  function descending(watchlist) {
    const sorted = watchlist.sort((a, b) => b.vote_average - a.vote_average);
    setWatchlist([...sorted]);
  }

  function ascending(watchlist) {
    const sorted = watchlist.sort((a, b) => a.vote_average - b.vote_average);
    setWatchlist([...sorted]);
  }


  // popularity sorting function
  function popDescending(watchlist) {
    const sorted = watchlist.sort((a, b) => b.popularity - a.popularity);
    setWatchlist([...sorted]);
  }

  useEffect(() => {
    let temp = watchlist.map((movie) => {
      return genres[movie.genre_ids[0]];
    });

    const uniqueGenres = new Set(temp);

    const genre = ["All Genre", ...uniqueGenres];

    setGenreList(genre)

  }, [watchlist]);

  function handleFilter(genre) {
    console.log(genre);

    setCurGenre(genre);
  }

  return (
    <div className="container mx-auto text-gray-900 py-16 px-4 mt-10">
      <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight mb-6 ">
          🎬 My WatchList
        </h1>
        <div className="flex items-center  justify-start gap-2">
          {
            genreList.map((item) => (
              <div onClick={() => handleFilter(item)} className={curGenre === item ? "bg-zinc-800 text-white px-3 py-1 rounded-md cursor-pointer" : "bg-zinc-200 text-black px-3 py-1 rounded-md cursor-pointer"}>{item}</div>
            ))
          }
        </div>
        {/* search Filter */}
        <div className="flex items-center mb-6 space-x-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search in Watchlist..."
            className="w-1/2 flex-grow p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
        </div>
      </div>
      {/* Empty State */}
      {watchlist.length === 0 && (
        <div className="bg-gray-100 p-6 rounded-2xl shadow-md mb-8 text-center">
          <p className="text-gray-600 text-lg">
            Your watchlist is currently empty. Start adding movies to your list!
          </p>
          <Link
            to="/"
            className="inline-block mt-4 px-5 py-2 bg-red-600 hover:bg-red-700 
          text-white font-medium rounded-xl shadow transition"
          >
            Browse Movies
          </Link>
        </div>
      )}
      {/* Movie List Table */}
      <div className="overflow-x-auto rounded-2xl shadow-lg">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
            <tr>
              <th className="py-3 px-6 text-left">Poster</th>
              <th className="py-3 px-6 text-left">Title</th>
              <th className="py-3 px-6 text-left flex items-center gap-1">
                <span ><FaLongArrowAltUp onClick={() => ascending(watchlist)} /></span>
                Ratings
                <span><FaLongArrowAltDown onClick={() => descending(watchlist)} /></span> </th>
              <th onClick={() => popDescending(watchlist)} className="py-3 px-6 text-left">Popularity</th>
              <th className="py-3 px-6 text-left">Year</th>
              <th className="py-3 px-6 text-left">Genre</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            {/* Example Row */}
            {watchlist.filter((movie) => {
              if (curGenre === "All Genre") {
                return true;
              } else {
                return genres[movie.genre_ids[0]] === curGenre;
              }
            }).filter((movie) =>
              movie.title.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((movie) => {
                return (
                  <tr key={movie.id} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-6">
                      <img
                        src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`}
                        alt={movie.title}
                        className="w-16 h-24 object-cover rounded-md shadow"
                      />
                    </td>
                    <td className="py-4 px-6 font-medium">{movie.title}</td>
                    <td className="py-4 px-6 font-medium">{movie.vote_average}</td>
                    <td className="py-4 px-6 font-medium">{movie.popularity}</td>
                    <td className="py-4 px-6">{new Date(movie.release_date).getFullYear()}</td>
                    <td className="py-4 px-6">{genres[movie.genre_ids[0]]}</td>
                    <td className="py-4 px-6 text-center">
                      <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                        View
                      </button>
                      <button onClick={() => removeFromWatchlist(movie.id)} className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                        Remove
                      </button>
                    </td>
                  </tr>
                )
              })}


          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WatchList;
