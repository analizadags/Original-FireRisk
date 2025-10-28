import {
  Image,
  StyleSheet,
  Text,
  View,
  ColorValue,
  Dimensions,
} from "react-native";
import React, { FC } from "react";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import FastImage from "@d11/react-native-fast-image";

import MenuWrapper from "@src/wrappers/MenuWrapper/MenuWrapper";

import { MarkerIcon } from "@src/assets/icons/MarkerIcon";
import { MoreIcon } from "@src/assets/icons/MoreIcon";
import { CalendarCardIcon } from "@src/assets/icons/CalendarCardIcon";

import { colors } from "@src/theme/colors/colors";

import { formatDate } from "@src/utils/formatDate";
import { useData } from "./useData";

import type { IAssessment } from "../../store/slice/assessment.types";

interface AssessmentCardProps {
  assessment: IAssessment;
  borderColor: ColorValue;
  onPress: () => void;
}

const AssessmentCard: FC<AssessmentCardProps> = ({
  assessment,
  onPress,
  borderColor = colors.primary.opacitOrange,
}) => {
  console.log("🚀 ~ assessment:", assessment);
  const { imgPath, menuOptions } = useData(assessment);
  return (
    <View
      style={[styles.container, { borderColor: borderColor }]}
      // onPress={onPress}
    >
      <View style={styles.innerContainer}>
        <View style={styles.content}>
          <View style={styles.imageContainer}>
            <FastImage
              style={styles.image}
              source={{ uri: assessment?.premises?.photo }}
            />
          </View>
          <View>
            <Text style={styles.title}>{assessment.name}</Text>
            <View style={styles.location}>
              <MarkerIcon />
              <Text style={styles.address}>{assessment.address}</Text>
            </View>
          </View>
        </View>
        <MenuWrapper options={menuOptions}>
          <MoreIcon />
        </MenuWrapper>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: 10,
        }}
      >
        <View
          style={{
            alignItems: "center",
            rowGap: 5,
            justifyContent: "center",
            width: Dimensions.get("window").width / 4,
          }}
        >
          <Text style={{ fontSize: 9 }}>Date</Text>
          <CalendarCardIcon />
          <Text style={styles.textBottom}>
            {formatDate(new Date(assessment.dateOfAssessment))}
          </Text>
        </View>
        <View
          style={{
            borderRightWidth: 1,
            borderColor: colors.light.lightGray,
            height: 14,
          }}
        />
        <View
          style={{
            alignItems: "center",
            rowGap: 5,
            width: Dimensions.get("window").width / 4,
          }}
        >
          <Text style={{ fontSize: 9 }}>Status</Text>
          {assessment.completed ? (
            <AnimatedCircularProgress
              size={24}
              width={3}
              backgroundWidth={3}
              fill={assessment?.status || 0}
              tintColor="#F1E812"
              tintTransparency={false}
              rotation={360}
              arcSweepAngle={360}
              backgroundColor={colors.light.lightGray}
            />
          ) : (
            <FastImage
              style={{ width: 24, height: 24 }}
              resizeMode={FastImage.resizeMode.cover}
              source={require("@src/assets/images/completed.png")}
            />
          )}
          <Text style={styles.textBottom}>
            {!assessment.completed ? "100%" : "0%"}
          </Text>
        </View>
        <View
          style={{
            borderRightWidth: 1,
            borderColor: colors.light.lightGray,
            height: 14,
          }}
        />
        <View
          style={{
            alignItems: "center",
            rowGap: 5,
            width: Dimensions.get("window").width / 4,
          }}
        >
          <Text style={{ fontSize: 9 }}>PROPERTY TYPE</Text>
          <Image source={imgPath} style={{ width: 24, height: 24 }} />

          <Text style={styles.textBottom}>{assessment.propertyType}</Text>
        </View>
      </View>
    </View>
  );
};

export default AssessmentCard;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  innerContainer: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
    paddingBottom: 10,
  },
  content: {
    flexDirection: "row",
    gap: 12,
    alignItems: "flex-start",
  },
  imageContainer: {
    width: 48,
    height: 48,
    borderRadius: 4,
    overflow: "hidden",
  },
  image: {
    width: 48,
    height: 48,
    resizeMode: "cover",
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.dark.black,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 5,
  },
  address: {
    fontWeight: "400",
    fontSize: 12,
    color: colors.dark.darkGray,
  },
  textBottom: {
    textAlign: "center",
    fontSize: 10,
    color: colors.dark.black,
    fontWeight: "500",
  },
});
