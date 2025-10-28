import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={20} height={20} fill="none">
    <Path
      fill="#fff"
      d="M4.167 10.833h9.308L9.41 14.9a.84.84 0 0 0 0 1.183.83.83 0 0 0 1.175 0l5.491-5.491a.83.83 0 0 0 0-1.175l-5.483-5.5a.83.83 0 1 0-1.175 1.175l4.058 4.075H4.167a.836.836 0 0 0-.833.833c0 .458.374.833.833.833Z"
    />
  </Svg>
);
export { SvgComponent as ArrowRightIcon };
