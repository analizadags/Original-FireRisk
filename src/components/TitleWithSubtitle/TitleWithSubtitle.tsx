import { View, Text, StyleSheet, TextStyle } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
type TextPosition = "center" | "left";
interface TitleWithSubtitleProps {
  title?: string;
  label?: string;
  titleSize?: TextStyle["fontSize"];
  subTitle?: string;
  darkLetter?: boolean;
  textPosition?: TextPosition;
}

const TitleWithSubtitle: FC<TitleWithSubtitleProps> = ({
  title,
  titleSize = 24,
  subTitle,
  label,
  darkLetter,
  textPosition,
}) => {
  return (
    <View
      style={[
        styles.container,
        textPosition === "center" && { paddingHorizontal: 2 },
      ]}
    >
      {title && (
        <Text
          numberOfLines={2}
          style={[
            styles.title,
            darkLetter && styles.darkTitle,
            { textAlign: textPosition, fontSize: titleSize },
          ]}
        >
          {title}
        </Text>
      )}
      {label && (
        <Text
          style={{
            fontSize: 14,
            fontWeight: "400",
            color: colors.dark.darkGray,
          }}
        >
          {label}
        </Text>
      )}
      {subTitle && (
        <Text
          style={[
            styles.subTitle,
            darkLetter && styles.darkSubTitle,
            { textAlign: textPosition },
          ]}
        >
          {subTitle}
        </Text>
      )}
    </View>
  );
};

export default TitleWithSubtitle;

const styles = StyleSheet.create({
  container: {
    rowGap: 12,
    paddingVertical: 16,
    paddingHorizontal: 26,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  darkTitle: {
    color: colors.dark.black,
  },
  subTitle: {
    fontSize: 14,
    color: "#ffffff9f",
    fontWeight: "400",
  },
  darkSubTitle: {
    color: colors.dark.darkGray,
  },
});
