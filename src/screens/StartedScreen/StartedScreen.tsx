import { View, Text } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";

const StartedScreen = () => {
  return (
    <ScreenWrapper topEdge="additive">
      <View style={{ flex: 1 }}></View>
    </ScreenWrapper>
  );
};

export default StartedScreen;
