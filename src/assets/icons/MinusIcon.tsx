import * as React from "react";
import Svg, { Rect } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Rect width={15} height={2.5} x={2.5} y={9.166} fill="#EE7325" rx={1} />
  </Svg>
);
export { SvgComponent as MinusIcon };
