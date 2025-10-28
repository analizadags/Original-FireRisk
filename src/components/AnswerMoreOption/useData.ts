import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useEffect } from "react";
import {
  ImageLibraryOptions,
  launchImageLibrary,
} from "react-native-image-picker";
import { AnswerMoreOptionProp } from "./AnswerMoreOption";

const includeExtra = true;

export const useData = ({
  moreAnswer,
  question,
  onInputMoreAnswer,
}: AnswerMoreOptionProp) => {
  console.log("🚀 ~ question:", question);
  const [response, setResponse] = React.useState<any>(
    (moreAnswer && moreAnswer[question]) || null
  );
  const [speechText, setSpeechText] = React.useState<string>("");

  const options: ImageLibraryOptions = {
    selectionLimit: 10,
    mediaType: "photo",
    includeBase64: false,
    includeExtra,
  };
  const handlePickImage = useCallback(() => {
    try {
      launchImageLibrary(
        {
          options: options,
        },
        setResponse
      );
    } catch (error) {}
  }, []);

  const handlerDeleteImage = useCallback(() => {
    setResponse(null);
  }, [setResponse]);

  const handleSpeechEnd = useCallback(
    (result: string) => {
      setSpeechText(result);
      onInputMoreAnswer(result, question);
    },
    [setSpeechText]
  );
  useFocusEffect(
    useCallback(() => {
      handlerDeleteImage();
    }, [question])
  );
  useEffect(() => {
    response?.assets &&
      response.assets[0]?.uri &&
      onInputMoreAnswer(response, question);
  }, [response]);
  return {
    response: (moreAnswer && moreAnswer[question]) || response,
    speechText,
    handlePickImage,
    handlerDeleteImage,
    handleSpeechEnd,
  };
};
