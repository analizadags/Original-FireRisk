import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
const SvgComponent = ({ color }: { color?: ColorValue }) => (
  <Svg width={20} height={20} fill="none">
    <Path
      fill={color || "#828282"}
      d="M10.5 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
    />
    <Path
      fill={color || "#828282"}
      d="M17.166 3.334h-2.641L13.49 2.209a1.659 1.659 0 0 0-1.220-.542H8.733c-.466 0-.917.2-1.233.542L6.475 3.334H3.833c-.917 0-1.667.75-1.667 1.666v10c0 .917.75 1.667 1.667 1.667h13.334c.916 0 1.666-.75 1.666-1.667V5c0-.916-.75-1.666-1.666-1.666ZM10.5 14.167A4.168 4.168 0 0 1 6.333 10c0-2.3 1.867-4.166 4.167-4.166S14.666 7.7 14.666 10c0 2.3-1.866 4.167-4.166 4.167Z"
    />
  </Svg>
);
export { SvgComponent as CameraIcon };
