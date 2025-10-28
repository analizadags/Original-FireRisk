import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { AnswerYesIcon } from "@src/assets/icons/AnswerYesIcon";
import { AnswerNoIcon } from "@src/assets/icons/AnswerNoIcon";
import { AnswerNAIcon } from "@src/assets/icons/AnswerNAIcon";
import React, { useContext, useEffect } from "react";
import { colors } from "@src/theme/colors/colors";
import {
  DemoContext,
  DemoContextProps,
} from "@src/screens/DemoScreen/DemoScreens";
interface IAnswerType {
  icon: (isActive: boolean) => JSX.Element;
  title: string;
}

const answers: IAnswerType[] = [
  {
    title: "Yes",
    icon:(isActive=false)=> <AnswerYesIcon isActive={isActive}/>,
  },
  {
    title: "No",
    icon:(isActive=false)=> <AnswerNoIcon isActive={isActive} />,
  },
  {
    title: "N/A",
    icon:(isActive=false) =><AnswerNAIcon isActive={isActive}  />,
  },
];
const DemoAnswer = () => {
  const {
    question: { question, section, typeAnswerRequired },
  } = useContext(DemoContext) as DemoContextProps;
  const [_answer, setAnswer] = React.useState<string>("");
  useEffect(() => {
    setAnswer("")
  },[question])
  return (
    <View style={styles.content}>
      <Text style={styles.questionNumber}>QUESTION {section}</Text>
      <Text style={styles.questionText}>{question}</Text>
      <View style={styles.answersContainer}>
        {answers.map((answer) =>
          typeAnswerRequired && answer.title.includes("N/A") ? null : (
            <View key={answer.title} style={styles.answer}>
              <TouchableOpacity onPress={()=>{setAnswer(answer.title)}}>{answer.icon(answer.title === _answer )}</TouchableOpacity>
              <Text style={styles.answerTitle}>{answer.title}</Text>
            </View>
          )
        )}
      </View>
    </View>
  );
};

export default DemoAnswer;

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    justifyContent: "space-evenly",
    width: "100%",
    rowGap: 12,
  },
  questionNumber: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.secondary.blue,
  },
  questionText: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  answersContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
  },
  answer: {
    alignItems: "center",
    rowGap: 12,
  },
  answerTitle: {
    fontSize: 14,
    color: colors.dark.black,
  },
});
