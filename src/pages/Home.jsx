import React from "react";
import MovieHeroSlider from "../components/MovieHeroSlider";
import TrendingMovies from "../components/TrendingMovies";

const Home = ({addToWatchlist}) => {
  return (
    <>
      <MovieHeroSlider />
      <TrendingMovies addToWatchlist={addToWatchlist} />
    </>
  );
};

export default Home;
