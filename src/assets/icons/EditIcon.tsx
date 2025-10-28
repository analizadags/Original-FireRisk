import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { Rect, Path } from "react-native-svg";
const SvgComponent = ({ color }: { color?: ColorValue }) => (
  <Svg width={20} height={20} fill="none">
    <Path
      fill={color || "#fff"}
      d="M3.833 14.045v2.251c0 .208.163.37.37.37h2.252a.348.348 0 0 0 .26-.11l8.087-8.08-2.777-2.778-8.08 8.08a.363.363 0 0 0-.112.267ZM16.95 6.327a.737.737 0 0 0 0-1.044L15.217 3.55a.738.738 0 0 0-1.045 0l-1.355 1.355 2.777 2.778 1.356-1.356Z"
    />
  </Svg>
);
export { SvgComponent as EditIcon };
