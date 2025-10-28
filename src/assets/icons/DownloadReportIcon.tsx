import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";
const SvgComponent = () => (
  <Svg width={20} height={20} fill="none">
    <G clipPath="url(#a)">
      <Path
        fill="#EE7325"
        d="M16.625 8.867A6.242 6.242 0 0 0 10.5 3.833 6.246 6.246 0 0 0 4.958 7.2 4.995 4.995 0 0 0 .5 12.167c0 2.758 2.242 5 5 5h10.833c2.3 0 4.167-1.867 4.167-4.167 0-2.2-1.708-3.983-3.875-4.133Zm-1.958 2.466-3.875 3.876a.413.413 0 0 1-.592 0l-3.867-3.875h2.5V8h3.334v3.334h2.5Z"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M.5.5h20v20H.5z" />
      </ClipPath>
    </Defs>
  </Svg>
);
export { SvgComponent as DownloadReportIcon };
