import { colors } from "@src/theme/colors/colors";
import * as React from "react";
import Svg, { Rect, Path } from "react-native-svg";
const SvgComponent = ({
  isActive,
  size = 46,
}: {
  isActive: boolean;
  size?: number;
}) => (
  <Svg width={size + 4} height={size + 4} fill="none">
    <Rect
      width={size}
      height={size}
      x={1.5}
      y={1}
      fill={isActive ? colors.decorative.green : colors.light.white}
      stroke={colors.decorative.green}
      strokeWidth={2}
      rx={23}
    />
    <Path
      fill={isActive ? colors.light.white : colors.decorative.green}
      fillRule="evenodd"
      d="M31.975 15.808a1 1 0 0 1 1.352.31l.99 1.51a1 1 0 0 1-.155 1.278l-.003.004-.014.013-.057.053-.225.215a83.993 83.993 0 0 0-3.62 3.736c-2.197 2.416-4.806 5.578-6.562 8.646-.49.856-1.687 1.04-2.397.301l-6.485-6.738a1 1 0 0 1 .05-1.436l1.96-1.768a1 1 0 0 1 1.27-.057l3.31 2.481c5.169-5.097 8.1-7.053 10.586-8.548Z"
      clipRule="evenodd"
    />
  </Svg>
);
export { SvgComponent as AnswerYesIcon };
