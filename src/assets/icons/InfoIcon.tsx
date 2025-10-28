import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
const SvgComponent = ({ color }: { color?: ColorValue }) => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill={color || "#EE7325"}
      d="M8 1.333A6.67 6.67 0 0 0 1.333 8 6.669 6.669 0 0 0 8 14.666 6.669 6.669 0 0 0 14.667 8 6.669 6.669 0 0 0 8 1.333Zm0 10a.669.669 0 0 1-.667-.667V8c0-.367.3-.667.667-.667.367 0 .667.3.667.667v2.666c0 .367-.3.667-.667.667ZM8.667 6H7.334V4.666h1.333V6Z"
    />
  </Svg>
);
export { SvgComponent as InfoIcon };
