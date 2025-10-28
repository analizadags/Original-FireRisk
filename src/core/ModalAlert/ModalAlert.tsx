import React, { FC, PropsWithChildren } from "react";
import { StyleSheet, Modal, Text, View, Image } from "react-native";
import { colors } from "@src/theme/colors/colors";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
type TypeAlert = "danger" | "success";
interface ModalAlertProps {
  visible: boolean;
  type: TypeAlert;
  onClose: () => void;
  title: string;
  subTitle?: string;
}
const ModalAlert: FC<PropsWithChildren<ModalAlertProps>> = ({
  children,
  title,
  subTitle,
  type,
  visible,
  onClose,
}) => {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.iconWrapper}>
            <Image
              source={require("@src/assets/images/danger.png")}
              style={styles.icon}
            />
          </View>
          <TitleWithSubtitle
            darkLetter
            titleSize={16}
            textPosition="center"
            title={title}
            subTitle={subTitle}
          />
          <View style={styles.buttonWrapper}>
            {children}
            {/* <ButtonDefault
              type="primary"
              label="Let's go!"
              icon={<View />}
              handlePress={onClose}
            /> */}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalAlert;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.primary.opacitOrange,
  },
  modalContent: {
    backgroundColor: colors.light.white,
    borderRadius: 12,
    width: "90%",
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 10,
    justifyContent: "center",
  },
  iconWrapper: {
    height: 102,
    width: 102,
    paddingBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    backgroundColor: colors.light.white,
  },
  icon: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  buttonWrapper: {
    width: "100%",
    paddingTop: 20,
  },
});
