import React from "react";
import Header from "./components/Header";
import MovieHeroSlider from "./components/MovieHeroSlider";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WatchList from "./pages/WatchList";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/watchlist" element={<WatchList />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
