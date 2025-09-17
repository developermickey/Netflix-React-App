import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import MovieHeroSlider from "./components/MovieHeroSlider";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WatchList from "./pages/WatchList";
import Footer from "./components/Footer";

const App = () => {
  const [watchlist, setWatchlist] = useState([]);
  const addToWatchlist = (movie) => {

   // Avoid duplicates
   if (watchlist.find((m) => m.id === movie.id)) return;
    setWatchlist([...watchlist, movie]);
    localStorage.setItem("watchlist", JSON.stringify([...watchlist, movie]));
  }

  // Delete from watchlist
  const removeFromWatchlist = (movieId) => {
    const updatedList = watchlist.filter((movie) => movie.id !== movieId);
    setWatchlist(updatedList);
    localStorage.setItem("watchlist", JSON.stringify(updatedList));
  };

  // Load watchlist from localStorage on mount

  useEffect(() => {
    const storedWatchlist = JSON.parse(localStorage.getItem("watchlist"));
    if (storedWatchlist) {
      setWatchlist(storedWatchlist);
    }
  }, []);




  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home addToWatchlist={addToWatchlist} />} />
          <Route path="/watchlist" element={<WatchList watchlist={watchlist} removeFromWatchlist={removeFromWatchlist} />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
