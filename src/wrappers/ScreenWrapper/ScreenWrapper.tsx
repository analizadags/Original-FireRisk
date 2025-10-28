import { colors } from "@src/theme/colors/colors";
import { FC } from "react";
import type { PropsWithChildren } from "react";
import { EdgeMode, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../../core/TextField/TextField";
import { View } from "react-native";

interface ScreenWrapperProps {
  topEdge: EdgeMode;
}
const ScreenWrapper: FC<PropsWithChildren<ScreenWrapperProps>> = ({
  children,
  topEdge = "additive",
}) => {
  return (
    <SafeAreaView
      style={{
        flex: 1,

        backgroundColor: colors.light.white,
      }}
      edges={{ top: topEdge }}
    >
      <View style={{ flex: 1 }}>{children}</View>
    </SafeAreaView>
  );
};

export default ScreenWrapper;
