import { StyleSheet, Text, View } from "react-native";
import React, { FC, useContext } from "react";
import { colors } from "@src/theme/colors/colors";
import {
  DemoContext,
  DemoContextProps,
} from "@src/screens/DemoScreen/DemoScreens";
interface IAnswerHeaderProp {
  icon: JSX.Element;
  section: string;
}
const AnswerHeader: FC<Partial<IAnswerHeaderProp>> = ({
  icon: _icon,
  section: _section,
}) => {
  const {
    question: { section, icon, type, article } = {},
  } = useContext<DemoContextProps | null>(DemoContext) as DemoContextProps;
  return (
    <View style={styles.container}>
      <View style={styles.block}>
        <View style={styles.blockIcon}>
          <View style={{ transform: [{ rotate: "-45deg" }] }}>
            {_icon ?? icon}
          </View>
        </View>
      </View>
      <Text style={styles.mainTitle}>{type}</Text>
      <Text style={styles.subTitle}>{article}</Text>
      <Text style={styles.sectionTitle}>
        <Text style={styles.sectionNumber}>{`Section ${
          _section ?? section
        }`}</Text>{" "}
        / 28.1F
      </Text>
    </View>
  );
};

export default AnswerHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    rowGap: 4,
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
    borderRightColor: colors.secondary.orange,
    borderBlockStartColor: colors.secondary.orange,
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    width: 92,
    borderRadius: 999,
  },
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
    color: colors.dark.darkGray,
  },
  sectionNumber: {
    color: colors.dark.black,
  },
});
