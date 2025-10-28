import { StyleSheet, ScrollView, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import HeaderDemo from "@src/components/HeaderDemo/HeaderDemo";
import QuestionContent from "@src/components/QuestionContent/QuestionContent";
import {
  useActionQuestions,
  QuestionsContext,
} from "@src/hooks/useActionQuestions";
import type { IQuestions } from "@src/consts/types";

const FireHazards = () => {
  const {
    currentAnswers,
    currentQuestion,
    questionList,
    questionHeader,
    visiblePrevBtn,
    handleSaveAndClose,
    handleNextQuestion,
    handlePrevQuestion,
  } = useActionQuestions("FIRE HAZARDS AND THEIR ELIMINATION OR CONTROL");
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
                  handleNextQuestion,
                  handlePrevQuestion,
                  handleSkip: () => {
                    console.log("SKIP");
                  },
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

export default FireHazards;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40,
  },
});
