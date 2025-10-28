import { Image, StyleSheet, Text, View } from "react-native";
import React, { useCallback } from "react";
import LinearGradient from "react-native-linear-gradient";
import { colors } from "@src/theme/colors/colors";
import { LogoIcon } from "@src/assets/icons/LogoIcon";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { AccountIcon } from "@src/assets/icons/AccountIcon";
import { LoginIcon } from "@src/assets/icons/LoginIcon";
import { StackActions, useNavigation } from "@react-navigation/native";
import { RootStackProp } from "@src/navigation/RootNavigation.types";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
const IntroCompleted = () => {
  const navigation = useNavigation<RootStackProp["navigation"]>();
  const handleCreateAccount = useCallback(() => {
    navigation.dispatch(
      StackActions.push("AuthScreen", { routeName: "SingUpScreen" })
    );
  }, []);
  const handleLogin = useCallback(() => {
    navigation.dispatch(
      StackActions.push("AuthScreen", { routeName: "LoginScreen" })
    );
  }, []);

  return (
    <LinearGradient
      start={{ x: 0.2, y: 0.4 }}
      end={{ x: 1.8, y: 0.8 }}
      locations={[0, 0.6]}
      colors={["#F5B434", "#BA2222"]}
      style={styles.container}
    >
      <Image
        source={require("@src/assets/images/flames.png")}
        style={styles.flamesImage}
      />
      <View style={styles.contentWrapper}>
        <View style={styles.logoAndTextContainer}>
          <LogoIcon />
          <Text style={styles.mainText}>
            The most user friendly{"\n"}
            <Text style={styles.boldText}>Fire Risk Assessment App{"\n"}</Text>
            available
          </Text>
        </View>
        <View style={styles.buttonContainer}>
          <ButtonDefault
            label="Create a free account"
            type="white"
            handlePress={handleCreateAccount}
            icon={<AccountIcon />}
          />
          <ButtonDefault
            label="Log in"
            type="primary"
            handlePress={handleLogin}
            icon={<LoginIcon />}
          />
          <Text style={styles.footerText}>
            Created and endorsed by British Firefighters
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

export default IntroCompleted;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  flamesImage: {
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    height: "53%",
    width: "99%",
  },
  contentWrapper: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 50,
  },
  logoAndTextContainer: {
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: "25%",
  },
  mainText: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "400",
    color: colors.light.white,
    marginTop: 20,
  },
  boldText: {
    fontWeight: "bold",
  },
  buttonContainer: {
    paddingVertical: 12,
    gap: 12,
  },
  footerText: {
    paddingTop: 24,
    textAlign: "center",
    fontWeight: "400",
    color: colors.light.white,
  },
});
