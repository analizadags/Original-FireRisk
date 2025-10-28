import { Dimensions, Platform, StyleSheet, Text, View } from "react-native";
import React, { FC, useCallback, useState } from "react";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import { set } from "react-hook-form";
import { colors } from "@src/theme/colors/colors";
const styles = StyleSheet.create({
  root: { flex: 1, padding: 20 },
  title: { textAlign: "center", fontSize: 30 },
  codeFieldRoot: { gap: 15, marginTop: 20 },
  cell: {
    position: "absolute",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: colors.dark.black,
  },
  cellWrapper: {
    borderWidth: 1,
    width: Dimensions.get("window").width / 6 - 18,
    height: Dimensions.get("window").width / 6 - 18,
    borderRadius: 8,
    borderColor: colors.light.lightGray,
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  focusCell: {
    width: Dimensions.get("window").width / 6 - 18,
    height: Dimensions.get("window").width / 6 - 18,
    alignContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.dark.gray,
  },
});

const CELL_COUNT = 6;
interface InputOTPPRops {
  code: string;
  onChange: (code: string) => void;
}
const InputOTP: FC<InputOTPPRops> = ({ code, onChange }) => {
  const [value, setValue] = useState<string>("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  return (
    <View
      style={{
        alignSelf: "center",
        gap: 25,
        flexDirection: "row",
        justifyContent: "space-between",
        height: 56,
      }}
    >
      <CodeField
        ref={ref}
        {...props}
        value={code}
        onChangeText={(text) => {
          onChange(text);
        }}
        cellCount={CELL_COUNT}
        rootStyle={styles.codeFieldRoot}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }) => (
          <View
            key={index.toString()}
            style={[styles.cellWrapper, isFocused && styles.focusCell]}
            onLayout={getCellOnLayoutHandler(index)}
          >
            <Text style={[styles.cell]}>{symbol}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default InputOTP;
