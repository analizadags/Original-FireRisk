import { Image, StyleSheet, Text, View } from "react-native";
import React, { useCallback } from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import LinearGradient from "react-native-linear-gradient";
import { BackArrowIcon } from "@src/assets/icons/BackArrowIcon";
import { useData } from "./useData";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import FormCustom from "@src/core/FormCustom/FormCustom";
import { colors } from "@src/theme/colors/colors";
import SecureRequirements from "@src/components/SecureRequirements/SecureRequirements";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";

const ResetPasswordScreen = () => {
  const {
    formFields,
    control,
    secureRequirements,
    visibleModal,
    isValid,
    onCancel,
    onConfirm,
  } = useData();
  const _renderModal = useCallback(
    () => (
      <ModalWrapper
        backIcon={<BackArrowIcon />}
        visible={visibleModal}
        headerText="Enter verification code"
        onClose={onCancel}
      >
        <View style={styles.modalContent}>
          <FormCustom formFields={formFields} control={control} />
          <SecureRequirements requirements={secureRequirements} />
        </View>
        <View>
          <ButtonDefault
            disabled={!isValid}
            type="primary"
            label="Confirm"
            handlePress={onConfirm}
          />
        </View>
      </ModalWrapper>
    ),

    [formFields, isValid, secureRequirements, visibleModal, onCancel, onConfirm]
  );
  return (
    <ScreenWrapper topEdge="off">
      <View style={{ flex: 1 }}>
        <LinearGradient
          start={{ x: 0.2, y: 0.4 }}
          end={{ x: 1.8, y: 0.8 }}
          locations={[0, 0.6]}
          colors={["#F5B434", "#BA2222"]}
          style={{ flex: 1 }}
        >
          <Image
            source={require("@src/assets/images/blur.png")}
            style={styles.image}
          />
          {_renderModal()}
        </LinearGradient>
      </View>
    </ScreenWrapper>
  );
};

export default ResetPasswordScreen;

const styles = StyleSheet.create({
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
