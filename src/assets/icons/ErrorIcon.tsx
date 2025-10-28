import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill="#E43939"
      d="M2.98 14h10.04a1.333 1.333 0 0 0 1.153-2l-5.02-8.673a1.333 1.333 0 0 0-2.306 0L1.827 12c-.514.887.126 2 1.153 2ZM8 9.334a.669.669 0 0 1-.667-.667V7.334c0-.367.3-.667.667-.667.367 0 .667.3.667.667v1.333c0 .367-.3.667-.667.667ZM8.667 12H7.333v-1.333h1.334V12Z"
    />
  </Svg>
);
export { SvgComponent as ErrorIcon };
