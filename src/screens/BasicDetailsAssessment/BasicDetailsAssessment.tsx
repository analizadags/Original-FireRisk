import React from "react";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { StyleSheet, Text, TextInput, View } from "react-native";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import PopupBuyCredits from "@src/components/PopupBuyCredits/PopupBuyCredits";
import TypeAndCountryAssessment from "@src/components/TypeAndCountryAssessment/TypeAndCountryAssessment";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { InfoIcon } from "@src/assets/icons/InfoIcon";
import { EditIcon } from "@src/assets/icons/EditIcon";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import PhotoPremises from "@src/components/PhotoPremises/PhotoPremises";
import { Controller } from "react-hook-form";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";

const BasicDetailsAssessment = () => {
  const {
    control,
    isValid,
    formFields,
    visiblePopup,
    currentPurchaseOptions,
    onTogglePopup,
    onContinue,
  } = useData();

  return (
    <ScreenWrapper topEdge="additive">
      <KeyboardAwareScrollView style={{ flexGrow: 1 }}>
        <View style={styles.container}>
          <TopNavBar
            visibleBackBtn
            text=""
            hiddenBottomBorder
            backgroundColor={colors.light.white}
            textBold="Add Fire Risk Assessment"
          />

          <View style={styles.innerContainer}>
            <TypeAndCountryAssessment />

            <View style={styles.formContainer}>
              <View style={styles.titleSection}>
                <Text style={styles.title}>Enter basic details</Text>
                <View style={styles.infoBlock}>
                  <InfoIcon color={colors.dark.black} />
                  <Text style={styles.infoText}>All fields are required.</Text>
                </View>
              </View>

              <View style={styles.inputWrapper}>
                <Controller
                  name="namePremises"
                  control={control}
                  render={({ field: { onChange } }) => (
                    <TextInput
                      onChangeText={onChange}
                      style={styles.input}
                      placeholder="Assessment name"
                      placeholderTextColor={colors.dark.darkGrayOpacity}
                    />
                  )}
                />
                <EditIcon color={colors.primary.orange} />
              </View>

              <View style={styles.photoSection}>
                <Text style={styles.photoLabel}>Photo of the premises</Text>
                <Controller
                  name="photo"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <PhotoPremises selectedPhoto={value} onSelect={onChange} />
                  )}
                />
              </View>

              <FormCustom formFields={formFields} control={control} />
            </View>
          </View>

          <ButtonDefault
            disabled={!isValid}
            type="primary"
            label="Continue"
            handlePress={onContinue}
          />
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

export default BasicDetailsAssessment;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 90,
  },
  innerContainer: {
    flex: 1,
    paddingBottom: 10,
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 20,
    rowGap: 32,
    justifyContent: "space-between",
  },
  titleSection: {
    paddingTop: 32,
    flex: 1,
    rowGap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.dark.black,
  },
  infoBlock: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.secondary.lightOrange,
    borderRadius: 8,
    padding: 8,
    columnGap: 4,
  },
  infoText: {
    color: colors.dark.black,
    fontSize: 12,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 1,
    columnGap: 4,
    borderBottomColor: colors.light.lightGray,
  },
  input: {
    fontWeight: "bold",
    fontSize: 18,
    opacity: 0.7,
    textAlign: "center",
  },
  photoSection: {
    paddingTop: 20,
  },
  photoLabel: {
    fontSize: 12,
    fontWeight: "400",
    paddingBottom: 8,
    color: colors.dark.darkGray,
  },
});
