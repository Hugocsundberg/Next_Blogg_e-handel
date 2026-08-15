import { AboutMe, NavOption } from "../../generalTypes";

export const getOptions = (
  aboutMe: AboutMe | undefined,
  slug: string | undefined,
  isAboutMe?: boolean
): Array<NavOption> => {
  const optionsArray: Array<NavOption> = [
    {
      isActive: slug === "",
      text: "Blogg",
      image: "/postIcon.svg",
      link: "/",
    },
    {
      isActive: slug === "atelje",
      text: "Ateljé",
      image: "/imageIcon.svg",
      link: "/atelje",
    },
  ];
  if (aboutMe) {
    optionsArray.splice(2, 0, {
      isActive: Boolean(isAboutMe),
      text: "Marina Sundberg",
      image: "/personIcon.svg",
      link: `/${aboutMe.slug.current}`,
    });
  }

  return optionsArray;
};
