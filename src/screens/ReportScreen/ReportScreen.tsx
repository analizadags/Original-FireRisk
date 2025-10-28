import { Image, StyleSheet, View } from "react-native";
import React, { useCallback } from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { AccountIcon } from "@src/assets/icons/AccountIcon";
import { useAppDispatch } from "@src/store/hooks";
import { setIsOnBoard } from "@src/store/slice/appSlice";
import { useNavigation } from "@react-navigation/native";
import type { RootStackProp } from "@src/navigation/RootNavigation.types";

const ReportScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<RootStackProp["navigation"]>();
  const handleIsOnBoard = useCallback(() => {
    dispatch(setIsOnBoard());
    navigation.navigate("IntroScreen");
  }, []);

  return (
    <ScreenWrapper topEdge="additive">
      <View style={{ paddingTop: "25%", alignItems: "center" }}>
        <Image
          source={require("@src/assets/images/ReportHeader.png")}
          style={{ position: "absolute", top: -45 }}
        />
        <Image
          source={require("@src/assets/images/Report.png")}
          style={{ width: "90%", height: "85%", resizeMode: "contain" }}
        />
      </View>
      <ButtonDefault
        type="primary"
        label="Create a free account"
        handlePress={handleIsOnBoard}
        icon={<AccountIcon />}
      />
    </ScreenWrapper>
  );
};

export default ReportScreen;

const styles = StyleSheet.create({});
