import { GetStaticPaths, GetStaticProps } from "next";
import { PortableText, PortableTextComponents } from "@portabletext/react";
import client, { urlFor } from "../client";
import { AboutMe, PostFull } from "../generalTypes";
import { FlexCenterCenter, SmallParagraph } from "../components/GlobalElements";
import Nav from "../components/Nav";
import ActionButton from "../components/ActionButton";
import styled from "styled-components";
import { boxShadowBigElement, margin } from "../styles/globalStyleVariables";
import { ButtonContainer } from "../components/GlobalElements/ActionButtonElements";
import { Background } from "../components/GlobalElements";
import Head from "next/head";
import { useRouter } from "next/router";

const CenterContent = styled.div<{ $hasProduct: boolean }>`
  display: flex;
  justify-content: center;
  position: relative;
  padding: ${margin}rem;
  padding-bottom: ${(props) => (props.$hasProduct ? "8rem" : `2rem`)};
`;

const ContentContainer = styled.div`
  width: 100%;
  height: fit-content;
  max-width: 500px;
  background: white;
  border-radius: 10px;
  box-shadow: ${boxShadowBigElement};
  padding: ${margin}rem;
  padding-top: 0;
  padding-bottom: 0rem;
`;

const ImageContainer = styled.div`
  margin: 1.5rem 0;
  border-radius: 2px;
  overflow: hidden;
`;

const Image = styled.img<{ $aspectRatio: number }>`
  aspect-ratio: ${(props) => props.$aspectRatio};
  position: relative;
  width: 100%;
`;

const portableTextComponents = (
  post: PostFull
): PortableTextComponents => ({
  types: {
    image: ({ value }) => (
      <ImageContainer>
        <picture>
          <source
            media="(min-width:400px)"
            srcSet={urlFor(value.asset).width(452).url() || undefined}
          />
          <Image
            alt={value.altText || post.altText || "image"}
            $aspectRatio={
              post.imageWidth && post.imageHeight
                ? post.imageWidth / post.imageHeight
                : 1
            }
            src={urlFor(value.asset).width(305).url() || undefined}
          />
        </picture>
      </ImageContainer>
    ),
  },
  block: {
    normal: ({ children }) => <SmallParagraph>{children}</SmallParagraph>,
  },
});

const PostPage = ({
  post,
  aboutMe,
}: {
  post: PostFull;
  aboutMe?: AboutMe;
}) => {
  const router = useRouter();

  if (!post?.title) {
    return (
      <FlexCenterCenter $height="100vh">
        <h1>404</h1>
        <SmallParagraph>Sidan finns inte</SmallParagraph>
      </FlexCenterCenter>
    );
  }

  return (
    <>
      <Head>
        <title>{post.title}</title>
      </Head>
      <Background>
        <Nav aboutMe={aboutMe} />
        <CenterContent $hasProduct={Boolean(post.productSlug)}>
          <ContentContainer>
            <PortableText
              value={post.body}
              components={portableTextComponents(post)}
            />
          </ContentContainer>
        </CenterContent>
        {post.productSlug ? (
          <ButtonContainer $doubleMargin={true}>
            <ActionButton
              disabled={Boolean(post.productSold)}
              onClick={() => {
                if (post.productSlug && !post.productSold) {
                  router.push(`/atelje/${post.productSlug}`);
                }
              }}
              text={post.productSold ? "Såld" : "Gå till produkt"}
            />
          </ButtonContainer>
        ) : null}
      </Background>
    </>
  );
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug;
  if (typeof slug !== "string") {
    return { notFound: true };
  }

  const posts: PostFull[] = await client.fetch(
    `*[_type == 'post' && slug.current == $slug]{"created": _createdAt, excerpt, body, "altText": body[_type match 'image'][0].altText, "productSlug": product->slug.current, "productSold": product->sold, title, "slug": slug.current, "imageUrl": body[_type == "image"][0].asset->url, "imageHeight": body[_type == "image"][0].asset->metadata.dimensions.height, "imageWidth": body[_type == "image"][0].asset->metadata.dimensions.width, "aspectRatio": body[_type == "image"][0].asset->metadata.dimensions.aspectRatio}`,
    { slug }
  );

  const post = posts[0];
  if (!post) {
    return { notFound: true };
  }

  const settings: { aboutme?: AboutMe } = await client.fetch(
    '*[_type == "settings"][0]{aboutme->{title, slug}}'
  );

  return {
    props: {
      post,
      aboutMe: settings.aboutme ?? null,
    },
    revalidate: 300,
  };
};

export const getStaticPaths: GetStaticPaths = async () => {
  const aboutMeSettings: Array<{ aboutme?: { slug?: { current?: string } } }> =
    await client.fetch(`*[_type == "settings"]{aboutme->{slug}}`);
  const aboutMePostSlug = aboutMeSettings[0]?.aboutme?.slug?.current;

  const posts: Array<{ slug: string }> = await client.fetch(
    `*[_type == "post" && slug.current != $aboutMePostSlug]{"slug": slug.current}[0...20]`,
    { aboutMePostSlug: aboutMePostSlug ?? "" }
  );

  const aboutMePosts: Array<{ slug: string }> = aboutMePostSlug
    ? await client.fetch(
        `*[_type == "post" && slug.current == $slug]{"slug": slug.current}`,
        { slug: aboutMePostSlug }
      )
    : [];

  return {
    paths: [...posts, ...aboutMePosts].map((post) => ({
      params: { slug: post.slug },
    })),
    fallback: "blocking",
  };
};

export default PostPage;
