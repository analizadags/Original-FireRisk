import * as React from "react";
import Svg, { Rect, Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={32} height={32} fill="none">
    <Rect width={31} height={31} x={0.5} y={0.5} stroke="#EE7325" rx={15.5} />
    <Path
      fill="#EE7325"
      d="M10.667 19.236v1.8c0 .167.13.297.296.297h1.802c.076 0 .153-.03.207-.089l6.47-6.464-2.222-2.222-6.464 6.464a.29.29 0 0 0-.089.214Zm10.493-6.174a.59.59 0 0 0 0-.836l-1.386-1.386a.59.59 0 0 0-.836 0l-1.084 1.084 2.222 2.222 1.084-1.084Z"
    />
  </Svg>
);
export { SvgComponent as EditCircleIcon };
