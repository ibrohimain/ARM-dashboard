import React from "react";
import Home_vide from "../../componets/home_componet/Home_vide";
import Home_info from "../../componets/home_componet/Home_info";
import Home_direction from "../../componets/home_componet/Home_direction";
import InfiniteCarousel from "../../componets/home_componet/InfiniteCarousel";

const Home = () => {
  return (
    <div>
      <Home_vide />
      <Home_info />
      <Home_direction />
      <InfiniteCarousel />
    </div>
  );
};

export default Home;
