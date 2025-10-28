import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ButtonText from "@src/core/ButtonText/ButtonText";
import SecureRequirements from "../SecureRequirements/SecureRequirements";
import { CheckBoxIcon } from "@src/assets/icons/ChecBoxIcon";
import { ActiveCheckBoxIcon } from "@src/assets/icons/ActiveCheckBoxIcon";

const SingUpModal = () => {
  const {
    formFields,
    control,
    isValid,
    activeStep,
    visibleModal,
    secureRequirements,
    subHeader,
    isCheckedTerms,
    isFirstStep,
    setIsCheckedTerms,
    onRegister,
    onLogin,
    onNext,
    onPrev,
    onClose,
  } = useData();
  return (
    <ModalWrapper
      visible={visibleModal}
      headerText="Create a free account"
      showSteps
      heightModal="88%"
      stepsLength={2}
      activeStep={activeStep}
      onClose={isFirstStep ? onClose : onPrev}
    >
      <View style={styles.container}>
        <View style={{ flex: 1 }}>
          <Text style={styles.stepHeaderText}>{subHeader}</Text>
          <FormCustom formFields={formFields} control={control} />
          {!isFirstStep && (
            <SecureRequirements requirements={secureRequirements} />
          )}
        </View>
        {isFirstStep ? (
          <View style={{ rowGap: 16 }}>
            <ButtonDefault
              label="Next"
              handlePress={onNext}
              type="primary"
              disabled={!isValid}
            />
            <Text style={styles.text}>
              Already have an account?{" "}
              <ButtonText
                position="justify"
                label="LOG IN"
                handlePress={onLogin}
              />
            </Text>
          </View>
        ) : (
          <View style={{}}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                columnGap: 9,
                paddingVertical: 32,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  setIsCheckedTerms(!isCheckedTerms);
                }}
              >
                {!isCheckedTerms ? <CheckBoxIcon /> : <ActiveCheckBoxIcon />}
              </TouchableOpacity>
              <Text>
                Agree to{" "}
                <ButtonText
                  position="center"
                  label="Terms of Use"
                  handlePress={() => {}}
                />{" "}
                and{" "}
                <ButtonText
                  position="center"
                  label="Privacy Policy"
                  handlePress={() => {}}
                />
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <ButtonDefault
                type="outline"
                lineColor={colors.decorative.red}
                label="Back"
                handlePress={onPrev}
                isGroupButton
              />
              <ButtonDefault
                disabled={!isValid}
                type="primary"
                label="Register"
                handlePress={onRegister}
                isGroupButton
              />
            </View>
          </View>
        )}
      </View>
    </ModalWrapper>
  );
};
export default SingUpModal;

const styles = StyleSheet.create({
  container: { flex: 1, width: "100%" },
  stepHeaderText: {
    fontSize: 14,
    paddingTop: 28,
    paddingBottom: 24,
    fontWeight: "600",
    color: colors.dark.black,
  },
  text: {
    textAlign: "center",
    fontWeight: "400",
    fontSize: 12,
    color: colors.dark.darkGray,
  },
});
