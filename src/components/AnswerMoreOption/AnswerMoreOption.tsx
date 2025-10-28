import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import { MicroIcon } from "@src/assets/icons/MicroIcon";
import { CameraIcon } from "@src/assets/icons/CameraIcon";
import { useData } from "./useData";
import FastImage from "@d11/react-native-fast-image";
import { DeleteIcon } from "@src/assets/icons/DeleteIcon";
import SpeechToText from "../SpeechToText/SpeechToText";
import TextField from "@src/core/TextField/TextField";
import { Name } from "@src/core/FormCustom/FormCustom";
export interface AnswerMoreOptionProp{
  moreAnswer:any
  question:string
  onInputMoreAnswer:(moreAnswer: string, key: string) => void
}
const AnswerMoreOption :FC<AnswerMoreOptionProp>= ({moreAnswer,question,onInputMoreAnswer}) => {
  console.log("🚀 ~ moreAnswer:", moreAnswer)
  const {
    response,
    speechText,
    handleSpeechEnd,
    handlePickImage,
    handlerDeleteImage,
  } = useData({moreAnswer, question,onInputMoreAnswer});
  return (
    <View style={styles.container}>
      {speechText && (
        <TextField
          borderColor={colors.primary.orange}
          value={speechText}
          selectionColor={colors.primary.orange}
          caret
          label=""
          onChange={(value: string) => handleSpeechEnd(value)}
          name={("additional" as unknown) as Name}
          placeholder="type more details (optional)"
        />
      )}
      <Text style={styles.title}>MORE OPTIONS</Text>
      <View style={styles.optionsContainer}>
        <View style={styles.optionButton}>
          <SpeechToText onSpeechEnd={handleSpeechEnd}>
            <View style={{ flexDirection: "row" }}>
              <MicroIcon />
              <Text style={styles.optionText}>Mic</Text>
            </View>
          </SpeechToText>
        </View>
        <TouchableOpacity onPress={handlePickImage} style={styles.optionButton}>
          <CameraIcon />
          <Text style={styles.optionText}>Take photo</Text>
        </TouchableOpacity>
      </View>
      {response && (
        <View style={styles.imgContainer}>
          <TouchableOpacity
            onPress={handlerDeleteImage}
            style={styles.deleteImgBtn}
          >
            <DeleteIcon />
          </TouchableOpacity>
          <Text style={[styles.title, { fontSize: 14, paddingBottom: 4 }]}>
            Photo
          </Text>
          <FastImage
            resizeMode={FastImage.resizeMode.cover}
            style={styles.img}
            source={{ uri: response?.assets[0].uri }}
          />
        </View>
      )}
    </View>
  );
};

export default AnswerMoreOption;

const styles = StyleSheet.create({
  container: {
    width: "100%",paddingTop:32,
    rowGap: 12,
  },
  title: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.darkGray,
  },
  optionsContainer: {
    flexDirection: "row",
    paddingBottom: 20,
    justifyContent: "space-between",
  },
  optionButton: {
    backgroundColor: colors.light.lightGray,
    borderRadius: 10,
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 12,
    width: "48%",
    alignItems: "center",
    justifyContent: "flex-start",
    columnGap: 8,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
  imgContainer: {
    width: "100%",
    height: 360,
    padding: 10,
    rowGap: 5,
    borderRadius: 12,
    overflow: "hidden",
  },
  img: {
    width: "100%",
    height: "100%",
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },
  deleteImgBtn: {
    position: "absolute",
    top: 42,
    zIndex: 3333,
    padding: 10,
    right: 26,
    backgroundColor: colors.light.white,
    borderRadius: 999,
  },
});
