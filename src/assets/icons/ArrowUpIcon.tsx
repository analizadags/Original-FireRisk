import * as React from "react";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="url(#a)"
      d="m4.839 13.507 4.166-4.166 4.167 4.166a1.07 1.07 0 1 0 1.514-1.514L9.757 7.064a1.07 1.07 0 0 0-1.514 0l-4.929 4.929a1.07 1.07 0 0 0 0 1.514 1.092 1.092 0 0 0 1.525 0Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={4.147}
        x2={8.078}
        y1={6.754}
        y2={15.515}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EE7325" />
        <Stop offset={1} stopColor="#EB3D1F" />
      </LinearGradient>
    </Defs>
  </Svg>
);
export { SvgComponent as ArrowUpIcon };
