import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={10} height={10} fill="none">
    <Path
      fill="#D74444"
      d="M5 0C2.24 0 0 2.24 0 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5ZM1 5c0-2.21 1.79-4 4-4 .925 0 1.775.315 2.45.845L1.845 7.45A3.951 3.951 0 0 1 1 5Zm4 4a3.951 3.951 0 0 1-2.45-.845L8.155 2.55C8.685 3.225 9 4.075 9 5c0 2.21-1.79 4-4 4Z"
    />
  </Svg>
);
export { SvgComponent as ErrorIcon };
