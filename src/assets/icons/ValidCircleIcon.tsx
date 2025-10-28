import * as React from "react";
import { ColorValue } from "react-native";
import Svg, { Path } from "react-native-svg";
interface ValidCircleIconProps {
  fill: ColorValue;
}
const SvgComponent = ({ fill }: ValidCircleIconProps) => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill={fill || "#121414"}
      fillRule="evenodd"
      d="M8 15.334A7.333 7.333 0 1 0 8 .667a7.333 7.333 0 0 0 0 14.667Zm3.398-8.519a.917.917 0 0 0-1.296-1.296L7.083 8.537 5.898 7.352a.917.917 0 0 0-1.296 1.296l1.833 1.834a.916.916 0 0 0 1.296 0l3.667-3.667Z"
      clipRule="evenodd"
    />
  </Svg>
);
export { SvgComponent as ValidCircleIcon };
