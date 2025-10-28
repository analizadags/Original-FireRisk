import {
  StyleSheet,
  Text,
  FlatList,
  TouchableOpacity,
  View,
  LogBox,
} from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";

import AssessmentsHeader from "@src/components/AssessmentsHeader/AssessmentsHeader";
import FilterAssessments, {
  IFilterItem,
} from "@src/components/FilterAssessments/FilterAssessments";
import AssessmentCard from "@src/components/AssessmentCard/AssessmentCard";

import ModalAlert from "@src/core/ModalAlert/ModalAlert";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";

import { colors } from "@src/theme/colors/colors";
import { Controller } from "react-hook-form";
import { LabelIcon } from "@src/assets/icons/LabelIcon";
LogBox.ignoreAllLogs(true);
import { useData } from "./useData";
const AssessmentsScreen = () => {
  const {
    showDeleteAssessmentModal,
    screenType,
    assessments,
    control,
    visibleFilter,
    countInProgress,
    onApplyFilters,
    countCompleted,
    onSwitchScreenType,
    onToggleFilter,
    onResetFilters,
    handleDeleteAssessment,
    handleHiddenDeleteAssessmentModal,
  } = useData();
  return (
    <ScreenWrapper topEdge="off">
      <View style={styles.container}>
        <ModalAlert
          visible={showDeleteAssessmentModal}
          onClose={() => {}}
          type="danger"
          title="Are you sure you want to delete this assessment?"
          subTitle="This assessment will be permanently removed."
        >
          <View style={styles.btnGroup}>
            <ButtonDefault
              type="outline"
              label="Yes"
              handlePress={handleDeleteAssessment}
              isGroupButton
            />
            <ButtonDefault
              type="primary"
              label="No"
              handlePress={handleHiddenDeleteAssessmentModal}
              isGroupButton
            />
          </View>
        </ModalAlert>
        <Controller
          control={control}
          name="filters"
          render={({ field: { onChange, value } }) => (
            <FilterAssessments
              selectedFilterItem={{
                filters: value as IFilterItem["filters"],
              }}
              visible={visibleFilter}
              onApply={onApplyFilters}
              onReset={onResetFilters}
              onClose={onToggleFilter}
              onSelect={onChange}
            />
          )}
        />
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            onPress={onSwitchScreenType}
            style={[
              styles.tab,
              {
                zIndex: screenType === "progress" ? 2222 : 1,
                shadowOpacity: screenType === "progress" ? 1 : 0,
                shadowColor: "#EE732035",
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    screenType === "progress"
                      ? colors.primary.orange
                      : colors.dark.darkGrayOpacity,
                },
              ]}
            >
              In-progress
            </Text>
            <View
              style={[
                styles.counter,
                {
                  backgroundColor:
                    screenType === "progress"
                      ? colors.primary.orange
                      : "#F8F8F8",
                },
              ]}
            >
              <Text
                style={[
                  styles.textCounter,
                  {
                    color:
                      screenType === "progress"
                        ? colors.light.white
                        : colors.dark.black,
                  },
                ]}
              >
                {countInProgress}
              </Text>
            </View>
            <LabelIcon
              active={screenType === "progress"}
              shadowColor={colors.secondary.lightOrange}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onSwitchScreenType}
            style={[
              styles.tab,
              {
                zIndex: screenType === "completed" ? 2222 : 1,
                shadowOpacity: screenType === "completed" ? 1 : 0,
                shadowColor: colors.decorative.opacityGreen,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    screenType === "completed"
                      ? colors.decorative.green
                      : "#F8F8F8",
                },
              ]}
            >
              Completed
            </Text>
            <View
              style={[
                styles.counter,
                {
                  backgroundColor:
                    screenType === "completed"
                      ? colors.decorative.green
                      : "#F8F8F8",
                },
              ]}
            >
              <Text
                style={[
                  styles.textCounter,
                  {
                    color:
                      screenType === "completed"
                        ? colors.light.white
                        : colors.dark.black,
                  },
                ]}
              >
                {countCompleted}
              </Text>
            </View>
            <LabelIcon
              active={screenType === "completed"}
              shadowColor={colors.decorative.opacityGreen}
            />
          </TouchableOpacity>
        </View>
        <AssessmentsHeader
          BG={
            screenType === "progress"
              ? "#FCEDD0"
              : colors.decorative.opacityGreen
          }
          onToggleFilter={onToggleFilter}
        />
        <View style={styles.list}>
          <FlatList
            showsVerticalScrollIndicator={false}
            data={assessments}
            ListFooterComponentStyle={{
              height: 400,
            }}
            ListFooterComponent={() => <View />}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            keyExtractor={(item) => item.id?.toString()}
            renderItem={({ item }) => (
              <AssessmentCard
                assessment={item}
                onPress={() => {}}
                borderColor={colors.secondary.lightOrange}
              />
            )}
          />
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default AssessmentsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 2,

    width: "100%",
    overflow: "hidden",
    shadowRadius: 12,
    shadowOpacity: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    backgroundColor: colors.light.white,
  },
  tabsContainer: {
    zIndex: 6666,
    alignSelf: "center",
    paddingHorizontal: 120,
    width: "100%",
    top: 150,
    alignItems: "baseline",
    flexDirection: "row",
    justifyContent: "center",
  },
  tab: {
    marginBottom: 15,
    marginHorizontal: 20,
    borderRadius: 2,
    shadowRadius: 15,
    flexDirection: "row",
    elevation: 2,
    shadowOffset: { width: 0, height: -10 },
    alignItems: "center",
    columnGap: 8,
    justifyContent: "center",
    paddingHorizontal: 15,
  },
  tabText: {
    fontSize: 12,
    zIndex: 222222,
    textAlign: "center",
    fontWeight: "600",
  },
  counter: {
    height: 24,
    width: 24,
    borderRadius: 999,
    zIndex: 99929129,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary.orange,
  },
  textCounter: {
    color: colors.light.white,
    fontSize: 12,
    fontWeight: "bold",
  },
  list: {
    top: 180,
    flex: 1,
    overflow: "hidden",
    paddingHorizontal: 20,
    zIndex: 8889,
  },
  btnGroup: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});
