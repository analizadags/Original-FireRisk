import { View, Text, Image, StyleSheet } from "react-native";
import React, { useCallback } from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { ArrowRightIcon } from "@src/assets/icons/ArrowRightIcon";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import { useNavigation } from "@react-navigation/native";
import { RootStackProp } from "@src/navigation/RootNavigation.types";

const LetsGoScreen = () => {
  const navigation = useNavigation<RootStackProp["navigation"]>();
  const onPressContinue = useCallback(() => {
    navigation.navigate("DemoScreen");
  }, []);

  return (
    <ScreenWrapper topEdge="additive">
      <View style={styles.container}>
        <TitleWithSubtitle
          title="Let’s get started!"
          subTitle="Don't spend hundreds on a Fire Risk Assessment. Complete it yourself with our easy, user-friendly, step-by-step process!"
          darkLetter
        />
        <Image
          source={require("@src/assets/images/VideoPreview.png")}
          style={styles.image}
        />
        <View style={styles.textContainer}>
          <Text style={styles.text}>
            <Text style={styles.textBold}>England</Text> and
            <Text style={styles.textBold}>
              {" "}
              Wales, Scotland, Northern Ireland and Worldwide Fire Risk
              Assessments
            </Text>{" "}
            available.
          </Text>
          <Text style={styles.description}>
            Wherever your premises is located, you can be sure we have you
            covered under all legal Fire Safety obligations.
          </Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <ButtonDefault
          label="Continue"
          handlePress={onPressContinue}
          type="primary"
          icon={<ArrowRightIcon />}
        />
      </View>
    </ScreenWrapper>
  );
};

export default LetsGoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 72,
    alignItems: "center",
    gap: 42,
  },
  image: {
    overflow: "hidden",
    borderRadius: 20,
    width: "90%",
    height: 200,
    resizeMode: "contain",
  },
  textContainer: {
    paddingHorizontal: 16,
    gap: 18,
  },
  text: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  textBold: {
    fontWeight: "bold",
    color: colors.dark.black,
  },
  description: {
    fontSize: 12,
    color: colors.dark.darkGray,
  },
  buttonContainer: {
    paddingBottom: 47,
    width: "100%",
    alignSelf: "center",
  },
});
