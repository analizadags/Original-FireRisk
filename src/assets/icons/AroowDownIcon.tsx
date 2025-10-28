import * as React from "react";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="url(#a)"
      d="M13.161 4.493 8.995 8.659 4.828 4.493a1.07 1.07 0 1 0-1.514 1.514l4.929 4.929a1.07 1.07 0 0 0 1.514 0l4.929-4.929a1.07 1.07 0 0 0 0-1.514 1.092 1.092 0 0 0-1.525 0Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={13.854}
        x2={9.922}
        y1={11.246}
        y2={2.485}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EE7325" />
        <Stop offset={1} stopColor="#EB3D1F" />
      </LinearGradient>
    </Defs>
  </Svg>
);
export { SvgComponent as ArrowDownIcon };
