import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import { colors } from "@src/theme/colors/colors";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { SendIcon } from "@src/assets/icons/SendIcon";
import { MicroIcon } from "@src/assets/icons/MicroIcon";
import { useData } from "./useData";

const SupportScreen = () => {
  const {
    _startRecognizing,
    _stopRecognizing,
    message,
    onInputMessage,
    onSendMessage,
  } = useData();
  return (
    <ScreenWrapper topEdge="additive">
      <View style={styles.container}>
        <TopNavBar
          visibleBackBtn
          text=""
          textBold="Contact support"
          backgroundColor={colors.light.white}
        />
        <Text style={styles.description}>
          Our email support is open 24/7.{"\n\n"}If you have any issues with our
          app, please let us know here or if you have any recommendations to
          improve our app, we’d love to hear from you.
        </Text>

        <View style={styles.textInputWrapper}>
          <TouchableOpacity
            onPressOut={_stopRecognizing}
            onPressIn={_startRecognizing}
            style={styles.microphoneButton}
          >
            <MicroIcon color={colors.primary.orange} />
          </TouchableOpacity>
          <TextInput
            value={message}
            onChangeText={onInputMessage}
            style={styles.textInput}
            placeholder="Type your concerns here"
            multiline
            numberOfLines={10}
          />
        </View>

        <ButtonDefault
          type="primary"
          label="Send"
          leftIcon={<SendIcon />}
          handlePress={onSendMessage}
        />
      </View>
    </ScreenWrapper>
  );
};

export default SupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  description: {
    paddingVertical: 22,
    fontSize: 12,
    fontWeight: "400",
    paddingHorizontal: 20,
    color: colors.dark.black,
  },
  textInputWrapper: {
    flex: 0.75,
    marginBottom: 30,
    borderRadius: 12,
    marginHorizontal: 20,
    backgroundColor: colors.light.white,
    paddingTop: 20,
    position: "relative",
  },
  microphoneButton: {
    backgroundColor: colors.light.white,
    borderRadius: 999,
    width: 40,
    zIndex: 2222,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 20,
    right: 20,
    shadowRadius: 2,
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowColor: colors.dark.black,
  },
  textInput: {
    padding: 5,
    paddingHorizontal: 20,
    textAlignVertical: "top", // Ensures the text starts at the top of the input
  },
});
