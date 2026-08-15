import styled, { keyframes } from "styled-components";
import Link from "next/link";
import { ImageHW } from "../generalTypes";
import {
  margin,
  animationTiming,
  boxShadowBigElement,
  masonryBreakPoints,
} from "../styles/globalStyleVariables";
import { urlFor } from "../client";
import { useState } from "react";

const fromGray = keyframes`
    from {opacity: 0}
    to {opacity: 1}
`;

const Border = styled.div<{
  $hasShadow: boolean;
  $removeMargin: boolean;
  $pointer: boolean;
}>`
  background: black;
  padding: 2%;
  padding-bottom: calc(3% - 8px);
  position: relative;
  margin-bottom: ${(props) => (props.$removeMargin ? "0px" : `${margin}rem`)};
  cursor: ${(props) => (props.$pointer ? "pointer" : "auto")};
  box-shadow: ${(props) =>
    props.$hasShadow ? "6px 6px 15px -5px #272727c4" : ""};
  animation-duration: 0.7s;
  animation-name: ${fromGray};
`;

const Overlay = styled.div<{ $active?: boolean }>`
  width: 100%;
  height: 100%;
  z-index: 10;
  position: absolute;
  transform: translate(-2%, -2%);
  display: ${(props) => (props.$active ? "block" : "none")};
  transition-timing-function: ${animationTiming};
  transition-duration: 300ms;
  &:hover {
    background: #000000a9;
  }
`;

const OverlayText = styled.h2`
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: white;
  font-size: large;
  height: 100%;
  width: 100%;
  padding: 1rem;
  margin: 0;
  transition-timing-function: ${animationTiming};
  opacity: 0;
  transition-duration: 1.5s;
  &:hover {
    opacity: 1;
  }
`;

const Dot = styled.div<{ $sold: boolean }>`
  border-radius: 50%;
  background: ${(props) => (props.$sold ? "red" : "transparent")};
  position: absolute;
  bottom: 1rem;
  box-shadow: ${(props) => (props.$sold ? "1px 1px 10px" : "none")};
  right: 1rem;
  height: 0.6rem;
  width: 0.6rem;
  z-index: 20;
`;

const GrayBackground = styled.div`
  position: absolute;
  background: #dbdbdb;
  height: calc(97% - 5px);
  width: 96%;
`;

const Image = styled.img<{ $aspectRatio: number; $fadeIn: boolean }>`
  width: 100%;
  aspect-ratio: ${(props) => props.$aspectRatio};
  position: relative;
  transition-timing-function: ${animationTiming};
  transition-duration: 1s;
  background: lightgray;
  opacity: ${(props) => (props.$fadeIn ? 1 : 0)};
  &:hover {
    transform: scale(1.1);
    box-shadow: ${boxShadowBigElement};
  }
`;

export const Product = ({
  lastElementRef,
  images,
  slug,
  imageHeight,
  imageWidth,
  removeMargin = false,
  hasShadow = true,
  sold,
}: {
  lastElementRef?: (node: HTMLDivElement | null) => void;
  alt: string;
  images: Array<ImageHW>;
  slug: string;
  imageHeight: number;
  imageWidth: number;
  removeMargin?: boolean;
  hasShadow?: boolean;
  sold?: boolean;
}) => {
  const [fadeIn, setFadeIn] = useState(false);
  const firstImage = images[0];

  return (
    <div ref={lastElementRef || null}>
      <Link
        scroll={!sold}
        href={sold ? "#" : `/atelje/${slug}`}
        onClick={(e) => {
          if (sold) e.preventDefault();
        }}
      >
        <Border
          $pointer={!sold}
          $hasShadow={hasShadow}
          $removeMargin={removeMargin}
        >
          <GrayBackground />
          <Dot $sold={Boolean(sold)} />
          <Overlay $active={Boolean(sold)}>
            <OverlayText>Såld</OverlayText>
          </Overlay>
          {firstImage ? (
            <picture>
              <source
                media={`(min-width:${masonryBreakPoints.XL}px)`}
                srcSet={
                  urlFor(firstImage.asset).width(1200).url() || undefined
                }
              />
              <source
                media={`(min-width:${masonryBreakPoints.L}px)`}
                srcSet={urlFor(firstImage.asset).width(500).url() || undefined}
              />
              <source
                media={`(min-width:${masonryBreakPoints.M}px)`}
                srcSet={urlFor(firstImage.asset).width(310).url() || undefined}
              />
              <source
                media={`(min-width:${masonryBreakPoints.S}px)`}
                srcSet={urlFor(firstImage.asset).width(320).url() || undefined}
              />
              <Image
                $fadeIn={fadeIn}
                onLoad={() => setFadeIn(true)}
                $aspectRatio={imageWidth / imageHeight}
                src={urlFor(firstImage.asset).width(500).url() || undefined}
                alt={firstImage.alt || ""}
              />
            </picture>
          ) : null}
        </Border>
      </Link>
    </div>
  );
};

export default Product;
