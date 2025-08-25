import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import FirstSection from "./Components/First Section/FirstSection";
import Cards from "./Components/Cards/Cards";
import Button from "./Components/Button/Button";
import SecondCards from "./Components/Second Cards/secondCards";

export default function App() {
  return (
    <>
      <Navbar />
      <FirstSection />
      <Cards />
      <Button />
      <SecondCards />
    </>
  );
}
