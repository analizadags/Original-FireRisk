import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import { colors } from "@src/theme/colors/colors";
import { AccountSettingIcon } from "@src/assets/icons/AccountSettingIcon";
import { useData } from "./useData";
import { GradientArrowRightIcon } from "@src/assets/icons/GradientArrowIcon";
import ModalAlert from "@src/core/ModalAlert/ModalAlert";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import FastImage from "@d11/react-native-fast-image";

const SettingScreen = () => {
  const {
    user,
    logo,
    visibleLogoutModal,
    systemNavigation,
    onGoToAccount,
    onLogout,
    onNoLogout,
  } = useData();

  return (
    <ScreenWrapper topEdge="additive">
      <ModalAlert
        visible={visibleLogoutModal}
        type="danger"
        onClose={onNoLogout}
        title="Are you sure you want to logout?"
      >
        <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
          <ButtonDefault
            type="outline"
            label="Log out"
            handlePress={onLogout}
            isGroupButton
          />
          <ButtonDefault
            type="primary"
            label="No"
            handlePress={onNoLogout}
            isGroupButton
          />
        </View>
      </ModalAlert>
      <View style={styles.container}>
        <Text style={styles.heading}>Settings</Text>
        <View style={styles.section}>
          <Text style={styles.subHeading}>ACCOUNT</Text>
          <TouchableOpacity onPress={onGoToAccount} style={styles.accountRow}>
            <View style={styles.accountInfo}>
              <FastImage
                source={{ uri: logo as string }}
                defaultSource={require("@src/assets/images/accountLogo.png")}
                style={styles.profileImage}
              />
              <Text>
                {user?.firstName} {user?.lastName}
              </Text>
            </View>
            <GradientArrowRightIcon />
          </TouchableOpacity>
        </View>
        <View style={[styles.section, { paddingTop: 40 }]}>
          <Text style={styles.subHeading}>SYSTEM</Text>
          {systemNavigation.map((item) => (
            <TouchableOpacity
              key={item.label}
              onPress={item.onNavigation}
              style={styles.systemRow}
            >
              {item.icon()}
              <Text>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default SettingScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: "flex-start",
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 24,
    color: colors.dark.black,
    fontWeight: "bold",
    paddingBottom: 26,
  },
  section: {
    width: "100%",
  },
  profileImage: { width: 38, height: 38, borderRadius: 999 },
  subHeading: {
    paddingVertical: 20,
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  accountRow: {
    padding: 16,
    flexDirection: "row",
    borderRadius: 10,
    justifyContent: "space-between",
    backgroundColor: colors.secondary.lightOrange,
    alignItems: "center",
  },
  accountInfo: {
    flexDirection: "row",
    columnGap: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  systemRow: {
    flexDirection: "row",
    paddingVertical: 8,
    columnGap: 12,
  },
});
