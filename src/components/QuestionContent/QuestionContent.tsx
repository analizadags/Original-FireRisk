import React, { FC } from "react";
import { StyleSheet, Text, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import QuestionHeader from "./QuestionHeader";
import QuestionFooter from "./QuestionFooter";
import AnswerTheQuestion from "./AnswerTheQuestion";
import ControlMeasures from "@src/components/ControlMeasures/ControlMeasures";

import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";

import type { IQuestion, TypeAnswer } from "@src/consts/types";
import type { IAnswerQuestionStore } from "@src/store/slice/questionSlice";
import { useData1 } from "./useData1";

const QuestionContent: FC = () => {
  const {
    // questionData,
    // question,
    // header,
    // clause,
    // icon,
    // section,
    // listAnswer,
    // typeAnswer,
    // visiblePrevBtn,
    // disabledNextBtn,
    // progress,
    setCountAnswer,

    
  } = useData();
  const {assessment,  question, header,currentAnswer,moreAnswer,answer,clause,icon,section,listAnswer,typeAnswer,visiblePrevBtn,disabledNextBtn, questionData,onInput,onInputMoreAnswer,onAdditionalAnswer,onAddAnswer}=useData1()
  return (
    questionData && (
      <View style={[styles.container]}>
        <View style={{ flex: 1, bottom: 20, justifyContent: "flex-end" }}>
          <KeyboardAwareScrollView contentContainerStyle={{ flex: 1 }}>
            <View style={{ flex: 1 }}>
              <QuestionHeader
                header={header}
                clause={clause}
                icon={icon}
                section={section}
              />
              <View
                style={{
                  rowGap: 10,
                  paddingHorizontal: 20,
                }}
              >
                <Text style={styles.questionLabel}>
                  QUESTION {" " + section}
                </Text>
                <Text style={styles.question}>{question}</Text>
              </View>
              <AnswerTheQuestion
                section={section}
                question={question}
                currentAnswers={currentAnswer}
                answer={(answer as unknown) as IAnswerQuestionStore}
                listAnswer={(listAnswer as unknown) as IQuestion[]}
                typeAnswer={typeAnswer as TypeAnswer}
                handleInputAnswer={    onInput
                }
                moreAnswer={moreAnswer}
                handleAdditionalAnswer={onAdditionalAnswer}
                handleMoreAnswer={onInputMoreAnswer}
              />

              <QuestionFooter
                progress={Number(assessment?.premises?.status)}
                onNext={() => {
                  onAddAnswer();
                }}
                visiblePrevBtn={Boolean(visiblePrevBtn)}
                disabledNextBtn={disabledNextBtn}
                onPrev={() => {
                  setCountAnswer((prev) => (prev !== 0 ? prev - 1 : prev));
                  questionData.handlePrevQuestion();
                }}
              />
            </View>
          </KeyboardAwareScrollView>
        </View>
      </View>
    )
  );
};

export default QuestionContent;

const styles = StyleSheet.create({
  container: {
    gap: 28,
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
    alignSelf: "center",
    justifyContent: "flex-end",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    // shadowColor: colors.primary.orange,
    // shadowRadius: 12,
    // shadowOpacity: 0.9,
    // shadowOffset: { width: 0, height: 5 },
  },
  questionLabel: {
    fontSize: 12,
    color: colors.secondary.blue,
    fontWeight: "bold",
  },
  question: { fontSize: 20, color: colors.dark.black, fontWeight: "600" },
});
