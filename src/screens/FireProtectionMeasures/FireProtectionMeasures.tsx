import { ScrollView, StyleSheet, Text, View } from "react-native";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import HeaderDemo from "@src/components/HeaderDemo/HeaderDemo";
import QuestionContent from "@src/components/QuestionContent/QuestionContent";
import {
  QuestionsContext,
  useActionQuestions,
} from "@src/hooks/useActionQuestions";
import type { IQuestions } from "@src/consts/types";

const FireProtectionMeasures = () => {
  const {
    currentAnswers,
    currentQuestion,
    questionList,
    questionHeader,
    visiblePrevBtn,
    handleSaveAndClose,
    handleNextQuestion,
    handlePrevQuestion,
  } = useActionQuestions("FIRE PROTECTION MEASURES");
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

export default FireProtectionMeasures;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 40,
  },
});
