import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill="#828282"
      d="M12 5.334h-.667V4a3.335 3.335 0 0 0-6.666 0v1.334H4c-.733 0-1.333.6-1.333 1.333v6.667c0 .733.6 1.333 1.333 1.333h8c.733 0 1.333-.6 1.333-1.333V6.667c0-.733-.6-1.333-1.333-1.333Zm-4 6c-.733 0-1.333-.6-1.333-1.334 0-.733.6-1.333 1.333-1.333s1.333.6 1.333 1.333c0 .734-.6 1.334-1.333 1.334Zm-2-6V4c0-1.106.893-2 2-2s2 .894 2 2v1.334H6Z"
    />
  </Svg>
);
export { SvgComponent as LockIcon };
