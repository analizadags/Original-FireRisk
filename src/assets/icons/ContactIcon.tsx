import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="#828282"
      d="m16.024 12.717-2.116-.242a1.658 1.658 0 0 0-1.367.475l-1.533 1.533a12.538 12.538 0 0 1-5.492-5.491L7.058 7.45c.358-.358.533-.858.475-1.367l-.242-2.1a1.668 1.668 0 0 0-1.658-1.475H4.19c-.941 0-1.725.784-1.666 1.725.441 7.117 6.133 12.8 13.241 13.242.942.058 1.725-.725 1.725-1.667v-1.441a1.652 1.652 0 0 0-1.466-1.65Z"
    />
  </Svg>
);
export { SvgComponent as ContactIcon };
