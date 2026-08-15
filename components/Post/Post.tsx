import {
  Header,
  DateText,
  CardBackground,
  Excerpt,
  HorisontalFlexDiv,
} from "./elements";
import Link from "next/link";
import styled from "styled-components";
import { BreakPoints } from "../../generalTypes";
import {
  animationTiming,
  boxShadowBigElement,
} from "../../styles/globalStyleVariables";
import { urlFor } from "../../client";
import { ForwardedRef, useSyncExternalStore } from "react";

const Image = styled.img<{ $aspectRatio: number }>`
  width: 100%;
  aspect-ratio: ${(props) => props.$aspectRatio};
  position: relative;
  transition-timing-function: ${animationTiming};
  transition-duration: 1s;
  &:hover {
    transform: scale(1.04);
    box-shadow: ${boxShadowBigElement};
  }
`;

const formatAbsoluteDate = (date: string): string => {
  const parsed = new Date(date);
  const day = parsed.getUTCDate();
  const month = parsed.getUTCMonth() + 1;
  const year = parsed.getUTCFullYear();
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const formatRelativeDate = (date: string): string => {
  const parsed = new Date(date);
  const inHours = (Date.now() - parsed.getTime()) / 1000 / 60 / 60;

  if (inHours <= 1) return "Nyss";
  if (inHours < 24) {
    const hours = Math.round(inHours);
    return `${hours} ${hours === 1 ? "timme" : "timmar"} sedan`;
  }
  if (inHours < 24 * 7) {
    const days = Math.round(inHours / 24);
    return `${days} ${days === 1 ? "dag" : "dagar"} sedan`;
  }
  if (inHours < 24 * 365) {
    const weeks = Math.round(inHours / 24 / 7);
    return `${weeks} ${weeks === 1 ? "vecka" : "veckor"} sedan`;
  }
  return formatAbsoluteDate(date);
};

const Post = (
  {
    title,
    excerpt,
    imageRef,
    date,
    breakPoints,
    url,
    altText,
    aspectRatio,
  }: {
    title: string;
    excerpt: string;
    imageRef: string;
    date: string;
    breakPoints: BreakPoints;
    url: string;
    altText?: string;
    aspectRatio: number;
  },
  forwardedRef: ForwardedRef<HTMLDivElement>
) => {
  const label = useSyncExternalStore(
    () => () => {},
    () => formatRelativeDate(date),
    () => formatAbsoluteDate(date)
  );

  return (
    <Link href={url} style={{ color: "inherit" }}>
      <CardBackground $aspectRatio={aspectRatio} ref={forwardedRef}>
        <HorisontalFlexDiv>
          <Header>{title}</Header>
          <DateText>{label}</DateText>
        </HorisontalFlexDiv>
        <picture>
          <source
            media={`(min-width:${breakPoints.L}px)`}
            srcSet={urlFor(imageRef).width(700).url() ?? imageRef}
          />
          <source
            media={`(min-width:${breakPoints.M}px)`}
            srcSet={urlFor(imageRef).width(560).url() ?? imageRef}
          />
          <source
            media={`(min-width:${breakPoints.S}px)`}
            srcSet={urlFor(imageRef).width(560).url() ?? imageRef}
          />
          <Image
            $aspectRatio={aspectRatio}
            src={urlFor(imageRef).width(740).url() ?? imageRef}
            alt={altText || title}
          />
        </picture>
        <Excerpt>{excerpt}</Excerpt>
      </CardBackground>
    </Link>
  );
};

export default Post;
