import { StyleSheet, View } from "react-native";
import React from "react";
import DemoFooter from "../DemoFooter/DemoFooter";

import AnswerMoreOption from "@src/components/AnswerMoreOption/AnswerMoreOption";
import DemoAnswer from "../DemoAnswer/DemoAnswer";
import { colors } from "@src/theme/colors/colors";
import AnswerHeader from "../DemoHeader/DemoHeader";
import { ScrollView } from "react-native";

const DemoContent = () => {
  return (
    <View style={styles.container}>
     <ScrollView style={{flexGrow:1,paddingHorizontal:16}}>
     <AnswerHeader />
      <DemoAnswer />
      <AnswerMoreOption />
     </ScrollView>
      <DemoFooter />
    </View>
  );
};

export default DemoContent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 28,
    backgroundColor: colors.light.white,
    justifyContent: "flex-end",
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
    shadowColor: colors.primary.orange,
    shadowRadius: 12,
    shadowOpacity: 0.9,
    shadowOffset: { width: 0, height: 5 },
  },
});
