import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC, Fragment, useCallback } from "react";
import { colors } from "@src/theme/colors/colors";
import { AnswerYesIcon } from "@src/assets/icons/AnswerYesIcon";
import { AnswerNoIcon } from "@src/assets/icons/AnswerNoIcon";
import { AnswerNAIcon } from "@src/assets/icons/AnswerNAIcon";
import TextField from "@src/core/TextField/TextField";
import AnswerMoreOption from "../AnswerMoreOption/AnswerMoreOption";
import type { TypeAnswer } from "@src/consts/types";
import type { Name } from "@src/core/FormCustom/FormCustom";
import type { AnswerTheQuestionProp, ITypeAnswerYF } from "./types";
import ControlMeasures from "../ControlMeasures/ControlMeasures";
import { string } from "yup";

const answers: ITypeAnswerYF[] = [
  {
    title: "Yes",
    icon: (isActive) => <AnswerYesIcon isActive={isActive} />,
  },
  {
    title: "No",
    icon: (isActive) => <AnswerNoIcon isActive={isActive} />,
  },
  {
    title: "N/A",
    icon: (isActive) => <AnswerNAIcon isActive={isActive} />,
  },
];
const AnswerTheQuestion: FC<AnswerTheQuestionProp> = ({
  section,
  question,
  listAnswer,
  currentAnswers,
  answer,
  typeAnswer,moreAnswer,  
  handleInputAnswer,
  handleAdditionalAnswer,handleMoreAnswer
}) => {
  const renderAnswerYN = useCallback(
    (withNA?: boolean) => {
      return (
        <View style={{ rowGap: 20 }}>
          <View style={styles.answersContainer}>
            {answers.map((_answer) =>
            
            {
              return  _answer.title.includes("N/A") && !withNA ? null : (
                <View key={_answer.title} style={styles.answer}>
                  <TouchableOpacity
                    onPress={() => {
                      handleInputAnswer(
                        _answer.title as string,
                        question
                      )
                    }}
                  >
                    {_answer.icon(
                        _answer.title.includes( question?.toString()) 
                    )}
                  </TouchableOpacity>
                  <Text style={styles.answerTitle}>{_answer.title}</Text>
                </View>
              )}
            )}
          </View>
          {answer && answer[question]?.toString()?.includes("Yes") && (
            <TextField
              label=""
              onChange={handleAdditionalAnswer}
              name={"additional" as unknown as Name}
              placeholder="type more details (optional)"
            />
          )}
          {answer &&
            ["no", "n/a", "unknown"].includes(
              answer[question]?.toString().toLowerCase()
            ) && (
              <ControlMeasures
                onChange={(text, typeAnswer) =>
                  handleAdditionalAnswer(text, typeAnswer)
                }
              />
            )}
        </View>
      );
    },
    [answers, answer, currentAnswers]
  );
  const renderAnswerList = useCallback(
    () => (
      <View style={{ paddingBottom: 20 }}>
        {listAnswer &&
          listAnswer.map((_answer) => (
            <Fragment key={String(_answer)}>
              <TextField
                value={ currentAnswers?.[String(_answer)]?.toString()}
                placeholder={currentAnswers && currentAnswers[_answer as string]?.toString()}
                name={_answer as unknown as Name}
                label={String(_answer)}
                onChange={(value) =>
                  handleInputAnswer(
                    value as string,
                    String(_answer ) !== "" ? _answer : question
                  )
                }
              />
            </Fragment>
          ))}
      </View>
    ),
    [listAnswer, answer, section, currentAnswers, question]
  );
  const renderMoreOption = useCallback(
    () => <AnswerMoreOption moreAnswer={moreAnswer} question={section} onInputMoreAnswer={handleMoreAnswer}/>,
    [listAnswer, answer, section, currentAnswers, question]
  );
  const answerTheQuestionByType: Record<TypeAnswer, any> = {
    ["y/n"]: () => renderAnswerYN(),
    ["y/n/na"]: () => renderAnswerYN(true),
    ["all"]: () => (
      <View style={{ rowGap: 10, paddingBottom: 20 }}>
        {renderAnswerList()}
        {renderMoreOption()}
      </View>
    ),
    ["answer"]: () => renderAnswerList(),
  };
  return (
    <View style={{ paddingHorizontal: 20, paddingVertical: 40 }}>
      {typeAnswer && answerTheQuestionByType?.[typeAnswer]()}
    </View>
  );
};

export default AnswerTheQuestion;

const styles = StyleSheet.create({
  answersContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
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
