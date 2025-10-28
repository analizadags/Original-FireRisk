import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
import ButtonText from "@src/core/ButtonText/ButtonText";
import { formatDate } from "@src/utils/formatDate";
import { ResidentialIcon } from "@src/assets/icons/ResidentialIcon";
import { CommercialIcon } from "@src/assets/icons/CommercialIcon";

import type { IAssessments } from "@src/screens/DashboardScreen/useData";
import type { IAssessment } from "@src/store/slice/assessment.types";
export interface IPurchase {
  icon: JSX.Element;
  id: string;
  nameBusiness: string;
  date: string;
  typeBusiness: IAssessments["typeRisk"];
}
interface ListPurchaseProp {
  list: IAssessment[];
  onViewAll: () => void;
  hiddenTopBar?: boolean;
}
const ListPurchase: FC<ListPurchaseProp> = ({
  list,
  onViewAll,
  hiddenTopBar,
}) => {
  return (
    <View style={styles.list}>
      <FlatList
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() =>
          !hiddenTopBar && (
            <View style={styles.topBar}>
              <Text style={styles.textTopBar}>Purchase History</Text>
              <ButtonText
                position="right"
                label="VIEW ALL"
                handlePress={onViewAll}
              />
            </View>
          )
        }
        data={list}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <Purchase item={item} />}
      />
    </View>
  );
};

export default ListPurchase;

const styles = StyleSheet.create({
  list: { flex: 1, padding: 25, backgroundColor: colors.light.white },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 21,
  },
  textTopBar: {
    fontSize: 14,
    color: colors.dark.black,
    fontWeight: "600",
  },
  card: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-start",
    columnGap: 10,
    alignItems: "center",
    paddingVertical: 10,
  },
});

const Purchase = ({ item }: { item: IAssessment }) => (
  <TouchableOpacity style={styles.card}>
    {item.type === "Residential" ? <ResidentialIcon /> : <CommercialIcon />}
    <View style={{ rowGap: 5, paddingLeft: 10 }}>
      <Text
        style={{ fontSize: 12, fontWeight: "600", color: colors.dark.black }}
      >
        {item.premises?.namePremises}
      </Text>
      <Text
        style={{ fontSize: 10, fontWeight: "400", color: colors.dark.gray }}
      >
        {formatDate(new Date(item.premises?.dateFireRiskAssessment))}
      </Text>
    </View>
  </TouchableOpacity>
);
