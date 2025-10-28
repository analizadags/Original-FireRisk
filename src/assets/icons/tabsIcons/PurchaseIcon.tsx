import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { G, Path } from "react-native-svg";
const SvgComponent = ({
  opacity,
  color,
}: {
  opacity: number;
  color?: ColorValue;
}) => (
  <Svg width={24} height={24} fill="none">
    <G fill={color || "#EE7325"} opacity={opacity}>
      <Path d="M1.5 6.75A2.75 2.75 0 0 1 4.25 4h16.5a2.75 2.75 0 0 1 2.75 2.75v11a2.75 2.75 0 0 1-2.75 2.75H4.25a2.75 2.75 0 0 1-2.75-2.75v-11Zm2.75-1.375A1.375 1.375 0 0 0 2.875 6.75v1.375h19.25V6.75a1.375 1.375 0 0 0-1.375-1.375H4.25Zm17.875 5.5H2.875v6.875a1.375 1.375 0 0 0 1.375 1.375h16.5a1.375 1.375 0 0 0 1.375-1.375v-6.875Z" />
      <Path d="M4.938 15a1.26 1.26 0 0 1 1.26-1.26h1.26A1.26 1.26 0 0 1 8.718 15v1.26a1.26 1.26 0 0 1-1.26 1.261h-1.26a1.26 1.26 0 0 1-1.26-1.26V15Z" />
    </G>
  </Svg>
);
export { SvgComponent as PurchaseIcon };
