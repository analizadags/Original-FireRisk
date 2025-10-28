import { StyleSheet, Text, View } from "react-native";
import { useAppSelector } from "@src/store/hooks";
import { selectBuissines } from "@src/store/slice/userSlice";
import { colors } from "@src/theme/colors/colors";
import { ContactIcon } from "@src/assets/icons/ContactIcon";
import { MarkerIcon } from "@src/assets/icons/MarkerIcon";
import { BusinessDetailIcon } from "@src/assets/icons/BusinessDetailIcon";

interface IBusinessDetails {
  logo: () => JSX.Element;
  label: string;
  info: string | undefined;
}

const BusinessInfo = () => {
  const business = useAppSelector(selectBuissines);

  const businessDetails: IBusinessDetails[] = [
    {
      logo: BusinessDetailIcon,
      label: "Business name",
      info: String(business?.businessName),
    },
    {
      logo: ContactIcon,
      label: "Contact details",
      info: String(business?.contactNumber),
    },
    {
      logo: MarkerIcon,
      label: "Business address",
      info: `${business?.city}, ${business?.country}`,
    },
  ];
  console.log(businessDetails[0].info);

  return (
    typeof businessDetails[0].info !== "undefined" && (
      <View style={styles.container}>
        <Text style={styles.title}>BUSINESS DETAILS</Text>
        {businessDetails.map(({ logo: Logo, label, info }) => (
          <View style={styles.detailContainer} key={label}>
            <Logo />
            <View style={styles.infoContainer}>
              <Text style={styles.label}>{label}</Text>
              <Text style={styles.info}>{info}</Text>
            </View>
          </View>
        ))}
      </View>
    )
  );
};

export default BusinessInfo;

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  title: {
    paddingBottom: 8,
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  detailContainer: {
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    columnGap: 16,
    rowGap: 12,
  },
  infoContainer: {
    rowGap: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.black,
  },
  info: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.black,
  },
});
