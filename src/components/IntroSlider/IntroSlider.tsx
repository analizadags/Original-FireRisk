import React, { useCallback } from "react";
import { View, StyleSheet } from "react-native";
import AppIntroSlider from "react-native-app-intro-slider";
import { CircleArrowIcon } from "@src/assets/icons/CircleArrowIcon";
import { DoneIntroIcon } from "@src/assets/icons/DoneIntroIcon";
import { content } from "./content";
import ItemSlider from "./ItemSlider";
import { colors } from "@src/theme/colors/colors";
import { useNavigation } from "@react-navigation/native";
import { RootStackProp } from "@src/navigation/RootNavigation.types";

const IntroSlider = () => {
  const navigation = useNavigation<RootStackProp["navigation"]>();
  const onDone = useCallback(() => {
    navigation.navigate("LetsGoScreen");
  }, []);
  return (
    <View style={styles.container}>
      <AppIntroSlider
        onDone={onDone}
        renderNextButton={NextButton}
        renderDoneButton={DoneButton}
        dotStyle={styles.dotStyle}
        data={content}
        renderItem={({ item }) => <ItemSlider item={item} />}
      />
    </View>
  );
};

const NextButton = () => (
  <View>
    <CircleArrowIcon />
  </View>
);

const DoneButton = () => (
  <View>
    <DoneIntroIcon />
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  dotStyle: {
    borderWidth: 1,
    height: 8,
    width: 8,
    borderColor: colors.light.white,
  },
});

export default IntroSlider;
