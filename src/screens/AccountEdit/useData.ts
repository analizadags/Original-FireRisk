import { yupResolver } from "@hookform/resolvers/yup";
import {
  IBusiness,
  IUser,
  selectBuissines,
  selectUser,
  setEditAccount,
} from "@src/store/slice/userSlice";
import { useForm } from "react-hook-form";
import { schema } from "./validation";
import { IFormFields } from "@src/core/FormCustom/FormCustom";
import {
  useGetCitiesByCountryMutation,
  useGetCountryQuery,
  useGetStatesByCountryMutation,
} from "@src/service/countryApi/countryApi";
import { useCallback, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import { useNavigation } from "@react-navigation/native";
import { SettingStackProp } from "@src/navigation/SettingStack.type";
import { usePickerImage } from "@src/hooks/usePickerImage";
import { Resolver } from "@hookform/resolvers/zod";
import {
  useEditUserMutation,
  useGetUserQuery,
} from "@src/service/userApi/userApi";
export interface IDefaultAccountValues {
  fullName: string;
  businessName: string; // Ensure correct spelling
  contactNumber: string;
  address: string;
  country: string;
  logo: string;
  city: string;
  province: string;
  postCode: string;
}
export const useData = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<SettingStackProp["navigation"]>();
  const business = useAppSelector(selectBuissines);
  const { data: user } = useGetUserQuery();
  const [editUser, { data: userData, isLoading, error: errorEdit }] =
    useEditUserMutation();
  console.log("🚀 ~ useData ~ error,data:", isLoading, userData, user);
  const { onImagePicker, photoUri: logo } = usePickerImage();
  const {
    watch,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<IDefaultAccountValues>({
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: `${user?.firstName} ${user?.lastName}`,
      logo: String(business?.logo),
      businessName: String(business?.businessName),
      contactNumber: String(business?.contactNumber),
      address: String(business?.address),
      city: String(business?.city),
      country: String(business?.country),
      postCode: `${business?.postCode}`,
      province: String(business?.province),
    },
    resolver: yupResolver(schema),
  });

  const { countrys } = useGetCountryQuery(undefined, {
    selectFromResult: ({ data }) => ({
      countrys: data?.data.map((item) => ({
        value: item.country,
        label: item.country,
      })),
    }),
  });
  const [getCities, { data: cities }] = useGetCitiesByCountryMutation();
  const [getStates, { data: states, error }] = useGetStatesByCountryMutation();

  const formFields: IFormFields[] = [
    {
      name: "fullName",
      label: "Your full name",
      required: true,
    },
    {
      name: "businessName",
      label: "Business name",
      required: true,
    },
    {
      name: "contactNumber",
      label: "Business contact number",
      required: true,
    },
    {
      name: "address",
      label: "Business address",
      required: true,
    },
    {
      name: "country",
      label: "",
      selectedData: countrys,
      required: true,
      type: "select",
      placeholder: "Country",
    },
    {
      name: "city",
      label: "",
      type: "select",
      required: true,
      placeholder: "City",
      selectedData:
        cities && cities.data.map((city) => ({ value: city, label: city })),
    },
    {
      name: "province",
      required: true,
      type: "select",
      selectedData:
        states &&
        states?.data.states.map((state) => ({
          value: state.name,
          label: state.name,
        })),
    },
    {
      name: "postCode",
      label: "",
      required: true,
      selectedData:
        states &&
        states?.data.states.map((state) => ({
          value: state.state_code,
          label: state.state_code,
        })),
      type: "select",
      placeholder: "Post code",
    },
  ];

  const onSave = handleSubmit(
    useCallback(
      (data) => {
        editUser({
          ...data,
          firstName: data.fullName.split(" ")[0],
          lastName: data.fullName.split(" ")[1],
        })
          .unwrap()
          .then((res) => {
            console.log(res, "EDIT USER");
          });
        dispatch(
          setEditAccount({
            data: { ...data },
            fullName: data.fullName,
          })
        );

        navigation.pop();
      },
      [logo]
    )
  );

  const onDiscard = useCallback(() => {
    navigation.pop();
  }, []);

  useEffect(() => {
    getCities({ country: String(business?.country).toLowerCase() })
      .unwrap()
      .then((res) => console.log(res));
    getStates({ country: String(business?.country).toLowerCase() })
      .unwrap()
      .then((res) => {});

    const subscription = watch((value, { name, type }) => {
      if (name === "country" && type === "change" && value.country) {
        getCities({ country: String(value?.country).toLowerCase() })
          .unwrap()
          .then((res) => console.log(res));
        getStates({ country: value.country })
          .unwrap()
          .then((res) => {
            console.log("🚀 ~ subscription ~ res:", res);
          });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, business]);

  useEffect(() => {
    if (logo) setValue("logo", String(logo));
  }, [logo]);

  console.log(business);

  return {
    control,
    formFields,
    logo: logo || (business && business.logo),
    onImagePicker,
    onDiscard,
    onSave,
  };
};
