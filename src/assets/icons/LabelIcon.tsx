import { colors } from "@src/theme/colors/colors";
import * as React from "react";
import { ColorValue, Dimensions } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
const SvgComponent = ({
  active,
  shadowColor,
}: {
  active: boolean;
  shadowColor: ColorValue;
}) => (
  <Svg
    width={195}
    height={40}
    fill="none"
    style={{
      overflow: "hidden",
      top: -9.7,
      position: "absolute",
      zIndex: active ? 2 : 1,
    }}
  >
    <Path
      fill={active ? colors.light.white : colors.light.lightGray}
      fillRule="evenodd"
      d="M42.137 0h112.728a20 20 0 0 1 18.461 12.308l11.795 28.307A12 12 0 0 0 196.198 48H.803a12 12 0 0 0 11.077-7.385l11.795-28.307A20 20 0 0 1 42.137 0Z"
      clipRule="evenodd"
    />
  </Svg>
);
export { SvgComponent as LabelIcon };
