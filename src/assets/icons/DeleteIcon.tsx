import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={20} height={18} fill="none">
    <Path
      fill="#E43939"
      d="M5 15.833c0 .917.75 1.667 1.667 1.667h6.667c.916 0 1.666-.75 1.666-1.667V7.5c0-.917-.75-1.667-1.666-1.667H6.667C5.75 5.833 5 6.583 5 7.5v8.333Zm10-12.5h-2.083l-.592-.591a.84.84 0 0 0-.583-.242H8.259a.84.84 0 0 0-.584.242l-.591.591H5a.836.836 0 0 0-.833.834c0 .458.375.833.833.833h10a.836.836 0 0 0 .834-.833.836.836 0 0 0-.834-.834Z"
    />
  </Svg>
);
export { SvgComponent as DeleteIcon };
