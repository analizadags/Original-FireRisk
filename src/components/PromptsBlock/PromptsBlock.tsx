import { StyleSheet, Text, View } from "react-native";
import React, { FC } from "react";
import { colors } from "@src/theme/colors/colors";
type PromptsType = "default" | "danger" | "warning" | "validate";
interface PromptsBlockProps {
  type?: PromptsType;
  icon: JSX.Element;
  header: string;
  body: string;
}
const PromptsBlock: FC<PromptsBlockProps> = ({
  type = "default",
  icon,
  header,
  body,
}) => {
  return (
    <View style={{ paddingHorizontal: 10, marginVertical: 5 }}>
      <View style={styles.prompts}>
        {icon}
        <View style={{ flex: 1, rowGap: 10 }}>
          {header && <Text style={styles.header}>{header}</Text>}
          <Text style={styles.body}>{body}</Text>
        </View>
      </View>
    </View>
  );
};

export default PromptsBlock;

const styles = StyleSheet.create({
  prompts: {
    backgroundColor: colors.secondary.lightOrange,
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 15,
    flexDirection: "row",
    columnGap: 12,
    justifyContent: "space-between",
    alignItems: "center",
  },
  header: { fontSize: 12, color: colors.dark.darkGray, fontWeight: "600" },
  body: { fontSize: 10, color: colors.dark.black, fontWeight: "400" },
});
