import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill="#121414"
      d="m4.942 7.588 2.405 2.404a.925.925 0 0 0 1.309 0l2.404-2.404c.585-.585.167-1.588-.659-1.588h-4.81c-.826 0-1.234 1.003-.65 1.588Z"
    />
  </Svg>
);
export { SvgComponent as DropDownIcon };
