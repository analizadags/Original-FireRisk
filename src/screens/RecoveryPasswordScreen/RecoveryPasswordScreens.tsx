import { Image, StyleSheet, Text, View } from "react-native";
import React, { useCallback } from "react";
import LinearGradient from "react-native-linear-gradient";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { MailIcon } from "@src/assets/icons/MailIcon";
import { InfoIcon } from "@src/assets/icons/InfoIcon";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import { BackArrowIcon } from "@src/assets/icons/BackArrowIcon";

const RecoveryPasswordScreen = () => {
  const {
    email,
    control,
    formFields,
    isValid,
    isEmailFound,
    visibleModal,
    onContinue,
    onReset,
    onCancel,
  } = useData();
  const _renderModal = useCallback(
    () => (
      <ModalWrapper
        headerText="Password recovery"
        visible={visibleModal}
        onClose={onCancel}
      >
        <View style={styles.modalContent}>
          <Text style={styles.stepHeaderText}>
            Enter your email address to request a password reset.
          </Text>
          <FormCustom formFields={formFields} control={control} />
        </View>
        <View style={styles.buttonContainer}>
          <ButtonDefault
            disabled={!isValid}
            type="primary"
            label="Reset password"
            handlePress={onReset}
          />
          <ButtonText position="center" label="Cancel" handlePress={onCancel} />
        </View>
      </ModalWrapper>
    ),

    [formFields, isValid, , visibleModal]
  );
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
        </LinearGradient>
        {_renderModal()}
        <ModalWrapper
          backIcon={<BackArrowIcon />}
          hiddenBackButton
          visible={isEmailFound}
          headerText=""
          onClose={() => {}}
        >
          <View style={styles.emailModalContent}>
            <Image
              style={styles.emailImage}
              source={require("@src/assets/images/mailCodeSend.png")}
            />
            <TitleWithSubtitle
              darkLetter
              textPosition="center"
              title="Verification code sent!"
              subTitle="An email containing 6-digit code has been sent to your email address:"
            />
            <View style={styles.emailAddressContainer}>
              <MailIcon />
              <Text style={styles.emailText}>{email}</Text>
            </View>
          </View>
          <View style={{ rowGap: 40 }}>
            <View style={styles.infoContainer}>
              <InfoIcon />
              <Text style={styles.infoText}>
                If the email does not arrive soon, check your spam folder.
              </Text>
            </View>
            <View>
              <ButtonDefault
                type="primary"
                handlePress={onContinue}
                label="Continue"
              />
            </View>
          </View>
        </ModalWrapper>
      </View>
    </ScreenWrapper>
  );
};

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
  buttonContainer: {
    rowGap: 20,
  },
  emailModalContent: {
    flex: 1,
    alignItems: "center",
    rowGap: 24,
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  emailImage: {
    width: 101,
    height: 101,
  },
  emailAddressContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    columnGap: 8,
    paddingTop: 12,
  },
  emailText: {
    fontWeight: "bold",
    fontSize: 12,
  },
  infoContainer: {
    marginHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 15,
    paddingHorizontal: 25,
    backgroundColor: colors.light.cream,
    columnGap: 12,
    borderRadius: 10,
  },
  infoText: {
    fontSize: 10,
    fontWeight: "400",
    color: colors.dark.black,
  },
});

export default RecoveryPasswordScreen;
