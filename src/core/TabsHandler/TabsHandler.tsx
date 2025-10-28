import React, { FC } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { ModalNavigationType } from "./types";
import { BorderlessButton } from "react-native-gesture-handler";
import { colors } from "@src/theme/colors/colors";
import { getBottomTabIcon } from "@src/theme/getBottomTabIcon";
type TabsHandlerProps = {
  tabs: {
    name: string;
  }[];
  tabWidth: number;
  activeTabIndex: number;
};

export const TabsHandler: FC<TabsHandlerProps> = ({
  tabs,
  tabWidth,
  activeTabIndex,
}) => {
  const navigation = useNavigation<ModalNavigationType<"DrawerNavigator">>();

  return (
    <View style={{ flexDirection: "row" }}>
      {tabs.map((tab: any, key: number) => {
        const onPress = () => {
          if (tab.name === "RequestModal") {
            navigation.navigate("RequestVacation");
          } else {
            navigation.navigate(tab.name);
          }
        };

        return (
          <View
            key={tab.name}
            style={[
              styles.container,
              {
                width: tabWidth,
                height: 75,
                marginTop: 5,
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
              },
            ]}
          >
            <TouchableOpacity onPress={onPress} style={styles.button}>
              {getBottomTabIcon(tab.name, tabs[activeTabIndex].name)}
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 16,
  },

  button: {
    paddingTop: 10,
    paddingBottom: 35,
    paddingHorizontal: 5,
  },
});
