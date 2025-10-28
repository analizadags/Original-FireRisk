import { Dimensions, StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import ModalWrapper from "@src/wrappers/ModalWrapper/ModalWrapper";
import SelectWrapper from "@src/wrappers/SelectWrapper/SelectWrapper";
import ButtonDefault from "@src/core/ButtonDefault/ButtonDefault";
import { colors } from "../../theme/colors/colors";
export type FilterItemType = "Type of property" | "Period";
export type IFilterItem = {
  filters: { ["Type of property"]: string; ["Period"]: string };
};
interface FilterAssessmentsProp {
  visible: boolean;
  selectedFilterItem: IFilterItem;
  onApply: () => void;
  onReset: () => void;
  onClose: () => void;
  onSelect: (value: IFilterItem) => void;
}
const filterItems: Record<FilterItemType, string[]> = {
  ["Type of property"]: ["All Types", "Residential", "Commercial"],
  ["Period"]: ["Last week", "Last 3 months", "Last 6 months", "Last 12 months"],
};
const FilterAssessments: FC<FilterAssessmentsProp> = ({
  visible,
  selectedFilterItem,
  onApply,
  onReset,
  onClose,
  onSelect,
}) => {
  console.log("🚀 ~ visible:", visible);
  return (
    <ModalWrapper
      heightModal="65%"
      visible={visible}
      headerText="Filter"
      onClose={onClose}
    >
      <View style={{ flex: 1 }}>
        <View style={{ rowGap: 10, paddingTop: 10 }}>
          {Object.entries(filterItems).map(([key, filters]) => (
            <View key={key}>
              <Text>{key}</Text>
              <View style={styles.filterBox}>
                {filters.map((filter) => (
                  <SelectWrapper
                    key={filter}
                    value={filter}
                    onSelect={() =>
                      onSelect(({
                        ...selectedFilterItem?.filters,
                        [key]: filter,
                      } as unknown) as IFilterItem)
                    }
                    isSelected={selectedFilterItem?.filters[
                      key as keyof IFilterItem["filters"]
                    ]
                      ?.toLowerCase()
                      .includes(filter?.toLowerCase())}
                    activeBg
                  >
                    <View style={{ width: Dimensions.get("window").width / 4 }}>
                      <Text style={{ fontSize: 12, fontWeight: "bold" }}>
                        {filter}
                      </Text>
                    </View>
                  </SelectWrapper>
                ))}
              </View>
            </View>
          ))}
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingTop: 20,
          }}
        >
          <ButtonDefault
            lineColor={colors.decorative.red}
            type="outline"
            isGroupButton
            label="Reset filters"
            handlePress={onReset}
          />
          <ButtonDefault
            lineColor={colors.decorative.red}
            type="primary"
            isGroupButton
            label="Apply"
            handlePress={onApply}
          />
        </View>
      </View>
    </ModalWrapper>
  );
};

export default FilterAssessments;

const styles = StyleSheet.create({
  filterBox: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
