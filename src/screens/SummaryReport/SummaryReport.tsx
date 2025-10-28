import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import { ArrowBackIcon } from "@src/assets/icons/ArrowBackIcon";
import LinearGradient from "react-native-linear-gradient";
import { colors } from "@src/theme/colors/colors";
import { useData } from "./useData";
import GestureModalWrapper from "@src/wrappers/GestureModalWrapper/GestureModalWrapper";
import FastImage from "@d11/react-native-fast-image";
import HeaderLandingPage from "@src/components/HeaderLandingPage/HeaderLandingPage";
import { formatDate } from "@src/utils/formatDate";
import type { IAssessment, IPremises } from "@src/store/slice/assessment.types";
import SummaryAnswer from "@src/components/SummaryAnswer/SummaryAnswer";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { SendIcon } from "@src/assets/icons/SendIcon";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import ButtonText from "@src/core/ButtonText/ButtonText";
import ModalAlert from "@src/core/ModalAlert/ModalAlert";

interface IPremissesInfo {
  label: string;
  key: string;
}

const premissesInfo: IPremissesInfo[] = [
  { label: "Responsible person:", key: "responsiblePerson" },
  { label: "Person/s consulted:", key: "personsConsulted" },
  { label: "Assessor:", key: "assessor" },
  { label: "Report validated by:", key: "reportValidatedBy" },
  { label: "Date of previous FRA:", key: "dateFireRiskAssessment" },
  { label: "Suggested date for review:", key: "suggestedDateForReview" },
];

const SummaryReport = () => {
  const {
    currentPremises,
    currentAssessment,
    questionTypeList,
    visibleModalSubmit,
    onGoBack,
    onSubmit,
    onReviewAndEdit,
    onConfirm,
  } = useData();
  return (
    <ScreenWrapper topEdge="off">
      <ModalAlert
        onClose={onReviewAndEdit}
        children={
          <View style={{ rowGap: 12 }}>
            <ButtonText
              label="Review and edit form"
              handlePress={onReviewAndEdit}
              position="center"
            />
            <ButtonDefault
              type="primary"
              label="Confirm"
              handlePress={onConfirm}
            />
          </View>
        }
        type="danger"
        visible={visibleModalSubmit}
        title="Are you sure you want to submit the report?"
        subTitle="The form can’t be edited beyond this point."
      />

      <View style={styles.container}>
        <Header onGoBack={onGoBack} />
        <GestureModalWrapper topEdge={4.5} shadowOpacity={0.5}>
          <ScrollView style={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
            <View
              style={{
                flex: 1,
                paddingBottom: 40,
                alignItems: "center",
                paddingHorizontal: 16,
              }}
            >
              <View style={styles.modalHeader}>
                <FastImage
                  resizeMode={FastImage.resizeMode.contain}
                  style={{ width: 56, height: 56 }}
                  source={require("@src/assets/images/infoProgress.png")}
                />
                <HeaderLandingPage
                  hiddenEditBtn
                  onEdit={() => {}}
                  address={String(
                    `${currentPremises?.address}  ${currentPremises.city} ${currentPremises.postCode}, ${currentAssessment?.country.cca2}`
                  )}
                  name={String(currentPremises?.namePremises)}
                />
              </View>
              <FastImage
                style={styles.photo}
                source={{ uri: currentAssessment.premises.photo }}
              />
              <TypeAndDateAssessment currentAssessment={currentAssessment} />
              <PremisesInfo currentPremises={currentPremises} />
              {questionTypeList.map((type) => (
                <SummaryAnswer key={type} type={type} />
              ))}
            </View>
            <View style={{ paddingBottom: 40 }}>
              <ButtonDefault
                leftIcon={<SendIcon />}
                type="primary"
                label="Submit"
                handlePress={onSubmit}
              />
            </View>
          </ScrollView>
        </GestureModalWrapper>
      </View>
    </ScreenWrapper>
  );
};
const Header = ({ onGoBack }: { onGoBack: () => void }) => (
  <View
    style={{
      height: 260,
    }}
  >
    <LinearGradient
      start={{ x: 0, y: 0 }}
      end={{ x: 1.8, y: 0.2 }}
      locations={[0, 0.9]}
      style={{ flex: 1 }}
      colors={["#EE7025", "#BA2222"]}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={onGoBack} style={styles.back}>
          <ArrowBackIcon />
          <Text style={styles.backText}>Edit assessment form</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Summary</Text>
      </View>
    </LinearGradient>
  </View>
);

const TypeAndDateAssessment = ({
  currentAssessment,
}: {
  currentAssessment: IAssessment;
}) => (
  <View style={styles.row}>
    <View style={styles.column}>
      <Text style={styles.mediumText}>PROPERTY TYPE</Text>
      <Text style={styles.textBold}>{currentAssessment.type}</Text>
    </View>
    <View style={styles.divider} />
    <View style={styles.column}>
      <Text style={styles.mediumText}>DATE OF ASSESSMENT</Text>
      <Text style={styles.textBold}>
        {formatDate(
          new Date(currentAssessment.premises.dateFireRiskAssessment)
        )}
      </Text>
    </View>
  </View>
);

const PremisesInfo = ({
  currentPremises,
}: {
  currentPremises: IPremises | any;
}) => (
  <View style={styles.premisesInfoBlock}>
    {premissesInfo.map((info) => (
      <View key={info.key} style={styles.premisesItem}>
        <View style={{ flexGrow: 1, width: "50%" }}>
          <Text
            style={[
              styles.mediumText,
              {
                fontWeight: "400",
                lineHeight: 24,
                textAlign: "left",
              },
            ]}
          >
            {info.label}
          </Text>
        </View>
        <View style={styles.premisesInfo}>
          <Text
            style={[
              styles.textBold,
              {
                fontWeight: "bold",
                lineHeight: 24,
                textAlign: "left",
              },
            ]}
          >
            {info.key
              .toLowerCase()
              .split(" ")
              .find((word) => word.includes("date"))
              ? formatDate(new Date(currentPremises[info.key]))
              : currentPremises[info.key]}
          </Text>
        </View>
      </View>
    ))}
  </View>
);

export default SummaryReport;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: { paddingTop: 65, paddingHorizontal: 20, rowGap: 8 },
  back: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 5,
  },
  modalHeader: {
    alignSelf: "flex-start",
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    columnGap: 16,
    paddingBottom: 26,
    paddingTop: 8,
  },
  backText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.light.white,
  },
  headerText: { fontSize: 24, fontWeight: "bold", color: colors.light.white },
  mediumText: {
    fontSize: 10,
    color: colors.dark.darkGray,
    fontWeight: "500",
  },
  textBold: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.black,
    lineHeight: 16,
  },
  photo: {
    width: Dimensions.get("window").width - 40,
    height: 215,
    borderRadius: 12,
  },
  column: { paddingTop: 6, alignItems: "center", flexGrow: 4, rowGap: 6 },
  row: {
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    columnGap: 22,
  },
  divider: {
    borderRightWidth: 1,
    height: 18,
    flexGrow: 1,
    borderColor: colors.light.lightGray,
  },
  premisesInfoBlock: {
    paddingVertical: 16,
    borderTopColor: colors.light.lightGray,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
  },
  premisesItem: {
    flexDirection: "row",
    justifyContent: "flex-start",
  },
  premisesInfo: { flexGrow: 1, width: "50%" },
});
