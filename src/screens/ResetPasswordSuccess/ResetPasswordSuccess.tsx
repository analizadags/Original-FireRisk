import { Image, StyleSheet, Text, View } from "react-native";
import React, { useCallback } from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { useAppDispatch } from "@src/store/hooks";
import { setIsAuthorized } from "@src/store/slice/userSlice";

const ResetPasswordSuccess = () => {
  const dispatch = useAppDispatch();
  const onGoToDashboard = useCallback(() => {
    dispatch(setIsAuthorized());
  }, [dispatch]);

  return (
    <ScreenWrapper topEdge="additive">
      <View
        style={{
          flex: 1,
          alignItems: "center",
          rowGap: 24,
          paddingVertical: 100,
        }}
      >
        <Image
          style={{
            width: 101,
            height: 101,
            resizeMode: "contain",
          }}
          source={require("@src/assets/images/resetPasswordSuccess.png")}
        />
        <TitleWithSubtitle
          textPosition="center"
          title="Success!"
          darkLetter
          subTitle="Your password has been successfully reset."
        />
      </View>

      <View style={{ paddingBottom: 42 }}>
        <ButtonDefault
          type="primary"
          label="Go to dashboard"
          handlePress={onGoToDashboard}
        />
      </View>
    </ScreenWrapper>
  );
};

export default ResetPasswordSuccess;

const styles = StyleSheet.create({});
