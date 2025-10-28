import {
  ColorValue,
  StyleSheet,
  Text,
  View,
  ViewProps,
  ViewStyle,
} from "react-native";
import React, { FC } from "react";
import LinearGradient from "react-native-linear-gradient";
import { FireIndicatorIcon } from "@src/assets/icons/FreIndicatorIcon";
import FastImage from "@d11/react-native-fast-image";
import { colors } from "@src/theme/colors/colors";
import { string } from "yup";
type IStatusIndicator = "low" | "medium" | "hight";
interface FireRiskIndicatorProp {
  labelList?: string[];
  statusIndicator: IStatusIndicator;
}
const FireRiskIndicator: FC<FireRiskIndicatorProp> = ({
  labelList = ["LOW", "MEDIUM", "HIGHT"],
  statusIndicator = "medium",
}) => {
  const positionIndicator: Record<IStatusIndicator, ViewStyle["alignSelf"]> = {
    low: "flex-start",
    medium: "center",
    hight: "flex-end",
  };
  const progressEndColor: Record<IStatusIndicator, string> = {
    low: "##EC452010",
    medium: "#EC450920",
    hight: "#EC4520",
  };
  return (
    <View style={styles.indicatorContainer}>
      <View style={{ position: "relative", width: "100%" }}>
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1.8, y: 0.3 }}
          locations={[0, 0.4]}
          style={{ width: "100%", height: 8, borderRadius: 40 }}
          colors={["#F3D907", progressEndColor[statusIndicator]]}
        />
        <FastImage
          source={require("@src/assets/images/fireIndicator.png")}
          style={[
            styles.indicator,
            { alignSelf: positionIndicator[statusIndicator] },
          ]}
        />
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {labelList.map((label) => (
          <Text
            style={{
              paddingLeft: 10,
              textAlign: "center",
              fontSize: 10,
              color: colors.dark.darkGray,
            }}
          >
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
};

export default FireRiskIndicator;

const styles = StyleSheet.create({
  indicatorContainer: {
    borderWidth: 1,
    borderColor: colors.light.lightGray,
    borderRadius: 12,
    paddingVertical: 26,
    paddingHorizontal: 26,
    rowGap: 12,
  },
  indicator: {
    width: 48,
    height: 48,
    top: -24,
    position: "absolute",
  },
});
