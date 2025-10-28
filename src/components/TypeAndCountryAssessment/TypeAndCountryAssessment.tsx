import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useAppSelector } from "@src/store/hooks";
import { selectCountry, selectType } from "@src/store/slice/assessmentSlice";
import { colors } from "@src/theme/colors/colors";
import { CommercialIcon } from "@src/assets/icons/CommercialIcon";
import { ResidentialIcon } from "@src/assets/icons/ResidentialIcon";
import { Flag } from "react-native-country-picker-modal";

const TypeAndCountryAssessment = () => {
  const typeAssessment = useAppSelector(selectType);
  const countryAssessment = useAppSelector(selectCountry);

  return (
    <View style={styles.container}>
      <View style={styles.item}>
        {typeAssessment === "Commercial" ? (
          <CommercialIcon />
        ) : (
          <ResidentialIcon />
        )}
        <View>
          <Text style={styles.label}>PROPERTY TYPE</Text>
          <Text style={styles.value}>{typeAssessment}</Text>
        </View>
      </View>

      <View style={styles.item}>
        <Flag flagSize={28} countryCode={countryAssessment?.cca2 || "UG"} />
        <View>
          <Text style={styles.label}>COUNTRY</Text>
          <Text style={styles.value}>{String(countryAssessment?.name)}</Text>
        </View>
      </View>
    </View>
  );
};

export default TypeAndCountryAssessment;

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
    paddingBottom: 16,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  item: {
    maxHeight: 52,
    width: "48%",
    borderRadius: 8,
    backgroundColor: colors.light.cream,
    padding: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    columnGap: 5,
  },
  label: {
    fontSize: 10,
    fontWeight: "500",
    color: colors.dark.darkGray,
  },
  value: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.black,
  },
});
