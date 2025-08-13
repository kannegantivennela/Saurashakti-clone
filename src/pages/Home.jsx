import React from "react";
import Hero from "../components/home/Hero";
import WhatWeOffer from "../components/home/WhatWeOffer";
import AboutCompany from "../components/home/AboutCompany";
import Clients from "../components/home/Clients";
import Contact from "../components/home/Contact";

const Home = () => {
  return (
    <div className="w-full">
      <Hero />
      <WhatWeOffer/>
      <AboutCompany/>
      <Clients/>
      <Contact/>
    </div>
  );
};

export default Home;
