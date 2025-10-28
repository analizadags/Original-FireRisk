import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={16} fill="none">
    <Path
      fill="#828282"
      d="M13.333 2.667H2.667c-.734 0-1.334.6-1.334 1.333v8c0 .734.6 1.334 1.334 1.334h10.666c.734 0 1.334-.6 1.334-1.334V4c0-.733-.6-1.333-1.334-1.333ZM13.067 5.5l-4.36 2.727a1.32 1.32 0 0 1-1.414 0L2.933 5.5a.566.566 0 1 1 .6-.96L8 7.334l4.467-2.794a.566.566 0 1 1 .6.96Z"
    />
  </Svg>
);
export { SvgComponent as MailIcon };
