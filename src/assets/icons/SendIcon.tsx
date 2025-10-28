import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={20} fill="none">
    <Path
      fill="#fff"
      d="m2.834 17 14.541-6.233a.834.834 0 0 0 0-1.534L2.834 3a.827.827 0 0 0-1.159.758L1.667 7.6c0 .417.308.775.725.825L14.167 10 2.392 11.567a.843.843 0 0 0-.725.833l.008 3.842c0 .591.609 1 1.159.758Z"
    />
  </Svg>
);
export { SvgComponent as SendIcon };
