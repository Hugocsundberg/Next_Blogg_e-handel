import { useState, useEffect } from "react";
import Image from "next/image";
import {
  BlurDiv,
  OptionText,
  BottomContainer,
  RightSideContainer,
  HamburgerContainer,
  ImageDiv,
  Logo,
  OptionDiv,
  Spacer,
  UnExpandArea,
} from "./elements";
import { getOptions } from "./config";
import { rem } from "../../styles/globalStyleVariables";
import { Spiral as Hamburger } from "hamburger-react";
import Link from "next/link";
import { AboutMe, NavOption } from "../../generalTypes";
import { getOptionsHeight } from "./functions";
import { useRouter } from "next/router";
import { desktopSize } from "../../styles/globalStyleVariables";

const Nav = ({
  aboutMe,
  spacer = true,
}: {
  aboutMe?: AboutMe;
  spacer?: boolean;
}) => {
  const [componentLoaded, setcomponentLoaded] = useState(false);
  const [isDesktop, setisDesktop] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const router = useRouter();
  const _route = router.route.replace("/", "");
  const isAboutMe =
    (aboutMe?.slug && router.asPath === `/${aboutMe.slug.current}`) ?? false;
  const options = getOptions(aboutMe, _route, isAboutMe);

  const keyDownHandler = (e: KeyboardEvent) => {
    if (e.key === "Escape") setIsExpanded(false);
  };

  useEffect(() => {
    if (isExpanded) window.addEventListener("keydown", keyDownHandler);
    else window.removeEventListener("keydown", keyDownHandler);
    return () => {
      window.removeEventListener("keydown", keyDownHandler);
    };
  }, [isExpanded]);

  useEffect(() => {
    const resizeHandlerIsDesktop = () => {
      setisDesktop(window.innerWidth > desktopSize);
    };
    resizeHandlerIsDesktop();
    window.addEventListener("resize", resizeHandlerIsDesktop);
    return () => {
      window.removeEventListener("resize", resizeHandlerIsDesktop);
    };
  }, []);

  return (
    <>
      <UnExpandArea
        $isExpanded={isExpanded}
        onClick={() => {
          setIsExpanded(false);
        }}
      />
      {spacer ? <Spacer /> : null}
      <BlurDiv
        suppressHydrationWarning
        onLoad={() => {
          setcomponentLoaded(true);
        }}
        $componentIsLoaded={componentLoaded}
        $isExpanded={isExpanded}
        $optionsHeight={isDesktop ? 0 : getOptionsHeight(options.length)}
      >
        {isDesktop
          ? null
          : options.map((option: NavOption) => (
              <Link key={option.link} href={option.link}>
                <OptionDiv $isActive={option.isActive}>
                  <ImageDiv>
                    <Image
                      src={option.image}
                      alt={option.text}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </ImageDiv>
                  <OptionText>{option.text}</OptionText>
                </OptionDiv>
              </Link>
            ))}
        <BottomContainer className="topOverlay">
          {isDesktop ? null : (
            <HamburgerContainer>
              <Hamburger
                size={rem * 1.8}
                toggled={isExpanded}
                toggle={setIsExpanded}
                easing="cubic-bezier(0.165, 0.84, 0.44, 1)"
                duration={0.6}
              />
            </HamburgerContainer>
          )}

          <Link href="/" scroll={false}>
            <Logo>Marinas Ateljé</Logo>
          </Link>
          <RightSideContainer>
            {isDesktop
              ? options.map((option: NavOption) => (
                  <Link key={option.link} href={option.link}>
                    <OptionDiv $noBorder={true} $isActive={option.isActive}>
                      <ImageDiv>
                        <Image
                          src={option.image}
                          alt={option.text}
                          fill
                          style={{ objectFit: "contain" }}
                        />
                      </ImageDiv>
                      <OptionText>{option.text}</OptionText>
                    </OptionDiv>
                  </Link>
                ))
              : null}
          </RightSideContainer>
        </BottomContainer>
      </BlurDiv>
    </>
  );
};

export default Nav;
