import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Voice from "@react-native-voice/voice";

import React, { FC, PropsWithChildren, useEffect, useState } from "react";
import { colors } from "@src/theme/colors/colors";
import { MicroIcon } from "@src/assets/icons/MicroIcon";
interface SpeechTotTextProp {
  onSpeechEnd: (result: string) => void;
}
const SpeechToText: FC<PropsWithChildren<SpeechTotTextProp>> = ({
  onSpeechEnd,
  children,
}) => {
  const [result, setResult] = useState("");
  const [isLoading, setLoading] = useState(false);
  const speechStartHandler = (e: any) => {
    console.log("speechStart successful", e);
  };

  const speechEndHandler = (e: any) => {
    setLoading(false);
    console.log("stop handler", e);
  };

  const speechResultsHandler = (e: any) => {
    const text = e.value[0];
    setResult(text);
  };

  const startRecording = async () => {
    setLoading(true);
    try {
      await Voice.start("en-Us");
    } catch (error) {
      console.log("error", error);
    }
  };

  const stopRecording = async () => {
    try {
      console.log("stop recording");
      onSpeechEnd(result);
      await Voice.stop();
      setLoading(false);
    } catch (error) {
      console.log("error", error);
    }
  };

  const clear = () => {
    setResult("");
  };
  useEffect(() => {
    Voice.onSpeechStart = speechStartHandler;
    Voice.onSpeechEnd = speechEndHandler;
    Voice.onSpeechResults = speechResultsHandler;
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);
  return isLoading ? (
    <TouchableOpacity
      style={{ flexDirection: "row", alignItems: "center" }}
      onPress={stopRecording}
    >
      <MicroIcon />

      <Text
        style={{ fontSize: 14, fontWeight: "400", color: colors.dark.darkGray }}
      >
        Listening...
      </Text>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity onPress={!isLoading ? startRecording : stopRecording}>
      {children}
    </TouchableOpacity>
  );
};

export default SpeechToText;

const styles = StyleSheet.create({});
