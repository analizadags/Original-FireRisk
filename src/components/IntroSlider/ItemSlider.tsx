import { View } from "react-native";
import React, { FC } from "react";
import LinearGradient from "react-native-linear-gradient";
import TitleWithSubtitle from "@src/components/TitleWithSubtitle/TitleWithSubtitle";
import type { IContent } from "./content";
interface ItemSliderProps {
  item: IContent;
}
const ItemSlider: FC<ItemSliderProps> = ({ item }) => {
  return (
    <LinearGradient
      start={{ x: 0.2, y: 0.4 }}
      end={{ x: 1.8, y: 0.8 }}
      locations={[0, 0.6]}
      style={{ flex: 1 }}
      colors={["#F5B434", "#BA2222"]}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
        }}
      >
        {item.img()}
        <TitleWithSubtitle title={item.title} subTitle={item.subTitle} />
      </View>
    </LinearGradient>
  );
};

export default ItemSlider;
