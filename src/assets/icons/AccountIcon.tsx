import { colors } from "@src/theme/colors/colors";
import * as React from "react";
import Svg, { Path } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={16} height={18} fill="none">
    <Path
      fill={colors.primary.orange}
      d="m17.868 10.354-.84.84-1.722-1.722.84-.84a.462.462 0 0 1 .646 0l1.076 1.075a.461.461 0 0 1 0 .647ZM9.72 15.049l5.09-5.09 1.722 1.722-5.082 5.099H9.72v-1.73Zm0-4.15C6.007 10.9 3 12.404 3 14.26v1.68h5.04v-1.587l3.36-3.36a13.979 13.979 0 0 0-1.68-.092Zm0-8.399a3.36 3.36 0 1 0 0 6.72 3.36 3.36 0 0 0 0-6.72Z"
    />
  </Svg>
);
export { SvgComponent as AccountIcon };
