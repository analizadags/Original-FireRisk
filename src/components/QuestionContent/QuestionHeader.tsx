import {
  ImageSourcePropType,
  StyleSheet,
  Image,
  Text,
  View,
} from "react-native";
import { colors } from "@src/theme/colors/colors";
import FastImage, { Source } from "@d11/react-native-fast-image";
import React, { FC } from "react";

interface IQuestionHeaderProp {
  icon: string | number | ImageSourcePropType;
  section: string;
  header: string;
  clause: string;
}
const QuestionHeader: FC<IQuestionHeaderProp> = ({
  icon,
  section,
  header,
  clause,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.block}>
        <View style={styles.blockIcon}>
          <View style={{ transform: [{ rotate: "-45deg" }] }}>
            <FastImage
              resizeMode={FastImage.resizeMode.contain}
              style={styles.img}
              source={(icon as ImageSourcePropType) as Source}
            />
          </View>
        </View>
      </View>
      <Text style={styles.mainTitle}>{header}</Text>
      <Text style={styles.subTitle}>{clause}</Text>
      {section && (
        <Text style={styles.sectionTitle}>
          <Text style={styles.sectionNumber}>{`Section ${section}`}</Text> /
          <Text style={{ color: colors.dark.darkGray }}> 28.1F</Text>
        </Text>
      )}
    </View>
  );
};

export default QuestionHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    rowGap: 4,
    paddingBottom: 20,
  },
  block: {
    height: 104,
    width: 104,
    backgroundColor: colors.light.white,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  blockIcon: {
    borderWidth: 6,
    transform: [{ rotate: "45deg" }],
    borderColor: colors.light.lightGray,
    backgroundColor: colors.light.white,
    borderRightColor: colors.primary.orange,
    borderBlockStartColor: colors.primary.orange,
    alignItems: "center",
    justifyContent: "center",
    height: 80,
    width: 80,
    borderRadius: 999,
  },
  img: { width: 40, height: 40 },
  mainTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  subTitle: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.dark.black,
  },
  sectionNumber: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.dark.black,
  },
});
