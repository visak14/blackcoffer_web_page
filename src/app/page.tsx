import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";

import WhatMakesUsDifferent from "./components/WhatDiff";
import RequestCallBack from "./components/RequestCallback";
import SuccessStories from "./components/SuccessStories";
import Footer from "./components/Footer";
import Servicess from "./components/SecondServices";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Services />
      <Servicess />
      <WhatMakesUsDifferent />
      <SuccessStories />
      <RequestCallBack />
      <Footer />
    </main>
  );
}
