import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
const SvgComponent = ({ color }: { color?: ColorValue }) => (
  <Svg width={24} height={16} fill="none">
    <Path
      fill={color || "#EE7325"}
      d="M14 12.667V3.333C14 2.6 13.4 2 12.667 2H3.333C2.6 2 2 2.6 2 3.333v9.334C2 13.4 2.6 14 3.333 14h9.334C13.4 14 14 13.4 14 12.667ZM5.933 9.32l1.4 1.687L9.4 8.347a.335.335 0 0 1 .533.006l2.34 3.12a.333.333 0 0 1-.266.534H4.013a.332.332 0 0 1-.26-.54l1.66-2.134a.329.329 0 0 1 .52-.013Z"
    />
  </Svg>
);
export { SvgComponent as ImageIcon };
