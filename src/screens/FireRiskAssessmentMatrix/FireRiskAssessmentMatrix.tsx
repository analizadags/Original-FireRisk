import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ColorValue,
  TextInput,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import FastImage from "@d11/react-native-fast-image";
import FireRiskIndicator from "@src/components/FireRiskIndicator/FireRiskIndicator";
import HeaderDemo from "@src/components/HeaderDemo/HeaderDemo";
import QuestionHeader from "@src/components/QuestionContent/QuestionHeader";
import QuestionFooter from "@src/components/QuestionContent/QuestionFooter";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import PopoverWrapper from "@src/wrappers/PopoverWrapper/PopoverWrapper";
import { InfoIcon } from "@src/assets/icons/InfoIcon";
import { colors } from "@src/theme/colors/colors";
import { matrixFireRiskAssessmentList, popoverRiskList } from "./constants";
import { useData } from "./useData";

const FireRiskAssessmentMatrix = () => {
  const { onPrev, onGoActionPlan, onSaveAndClose } = useData();
  return (
    <ScreenWrapper topEdge="off">
      <ScrollView>
        <>
          <View style={[styles.container]}>
            <View style={{ flex: 1, bottom: 20, justifyContent: "flex-end" }}>
              <KeyboardAwareScrollView contentContainerStyle={{ flex: 1 }}>
                <View style={{ flex: 1 }}>
                  <HeaderDemo
                    header={"FRA Matrix"}
                    handleSaveAndClose={onSaveAndClose}
                  />
                  <View style={[styles.block]}>
                    <View style={styles.headerBlock}>
                      <QuestionHeader
                        header={"Fire Risk Assessment Matrix"}
                        clause={""}
                        icon={require("@src/assets/images/questionImages/matrix.png")}
                        section={""}
                      />
                    </View>
                    {matrixFireRiskAssessmentList.map((matrix) => (
                      <View key={matrix.header}>
                        <MatrixInfo header={matrix.header} body={matrix.body} />
                        <PopoverWrapper
                          from={() => (
                            <View style={styles.from}>
                              <InfoIcon />
                              <Text style={styles.moreInfo}>More info</Text>
                            </View>
                          )}
                        >
                          {matrix.popovers.map((info) => (
                            <PopoverInfo
                              key={info.header}
                              bgCircle={info.bgCircle}
                              header={info.header}
                              body={info.body}
                            />
                          ))}
                        </PopoverWrapper>
                        <FireRiskIndicator
                          statusIndicator="medium"
                          labelList={matrix.indicatorLabels}
                        />
                      </View>
                    ))}
                    <Rating />
                    <View style={{ rowGap: 8, paddingBottom: 31 }}>
                      <Text>Comments</Text>
                      <View style={styles.textArea}>
                        <TextInput
                          multiline={true}
                          style={{ flexWrap: "wrap" }}
                          numberOfLines={8}
                          placeholder="type your answer"
                        />
                      </View>
                    </View>
                  </View>
                  <QuestionFooter
                    onNext={onGoActionPlan}
                    onPrev={onPrev}
                    nextBtnLabel="Action plan"
                    visiblePrevBtn
                    progress={0.9}
                  />
                </View>
              </KeyboardAwareScrollView>
            </View>
          </View>
        </>
      </ScrollView>
    </ScreenWrapper>
  );
};
const MatrixInfo = ({ header, body }: { header: string; body: string }) => (
  <View style={{ rowGap: 8, paddingVertical: 16 }}>
    <Text style={styles.matrixHeader}>{header}</Text>
    <Text style={styles.matrixBody}>{body}</Text>
  </View>
);

const PopoverInfo = ({
  bgCircle,
  header,
  body,
}: {
  bgCircle: ColorValue;
  header: string;
  body: string;
}) => (
  <View style={styles.popover}>
    <View
      style={{ flexDirection: "row", alignItems: "flex-start", columnGap: 8 }}
    >
      <View
        style={{
          backgroundColor: bgCircle,
          ...styles.circle,
        }}
      />
      <View style={{ rowGap: 4, paddingRight: 20 }}>
        <Text style={styles.headerPopover}>{header}</Text>
        <Text style={styles.bodyPopover}>{body}</Text>
      </View>
    </View>
  </View>
);

const Rating = () => (
  <View>
    <Text style={styles.matrixBody}>
      Accordingly, it is considered that the risk to life from fire at these
      premises is:
    </Text>
    <View style={styles.rating}>
      <FastImage
        source={require("@src/assets/images/fireIndicator.png")}
        style={[styles.indicator]}
      />
      <Text style={styles.ratingText}>Moderate</Text>
    </View>
    <PopoverWrapper
      from={() => (
        <View style={styles.from}>
          <InfoIcon />
          <Text style={styles.moreInfo}>More info</Text>
        </View>
      )}
    >
      {popoverRiskList.map((info) => (
        <PopoverInfo
          key={info.header}
          bgCircle={info.bgCircle}
          header={info.header}
          body={info.body}
        />
      ))}
    </PopoverWrapper>
  </View>
);

export default FireRiskAssessmentMatrix;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 40,
  },
  headerBlock: {
    position: "absolute",
    top: -20,
    alignSelf: "center",
  },
  block: {
    gap: 28,
    paddingTop: 140,
    paddingHorizontal: 20,
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
    alignSelf: "center",
    justifyContent: "flex-end",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  from: {
    flexDirection: "row",
    alignContent: "center",
    paddingBottom: 16,
    justifyContent: "flex-start",
  },
  matrixHeader: {
    color: colors.secondary.blue,
    fontWeight: "bold",
    fontSize: 12,
  },
  matrixBody: {
    fontSize: 12,
    color: colors.dark.black,
    fontWeight: "500",
    lineHeight: 20,
  },
  moreInfo: {
    color: colors.primary.orange,
    fontWeight: "bold",
    fontSize: 12,
    paddingHorizontal: 4,
  },
  popover: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: colors.light.white,
  },
  circle: { width: 16, height: 16, borderRadius: 999 },
  headerPopover: { fontSize: 10, color: colors.dark.black, fontWeight: "bold" },
  bodyPopover: {
    fontSize: 10,
    color: colors.dark.darkGray,
    fontWeight: "regular",
    lineHeight: 16,
  },
  indicator: {
    width: 48,
    height: 48,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
    marginVertical: 16,
    backgroundColor: colors.secondary.lightOrange,
    borderColor: colors.decorative.yellow,
    borderWidth: 1,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.dark.black,
  },
  textArea: {
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.light.lightGray,
    height: 120,
    maxHeight: 120,
  },
});
