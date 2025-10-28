import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none">
    <Path
      fill="#EE7325"
      fillRule="evenodd"
      d="M11.25 3.917a1 1 0 0 0-1-1h-.5a1 1 0 0 0-1 1v5.25H3.5a1 1 0 0 0-1 1v.5a1 1 0 0 0 1 1h5.25v5.25a1 1 0 0 0 1 1h.5a1 1 0 0 0 1-1v-5.25h5.25a1 1 0 0 0 1-1v-.5a1 1 0 0 0-1-1h-5.25v-5.25Z"
      clipRule="evenodd"
    />
  </Svg>
);
export { SvgComponent as PlusIcon };
