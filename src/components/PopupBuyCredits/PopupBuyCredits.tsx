import {
  Image,
  ImageBackground,
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { FC, useCallback } from "react";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { CardIcon } from "@src/assets/icons/CardIcon";
import { useNavigation } from "@react-navigation/native";
import { AddAssessmentProp } from "@src/navigation/AddAssessmentStack.types";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";

interface PopupBuyCreditsProp {
  visible: boolean;
  onClose: () => void;
}

const PopupBuyCredits: FC<PopupBuyCreditsProp> = ({ visible, onClose }) => {
  const navigaiton = useNavigation<AddAssessmentProp["navigation"]>();
  const onPurchaseCredits = useCallback(() => {
    dispatchNavigation({
      dispatch: navigaiton.dispatch,
      route: "PurchaseOptions",
      actionType: "PUSH",
    });
    onClose();
  }, []);

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <ImageBackground
        source={require("@src/assets/images/overlayPopup.png")}
        style={styles.background}
      >
        <View style={styles.popup}>
          <Text style={styles.headerText}>
            Before you proceed, you must purchase assessment credits.
          </Text>

          <View style={styles.infoBox}>
            <Image
              style={styles.infoImage}
              source={require("@src/assets/images/infoProgress.png")}
            />
            <Text style={styles.infoText}>
              <Text style={styles.boldText}>0 </Text>Purchased assessments
            </Text>
          </View>

          <ButtonDefault
            type="primary"
            label="Purchase assessment credits"
            leftIcon={<CardIcon />}
            handlePress={onPurchaseCredits}
          />
        </View>
      </ImageBackground>
    </Modal>
  );
};

export default PopupBuyCredits;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    paddingHorizontal: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    width: "90%",
    borderRadius: 12,
    padding: 20,
    backgroundColor: colors.light.white,
    justifyContent: "center",
    alignItems: "center",
    rowGap: 24,
  },
  headerText: {
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
    color: colors.dark.black,
  },
  infoBox: {
    flexDirection: "row",
    backgroundColor: colors.light.cream,
    padding: 10,
    alignItems: "center",
    justifyContent: "flex-start",
    borderRadius: 10,
    width: "100%",
  },
  infoImage: {
    width: 32,
    height: 32,
    resizeMode: "contain",
    marginRight: 10,
  },
  infoText: {
    fontWeight: "400",
    fontSize: 12,
    color: colors.dark.darkGray,
  },
  boldText: {
    fontWeight: "bold",
  },
});
