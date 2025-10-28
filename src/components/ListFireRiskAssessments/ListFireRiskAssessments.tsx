import * as React from "react";
import Carousel from "react-native-reanimated-carousel";

import { colors } from "@src/theme/colors/colors";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { ResidentialIcon } from "@src/assets/icons/ResidentialIcon";
import { CommercialIcon } from "@src/assets/icons/CommercialIcon";
import { Dimensions, Text, View, StyleSheet } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import { ShadowedView } from "react-native-fast-shadow";
import { CompletedIcon } from "@src/assets/icons/statusIcons/CompletedIcon";
import { InProgressIcon } from "@src/assets/icons/statusIcons/InProgrssIcon";

import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { AddAssessmentIcon } from "@src/assets/icons/AddAssessmentIcon";

import type { IAssessment } from "@src/store/slice/assessment.types";
import type { IAssessments } from "@src/screens/DashboardScreen/useData";
import type { ICarouselInstance } from "react-native-reanimated-carousel";

const PAGE_WIDTH = Dimensions.get("window").width;
const windowWidth = Dimensions.get("window").width;

export type StatusAssessments = "in-progress" | "completed" | "error";

interface ListFireRiskAssessmentsProps {
  fireRiskList: IAssessment[];
  onAddAssessment: () => void;
}

const ListFireRiskAssessments: React.FC<ListFireRiskAssessmentsProps> = ({
  fireRiskList,
  onAddAssessment,
}) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const [activeIndex, setActiveIndex] = React.useState<number>(0);
  const baseOptions = {
    vertical: false,
    width: windowWidth,
    height: PAGE_WIDTH / 2,
  } as const;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Fire Risk Assessments</Text>
        <ButtonText position="right" label="VIEW ALL" handlePress={() => {}} />
      </View>
      <View style={styles.carouselContainer}>
        <Carousel
          {...baseOptions}
          loop={false}
          ref={ref}
          onProgressChange={() => {
            setActiveIndex(Number(ref.current?.getCurrentIndex()));
          }}
          style={{ width: "100%" }}
          data={fireRiskList}
          onSnapToItem={(index) => console.log("current index:", index)}
          renderItem={({ item }) => <ItemFireRisk {...item} />}
        />
        <ListPagination list={fireRiskList} activeIndex={activeIndex} />
      </View>
      <View style={{ paddingTop: 80 }}>
        <ButtonDefault
          type="primary"
          handlePress={onAddAssessment}
          label="Add new assessment"
          leftIcon={<AddAssessmentIcon />}
        />
      </View>
    </View>
  );
};

export default ListFireRiskAssessments;

const ItemFireRisk = (item: IAssessment) => {
  return (
    <View style={styles.itemContainer}>
      <ShadowedView style={styles.shadowedView}>
        <View style={styles.itemContent}>
          <View style={styles.itemLeft}>
            {item.type === "Residential" ? (
              <ResidentialIcon />
            ) : (
              <CommercialIcon />
            )}
            <View style={styles.itemTextContainer}>
              <Text numberOfLines={1} style={styles.itemTitle}>
                {item.premises.namePremises}
              </Text>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor: item.status
                      ?.toString()
                      .includes("completed")
                      ? colors.decorative.green
                      : colors.secondary.lightOrange,
                  },
                ]}
              >
                {item.status?.toString().includes("completed") ? (
                  <CompletedIcon />
                ) : (
                  <InProgressIcon />
                )}
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: "500",
                    color:
                      item.status &&
                      item.status?.toString()?.includes("completed")
                        ? colors.decorative.green
                        : colors.primary.orange,
                  }}
                >
                  {item.status?.toString().includes("completed")
                    ? item.status?.toString().toUpperCase()
                    : "IN-PROGRESS"}
                </Text>
              </View>
            </View>
          </View>
          <AnimatedCircularProgress
            size={45}
            width={5}
            backgroundWidth={3}
            fill={item.status}
            tintColor="#F1E812"
            tintTransparency
            tintColorSecondary="#15BE6D"
            rotation={360}
            arcSweepAngle={360}
            backgroundColor={colors.light.lightGray}
            lineCap="round"
          >
            {() => (
              <Text style={styles.progressText}>
                {item.status || "0"}
                <Text style={{ fontSize: 8 }}>%</Text>
              </Text>
            )}
          </AnimatedCircularProgress>
        </View>
      </ShadowedView>
    </View>
  );
};
const ListPagination = ({
  list,
  activeIndex,
}: {
  list: any[];
  activeIndex: number;
}) => {
  return (
    <View
      style={{
        width: "100%",
        top: 70,
        justifyContent: "center",
        columnGap: 5,
        flexDirection: "row",
        padding: 10,
      }}
    >
      {list.map((item, index) => (
        <View
          key={index.toString()}
          style={[
            {
              backgroundColor: "#F9D3BB",
              width: 10,
              height: 10,
              borderRadius: 999,
            },
            activeIndex === index && styles.activeIndex,
          ]}
        />
      ))}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 10,
    backgroundColor: colors.secondary.lightOrange,
    width: "100%",
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  carouselContainer: {
    width: "100%",
    justifyContent: "center",
  },
  itemContainer: { marginLeft: 20 },
  shadowedView: {
    width: windowWidth * 0.75,
    backgroundColor: colors.light.white,
    shadowOpacity: 0.2,
    shadowRadius: 7,
    borderRadius: 8,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  itemContent: {
    borderRadius: 8,
    flexDirection: "row",
    paddingVertical: 8,
    justifyContent: "space-between",
    paddingHorizontal: 8,
    maxHeight: 84,
    width: windowWidth * 0.75,
    alignItems: "center",
  },
  itemLeft: {
    flexDirection: "row",
    columnGap: 10,
    alignItems: "center",
  },
  itemTextContainer: {
    gap: 5,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  statusBadge: {
    borderRadius: 6,
    flexDirection: "row",
    columnGap: 5,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "bold",
    color: colors.dark.black,
  },
  activeIndex: {
    width: 20,
    backgroundColor: colors.primary.orange,
  },
});
