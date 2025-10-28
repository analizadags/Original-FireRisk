import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ScreenWrapper from "@src/wrappers/ScreenWrapper/ScreenWrapper";
import HeaderDemo from "@src/components/HeaderDemo/HeaderDemo";
import TopNavBar from "@src/components/TopNavBar/TopNavBar";
import ListPurchase from "../../components/ListPurchase/ListPurchase";
import { listPurchase } from "../DashboardScreen/DashboardScreen";
import { colors } from "../../theme/colors/colors";

const AllPurchasesScreen = () => {
  return (
    <ScreenWrapper topEdge="off">
      <View
        style={{ flex: 1, paddingTop: 30, backgroundColor: colors.light.cream }}
      >
        <TopNavBar
          visibleBackBtn
          text=""
          textBold="Purchase History"
          backgroundColor={colors.light.cream}
        />
        <ListPurchase list={listPurchase} onViewAll={() => {}} hiddenTopBar />
      </View>
    </ScreenWrapper>
  );
};

export default AllPurchasesScreen;

const styles = StyleSheet.create({});
