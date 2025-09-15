import React from "react";
import { Link } from "react-router-dom";

const WatchList = () => {
  return (
    <div className="container mx-auto text-gray-900 py-16 px-4 mt-10">
      <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center">
        {/* Heading */}
        <h1 className="text-3xl font-bold tracking-tight mb-6 ">
          🎬 My WatchList
        </h1>
        {/* search Filter */}
        <div className="flex items-center mb-6 space-x-4">
          <input
            type="text"
            placeholder="Search in Watchlist..."
            className="w-1/2 flex-grow p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-600"
          />
          {/* button */}
          <button className="px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition">
            Search
          </button>
        </div>
      </div>
      {/* Empty State 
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
*/}
      {/* Movie List Table */}
      <div className="overflow-x-auto rounded-2xl shadow-lg">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200 text-gray-700 uppercase text-sm">
            <tr>
              <th className="py-3 px-6 text-left">Poster</th>
              <th className="py-3 px-6 text-left">Title</th>
              <th className="py-3 px-6 text-left">Ratings</th>
              <th className="py-3 px-6 text-left">Popularity</th>
              <th className="py-3 px-6 text-left">Year</th>
              <th className="py-3 px-6 text-left">Genre</th>
              <th className="py-3 px-6 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-800">
            {/* Example Row */}
            <tr className="hover:bg-gray-50 transition">
              <td className="py-4 px-6">
                <img
                  src="https://m.media-amazon.com/images/I/51NbVEuw1HL._AC_.jpg"
                  alt="Inception Poster"
                  className="w-16 h-24 object-cover rounded-md shadow"
                />
              </td>
              <td className="py-4 px-6 font-medium">Inception</td>
              <td className="py-4 px-6 font-medium">7.8</td>
              <td className="py-4 px-6 font-medium">141</td>
              <td className="py-4 px-6">2010</td>
              <td className="py-4 px-6">Sci-Fi</td>
              <td className="py-4 px-6 text-center">
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                  View
                </button>
                <button className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                  Remove
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50 transition">
              <td className="py-4 px-6">
                <img
                  src="https://m.media-amazon.com/images/I/51NbVEuw1HL._AC_.jpg"
                  alt="Inception Poster"
                  className="w-16 h-24 object-cover rounded-md shadow"
                />
              </td>
              <td className="py-4 px-6 font-medium">Inception</td>
              <td className="py-4 px-6 font-medium">7.8</td>
              <td className="py-4 px-6 font-medium">141</td>
              <td className="py-4 px-6">2010</td>
              <td className="py-4 px-6">Sci-Fi</td>
              <td className="py-4 px-6 text-center">
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                  View
                </button>
                <button className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                  Remove
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50 transition">
              <td className="py-4 px-6">
                <img
                  src="https://m.media-amazon.com/images/I/51NbVEuw1HL._AC_.jpg"
                  alt="Inception Poster"
                  className="w-16 h-24 object-cover rounded-md shadow"
                />
              </td>
              <td className="py-4 px-6 font-medium">Inception</td>
              <td className="py-4 px-6 font-medium">7.8</td>
              <td className="py-4 px-6 font-medium">141</td>
              <td className="py-4 px-6">2010</td>
              <td className="py-4 px-6">Sci-Fi</td>
              <td className="py-4 px-6 text-center">
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                  View
                </button>
                <button className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                  Remove
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50 transition">
              <td className="py-4 px-6">
                <img
                  src="https://m.media-amazon.com/images/I/51NbVEuw1HL._AC_.jpg"
                  alt="Inception Poster"
                  className="w-16 h-24 object-cover rounded-md shadow"
                />
              </td>
              <td className="py-4 px-6 font-medium">Inception</td>
              <td className="py-4 px-6 font-medium">7.8</td>
              <td className="py-4 px-6 font-medium">141</td>
              <td className="py-4 px-6">2010</td>
              <td className="py-4 px-6">Sci-Fi</td>
              <td className="py-4 px-6 text-center">
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                  View
                </button>
                <button className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                  Remove
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50 transition">
              <td className="py-4 px-6">
                <img
                  src="https://m.media-amazon.com/images/I/51NbVEuw1HL._AC_.jpg"
                  alt="Inception Poster"
                  className="w-16 h-24 object-cover rounded-md shadow"
                />
              </td>
              <td className="py-4 px-6 font-medium">Inception</td>
              <td className="py-4 px-6 font-medium">7.8</td>
              <td className="py-4 px-6 font-medium">141</td>
              <td className="py-4 px-6">2010</td>
              <td className="py-4 px-6">Sci-Fi</td>
              <td className="py-4 px-6 text-center">
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                  View
                </button>
                <button className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                  Remove
                </button>
              </td>
            </tr>
            <tr className="hover:bg-gray-50 transition">
              <td className="py-4 px-6">
                <img
                  src="https://m.media-amazon.com/images/I/51NbVEuw1HL._AC_.jpg"
                  alt="Inception Poster"
                  className="w-16 h-24 object-cover rounded-md shadow"
                />
              </td>
              <td className="py-4 px-6 font-medium">Inception</td>
              <td className="py-4 px-6 font-medium">7.8</td>
              <td className="py-4 px-6 font-medium">141</td>
              <td className="py-4 px-6">2010</td>
              <td className="py-4 px-6">Sci-Fi</td>
              <td className="py-4 px-6 text-center">
                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-600 text-white rounded-lg shadow transition">
                  View
                </button>
                <button className="ml-3 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow transition">
                  Remove
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WatchList;
