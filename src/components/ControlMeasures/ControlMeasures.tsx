import {
  StyleSheet,
  TextInput,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import PopoverWrapper from "@src/wrappers/PopoverWrapper/PopoverWrapper";
import { InfoIcon } from "@src/assets/icons/InfoIcon";
import { DropDownIcon } from "@src/assets/icons/DropDownIcon";
import MenuWrapper from "@src/wrappers/MenuWrapper/MenuWrapper";
import { useData } from "./useData";

interface ControlMeasuresProp {
  onChange: (answer: string, type?: string) => {};
}
interface IPopoverQuestion {
  section: string;
  question: string;
}

const popoverQuestionList: IPopoverQuestion[] = [
  {
    section: "7.2B",
    question: "Is portable appliance testing (PAT) carried out?",
  },
];

const ControlMeasures: FC<ControlMeasuresProp> = ({ onChange }) => {
  const { selectedAnswer, menuOptions } = useData();

  return (
    <View style={{ flex: 1, paddingHorizontal: 20 }}>
      <View style={{ rowGap: 8, paddingBottom: 16 }}>
        <Text style={styles.header}>CONTROL MEASURES AND TIME REQUIRED</Text>
        <Text style={styles.subHeader}>
          Brief details of your recommended solution.
        </Text>
      </View>
      <View style={styles.card}>
        <View style={{ width: 80 }}>
          <PopoverWrapper
            from={() => (
              <View style={styles.popover}>
                <Text style={styles.header}>7.2B</Text>
                <InfoIcon />
              </View>
            )}
          >
            <PopoverContent
              section={popoverQuestionList[0].section}
              question={popoverQuestionList[0].question}
            />
          </PopoverWrapper>
        </View>
        <View>
          <View style={styles.input}>
            <TextInput
              onChangeText={(text) => onChange(text)}
              multiline
              numberOfLines={2}
              placeholder="type control measures"
            />
          </View>
          <View style={{ width: 220, rowGap: 6 }}>
            <Text>Time required</Text>
            <MenuWrapper options={menuOptions(popoverQuestionList[0].question)}>
              <View style={[styles.input, styles.dropDown]}>
                <Text>
                  {selectedAnswer[popoverQuestionList[0].question] || "1 month"}
                </Text>
                <DropDownIcon />
              </View>
            </MenuWrapper>
          </View>
        </View>
      </View>
    </View>
  );
};
const PopoverContent = ({ section, question }: IPopoverQuestion) => (
  <View style={{ columnGap: 12 }}>
    <Text style={styles.header}>QUESTION {section}</Text>
    <Text style={styles.subHeader}>{question}</Text>
  </View>
);
export default ControlMeasures;

const styles = StyleSheet.create({
  header: { fontSize: 12, fontWeight: "bold", color: colors.secondary.blue },
  subHeader: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.dark.black,
    lineHeight: 18,
  },
  card: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    padding: 16,
    backgroundColor: colors.light.cream,
    borderRadius: 12,
  },
  popover: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    alignSelf: "flex-start",
    columnGap: 4,
  },
  input: {
    backgroundColor: colors.light.white,
    width: 170,
    height: 40,
    padding: 8,
    marginBottom: 16,
    maxHeight: 70,
    justifyContent: "center",
    borderRadius: 8,
    borderColor: colors.light.lightGray,
    borderWidth: 1,
  },
  dropDown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
});
