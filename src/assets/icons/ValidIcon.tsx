import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill="#069B45"
      d="M6 10.78 3.687 8.467a.664.664 0 1 0-.94.94l2.786 2.786c.26.26.68.26.94 0l7.054-7.053a.664.664 0 1 0-.94-.94L6 10.78Z"
    />
  </Svg>
);
export { SvgComponent as ValidIcon };
