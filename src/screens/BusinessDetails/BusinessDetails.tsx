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
import { CloseIcon } from "@src/assets/icons/CloseIcon";
import ButtonIcon from "@src/core/ButtonIcon/ButtonIcon";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import FormCustom from "@src/core/FormCustom/FormCustom";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ModalAlert from "@src/core/ModalAlert/ModalAlert";

const BusinessDetails = () => {
  const {
    control,
    formFields,
    visibleModal,
    onSaveBusinessDetails,
    onClose,
    onNo,
    onYes,
  } = useData();
  return (
    <ScreenWrapper topEdge="off">
      <ModalAlert
        type="danger"
        title="Cancel this setup?"
        subTitle="Your business details won’t be saved."
        visible={visibleModal}
        onClose={onNo}
      >
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 6,
          }}
        >
          <ButtonDefault
            isGroupButton
            type="outline"
            label="Yes"
            handlePress={onYes}
          />
          <ButtonDefault
            isGroupButton
            type="primary"
            label="No"
            handlePress={onNo}
          />
        </View>
      </ModalAlert>
      <ScrollView
        style={{ flexGrow: 1, backgroundColor: colors.light.white }}
        contentContainerStyle={{
          paddingVertical: 42,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flex: 1, paddingHorizontal: 20 }}>
          <View style={styles.header}>
            <ButtonIcon icon={<CloseIcon />} handlePress={onClose} />
            <Text style={styles.headerText}>Business details</Text>
          </View>
          <View style={{ flex: 1, alignItems: "center" }}>
            <FormCustom formFields={formFields} control={control} />
          </View>
        </View>
        <View style={{ paddingVertical: 12 }}>
          <ButtonDefault
            type="primary"
            handlePress={onSaveBusinessDetails}
            label="Save business details"
          />
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

export default BusinessDetails;

const styles = StyleSheet.create({
  header: { width: "100%", paddingBottom: 16 },
  headerText: {
    paddingTop: 24,
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.black,
  },
});
