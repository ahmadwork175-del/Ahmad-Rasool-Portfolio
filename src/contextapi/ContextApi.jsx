import React, { Children, createContext, useRef, useState } from "react";
import { reviews } from "../components/TestimonialSestion";

export const Context = createContext();
export const ContextApi = ({ children }) => {
  const sliderref = useRef();
  const sliderItems = useRef([]);
  const [index, setIndex] = useState(0);

  const moveNext = () => {
    const slider = sliderref.current;

    if (window.innerWidth >= 768) {
      slider.scrollBy({
        left: 400,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: sliderItems.current.offsetWidth ,
        behavior: "smooth",
      });
    }
  };
  const movePrev = () => {
    const slider = sliderref.current;

    if (window.innerWidth >= 768) {
      slider.scrollBy({
        left: -400,
        behavior: "smooth",
      });
    } else {
      slider.scrollBy({
        left: -sliderItems.current.offsetWidth - 8,
        behavior: "smooth",
      });
    }
  };
  return (
    <Context.Provider
      value={{
        sliderref,
        moveNext,
        movePrev,
        sliderItems,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export default ContextApi;
