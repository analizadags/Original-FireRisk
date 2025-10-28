import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";
import ButtonIcon from "@src/core/ButtonIcon/ButtonIcon";
import { EditCircleIcon } from "@src/assets/icons/EditCircleIcon";
import { useData } from "./useData";
import { ResidentialIcon } from "@src/assets/icons/ResidentialIcon";
import { CommercialIcon } from "@src/assets/icons/CommercialIcon";
import { EtherIcon } from "@src/assets/icons/EtherIcon";
import { DropDownIcon } from "@src/assets/icons/DropDownIcon";
import CountryPicker, {
  AnimationType,
  Country,
  Flag,
} from "react-native-country-picker-modal";
import { LampIcon } from "@src/assets/icons/LampIcon";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { Controller } from "react-hook-form";
import PromptsBlock from "@src/components/PromptsBlock/PromptsBlock";

const SelectPropertyType = () => {
  const {
    isDirty,
    selectedCountry,
    control,
    visibleCountryPicker,
    selectedType,
    onContinue,
    onCloseCountryPicker,
    onOpenCountryPicker,
    onEditType,
  } = useData();

  return (
    <ScreenWrapper topEdge="additive">
      <View style={styles.container}>
        <TopNavBar
          hiddenBottomBorder
          visibleBackBtn
          backgroundColor={colors.light.white}
          text=""
          textBold="Add Fire Risk Assessment"
        />

        <View style={styles.propertyTypeContainer}>
          <Text>Property type</Text>
          <View style={styles.propertyTypeRow}>
            <View style={styles.propertyTypeInfo}>
              {selectedType === "Residential" ? (
                <ResidentialIcon />
              ) : (
                <CommercialIcon />
              )}
              <Text>{selectedType}</Text>
            </View>
            <ButtonIcon icon={<EditCircleIcon />} handlePress={onEditType} />
          </View>
        </View>

        <View style={styles.countrySelectorContainer}>
          <Text style={styles.countryLabel}>Select country</Text>
          <TouchableOpacity
            style={styles.countrySelector}
            onPress={onOpenCountryPicker}
          >
            <View style={styles.countryInfo}>
              {selectedCountry.country ? (
                <Flag
                  flagSize={16}
                  countryCode={selectedCountry.country.cca2}
                />
              ) : (
                <EtherIcon />
              )}
              <Text>
                {selectedCountry.country !== undefined
                  ? String(selectedCountry.country?.name)
                  : "Select"}
              </Text>
            </View>
            <DropDownIcon />
          </TouchableOpacity>

          <PromptsBlock
            icon={<LampIcon />}
            header=""
            body=" All British Fire Risk Assessments adhere to the Fire Safety
              Standards set within that country. Worldwide Fire Risk Assessments
              adhere to extremely high standards, based on British Fire Safety
              Standards."
          />
        </View>
        <View style={{ flex: 1, bottom: -120 }}>
          <ButtonDefault
            disabled={!isDirty}
            type="primary"
            label="Continue"
            handlePress={onContinue}
          />
        </View>
        <Controller
          name="country"
          control={control}
          render={({ field: { onChange, value } }) => (
            <CountryPicker
              cca2={value?.cca2 || "UG"}
              filterable
              visible={visibleCountryPicker}
              styles={{ bottom: -30, borderRadius: 999 }}
              onClose={onCloseCountryPicker}
              onSelect={(country: Country) => onChange(country)}
            />
          )}
        />
      </View>
    </ScreenWrapper>
  );
};

export default SelectPropertyType;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12,
  },
  propertyTypeContainer: {
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
  },
  propertyTypeRow: {
    flexDirection: "row",
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "space-between",
  },
  propertyTypeInfo: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },
  countrySelectorContainer: {
    flex: 1,
    padding: 24,
    paddingTop: 32,
    rowGap: 12,
  },
  countryLabel: {
    paddingBottom: 16,
    fontSize: 14,
    fontWeight: "600",
    color: colors.dark.black,
  },
  countrySelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    marginBottom: 32,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.light.lightGray,
  },
  countryInfo: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
  },

  info: {
    fontSize: 10,
    fontWeight: "400",
    lineHeight: 14,
    color: colors.dark.black,
    textAlign: "left",
  },
});
