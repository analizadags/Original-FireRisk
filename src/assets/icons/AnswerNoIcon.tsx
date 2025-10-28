import { colors } from "@src/theme/colors/colors";
import * as React from "react";
import Svg, { Rect, Path } from "react-native-svg";
const SvgComponent = ({ isActive }: { isActive: boolean }) => (
  <Svg width={50} height={50} fill="none">
    <Rect
      width={46}
      height={46}
      x={1.5}
      y={1}
      fill={isActive ? colors.decorative.red : colors.light.white}
      stroke={"#E43939"}
      strokeWidth={2}
      rx={23}
    />
    <Path
      fill={isActive ? colors.light.white : "#E43939"}
      d="M32.79 18.284a1 1 0 0 0 .002-1.415l-1.16-1.16a1 1 0 0 0-1.416 0L24.5 21.442l-5.716-5.733a1 1 0 0 0-1.415 0l-1.16 1.16a1 1 0 0 0 0 1.415L21.942 24l-5.733 5.716a1 1 0 0 0 0 1.415l1.16 1.16a1 1 0 0 0 1.415 0l5.716-5.732 5.716 5.732a1 1 0 0 0 1.415 0l1.16-1.16a1 1 0 0 0 0-1.415L27.059 24l5.732-5.716Z"
    />
  </Svg>
);
export { SvgComponent as AnswerNoIcon };
