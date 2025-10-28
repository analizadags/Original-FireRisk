import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = ({ isActive }: { isActive: boolean }) => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill="#EE7325"
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8Z"
    />
    {isActive && (
      <Path fill="#FF9500" d="M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
    )}
  </Svg>
);
export { SvgComponent as RadioButtonIcon };
