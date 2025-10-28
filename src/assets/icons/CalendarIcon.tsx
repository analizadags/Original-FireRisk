import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill="#F0A514"
      d="M12.667 2.667H12V2c0-.367-.3-.667-.667-.667-.366 0-.666.3-.666.667v.667H5.333V2c0-.367-.3-.667-.666-.667C4.3 1.333 4 1.633 4 2v.667h-.667c-.74 0-1.326.6-1.326 1.333L2 13.334c0 .733.593 1.333 1.333 1.333h9.334c.733 0 1.333-.6 1.333-1.333V4c0-.733-.6-1.333-1.333-1.333Zm0 10c0 .367-.3.667-.667.667H4a.669.669 0 0 1-.667-.667V6h9.334v6.667Zm-8-5.333H6v1.333H4.667V7.334Zm2.666 0h1.334v1.333H7.333V7.334Zm2.667 0h1.333v1.333H10V7.334Z"
    />
  </Svg>
);
export { SvgComponent as CalendarIcon };
