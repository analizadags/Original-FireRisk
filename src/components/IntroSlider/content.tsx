import { Image } from "react-native";

export interface IContent {
  key: number;
  title: string;
  subTitle: string;
  img: () => JSX.Element;
}
export const content: IContent[] = [
  {
    key: 1,
    title: "So, you need\nFire Risk Assessment?",
    subTitle: "Well, you have come to the right place.",
    img: () => (
      <Image
        style={{
          width: "100%",
          height: 420,
          resizeMode: "contain",
        }}
        source={require("@src/assets/images/FirstIntro.png")}
      />
    ),
  },
  {
    key: 2,
    title: "Any responsible person\ncan do it.",
    subTitle:
      "Quick tap responses and voice activated\ntyping making for an easier experience.",
    img: () => (
      <Image
        style={{
          width: "100%",
          height: 420,
          resizeMode: "contain",
        }}
        source={require("@src/assets/images/SecondIntro.png")}
      />
    ),
  },
  {
    key: 3,
    title: "Conduct assessments in\nany property",
    subTitle:
      "From offices, shops or restaurants to care homes and B&B. The Fire Risk Assessment App does it all!",
    img: () => (
      <Image
        style={{
          width: "100%",
          height: 420,
          resizeMode: "contain",
        }}
        source={require("@src/assets/images/ThirdIntro.png")}
      />
    ),
  },
];
