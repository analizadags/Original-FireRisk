import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={16} fill="none">
    <Path
      fill="#828282"
      d="M8 8c.733 0 1.333-.6 1.333-1.333S8.733 5.334 8 5.334c-.734 0-1.333.6-1.333 1.333S7.266 8 8 8Zm0-6.667c2.8 0 5.333 2.147 5.333 5.467 0 2.12-1.633 4.614-4.893 7.487a.678.678 0 0 1-.887 0C4.3 11.414 2.667 8.92 2.667 6.8 2.667 3.48 5.2 1.334 8 1.334Z"
    />
  </Svg>
);
export { SvgComponent as MarkerIcon };
