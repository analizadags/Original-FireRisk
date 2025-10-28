import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import { MarkerIcon } from "@src/assets/icons/MarkerIcon";
import { EditIcon } from "@src/assets/icons/EditIcon";

interface HeaderLandingPageProps {
  name: string;
  address: string;
  hiddenEditBtn?: boolean;
  onEdit: () => void;
}

const HeaderLandingPage: FC<HeaderLandingPageProps> = ({
  address,
  name,
  hiddenEditBtn = false,
  onEdit,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>FIRE RISK ASSESSMENT</Text>
        {!hiddenEditBtn && (
          <TouchableOpacity onPress={onEdit} style={styles.editButton}>
            <EditIcon color={colors.light.white} />
          </TouchableOpacity>
        )}
      </View>
      <Text style={styles.name}>{name}</Text>
      <View style={styles.addressContainer}>
        <MarkerIcon />
        <Text style={styles.address}>{address}</Text>
      </View>
    </View>
  );
};

export default HeaderLandingPage;

const styles = StyleSheet.create({
  container: { paddingTop: 5, rowGap: 6 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 10,
    letterSpacing: 0.1,
    fontWeight: "400", // 'regular' in React Native is '400'
    color: colors.dark.darkGray,
  },
  editButton: {
    backgroundColor: colors.primary.orange,
    width: 32,
    height: 32,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  addressContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  address: {
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
    marginLeft: 4, // add a margin to space out the icon and text
  },
});
