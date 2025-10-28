import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="#4F4F4F"
      d="M10 6.667c.916 0 1.666-.75 1.666-1.667S10.916 3.333 10 3.333c-.917 0-1.667.75-1.667 1.667S9.083 6.667 10 6.667Zm0 1.666c-.917 0-1.667.75-1.667 1.667s.75 1.667 1.667 1.667c.916 0 1.666-.75 1.666-1.667S10.916 8.333 10 8.333Zm0 5c-.917 0-1.667.75-1.667 1.667s.75 1.667 1.667 1.667c.916 0 1.666-.75 1.666-1.667s-.75-1.667-1.666-1.667Z"
    />
  </Svg>
);
export { SvgComponent as MoreIcon };
