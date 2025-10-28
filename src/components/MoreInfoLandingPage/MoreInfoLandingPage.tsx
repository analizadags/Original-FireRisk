import React, { FC, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { colors } from "@src/theme/colors/colors";
import { useAppSelector } from "@src/store/hooks";
import { formatDate } from "../../utils/formatDate";
import { selectCurrentAssessment } from "@src/store/slice/assessmentSlice";
import type { IAssessment } from "@src/store/slice/assessment.types";
interface MoreInfoLandingPageProp {
  assessment: IAssessment;
}
const MoreInfoLandingPage: FC<MoreInfoLandingPageProp> = ({ assessment }) => {
  const [isShowDetail, setIsShowDetail] = useState<boolean>(false);
  const _assessment = useAppSelector(selectCurrentAssessment);
  return (
    <View style={styles.container}>
      <View style={styles.toggleContainer}>
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>{!isShowDetail ? "+" : "-"}</Text>
        </View>
        <ButtonText
          position="auto"
          label={!isShowDetail ? "Show more details" : "Show less details"}
          handlePress={() => setIsShowDetail((prev) => !prev)}
        />
      </View>
      {isShowDetail && (
        <View style={styles.detailContainer}>
          <View>
            <Text style={styles.detailLabel}>Property type:</Text>
            <View style={styles.divider} />
            <Text style={styles.detailLabel}>Responsible person:</Text>
            <Text style={styles.detailLabel}>Person/s consulted:</Text>
            <Text style={styles.detailLabel}>Assessor:</Text>
            <Text style={styles.detailLabel}>Report validated by:</Text>
            <View style={styles.divider} />
            <Text style={styles.detailLabel}>Date of FRA:</Text>
            <Text style={styles.detailLabel}>Date of previous FRA:</Text>
            <Text style={styles.detailLabel}>Suggested date for review:</Text>
          </View>
          <View style={{}}>
            <Text style={styles.detailValue}>{_assessment?.propertyType}</Text>
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: colors.light.lightGray,
              }}
            />
            <Text style={styles.detailValue}>
              {_assessment?.responsiblePerson}
            </Text>
            <Text style={styles.detailValue}>
              {_assessment?.personsConsulted}
            </Text>
            <Text style={styles.detailValue}>{_assessment?.accessor}</Text>
            <Text style={styles.detailValue}>
              {_assessment?.responsiblePerson}
            </Text>
            <View
              style={{
                borderBottomWidth: 1,
                borderBottomColor: colors.light.lightGray,
              }}
            />
            <Text style={styles.detailValue}>
              {formatDate(new Date(_assessment?.dateOfAssessment))}
            </Text>
            <Text style={styles.detailValue}>
              {formatDate(new Date(_assessment?.dateOfPreviousAssessment))}
            </Text>
            <Text style={styles.detailValue}>
              {formatDate(new Date(_assessment?.suggestedDateForReview))}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default MoreInfoLandingPage;

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
    columnGap: 4,
  },
  toggleContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 4,
  },
  iconContainer: {
    width: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: colors.primary.orange,
    alignItems: "center",
    justifyContent: "center",
  },
  divider: {
    borderBottomWidth: 1,
    width: 210,
    maxWidth: 210,
    borderBottomColor: colors.light.lightGray,
  },
  iconText: {
    color: colors.light.white,
    fontWeight: "bold",
    fontSize: 14,
    textAlign: "center",
    textAlignVertical: "center",
  },
  detailContainer: {
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: "row",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.light.lightGray,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.light.lightGray,
  },
  detailLabel: {
    paddingVertical: 4,
    fontWeight: "400",
    fontSize: 10,
    width: "100%",
    color: colors.dark.darkGray,
  },
  detailValue: {
    fontWeight: "bold",
    width: "100%",

    fontSize: 10,
    paddingVertical: 4,
    color: colors.dark.black,
  },
});
