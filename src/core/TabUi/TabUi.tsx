import React, { FC, useMemo } from "react";
import { Dimensions, View } from "react-native";
import { NavigationState } from "@react-navigation/native";
import { styles } from "../TextField/TextField";
import { colors } from "@src/theme/colors/colors";
import { NavigationDot } from "../NavigationDot/NavigationDot";
import { TabsHandler } from "../TabsHandler/TabsHandler";
type TabsUiProps = {
  tabs: {
    name: string;
  }[];
  state: NavigationState;
};

const { width: windowWidth } = Dimensions.get("window");

export const TabsUi: FC<TabsUiProps> = ({ tabs, state }) => {
  const tabWidth = useMemo(() => windowWidth / tabs.length, [tabs.length]);

  return (
    <View
      style={{
        position: "absolute",
        bottom: -5,
        backgroundColor: colors.light.white,
      }}
    >
      <View style={{ flexDirection: "row" }}>
        <NavigationDot width={tabWidth} activeTabIndex={state.index} />
        <TabsHandler {...{ tabs, tabWidth }} activeTabIndex={state.index} />
      </View>
    </View>
  );
};
