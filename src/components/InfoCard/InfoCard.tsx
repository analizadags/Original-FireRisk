import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import React, { FC } from "react";
import { StatusAssessments } from "../ListFireRiskAssessments/ListFireRiskAssessments";
import { colors } from "@src/theme/colors/colors";
interface InfoCardProp {
  status: StatusAssessments;
  countsPurchase: number;
}
const InfoCard: FC<InfoCardProp> = ({ status, countsPurchase }) => {
  const stylesCard: Record<
    StatusAssessments,
    ViewStyle & { img: string | number | ImageSourcePropType }
  > = {
    "in-progress": {
      backgroundColor: colors.light.cream,
      img: require("@src/assets/images/infoProgress.png"),
    },
    completed: {
      backgroundColor: colors.decorative.opacityGreen,
      img: require("@src/assets/images/infoCompleted.png"),
    },
    error: { backgroundColor: "red", img: "" },
  };
  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: stylesCard[status].backgroundColor },
      ]}
    >
      <View>
        <Text style={styles.text}>Assessment{"\n"}credits</Text>
        <Text style={styles.countText}>{countsPurchase}</Text>
      </View>
      <Image
        style={{ height: 48, width: 48, resizeMode: "contain" }}
        source={stylesCard[status].img as ImageSourcePropType}
      />
    </TouchableOpacity>
  );
};

export default InfoCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    width: "48%",
    padding: 16,
    columnGap: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  text: { fontSize: 10, fontWeight: "400", color: colors.dark.darkGray },
  countText: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.darkGray,
  },
});
