import * as React from "react";
import Svg, {
  Circle,
  Mask,
  G,
  Path,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";
/* SVGR has dropped some elements not supported by react-native-svg: filter */
const SvgComponent = () => (
  <Svg width={101} height={101} fill="none">
    <Circle cx={50.5} cy={50.5} r={50.5} fill="#EE7325" />
    <Mask
      id="b"
      width={89}
      height={89}
      x={6}
      y={6}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "alpha",
      }}
    >
      <Circle cx={50.5} cy={50.5} r={43.767} fill="url(#a)" />
    </Mask>
    <G mask="url(#b)">
      <Path
        fill="#fff"
        d="M20.174 48.9a33.99 33.99 0 0 1 7.806-11.27l2.74-2.611a.734.734 0 0 1 1.02.005.795.795 0 0 1 .203.317l1.224 3.65c.763 2.289 2.166 4.627 4.152 6.926a.58.58 0 0 0 .386.196c.104.01.264-.01.405-.147a.587.587 0 0 0 .188-.47c-.348-5.89 1.347-12.532 5.056-19.762 3.07-6.007 7.334-10.693 12.663-13.96l3.889-2.377c.508-.313 1.158.097 1.13.714l-.208 4.696c-.141 3.208.217 6.046 1.064 8.403a28.187 28.187 0 0 0 4.425 7.974 28.354 28.354 0 0 0 4.472 4.51c3.97 3.17 7.199 7.234 9.443 11.886a35.116 35.116 0 0 1 3.409 15.095c0 4.618-.876 9.089-2.608 13.305a34.269 34.269 0 0 1-7.109 10.85c-3.05 3.13-6.59 5.596-10.535 7.308a32.053 32.053 0 0 1-12.889 2.68c-4.472 0-8.803-.9-12.889-2.67a32.765 32.765 0 0 1-10.535-7.308 33.952 33.952 0 0 1-7.109-10.85 34.811 34.811 0 0 1-2.608-13.305c0-4.774.942-9.411 2.815-13.784Z"
      />
      <G filter="url(#c)">
        <Path
          fill="url(#d)"
          d="M51 73.414c6.078 0 11-5.015 11-11.207C62 56.015 57.078 51 51 51s-11 5.015-11 11.207c0 6.192 4.922 11.207 11 11.207Zm0 5.603c-7.343 0-22 3.755-22 11.207v9.974c0 1.541 1.238 2.802 2.75 2.802h38.5c1.513 0 2.75-1.261 2.75-2.802v-9.974c0-7.452-14.657-11.207-22-11.207Z"
        />
      </G>
    </G>
    <Defs>
      <LinearGradient
        id="a"
        x1={50.5}
        x2={50.5}
        y1={6.733}
        y2={94.267}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#EF3117" />
        <Stop offset={1} stopColor="#D30D0D" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={41.375}
        x2={25}
        y1={42.225}
        y2={86}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#0C85F3" />
        <Stop offset={1} stopColor="#134CDE" />
      </LinearGradient>
    </Defs>
  </Svg>
);
export { SvgComponent as CreateAccountAccessIcon };
