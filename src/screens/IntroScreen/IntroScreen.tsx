import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import IntroSlider from "@src/components/IntroSlider/IntroSlider";
import { useAppSelector } from "@src/store/hooks";
import { selectIsOnBoard } from "@src/store/slice/appSlice";
import IntroCompleted from "@src/components/IntroCompleted/IntroCompleted";

const IntroScreen = () => {
  const isOnBoard = useAppSelector(selectIsOnBoard);
  return (
    <ScreenWrapper topEdge="off">
      {!isOnBoard ? <IntroSlider /> : <IntroCompleted />}
    </ScreenWrapper>
  );
};

export default IntroScreen;
