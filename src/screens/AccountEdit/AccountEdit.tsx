import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";
import { CameraIcon } from "@src/assets/icons/CameraIcon";
import { useData } from "./useData";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import FastImage from "@d11/react-native-fast-image";

const AccountEdit = () => {
  const { control, formFields, logo, onImagePicker, onDiscard, onSave } =
    useData();
  return (
    <ScreenWrapper topEdge="additive">
      <KeyboardAwareScrollView>
        <View>
          <TopNavBar
            text=""
            textBold="Edit account"
            backgroundColor={colors.light.white}
            visibleBackBtn
            hiddenBottomBorder
          />
          <View style={{ flex: 1, paddingBottom: 80, paddingHorizontal: 20 }}>
            <View style={{ paddingVertical: 10 }}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: "400",
                  color: colors.dark.darkGray,
                }}
              >
                Company logo
              </Text>
              <View style={styles.imageSection}>
                <View style={styles.imageWrapper}>
                  <FastImage
                    source={{ uri: logo as string }}
                    defaultSource={require("@src/assets/images/accountLogo.png")}
                    style={styles.profileImage}
                  />

                  <TouchableOpacity
                    onPress={onImagePicker}
                    style={styles.imgContainer}
                  >
                    <CameraIcon color={colors.primary.orange} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <FormCustom control={control} formFields={formFields} />
            <View
              style={{
                flexDirection: "row",
                paddingHorizontal: 20,
                paddingVertical: 20,
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              <ButtonDefault
                type="outline"
                label="Discard"
                handlePress={onDiscard}
                isGroupButton
              />
              <ButtonDefault
                type="primary"
                label="Save changes"
                handlePress={onSave}
                isGroupButton
              />
            </View>
          </View>
        </View>
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};

export default AccountEdit;

const styles = StyleSheet.create({
  imageSection: { paddingVertical: 10, alignItems: "center" },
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
    bottom: 5,
    right: 10,
    padding: 10,
    borderRadius: 999,
    zIndex: 2313,
    backgroundColor: colors.light.white,
  },
});
