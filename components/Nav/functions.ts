import { lineWidth, imageHeight, rem } from "../../styles/globalStyleVariables";
import { optionDivPadding } from "./styleVariables";

export const getOptionsHeight = (optionCount: number): number => {
  return (
    optionCount * (imageHeight * rem + (optionDivPadding * rem * 2 + lineWidth))
  );
};

export const getBottomNavHeight = (): number => imageHeight * rem + rem * 2;
