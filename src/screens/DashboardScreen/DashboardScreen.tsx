import { StyleSheet, View } from "react-native";
import React from "react";
import { useData } from "./useData";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import ListFireRiskAssessments from "@src/components/ListFireRiskAssessments/ListFireRiskAssessments";
import InfoCard from "@src/components/InfoCard/InfoCard";
import ListPurchase, {
  IPurchase,
} from "@src/components/ListPurchase/ListPurchase";
import { BusinessIcon } from "@src/assets/icons/BusinessIcon";
import { CommercialIcon } from "@src/assets/icons/CommercialIcon";
import { ResidentialIcon } from "@src/assets/icons/ResidentialIcon";
import { IAssessment } from "@src/store/slice/assessment.types";
export const listPurchase: IPurchase[] = [
  {
    id: new Date().valueOf().toString(),
    icon: <CommercialIcon />,
    nameBusiness: "Residential Fire Risk Assessments",
    typeBusiness: "Commercial",
    date: new Date().toDateString() + "•" + new Date().toLocaleTimeString(),
  },
  {
    id: new Date().valueOf().toString(),
    icon: <ResidentialIcon />,
    nameBusiness: "Residential Fire Risk Assessments",
    typeBusiness: "Residential",
    date: new Date().toDateString() + "•" + new Date().toLocaleTimeString(),
  },
  {
    id: new Date().valueOf().toString(),
    icon: <CommercialIcon />,
    nameBusiness: "Residential Fire Risk Assessments",
    typeBusiness: "Commercial",
    date: new Date().toDateString() + "•" + new Date().toLocaleTimeString(),
  },
  {
    id: new Date().valueOf().toString(),
    icon: <CommercialIcon />,
    nameBusiness: "Residential Fire Risk Assessments",
    typeBusiness: "Commercial",
    date: new Date().toDateString() + "•" + new Date().toLocaleTimeString(),
  },
  {
    id: new Date().valueOf().toString(),
    icon: <CommercialIcon />,
    nameBusiness: "Residential Fire Risk Assessments",
    typeBusiness: "Commercial",
    date: new Date().toDateString() + "•" + new Date().toLocaleTimeString(),
  },
];
const DashboardScreen = () => {
  const { assessments, onViewAll, onAddAssessment } = useData();
  return (
    <ScreenWrapper topEdge="additive">
      <View style={{ flex: 1 }}>
        <View style={styles.header}>
          <TitleWithSubtitle title="Dashboard" darkLetter textPosition="left" />
          <View style={{ paddingRight: 20 }}>
            <BusinessIcon />
          </View>
        </View>
        <View
          style={{
            width: "100%",
            padding: 25,
            paddingHorizontal: 20,
          }}
        >
          <ListFireRiskAssessments
            onAddAssessment={onAddAssessment}
            fireRiskList={(assessments as unknown) as IAssessment[]}
          />
        </View>
        <View
          style={{
            paddingHorizontal: 20,
            justifyContent: "space-between",
            flexDirection: "row",
          }}
        >
          <InfoCard countsPurchase={2} status="in-progress" />
          <InfoCard countsPurchase={2} status="completed" />
        </View>
        <ListPurchase
          list={(assessments as unknown) as IAssessment[]}
          onViewAll={onViewAll}
        />
      </View>
    </ScreenWrapper>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
