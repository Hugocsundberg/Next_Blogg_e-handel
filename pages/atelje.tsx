import client, { settingsQuery, urlFor } from "../client";
import { Product as ProductType, Settings } from "../generalTypes";
import Product from "../components/Product";
import Nav from "../components/Nav";
import { margin, masonryBreakPoints } from "../styles/globalStyleVariables";
import Head from "next/head";
import { useCallback, useEffect, useRef, useState } from "react";
import useLazyLoad from "../hooks/useLazyLoad";
import { Background, Spacer } from "../components/GlobalElements";
import Masonry from "../components/Masonry";
import { Message } from "../components/Message";
import styled, { keyframes } from "styled-components";
import SquareLoader from "react-spinners/SquareLoader";
import { GetStaticProps } from "next";

const fadeIn = keyframes`
    from {opacity: 0}
    to {opacity: 1}
`;

const LoadingIconContainer = styled.div`
  width: 100%;
  position: fixed;
  bottom: ${margin}rem;
  display: flex;
  justify-content: center;
  align-items: center;
  animation-duration: 0.7s;
  animation-name: ${fadeIn};
  z-index: 15;
`;

const incrementBy = 4;

const productProjection = `_createdAt, productHeight, "id": _id, sold, productWidth, productDept, _updatedAt, slug, "alt":image.alt, "images": images[]{asset, alt, "imageHeight": asset->metadata.dimensions.height, "imageWidth": asset->metadata.dimensions.width}, price, desc, title`;

const Products = ({ settings }: { settings: Settings }) => {
  const [currentProduct, setCurrentProduct] = useState(0);
  const query = `*[_type == 'product'] | order(_createdAt desc){${productProjection}}[${currentProduct}...${
    currentProduct + incrementBy + 1
  }]`;
  const { result, loading, hasMore } = useLazyLoad(query, incrementBy);
  const observer = useRef<IntersectionObserver | null>(null);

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
    const scrollYPosition = parseInt(
      localStorage.getItem("productsScrollMemory") || "0",
      10
    );
    if (scrollYPosition > 0) {
      window.scrollTo({ top: scrollYPosition, behavior: "smooth" });
    }
    const onScroll = () => {
      if (window.scrollY !== 0) {
        window.localStorage.setItem(
          "productsScrollMemory",
          window.scrollY.toString()
        );
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Head>
        <title>Ateljé</title>
      </Head>
      <Background>
        <Nav aboutMe={settings.aboutMe} />
        {loading ? (
          <LoadingIconContainer>
            <SquareLoader />
          </LoadingIconContainer>
        ) : null}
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
        <Masonry breakPoints={masonryBreakPoints}>
          {(result as Array<ProductType>).map((product, i) => (
            <Product
              imageHeight={product.images?.[0]?.imageHeight}
              imageWidth={product.images?.[0]?.imageWidth}
              key={product.id || product.slug.current}
              lastElementRef={i + 1 >= result.length ? lastElementRef : undefined}
              sold={product.sold}
              alt={product.alt || "no alt text"}
              images={product.images}
              slug={product.slug.current}
              hasShadow={true}
            />
          ))}
        </Masonry>
        {hasMore ? <Spacer $height="100vh" /> : null}
      </Background>
    </>
  );
};

export const getStaticProps: GetStaticProps = async () => {
  const settings: Settings =
    (await client.fetch(
      settingsQuery(
        `"aboutMe": aboutme->{title, slug}, "message": messageProducts, "messageImage": messageImage.asset`
      )
    )) ?? {};

  return {
    props: {
      settings,
    },
    revalidate: 300,
  };
};

export default Products;
