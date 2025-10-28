import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="#fff"
      d="M17.166 3.833H3.833c-.925 0-1.658.742-1.658 1.667l-.008 10a1.66 1.66 0 0 0 1.666 1.667h13.334a1.66 1.66 0 0 0 1.666-1.667v-10a1.66 1.66 0 0 0-1.666-1.667ZM16.334 15.5H4.667a.836.836 0 0 1-.834-.833V10.5h13.334v4.167a.836.836 0 0 1-.834.833Zm.834-8.333H3.832V5.5h13.333v1.667Z"
    />
  </Svg>
);
export { SvgComponent as CardIcon };
