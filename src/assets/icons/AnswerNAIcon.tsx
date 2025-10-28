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
      fill={isActive ? "#F0A514" : colors.light.white}
      stroke="#F0A514"
      strokeWidth={2}
      rx={23}
    />
    <Path
      stroke={isActive ? colors.light.white : "#F0A514"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={3}
      d="M16.722 31.778a11.001 11.001 0 0 1 15.556-15.556M16.722 31.778a11.001 11.001 0 0 0 15.556-15.556M16.722 31.778l15.556-15.556"
    />
  </Svg>
);
export { SvgComponent as AnswerNAIcon };
