import {
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import { useData } from "./useData";
import { HomeIcon } from "@src/assets/icons/HomeIcon";
import { colors } from "@src/theme/colors/colors";
import GestureModalWrapper from "@src/wrappers/GestureModalWrapper/GestureModalWrapper";
import HeaderLandingPage from "@src/components/HeaderLandingPage/HeaderLandingPage";
import MoreInfoLandingPage from "@src/components/MoreInfoLandingPage/MoreInfoLandingPage";
import StepProgress from "@src/components/StepProgress/StepProgress";
import PromptsBlock from "@src/components/PromptsBlock/PromptsBlock";
import { InfoIcon } from "@src/assets/icons/InfoIcon";
import { IAssessment } from "@src/store/slice/assessment.types";
import { DocumentIcon } from "@src/assets/icons/DocumentIcon";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { DeleteIcon } from "@src/assets/icons/DeleteIcon";
const LandingPage = () => {
  const {
    currentStepDone,
    assessment,
    currentPremises,
    activeButton,
    onHome,
    onEditAssessment,
  } = useData();
  console.log("🚀 ~ LandingPage ~ currentPremises:", currentPremises);
  console.log("🚀 ~ LandingPage ~ assessment:", assessment);
  return (
    <ScreenWrapper topEdge="off">
      <View style={{ flex: 1 }}>
        <Image style={styles.img} source={{ uri: currentPremises?.photo }} />
        <TouchableOpacity style={styles.homeBtn} onPress={onHome}>
          <HomeIcon />
        </TouchableOpacity>
      </View>
      <GestureModalWrapper>
        {/* <ScrollView
          contentContainerStyle={{ paddingBottom: 82 }}
          showsVerticalScrollIndicator={false}
        > */}
        <View style={styles.container}>
          <HeaderLandingPage
            onEdit={onEditAssessment}
            address={String(
              `${assessment?.address}  ${assessment?.city} ${assessment?.postcode}, ${assessment?.country}`
            )}
            name={String(assessment?.name)}
          />

          <MoreInfoLandingPage
            assessment={assessment as unknown as IAssessment}
          />
          <StepProgress />
        </View>
        <PromptsBlock
          icon={<InfoIcon />}
          header="Fire Risk Assessment review"
          body="This Fire Risk Assessment should be reviewed by a competent person by the date indicated above or at such earlier time as there is reason to suspect that it is no longer valid or there has been significant change in the matters to which it relates or if a fire occurs."
        />
        <PromptsBlock
          icon={<DocumentIcon />}
          header="Report Compliance"
          body="This report is intended to assist you in compliance with Article 9 of the Regulatory Reform (Fire Safety) Order 2005 which requires that a fire risk assessment be carried out."
        />
        <View style={{ flex: 1, paddingVertical: 32 }}>
          <ButtonDefault
            disabled={!activeButton}
            leftIcon={<DocumentIcon color={colors.light.white} />}
            label="Submit report"
            handlePress={() => {}}
            type="primary"
          />
          {activeButton && (
            <TouchableOpacity
              style={{
                alignSelf: "center",
                paddingVertical: 12,
                flexDirection: "row",
                alignItems: "center",
                columnGap: 4,
              }}
            >
              <DeleteIcon />
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: "bold",
                  color: colors.decorative.red,
                  textAlign: "center",
                }}
              >
                Delete report
              </Text>
            </TouchableOpacity>
          )}
        </View>
        {/* </ScrollView> */}
      </GestureModalWrapper>
    </ScreenWrapper>
  );
};

export default LandingPage;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light.white,
    borderRadius: 20,
    paddingHorizontal: 20,
    flex: 1,
  },
  img: {
    position: "absolute",
    top: 0,
    zIndex: 0,
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },
  homeBtn: {
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 213123123,
    backgroundColor: colors.light.white,
    borderRadius: 999,
    alignItems: "center",
    width: 32,
    height: 32,
    justifyContent: "center",
    shadowColor: colors.dark.black,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 8,
    shadowOpacity: 0.4,
  },
});
