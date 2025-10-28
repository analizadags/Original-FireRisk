import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import FastImage from "@d11/react-native-fast-image";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";

const ReportSubmitted = () => {
  const { actionsReportList, onGoDashboard } = useData();
  return (
    <ScreenWrapper topEdge="additive">
      <View style={{ flex: 1, paddingHorizontal: 20 }}>
        <View style={styles.header}>
          <FastImage
            resizeMode={FastImage.resizeMode.contain}
            style={{ alignSelf: "center", width: 86, height: 86 }}
            source={require("@src/assets/images/reportSubmitted.png")}
          />
          <TitleWithSubtitle
            darkLetter
            textPosition="center"
            title="Success"
            subTitle="Your report has been successfully submitted."
          />
        </View>
        <View style={styles.actionsBlock}>
          {actionsReportList.map((action) => (
            <TouchableOpacity style={styles.action} onPress={action.onPress}>
              <View style={styles.imgBlock}>
                <FastImage source={action.icon} style={styles.img} />
              </View>
              <Text style={styles.label}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={{ paddingBottom: 40 }}>
        <ButtonDefault
          type="primary"
          label="Go to dashboard"
          handlePress={onGoDashboard}
        />
      </View>
    </ScreenWrapper>
  );
};

export default ReportSubmitted;

const styles = StyleSheet.create({
  header: {
    paddingTop: 52,
    rowGap: 16,
    paddingBottom: 32,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
  },
  actionsBlock: {
    paddingTop: 40,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  action: {
    width: Dimensions.get("window").width / 4,
    justifyContent: "center",
    alignItems: "center",
    rowGap: 8,
  },
  imgBlock: {
    height: 48,
    width: 48,
    borderRadius: 999,
    backgroundColor: colors.secondary.lightOrange,
    alignItems: "center",
    justifyContent: "center",
  },
  img: { width: 20, height: 20 },
  label: {
    fontSize: 10,
    fontWeight: "500",
    color: colors.dark.black,
    textAlign: "center",
  },
});
