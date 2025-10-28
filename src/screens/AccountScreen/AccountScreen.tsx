import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";
import { useAppSelector } from "@src/store/hooks";
import {
  IBusiness,
  selectBuissines as selectBusiness,
  selectToken,
  selectUser,
} from "@src/store/slice/userSlice";
import { MailIcon } from "@src/assets/icons/MailIcon";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { EditIcon } from "@src/assets/icons/EditIcon";
import { SecurityIcon } from "@src/assets/icons/SecurityIcon";
import ButtonText from "@src/core/ButtonText/ButtonText";
import BusinessInfo from "@src/components/BusinessInfo/BusinessInfo";
import { useNavigation } from "@react-navigation/native";
import { SettingStackProp } from "@src/navigation/SettingStack.type";
import FastImage from "@d11/react-native-fast-image";
import {
  useGetAllAssessmentsQuery,
  useGetUserQuery,
} from "@src/service/userApi/userApi";
const AccountScreen = () => {
  const { data: user } = useGetUserQuery();
  const token = useAppSelector(selectToken);
  console.log("🚀 ~ AccountScreen ~ token:", user);
  const business = useAppSelector(selectBusiness) as IBusiness;
  const navigation = useNavigation<SettingStackProp["navigation"]>();
  return (
    <ScreenWrapper topEdge="off">
      <View style={styles.container}>
        <TopNavBar
          text=""
          textBold=""
          visibleBackBtn
          backgroundColor={colors.light.white}
          hiddenBottomBorder
        />
        <View style={styles.imageSection}>
          <View style={styles.imageWrapper}>
            <FastImage
              source={{ uri: business?.logo as string }}
              defaultSource={require("@src/assets/images/accountLogo.png")}
              style={styles.profileImage}
            />
          </View>
        </View>

        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {user?.firstName} {user?.lastName}
          </Text>
          <View style={styles.userEmail}>
            <MailIcon />
            <Text>{user?.email}</Text>
          </View>
        </View>

        <ButtonDefault
          isGroupButton
          leftIcon={<EditIcon color={colors.light.white} />}
          type="primary"
          label="Edit account"
          handlePress={() => {
            navigation.push("AccountEditScreen");
          }}
        />

        <View style={styles.border} />

        <View style={styles.securitySection}>
          <Text style={styles.sectionTitle}>SECURITY</Text>
          <View style={styles.securityRow}>
            <SecurityIcon />
            <ButtonText
              fontSize={12}
              handlePress={() => {}}
              position="auto"
              color={colors.decorative.red}
              label="Reset password"
            />
          </View>
        </View>

        <BusinessInfo />
      </View>
    </ScreenWrapper>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    justifyContent: "flex-start",
  },
  imageSection: {
    alignItems: "center",
  },
  imageWrapper: {
    width: 130,
    height: 130,
  },
  profileImage: {
    height: 120,
    width: 120,
    borderRadius: 999,
    resizeMode: "contain",
  },
  imgContainer: {
    position: "absolute",
    bottom: 10,
    right: 20,
    padding: 10,
    borderRadius: 999,
    zIndex: 2313,
    backgroundColor: colors.light.white,
  },
  userInfo: {
    alignItems: "center",
    paddingBottom: 18,
  },
  userName: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.dark.black,
    paddingBottom: 8,
  },
  userEmail: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 5,
  },
  border: {
    width: "90%",
    alignSelf: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: colors.light.lightGray,
  },
  securitySection: {
    padding: 20,
  },
  sectionTitle: {
    paddingBottom: 8,
    paddingTop: 16,
    fontSize: 12,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  securityRow: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 12,
  },
});
