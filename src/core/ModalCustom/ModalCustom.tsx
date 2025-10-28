import React, { FC } from "react";
import { StyleSheet, Modal, Text, View, Image } from "react-native";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "../ButtonDefault/ButtonDefault";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
interface ModalCastomProps {
  visible: boolean;
  onClose: () => void;
}
const ModalCustom: FC<ModalCastomProps> = ({ visible, onClose }) => {
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <View style={styles.iconWrapper}>
            <Image
              source={require("@src/assets/images/ModalIcon.png")}
              style={styles.icon}
            />
          </View>
          <TitleWithSubtitle
            darkLetter
            textPosition="center"
            title="Demo assessment"
            subTitle="Try answering these 3 quick assessment questions to show how your report will look."
          />
          <View style={styles.buttonWrapper}>
            <ButtonDefault
              type="primary"
              label="Let's go!"
              icon={<View />}
              handlePress={onClose}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalCustom;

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
    position: "absolute",
    top: -60,
    height: 102,
    width: 102,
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
