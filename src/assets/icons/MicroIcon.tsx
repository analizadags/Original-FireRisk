import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
const SvgComponent = ({ color }: { color?: ColorValue }) => (
  <Svg width={20} height={18} fill="none">
    <Path
      fill={color || "#828282"}
      d="M10 11.667c1.383 0 2.5-1.117 2.5-2.5v-5c0-1.383-1.117-2.5-2.5-2.5a2.497 2.497 0 0 0-2.5 2.5v5c0 1.383 1.116 2.5 2.5 2.5Zm4.925-2.5c-.409 0-.75.3-.817.708A4.18 4.18 0 0 1 10 13.334 4.18 4.18 0 0 1 5.89 9.875a.832.832 0 0 0-.816-.708.837.837 0 0 0-.834.95 5.827 5.827 0 0 0 4.925 4.817v1.733c0 .458.375.833.834.833a.836.836 0 0 0 .833-.833v-1.733a5.827 5.827 0 0 0 4.925-4.817c.084-.5-.325-.95-.833-.95Z"
    />
  </Svg>
);
export { SvgComponent as MicroIcon };
