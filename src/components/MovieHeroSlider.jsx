import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  EffectFade,
  Keyboard,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const movies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    description:
      "The Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
    image:
      "https://image.tmdb.org/t/p/original/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    description:
      "Explorers travel through a wormhole in space to secure humanity's future.",
    image:
      "https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 3,
    title: "The Batman",
    description:
      "Batman uncovers corruption in Gotham while pursuing the Riddler, a serial killer targeting the city's elite.",
    image:
      "https://image.tmdb.org/t/p/original/74xTEgt7R36Fpooo50r9T25onhq.jpg",
  },
];

const MovieHeroSlider = () => {
  return (
    <div className="w-full h-screen relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade, Keyboard]}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        keyboard={{ enabled: true }}
        loop
        effect="fade"
        className="w-full h-full"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div className="relative w-full h-screen overflow-hidden">
              {/* Background with Ken Burns zoom effect */}
              <img
                src={movie.image}
                alt={movie.title}
                className="w-full h-full object-cover transform scale-105 animate-kenburns"
              />

              {/* Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-28 left-10 max-w-2xl animate-fadeUp">
                <div className="backdrop-blur-md bg-gradient-to-r from-black/70 via-black/50 to-transparent rounded-2xl p-6 shadow-lg">
                  <h2 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
                    {movie.title}
                  </h2>
                  <p className="mt-4 text-base md:text-lg text-gray-200 leading-relaxed">
                    {movie.description}
                  </p>
                  <div className="mt-6 flex gap-4">
                    <button className="flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-xl font-semibold shadow-md transition-transform transform hover:scale-105">
                      ▶ Play
                    </button>
                    <button className="flex items-center gap-2 px-6 py-3 border border-gray-400 hover:border-white rounded-xl font-semibold bg-white/10 hover:bg-white/20 text-white transition">
                      ＋ My List
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Arrows */}
      <button className="custom-prev absolute left-6 top-1/2 -translate-y-1/2 z-10 bg-black/40 backdrop-blur-md hover:bg-black/70 text-white p-4 rounded-full shadow-lg transition transform hover:scale-110">
        ❮
      </button>
      <button className="custom-next absolute right-6 top-1/2 -translate-y-1/2 z-10 bg-black/40 backdrop-blur-md hover:bg-black/70 text-white p-4 rounded-full shadow-lg transition transform hover:scale-110">
        ❯
      </button>

      {/* Extra Animations */}
      <style>
        {`
          @keyframes kenburns {
            0% { transform: scale(1.05); }
            100% { transform: scale(1.15); }
          }
          .animate-kenburns {
            animation: kenburns 20s ease-in-out infinite alternate;
          }
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeUp {
            animation: fadeUp 1.2s ease-out both;
          }
        `}
      </style>
    </div>
  );
};

export default MovieHeroSlider;
