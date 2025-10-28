import { Image, StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import LinearGradient from "react-native-linear-gradient";
import SingUpModal from "@src/components/SingUpModal/SingUpModal";

const SingUpScreen = () => {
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
            style={{ width: "100%", height: "95%", resizeMode: "cover" }}
          />
          <SingUpModal />
        </LinearGradient>
      </View>
    </ScreenWrapper>
  );
};

export default SingUpScreen;

const styles = StyleSheet.create({});
