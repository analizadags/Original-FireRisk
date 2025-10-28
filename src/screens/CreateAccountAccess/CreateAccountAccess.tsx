import React, { useCallback } from "react";
import { Image, View, Text, StyleSheet } from "react-native";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { useNavigation } from "@react-navigation/native";
import type { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useAppDispatch } from "@src/store/hooks";

const CreateAccountAccess = () => {
  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const onEnterBuinessDetails = useCallback(() => {
    navigation.navigate("BusinessDetails");
  }, []);
  const onSkip = useCallback(() => {
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "AuthScreen",
      actionType: "PUSH",
    });
  }, []);

  return (
    <ScreenWrapper topEdge="additive">
      <View style={styles.container}>
        <View style={styles.header}>
          <Image
            style={styles.image}
            source={require("@src/assets/images/AccountAccess.png")}
          />
          <TitleWithSubtitle
            darkLetter
            title="Success"
            subTitle="Your account has been successfully created!"
            textPosition="center"
          />
        </View>
        <View style={styles.businessDetailsContainer}>
          <Text style={styles.businessDetailsText}>Do you own a business?</Text>
          <ButtonDefault
            type="primary"
            label="Enter business details"
            handlePress={onEnterBuinessDetails}
          />
          <ButtonDefault type="outline" label="Skip" handlePress={onSkip} />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 32,
    paddingHorizontal: 32,
  },
  header: {
    alignItems: "center",
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
  },
  image: {
    marginBottom: 16,
    width: 101,
    height: 101,
    resizeMode: "contain",
  },
  businessDetailsContainer: {
    marginTop: 32,
    borderRadius: 12,
    backgroundColor: colors.light.cream,
    paddingVertical: 24,
    paddingHorizontal: 12,
    gap: 12,
  },
  businessDetailsText: {
    paddingBottom: 32,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default CreateAccountAccess;
