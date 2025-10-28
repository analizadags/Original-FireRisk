import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={10} height={10} fill="none">
    <Path
      fill="#219653"
      d="M5 0C2.24 0 0 2.24 0 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5ZM3.645 7.145 1.85 5.35a.498.498 0 1 1 .705-.705L4 6.085l3.44-3.44a.498.498 0 1 1 .705.705L4.35 7.145a.498.498 0 0 1-.705 0Z"
    />
  </Svg>
);
export { SvgComponent as CompletedIcon };
