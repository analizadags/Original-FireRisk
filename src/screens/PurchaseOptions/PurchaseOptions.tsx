import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";
import { BackArrowIcon } from "@src/assets/icons/BackArrowIcon";
import { useData } from "./useData";
import SelectWrapper from "@src/wrappers/SelectWrapper/SelectWrapper";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { Controller } from "react-hook-form";

const PurchaseOptions = () => {
  const { control, listPurchaseOptions, isDirty, onContinue } = useData();

  return (
    <ScreenWrapper topEdge="additive">
      <View style={styles.container}>
        <TopNavBar
          visibleBackBtn
          text=""
          backIcon={<BackArrowIcon />}
          backgroundColor={colors.light.white}
          textBold="Purchase options"
        />
        <View style={styles.content}>
          <Text style={styles.title}>
            Select Fire Risk Assessment credits option
          </Text>
          <View style={styles.optionsContainer}>
            {listPurchaseOptions.map((option) => (
              <Controller
                key={option.lvl} // Added key for list rendering optimization
                name="purchaseOption"
                control={control}
                render={({ field: { value, onChange } }) => (
                  <SelectWrapper
                    value={option}
                    onSelect={onChange}
                    isSelected={value?.lvl === option.lvl}
                  >
                    <View style={styles.optionRow}>
                      <View style={styles.optionTextContainer}>
                        <Text style={styles.optionLevel}>{option.lvl}</Text>
                        <Text>{option.options}</Text>
                      </View>
                      <View style={styles.optionPriceContainer}>
                        {option.oldPrice && <Text>£{option.oldPrice}</Text>}
                        <Text style={styles.currentPrice}>£{option.price}</Text>
                      </View>
                    </View>
                  </SelectWrapper>
                )}
              />
            ))}
            <View style={styles.buttonContainer}>
              <ButtonDefault
                disabled={!isDirty}
                type="primary"
                label="Continue"
                handlePress={onContinue}
              />
            </View>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default PurchaseOptions;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  title: {
    fontWeight: "bold",
    fontSize: 14,
    color: colors.dark.black,
    paddingBottom: 30,
  },
  optionsContainer: {
    flex: 1,
  },
  optionRow: {
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  optionTextContainer: {
    rowGap: 8,
  },
  optionLevel: {
    fontWeight: "bold",
    fontSize: 14,
    color: colors.dark.black,
  },
  optionPriceContainer: {
    rowGap: 8,
  },
  currentPrice: {
    fontWeight: "bold",
    fontSize: 16,
    color: colors.primary.orange,
  },
  buttonContainer: {
    flex: 0.5,
    paddingBottom: 49,
    justifyContent: "flex-end",
  },
});
