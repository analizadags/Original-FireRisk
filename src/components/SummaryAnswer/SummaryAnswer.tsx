import { ImageSourcePropType, StyleSheet, Text, View } from "react-native";
import React from "react";
import FastImage from "@d11/react-native-fast-image";
import { colors } from "@src/theme/colors/colors";
import { MinusIcon } from "@src/assets/icons/MinusIcon";
import ButtonIcon from "@src/core/ButtonIcon/ButtonIcon";
import { useData } from "./useData";
import { PlusIcon } from "@src/assets/icons/PlusIcon";
import { ArrowDownIcon } from "@src/assets/icons/ArrowDownIcon";
import { ArrowUpIcon } from "@src/assets/icons/ArrowUpIcon";
import { IQuestions } from "@src/consts/types";
import ButtonText from "@src/core/ButtonText/ButtonText";

const SummaryAnswer = ({ type }: { type: IQuestions["type"] }) => {
  console.log("🚀 ~ SummaryAnswer ~ type:", type);
  const { isCollapsedQuestionBlock, onCollapsedQuestionBlock } = useData(type);
  return (
    <View style={{ alignSelf: "flex-start", paddingVertical: 32 }}>
      <View style={styles.headerCollapsed}>
        <Text
          style={[
            {
              fontSize: 18,
              fontWeight: "bold",
              color: colors.primary.orange,
            },
            !isCollapsedQuestionBlock[type] && styles.unCollapsed,
          ]}
        >
          {type}
        </Text>
        <ButtonIcon
          icon={isCollapsedQuestionBlock[type] ? <MinusIcon /> : <PlusIcon />}
          handlePress={() => {
            onCollapsedQuestionBlock(type);
          }}
        />
      </View>
      {isCollapsedQuestionBlock[type] && <QuestionSection type={type} />}
    </View>
  );
};
const QuestionSection = ({ type }: { type: IQuestions["type"] }) => {
  const {
    isCollapsedQuestionBlock,
    isCollapsedQuestionSection,
    questionList,
    imageList,
  } = useData();
  return (
    !isCollapsedQuestionBlock[type] &&
    Object.entries(questionList).map(([key, value]) => {
      console.log(value);
      return (
        <View style={{ alignItems: "flex-start" }}>
          <View
            style={{
              flexDirection: "row",
              width: "100%",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={styles.circle}>
                <FastImage
                  resizeMode={FastImage.resizeMode.contain}
                  style={{ width: 18, height: 18 }}
                  source={(imageList[key] as unknown) as number}
                />
              </View>
              <View style={{ alignItems: "center" }}>
                <View>
                  <View
                    style={{
                      paddingLeft: 15,
                      justifyContent: "space-between",
                      flexDirection: "column",
                      rowGap: 2,
                      height: 35,
                    }}
                  >
                    <Text style={styles.questionTypeText}>{key}</Text>
                    <Text style={styles.questionClause}>
                      {
                        value.find((question) => question.header.includes(key))
                          ?.clause
                      }
                    </Text>
                    <Text style={{ fontSize: 10 }}>
                      (
                      <ButtonText
                        position="left"
                        label="EDIT"
                        fontSize={10}
                        handlePress={() => {}}
                      />
                      )
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <ButtonIcon
              icon={
                !isCollapsedQuestionSection[key] ? (
                  <ArrowDownIcon />
                ) : (
                  <ArrowUpIcon />
                )
              }
              handlePress={() => {
                onCollapsedQuestionSection(key);
              }}
            />
          </View>
          {!isCollapsedQuestionSection[key] ? (
            value.map((question) => (
              <View style={styles.questionContainer}>
                <View style={{ paddingLeft: 35 }}>
                  <Text style={styles.questionSectionText}>
                    QUESTION {question.section}
                  </Text>
                  {question.listAnswerLabels &&
                  question.listAnswerLabels?.length > 1 ? (
                    question.listAnswerLabels?.map((label) => (
                      <View>
                        <Text>{label}</Text>
                        <Text>YOUR ANSWER</Text>
                        <Text>ANSWER</Text>
                      </View>
                    ))
                  ) : (
                    <Text>{question.question}</Text>
                  )}
                </View>
              </View>
            ))
          ) : (
            <View style={[styles.questionContainer, { height: 45 }]} />
          )}
        </View>
      );
    })
  );
};

export default SummaryAnswer;

const styles = StyleSheet.create({
  headerCollapsed: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 18,
  },
  unCollapsed: { color: colors.dark.black },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 999,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    borderColor: colors.primary.orange,
  },
  verticalLine: {
    alignSelf: "center",
    borderLeftColor: colors.primary.orange,
    borderLeftWidth: 2,
  },
  questionContainer: {
    left: 20,
    width: "100%",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    borderLeftColor: colors.primary.orange,
    borderLeftWidth: 2,
    paddingTop: 16,
  },
  questionTypeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  questionSectionText: {
    color: colors.secondary.blue,
    fontSize: 10,
    fontWeight: "600",
  },
  questionClause: {
    fontSize: 10,
    fontWeight: "400",
    color: colors.dark.darkGray,
  },
});
