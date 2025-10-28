import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import {
  QuestionsContext,
  useActionQuestions,
} from "@src/hooks/useActionQuestions";
import { ScrollView } from "react-native-gesture-handler";
import HeaderDemo from "@src/components/HeaderDemo/HeaderDemo";
import { IQuestions } from "@src/consts/types";
import QuestionContent from "@src/components/QuestionContent/QuestionContent";
import { useData } from "./useData";

const FireActionPlan = () => {
  const {
    currentAnswers,
    currentQuestion,
    questionList,
    visiblePrevBtn,
    questionHeader,
    handleNextQuestion,
    handlePrevQuestion,
    handleSaveAndClose,
  } = useActionQuestions("FIRE RISK ASSESSMENT MATRIX");
  const { onViewSummary } = useData();
  return (
    <ScreenWrapper topEdge="off">
      <ScrollView>
        <>
          <HeaderDemo
            header={questionHeader}
            handleSaveAndClose={handleSaveAndClose}
          />
          <View style={[styles.container]}>
            <QuestionsContext.Provider
              value={{
                questionData: {
                  currentAnswers: currentAnswers,
                  progress: 0.2,
                  currentQuestion: currentQuestion,
                  type: questionList?.type as IQuestions["type"],
                  questions: (questionList?.questions as unknown) as IQuestions,
                  visiblePrevBtn: visiblePrevBtn,
                  handleSaveAndClose,
                  handleNextQuestion: onViewSummary,
                  handlePrevQuestion,
                },
              }}
            >
              <QuestionContent />
            </QuestionsContext.Provider>
          </View>
        </>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default FireActionPlan;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40,
  },
});
