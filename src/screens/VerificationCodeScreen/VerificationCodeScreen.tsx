import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import LinearGradient from "react-native-linear-gradient";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import { colors } from "@src/theme/colors/colors";
import InputOTP from "@src/core/InputOTP/InputOTP";
import { useData } from "./useData";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { BackArrowIcon } from "@src/assets/icons/BackArrowIcon";

const VerificationCodeScreen = () => {
  const {
    control,
    formFields,
    isValid,
    visibleModal,
    handleResendCode,
    onCancel,
    onConfirm,
  } = useData();
  return (
    <ScreenWrapper topEdge="off">
      <View style={styles.container}>
        <LinearGradient
          start={{ x: 0.2, y: 0.4 }}
          end={{ x: 1.8, y: 0.8 }}
          locations={[0, 0.6]}
          colors={["#F5B434", "#BA2222"]}
          style={styles.gradient}
        >
          <Image
            source={require("@src/assets/images/blur.png")}
            style={styles.image}
          />
          <ModalWrapper
            backIcon={<BackArrowIcon />}
            visible={visibleModal}
            headerText="Enter verification code"
            onClose={onCancel}
          >
            <View style={styles.modalContent}>
              <Text style={styles.stepHeaderText}>
                Enter your email address to request a password reset.
              </Text>
              <FormCustom formFields={formFields} control={control} />
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "400",
                  color: colors.dark.gray,
                  textAlign: "center",
                  paddingTop: 34,
                  m: 12,
                }}
                onPress={handleResendCode}
              >
                Didn’t receive code?{" "}
                <ButtonText
                  position="center"
                  label="Resend code "
                  handlePress={handleResendCode}
                />
              </Text>
            </View>

            <View style={{ paddingVertical: 16 }}>
              <ButtonDefault
                disabled={!isValid}
                type="primary"
                label="Confirm"
                handlePress={onConfirm}
              />
            </View>
          </ModalWrapper>
        </LinearGradient>
      </View>
    </ScreenWrapper>
  );
};

export default VerificationCodeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: "95%",
    resizeMode: "cover",
  },
  modalContent: {
    flex: 1,
    width: "100%",
  },
  stepHeaderText: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.gray,
  },
});
