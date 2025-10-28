import * as React from "react";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="url(#a)"
      d="M9.29 15.88 13.17 12 9.29 8.12a.996.996 0 1 1 1.41-1.41l4.59 4.59c.39.39.39 1.02 0 1.41L10.7 17.3a.996.996 0 0 1-1.41 0c-.38-.39-.39-1.03 0-1.42Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={9.627}
        x2={17.678}
        y1={6.423}
        y2={12.653}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EE7325" />
        <Stop offset={1} stopColor="#EB3D1F" />
      </LinearGradient>
    </Defs>
  </Svg>
);
export { SvgComponent as GradientArrowRightIcon };
