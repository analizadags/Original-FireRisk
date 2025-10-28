import { StyleSheet } from "react-native";
import React, { createContext, useCallback, useEffect, useState } from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import ModalCustom from "@src/core/ModalCustom/ModalCustom";
import HeaderDemo from "@src/components/HeaderDemo/HeaderDemo";
import DemoContent from "@src/components/DemoContent/DemoContent";
import { useNavigation } from "@react-navigation/native";
import { RootStackProp } from "@src/navigation/RootNavigation.types";
import { SmokingIcon } from "@src/assets/icons/SmokingIcon";
import { HeatersIcon } from "@src/assets/icons/HeatersIcon";
import { HousekeepingIcon } from "@src/assets/icons/HousekeepingIcon";
interface IQuestion {
  section: string;
  type: string;
  article: string;
  question: string;
  icon: JSX.Element;
  typeAnswerRequired?: boolean;
}
export interface DemoContextProps {
  onSkip: () => void;
  onNext: () => void;
  progress: number;
  question: IQuestion;
}
export const DemoContext = createContext<DemoContextProps | null>(null);

const DemoScreens = () => {
  const navigation = useNavigation<RootStackProp["navigation"]>();

  const [visible, setVisible] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0.24);
  const [numberQuestion, setNumberQuestion] = useState<number>(0);

  const questionList: IQuestion[] = [
    {
      article: "(Clause 13 and Annex B)",
      type: "Smoking",
      section: "8.2B",
      question: "Is smoking prohibited in the appropriate areas?",
      icon: <SmokingIcon />,
    },

    {
      article: "(Clause 13 and Annex B)",
      type: "Portable Heaters, Heating and Ventilation Systems",
      section: "10.1",
      question:
        "Is there satisfactory control over the use of portable heaters?",
      icon: <HeatersIcon />,
    },
    {
      article: "(Clause 13 and Annex B)",
      type: "Housekeeping",
      section: "13.1",
      question: "Is the overall standard of housekeeping adequate?",
      icon: <HousekeepingIcon />,
      typeAnswerRequired: true,
    },
  ];
  const onCloseModal = useCallback(() => {
    setVisible(false);
  }, []);

  const onSkip = useCallback(() => {
    navigation.navigate("ReportScreen");
  }, []);

  const onNext = useCallback(() => {
    setNumberQuestion(
      questionList.length > numberQuestion + 1
        ? numberQuestion + 1
        : numberQuestion
    );
    setProgress((prevProgress) => prevProgress * 2);
  }, [numberQuestion]);

  useEffect(() => {
    if (progress > 1) {
      onSkip();
    }
    return () => {};
  }, [progress]);

  return (
    <ScreenWrapper topEdge="off">
      <ModalCustom visible={visible} onClose={onCloseModal} />
      <HeaderDemo handleSaveAndClose={() => {}} />
      <DemoContext.Provider
        value={{
          onSkip,
          onNext,
          progress,
          question: questionList[numberQuestion],
        }}
      >
        <DemoContent />
      </DemoContext.Provider>
    </ScreenWrapper>
  );
};

export default DemoScreens;

const styles = StyleSheet.create({});
