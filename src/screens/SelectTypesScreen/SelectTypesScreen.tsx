import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";
import { CloseIcon } from "@src/assets/icons/CloseIcon";
import { AssessmentType, useData } from "./useData";
import SelectAssessmentType from "@src/components/SelectAssessmentType/SelectAssessmentType";
import { Controller } from "react-hook-form";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ModalAlert from "@src/core/ModalAlert/ModalAlert";

const SelectTypesScreen = () => {
  const { control, isVisibleCancelModal, types, onClose, onContinue } =
    useData();
  return (
    <ScreenWrapper topEdge="additive">
      {/* <ModalAlert
        visible={isVisibleCancelModal}
        type="danger"
        onClose={() => {}}
        title="Canceassessment?"
      ></ModalAlert> */}
      <View style={{ flex: 1, justifyContent: "space-between" }}>
        <TopNavBar
          // visibleBackBtn
          onClose={onClose}
          // backIcon={<CloseIcon />}
          backgroundColor={colors.light.white}
          text=""
          textBold="Add Fire Risk Assessment"
        />
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View style={styles.box}>
            <Text>Select type of property</Text>
            {types.map((type) => (
              <Controller
                key={type}
                control={control}
                name="selectedType"
                render={({ field: { onChange, value }, fieldState: {} }) => (
                  <View style={{ width: "100%", rowGap: 20 }}>
                    <SelectAssessmentType
                      type={type as AssessmentType}
                      isSelectedType={value === type}
                      onSelect={onChange}
                    />
                  </View>
                )}
              />
            ))}
          </View>
          <View style={{ flex: 1, bottom: -146, paddingHorizontal: 15 }}>
            <ButtonDefault
              type="primary"
              label="Continue"
              handlePress={onContinue}
            />
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default SelectTypesScreen;

const styles = StyleSheet.create({
  box: {
    flex: 1,
    rowGap: 12,
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignSelf: "center",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    width: "100%",
  },
});
