import { Dispatch, SetStateAction } from "react";
import { BreakPoints } from "./generalTypes";

export const updateColCount = (
  setColCount: Dispatch<SetStateAction<number>>,
  breakPoints: BreakPoints
) => {
  const width = window.innerWidth;
  if (width < breakPoints.S) setColCount(1);
  else if (width < breakPoints.M) setColCount(2);
  else if (width < (breakPoints.L ?? Infinity)) setColCount(3);
  else setColCount(4);
};

const scrollPositionHandler = () => {
  if (window.location.pathname === "/") {
    window.sessionStorage.setItem(
      "BloggScrollPosition",
      window.scrollY.toString()
    );
  }
};

export const scrollToPosition = () => {
  const previousScrollPosition = parseInt(
    window.sessionStorage.getItem("BloggScrollPosition") || "0",
    10
  );
  if (previousScrollPosition > 0) {
    window.scrollTo({ top: previousScrollPosition, behavior: "smooth" });
  }
  window.addEventListener("scroll", scrollPositionHandler);
  return () => {
    window.removeEventListener("scroll", scrollPositionHandler);
  };
};
