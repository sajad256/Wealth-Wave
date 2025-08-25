import React from "react";
import { buttonData } from "./ButtonData";

export default function Button() {
  return (
    <div className="container grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:flex xl:justify-center gap-4 mt-10">
      {buttonData.map((newdata, index) => (
        <button
          key={index}
          className={`${
            index === 0
              ? "p-2 rounded-full text-white bg-black" // ✅ only first button
              : "p-1 rounded-full border border-black  text-black" // ✅ style for others
          }`}
        >
          {newdata.text}
        </button>
      ))}
    </div>
  );
}
