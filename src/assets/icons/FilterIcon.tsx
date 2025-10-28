import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={20} height={18} fill="none">
    <Path
      fill="#EE7325"
      d="M9.167 15h1.666a.836.836 0 0 0 .834-.833.836.836 0 0 0-.834-.834H9.167a.836.836 0 0 0-.834.834c0 .458.375.833.834.833ZM2.5 5.833c0 .459.375.834.833.834h13.334a.836.836 0 0 0 .833-.834.836.836 0 0 0-.833-.833H3.333a.836.836 0 0 0-.833.833Zm3.333 5h8.334A.836.836 0 0 0 15 10a.836.836 0 0 0-.833-.833H5.833A.836.836 0 0 0 5 10c0 .458.375.833.833.833Z"
    />
  </Svg>
);
export { SvgComponent as FilterIcon };
