import { Modal, StyleSheet, Text, View, ViewStyle } from "react-native";
import React, { FC, PropsWithChildren } from "react";
import { colors } from "@src/theme/colors/colors";
import ButtonIcon from "@src/core/ButtonIcon/ButtonIcon";
import { CloseIcon } from "@src/assets/icons/CloseIcon";
import Steps from "@src/core/Steps/Steps";
interface ModalWrapperProps {
  visible: boolean;
  withBackdrop?: boolean;
  heightModal?: ViewStyle["height"];
  headerText: string;
  onClose: () => void;
  showSteps?: true;
  backIcon?: JSX.Element;
  hiddenBackButton?: boolean;
  stepsLength?: number;
  activeStep?: number;
}

const ModalWrapper: FC<PropsWithChildren<ModalWrapperProps>> = ({
  visible = true,
  headerText,
  withBackdrop,
  heightModal = "70%",
  hiddenBackButton,
  backIcon,
  showSteps,
  children,
  activeStep,
  stepsLength,
  onClose,
}) => {
  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      style={{ backgroundColor: "rgba(238,202,171,0.5)" }}
    >
      <View
        style={[
          styles.modalContainer,
          withBackdrop && { backgroundColor: "rgba(1,11,1,0)" },
        ]}
      >
        <View style={[styles.modalContent, { height: heightModal }]}>
          <View style={styles.header}>
            <View
              style={{
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              {!hiddenBackButton && (
                <ButtonIcon
                  icon={backIcon || <CloseIcon />}
                  handlePress={onClose}
                />
              )}
              {showSteps && (
                <Steps
                  stepsLength={Number(stepsLength)}
                  activeStep={activeStep || 0}
                />
              )}
            </View>
            {headerText !== "" && (
              <Text style={styles.headerText}>{headerText}</Text>
            )}
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default ModalWrapper;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(238,202,171,0.7)",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  header: { width: "100%", paddingTop: 23, paddingBottom: 16 },
  modalContent: {
    backgroundColor: colors.light.white,
    borderRadius: 20,
    width: "100%",
    paddingBottom: 40,
    alignItems: "center",
    height: "70%",
    paddingHorizontal: 16,
    justifyContent: "flex-start",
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
  headerText: {
    paddingTop: 24,
    fontSize: 24,
    fontWeight: "bold",
    color: colors.dark.black,
  },
});
