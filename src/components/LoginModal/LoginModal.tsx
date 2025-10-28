import { StyleSheet, Text, View } from "react-native";
import React, { memo } from "react";
import ButtonIcon from "@src/core/ButtonIcon/ButtonIcon";
import { CloseIcon } from "@src/assets/icons/CloseIcon";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonText from "@src/core/ButtonText/ButtonText";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";

const LoginModal = () => {
  const {
    control,
    visibleModal,
    formFields,
    isDisableBtn,
    onSubmit,
    onClose,
    onSinUp,
    onForgotPassord,
  } = useData();
  return (
    visibleModal && (
      <ModalWrapper
        visible={visibleModal}
        heightModal="70%"
        headerText="Log in"
        onClose={onClose}
      >
        <View style={styles.container}>
          <FormCustom formFields={formFields} control={control} />
          <ButtonText
            position="left"
            label="Forgot password?"
            handlePress={onForgotPassord}
          />
        </View>
        <View style={{ rowGap: 10 }}>
          <ButtonDefault
            label="Log in"
            handlePress={onSubmit}
            type="primary"
            disabled={isDisableBtn}
          />
          <Text style={styles.text}>
            Don’t have an account?{" "}
            <ButtonText
              position="justify"
              label="SIGN UP"
              handlePress={onSinUp}
            />
          </Text>
        </View>
      </ModalWrapper>
    )
  );
};
export default LoginModal;

const styles = StyleSheet.create({
  container: { flex: 1, width: "100%", justifyContent: "flex-start" },
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  header: { width: "100%", paddingTop: 33, paddingBottom: 16 },
  modalContent: {
    backgroundColor: colors.light.white,
    borderRadius: 20,
    width: "100%",
    paddingBottom: 40,
    alignItems: "center",
    height: "70%",
    paddingHorizontal: 16,
    justifyContent: "flex-start",
  },

  icon: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  buttonWrapper: {
    width: "100%",
    paddingTop: 20,
  },
  headerText: {
    paddingTop: 24,
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  text: {
    textAlign: "center",
    fontWeight: "400",
    fontSize: 12,
    color: colors.dark.darkGray,
  },
});
