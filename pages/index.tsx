import Head from "next/head";
import { GetStaticProps } from "next";
import { forwardRef, useCallback, useEffect, useRef, useState } from "react";
import client, { settingsQuery, urlFor } from "../client";
import PostComponent from "../components/Post/Post";
import Nav from "../components/Nav";
import { PostLight, Settings } from "../generalTypes";
import Masonry from "../components/Masonry";
import useLazyLoad from "../hooks/useLazyLoad";
import { margin } from "../styles/globalStyleVariables";
import { Background, Spacer } from "../components/GlobalElements";
import { Message } from "../components/Message";
import { scrollToPosition } from "../functions";

const breakPoints = {
  S: 800,
  M: 1200,
  L: 1800,
};

const CURRENT_PRODUCT_INITIAL = 6;
const incrementBy = 4;

const postProjection = `"created": _createdAt, excerpt, title, "slug": slug.current, "altText": body[_type match 'image'][0].altText, "imageUrl": body[_type == "image"][0].asset->url, "imageHeight": body[_type == "image"][0].asset->metadata.dimensions.height, "imageWidth": body[_type == "image"][0].asset->metadata.dimensions.width, "aspectRatio": body[_type == "image"][0].asset->metadata.dimensions.aspectRatio`;

const PostComponentWithRef = forwardRef(PostComponent);

export default function Home({
  posts,
  settings,
}: {
  posts: PostLight[];
  settings: Settings;
}) {
  const [currentProduct, setCurrentProduct] = useState(
    CURRENT_PRODUCT_INITIAL - incrementBy
  );
  const observer = useRef<IntersectionObserver | null>(null);
  const query =
    currentProduct >= CURRENT_PRODUCT_INITIAL
      ? `*[_type == "post"] | order(_createdAt desc){${postProjection}}[${currentProduct}...${
          currentProduct + incrementBy + 1
        }]`
      : undefined;
  const { result, hasMore } = useLazyLoad(query, incrementBy, posts);

  const lastElementRef = useCallback((node: HTMLDivElement | null) => {
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setCurrentProduct((prevValue) => prevValue + incrementBy);
        }
      },
      { rootMargin: "200px" }
    );
    if (node) observer.current.observe(node);
  }, []);

  useEffect(() => {
    if (!hasMore) observer.current?.disconnect();
  }, [hasMore]);

  useEffect(() => {
    return scrollToPosition();
  }, []);

  return (
    <Background>
      <Nav aboutMe={settings.aboutMe} />
      <Head>
        <title>Marinas Ateljé</title>
      </Head>
      <Spacer $height={`${margin}rem`} />
      {settings.message ? (
        <Message
          left={true}
          imageLink={
            settings.messageImage
              ? urlFor(settings.messageImage).width(128).url()
              : "/noImage.jpeg"
          }
          message={settings.message}
        />
      ) : null}
      <Masonry breakPoints={breakPoints}>
        {(result as Array<PostLight>).map((post, index) => (
          <PostComponentWithRef
            aspectRatio={post.aspectRatio}
            breakPoints={breakPoints}
            ref={index + 1 >= result.length ? lastElementRef : null}
            key={post.slug}
            altText={post.altText}
            excerpt={post.excerpt}
            title={post.title}
            imageRef={
              post.imageUrl ||
              "image-2946cbfff3374e1751d92c4059ec5406f107ea40-1950x1300-jpg"
            }
            date={post.created}
            url={`/${post.slug}`}
          />
        ))}
      </Masonry>
      {hasMore ? <Spacer $height="100vh" /> : null}
    </Background>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const posts: PostLight[] = await client.fetch(
    `*[_type == "post"] | order(_createdAt desc){${postProjection}}[0...${CURRENT_PRODUCT_INITIAL}]`
  );

  const settings: Settings =
    (await client.fetch(
      settingsQuery(
        `"aboutMe": aboutme->{title, slug}, "message": messageBlog, "messageImage": messageImage.asset`
      )
    )) ?? {};

  return {
    props: {
      posts,
      settings,
    },
    revalidate: 300,
  };
};
