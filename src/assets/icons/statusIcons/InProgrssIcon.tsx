import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={10} height={10} fill="none">
    <Path
      fill="#F0A514"
      fillRule="evenodd"
      d="M0 5a5 5 0 1 1 10 0A5 5 0 0 1 0 5Zm5.5-2.5a.5.5 0 1 0-1 0v1.882a1.5 1.5 0 0 0 .829 1.341l1.448.724a.5.5 0 1 0 .446-.894l-1.446-.724a.5.5 0 0 1-.277-.447V2.5Z"
      clipRule="evenodd"
    />
  </Svg>
);
export { SvgComponent as InProgressIcon };
