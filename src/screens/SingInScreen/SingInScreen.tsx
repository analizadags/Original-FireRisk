import React from "react";
import {
  Image,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { TouchIdIcon } from "@src/assets/icons/TouchIdIcon";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

const SignInScreen = () => {
  const {
    control,
    formFields,
    user,
    visibleModal,
    onClose,
    onForgotPassword,
    onLogin,
    onTouchId,
  } = useData();

  return (
    <ScreenWrapper topEdge="off">
      <LinearGradient
        start={{ x: 0.2, y: 0.4 }}
        end={{ x: 1.8, y: 0.8 }}
        locations={[0, 0.6]}
        colors={["#F5B434", "#BA2222"]}
        style={styles.gradient}
      >
        <View style={styles.logoContainer}>
          <Image
            style={styles.logo}
            source={require("@src/assets/images/logo.png")}
          />
          <Text style={styles.title}>Fire Risk Assessment</Text>
        </View>

        <ModalWrapper visible={visibleModal} headerText="" onClose={onClose}>
          <KeyboardAwareScrollView>
            <View style={styles.modalContent}>
              <Image
                style={styles.avatar}
                source={require("@src/assets/images/userAvatar.png")}
              />
              <Text style={styles.userName}>
                {user?.firstName?.substring(0, 3) + "****"}
              </Text>
              <FormCustom formFields={formFields} control={control} />
            </View>
            <View style={styles.buttonContainer}>
              <ButtonDefault
                type="primary"
                label="Log in"
                handlePress={onLogin}
              />
              <TouchableOpacity onPress={onTouchId}>
                <TouchIdIcon />
              </TouchableOpacity>
              <ButtonText
                position="center"
                label="Forgot password?"
                handlePress={onForgotPassword}
              />
            </View>
          </KeyboardAwareScrollView>
        </ModalWrapper>
      </LinearGradient>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    paddingTop: 62,
  },
  logoContainer: {
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    rowGap: 2,
  },
  logo: {
    width: 108,
    height: 108,
    resizeMode: "cover",
  },
  title: {
    textAlign: "center",
    color: colors.light.white,
    fontSize: 20,
    fontWeight: "600",
  },
  modalContent: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-start",
    alignItems: "center",
  },
  avatar: {
    width: 85,
    height: 85,
    resizeMode: "cover",
  },
  userName: {
    fontSize: 14,
    paddingTop: 16,
    paddingBottom: 32,
    fontWeight: "400",
    color: colors.dark.gray,
  },
  buttonContainer: {
    alignItems: "center",
    rowGap: 18,
  },
});

export default SignInScreen;
