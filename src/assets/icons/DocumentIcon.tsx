import * as React from "react";
import Svg, { Path } from "react-native-svg";
import { ColorValue } from "react-native";
const SvgComponent = ({ color }: { color?: ColorValue }) => (
  <Svg width={24} height={24} fill="none">
    <Path
      fill={color || "#EE7325"}
      fillRule="evenodd"
      d="M11.917 2.5V9c0 .398.156.78.434 1.06.279.282.656.44 1.05.44h6.432v10c0 .53-.208 1.04-.58 1.414a1.968 1.968 0 0 1-1.399.586H5.98c-.525 0-1.028-.21-1.4-.586A2.01 2.01 0 0 1 4 20.5v-16c0-.53.209-1.04.58-1.414a1.969 1.969 0 0 1 1.4-.586h5.937Zm1.979.043c.375.08.718.269.99.543L19.252 7.5c.272.274.458.621.538 1h-5.895V2.543ZM6.908 14.091a.91.91 0 0 1 .91-.91h3.181A.91.91 0 1 1 11 15H7.817a.91.91 0 0 1-.909-.91Zm.91 2.09a.91.91 0 0 0 0 1.819h6.181a.91.91 0 1 0 0-1.818H7.817Z"
      clipRule="evenodd"
    />
  </Svg>
);
export { SvgComponent as DocumentIcon };
