import { colors } from "@src/theme/colors/colors";
import { FC } from "react";
import type { Path, FieldError } from "react-hook-form";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import ButtonIcon from "../ButtonIcon/ButtonIcon";
import { EyeIcon } from "@src/assets/icons/EyeIcon";
import type { Name } from "../FormCustom/FormCustom";
import { ValidIcon } from "@src/assets/icons/ValidIcon";
import { ErrorIcon } from "@src/assets/icons/ErrorIcon";
import { mask } from "react-native-mask-text";

interface ITextFieldValues {
  [key: string]: string;
}

type InputProps = {
  keyboardType?: TextInputProps["keyboardType"];
  error?: FieldError | undefined;
  label?: Path<ITextFieldValues>;
  value: string;
  name: Name;
  placeholder?: string;
  onChange: (value: string) => void;
  icon?: () => JSX.Element;
  borderColor?: ViewStyle["borderColor"];
} & TextInputProps;

const TextField: FC<InputProps> = ({
  error,
  placeholder,
  name,
  selectionColor,
  keyboardType = "default",
  value,
  onChange,
  label,
  icon,
  borderColor = colors.light.lightGray,
}) => {
  return (
    <View
      style={[
        styles.textField,
        (!label || name === "address") && { paddingVertical: 2 },
      ]}
    >
      {label && <Text style={styles.label}>{label}</Text>}
      <View
        style={[
          styles.container,
          { borderColor: borderColor },
          error && error.message && { borderColor: colors.decorative.red },
        ]}
      >
        <View style={styles.inputBlock}>
          {icon && icon()}
          <TextInput
            selectionColor={selectionColor}
            keyboardType={keyboardType}
            value={
              name === "contactNumber" ? mask(value, "99-9999-999") : value
            }
            placeholder={placeholder}
            style={{ width: "90%" }}
            onChangeText={onChange}
          />
        </View>
        {["firstName", "lastName", "email"].includes(name) &&
          value &&
          value.length > 0 &&
          !error && <ValidIcon />}
        {["password", "confirmPassword"].includes(name) && (
          <ButtonIcon icon={<EyeIcon />} handlePress={() => {}} />
        )}
      </View>
      {error && error.message && !["password", "confirmPassword"] && (
        <View style={styles.errorMessage}>
          <ErrorIcon />
          <Text style={styles.errorText}>{error.message}</Text>
        </View>
      )}
    </View>
  );
};
export const styles = StyleSheet.create({
  label: {
    fontSize: 12,
    fontWeight: "regular",
    paddingBottom: 8,
    color: colors.dark.darkGray,
  },
  textField: { paddingVertical: 12, width: "100%", rowGap: 8 },
  inputBlock: {
    alignItems: "center",
    columnGap: 5,
    flexDirection: "row",
    flex: 1,
  },
  errorMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    columnGap: 8,
  },
  errorText: { color: colors.decorative.red, fontSize: 11, fontWeight: "400" },
  container: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    borderColor: colors.light.lightGray,
    alignItems: "center",
    justifyContent: "flex-start",
  },
  input: {},
});
export default TextField;
