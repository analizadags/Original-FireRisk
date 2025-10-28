import React, { FC } from "react";
import { View } from "react-native";
import { Control, Controller } from "react-hook-form";
import TextField from "@src/core/TextField/TextField";
import ImagePicker from "@src/core/ImagePicker/ImagePicker";
import SelectDropDown from "@src/core/SelectDropDown/SelectDropDown";
import InputOTP from "@src/core/InputOTP/InputOTP";
import DatePicker from "@src/core/DatePicker/DatePicker";

import type { IItemData } from "../SelectDropDown/SelectDropDown";
import type { IDefaultAccountValues } from "@src/screens/AccountEdit/useData";
import type { IDefaultBusinessValue } from "../../screens/BusinessDetails/useData";
import type { IDefaultLoginValue } from "@src/components/LoginModal/useData";
import type { IDefaultVerificationCodeValues } from "@src/screens/VerificationCodeScreen/useData";
import type { IPremises } from "@src/store/slice/assessment.types";
import type {
  IDefaultSecureValue,
  IDefaultSingUpValue,
} from "@src/components/SingUpModal/useData";

export type Name =
  | keyof IDefaultLoginValue
  | keyof IDefaultSingUpValue
  | keyof IDefaultSecureValue
  | keyof IDefaultBusinessValue
  | keyof IDefaultVerificationCodeValues
  | keyof IDefaultAccountValues
  | keyof IPremises;

type TypeField = "default" | "select" | "onTapSelect" | "code" | "date";

export interface IFormFields {
  label?: string;
  name: Name;
  placeholderImage?: string | number;
  placeholder?: string;
  icon?: () => JSX.Element;
  required: boolean;
  type?: TypeField;
  selectedData?: IItemData[];
}

interface FormCustomProps {
  formFields: IFormFields[];
  control:
    | Control<
        | IDefaultLoginValue
        | IDefaultSingUpValue
        | IDefaultVerificationCodeValues
      >
    | Control<any>;
}

const FormCustom: FC<FormCustomProps> = ({ formFields, control }) => {
  return (
    <View style={{ width: "100%" }}>
      {formFields.map((field) => (
        <Controller
          key={field.name}
          control={control}
          name={field.name}
          rules={{ required: field.required }}
          render={({
            field: { onChange, onBlur, value, name, ref },
            fieldState: { error },
          }) => {
            switch (field.type) {
              case "select":
                return (
                  <SelectDropDown
                    selected={value}
                    placeholder={field.placeholder}
                    data={field.selectedData || []}
                    label={field.label && field.label}
                    onSelect={onChange}
                  />
                );
              case "code":
                return (
                  <InputOTP
                    code={typeof value === "string" ? value : ""}
                    onChange={onChange}
                  />
                );
              case "date":
                return (
                  <DatePicker
                    selectedDate={value}
                    onSelect={onChange}
                    label={field.label && field.label}
                  />
                );
              case "default":
              default:
                return (
                  <>
                    {["logo"].includes(name) ? (
                      <ImagePicker
                        onSelectImage={onChange}
                        label={field.label}
                        selectedImage={value}
                        placeholderImage={field.placeholderImage}
                      />
                    ) : (
                      <TextField
                        placeholder={field.placeholder}
                        error={error}
                        name={field.name}
                        value={typeof value === "string" ? value : ""}
                        label={field.label}
                        icon={field.icon}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                    )}
                  </>
                );
            }
          }}
        />
      ))}
    </View>
  );
};

export default FormCustom;
