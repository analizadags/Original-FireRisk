import * as React from "react";
import Svg, { G, Rect, Path, Defs } from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = () => (
  <Svg width={58} height={58} fill="none">
    <G filter="url(#a)">
      <Rect width={48} height={48} x={5} y={3} fill="#fff" rx={24} />
      <Path
        fill="#EE7325"
        d="M23.166 27.833h9.309L28.408 31.9a.84.84 0 0 0 0 1.183.83.83 0 0 0 1.175 0l5.492-5.491a.83.83 0 0 0 0-1.175l-5.484-5.5a.83.83 0 1 0-1.175 1.175l4.059 4.075h-9.309a.836.836 0 0 0-.833.833c0 .458.375.833.833.833Z"
      />
    </G>
    <Defs></Defs>
  </Svg>
);
export { SvgComponent as CircleArrowIcon };
