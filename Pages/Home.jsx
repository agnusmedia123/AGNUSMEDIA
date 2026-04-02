import React, { memo } from "react";
import Hero from "../Components/newHome/Hero";
import Process from "../Components/newHome/Process";
import ClientShowcase from "../Components/newHome/ClientShowcase";
import Stats from "../Components/newHome/Stats";
import Portfolio from "../Components/newHome/Portfolio";
import Offers from "../Components/newHome/Offers";
import Testimonials from "../Components/newHome/Testimonials";
import Contact from "../Components/newHome/Contact";

const Home = memo(() => {
  return (
    <div>
      <Hero />
      <Process />
      <ClientShowcase />
      <Stats />
      <Portfolio />
      <Offers />
      <Testimonials />
      <Contact />
    </div>
  );
});

Home.displayName = 'Home';

export default Home;