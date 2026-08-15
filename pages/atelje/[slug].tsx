import { GetStaticPaths, GetStaticProps } from "next";
import client, { settingsQuery, urlFor } from "../../client";
import { AboutMe, Product as ProductType } from "../../generalTypes";
import Image from "next/image";
import { Background, FlexCenterCenter } from "../../components/GlobalElements";
import Nav from "../../components/Nav";
import { Paragraph, SmallParagraph } from "../../components/GlobalElements";
import styled from "styled-components";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { margin, screenSizes } from "../../styles/globalStyleVariables";
import Arrow from "../../components/Arrow";
import { getBottomNavHeight } from "../../components/Nav/functions";
import Head from "next/head";

const Header = styled.h1`
  margin-bottom: 0;
`;

const MobileHeader = styled(Header)`
  @media (min-width: ${screenSizes.M}px) {
    display: none;
  }
`;

const DesktopHeader = styled(Header)`
  display: none;
  @media (min-width: ${screenSizes.M}px) {
    display: block;
  }
`;

const A = styled.a`
  text-decoration: underline;
`;

const ThumbContainer = styled.div`
  position: relative;
  width: 100%;
  height: 2rem;
`;

const ContentContainer = styled.div<{ $overlayHeight: number }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 100%;
  min-height: calc(100vh - ${(props) => props.$overlayHeight}px);
  padding-left: ${margin}rem;
  padding-right: ${margin}rem;
  padding-bottom: 6rem;
  @media (min-width: ${screenSizes.M}px) {
    justify-content: center;
    position: relative;
  }
`;

const CenterContent = styled.div`
  width: 100%;
  @media (min-width: ${screenSizes.M}px) {
    width: unset;
    display: flex;
    justify-content: center;
  }
`;

const H3 = styled.h3`
  font-weight: bold;
  margin: 0;
  margin-top: 2rem;
`;

const Block1 = styled.div`
  flex-grow: 8;
`;
const Block2 = styled.div`
  flex-grow: 1;
  position: relative;
  margin-top: 2%;
  @media (min-width: ${screenSizes.M}px) {
    max-width: 40%;
  }
`;

const BlockContainer = styled.div`
  @media (min-width: ${screenSizes.M}px) {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    width: 80%;
    min-width: 700px;
  }
`;

const ProductPage = ({
  product,
  aboutMe,
}: {
  product: ProductType;
  aboutMe?: AboutMe;
}) => {
  const navoverlayHeight = getBottomNavHeight();

  if (!product?.title) {
    return (
      <FlexCenterCenter $height="100vh">
        <h1>404</h1>
        <Paragraph>Sidan finns inte</Paragraph>
      </FlexCenterCenter>
    );
  }

  return (
    <>
      <Head>
        <title>{product.title}</title>
      </Head>
      <Nav aboutMe={aboutMe} />
      <Background>
        <ContentContainer $overlayHeight={navoverlayHeight}>
          <CenterContent>
            <MobileHeader>{product.title}</MobileHeader>
            <BlockContainer>
              <Block1>
                <Carousel
                  width="100%"
                  stopOnHover
                  transitionTime={300}
                  renderArrowPrev={(clickHandler, hasPrev) => (
                    <div onClick={clickHandler}>
                      <Arrow right={false} fadeOut={!hasPrev} />
                    </div>
                  )}
                  renderArrowNext={(clickHandler, hasNext) => (
                    <div onClick={clickHandler}>
                      <Arrow right={true} fadeOut={!hasNext} />
                    </div>
                  )}
                  showIndicators={false}
                  thumbWidth={60}
                  autoPlay={false}
                  renderThumbs={() =>
                    product.images.map((image, i) => (
                      <ThumbContainer key={i}>
                        <Image
                          src={urlFor(image.asset).url() || "/noImage.jpeg"}
                          alt={image.alt || "no alt text"}
                          fill
                          style={{ objectFit: "cover" }}
                        />
                      </ThumbContainer>
                    ))
                  }
                  showThumbs
                  useKeyboardArrows
                  emulateTouch={true}
                  dynamicHeight={true}
                  autoFocus={true}
                  showArrows={true}
                >
                  {product.images.map((image, i) => (
                    <picture key={i}>
                      <source
                        media="(min-width:700px)"
                        srcSet={
                          urlFor(image.asset).width(808).url() || undefined
                        }
                      />
                      <img
                        className="image-border"
                        src={
                          urlFor(image.asset).width(1260).url() || undefined
                        }
                        alt={image.alt || product.title}
                      />
                    </picture>
                  ))}
                </Carousel>
              </Block1>
              <Block2>
                <DesktopHeader>{product.title}</DesktopHeader>
                <H3>Beskrivning</H3>
                <SmallParagraph>{product.desc}</SmallParagraph>
                <H3>Köp det här konstverket</H3>
                <SmallParagraph>
                  Kontakta mig gärna på{" "}
                  <A
                    target="_blank"
                    href={`mailto:marina.k.sundberg@gmail.com?subject=Tavla: ${product.title}`}
                  >
                    marina.k.sundberg@gmail.com
                  </A>{" "}
                  ifall du är intresserad av att köpa konstverket eller har
                  frågor.
                </SmallParagraph>
                <H3>Storlek</H3>
                <SmallParagraph>
                  {`${product.productWidth} x ${product.productHeight}${
                    product.productDept ? ` x ${product.productDept}` : ""
                  }`}{" "}
                  cm
                </SmallParagraph>
                <H3>Pris</H3>
                <SmallParagraph>
                  {product.price} kr (ev. porto tillkommer)
                </SmallParagraph>
              </Block2>
            </BlockContainer>
          </CenterContent>
        </ContentContainer>
      </Background>
    </>
  );
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug;
  if (typeof slug !== "string") {
    return { notFound: true };
  }

  const products: ProductType[] = await client.fetch(
    `*[_type == 'product' && slug.current == $slug]{_createdAt, sold, "id": _id, productHeight, productWidth, productDept, _updatedAt, slug, "alt":image.alt, "images": images[]{asset, alt, "imageHeight": asset->metadata.dimensions.height, "imageWidth": asset->metadata.dimensions.width}, price, desc, title}`,
    { slug }
  );

  const product = products[0];
  if (!product) {
    return { notFound: true };
  }

  const settings: { aboutme?: AboutMe } =
    (await client.fetch(settingsQuery("aboutme->{title, slug}"))) ?? {};

  return {
    props: {
      product,
      aboutMe: settings.aboutme ?? null,
    },
    revalidate: 300,
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const products: Array<{ slug: string }> = await client.fetch(
    `*[_type == "product"]{"slug": slug.current}[0...20]`
  );

  return {
    paths: products.map((product) => ({
      params: { slug: product.slug },
    })),
    fallback: "blocking",
  };
};

export default ProductPage;
