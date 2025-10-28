import { useNavigation } from "@react-navigation/native";
import { IFormFields } from "@src/core/FormCustom/FormCustom";
import { AuthStackProp } from "@src/navigation/AuthNavigation.types";
import {
  useGetCitiesByCountryMutation,
  useGetCountryQuery,
  useGetStatesByCountryMutation,
} from "@src/service/countryApi/countryApi";
import { useCreateBusinessMutation } from "@src/service/userApi/userApi";
import { useAppDispatch } from "@src/store/hooks";
import { setBusiness, setIsAuthorized } from "@src/store/slice/userSlice";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
export interface IDefaultBusinessValue {
  logo: string;
  buissinesName: string;
  contactNumber: string;
  address: string;
  country: string;
  city: string;
  province: string;
  postCode: number;
}
export const useData = () => {
  const {
    control,
    handleSubmit,
    watch,
    getValues,
    formState: { errors },
  } = useForm<IDefaultBusinessValue>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const [visibleModal, setVisibleModal] = useState<boolean>(false);
  const [createBusiness] = useCreateBusinessMutation();
  const navigation = useNavigation<AuthStackProp["navigation"]>();
  const dispatch = useAppDispatch();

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

  const onClose = useCallback(() => {
    setVisibleModal(true);
  }, []);

  const onYes = useCallback(() => {
    setVisibleModal(false);
    dispatchNavigation({
      dispatch: navigation.dispatch,
      route: "AuthScreen",
      actionType: "PUSH",
    });
  }, []);

  const onNo = useCallback(() => {
    setVisibleModal(false);
  }, []);

  const onSaveBusinessDetails = useCallback(() => {
    createBusiness({
      testname: getValues("buissinesName"),
      number: getValues("contactNumber"),
      addressLine: getValues("address"),
      city: getValues("city"),
      state: getValues("province"),
      postCode: String(getValues("postCode")),
    })
      .unwrap()
      .then((res) => {
        console.log(res, "createBusiness");

        dispatch(setIsAuthorized(true));
        dispatch(setBusiness(res.data));
      });
  }, [getValues]);

  const formFields: IFormFields[] = [
    {
      label: "Upload a company logo",
      name: "logo",
      required: true,
      placeholderImage: require("@src/assets/images/uploadLogo.png"),
    },
    {
      label: "Business name",
      name: "buissinesName",
      required: true,
    },
    {
      label: "Business contact number",
      name: "contactNumber",
      required: true,
    },
    {
      label: "Address Line 1",
      name: "address",
      required: true,
    },
    {
      label: "Country",
      name: "country",
      required: true,
      type: "select",
      selectedData: countrys,
    },
    {
      label: "City",
      name: "city",
      required: true,
      type: "select",
      selectedData:
        cities && cities.data.map((city) => ({ value: city, label: city })),
    },
    {
      name: "province",
      placeholder: "State/Province",
      required: true,
      type: "select",
      selectedData:
        states &&
        states?.data?.states.map((state) => ({
          value: state.name,
          label: state.name,
        })),
    },
    {
      label: "Post Code",
      name: "postCode",
      selectedData: states?.data?.states.map((state) => ({
        value: state.state_code,
        label: state.state_code,
      })),
      required: true,
      type: "select",
    },
  ];
  useEffect(() => {
    const subscription = watch((value, { name, type }) => {
      if (name === "country" && type === "change" && value.country) {
        getCities({ country: String(value?.country).toLowerCase() })
          .unwrap()
          .then((res) => console.log(res));
        getStates({ country: value.country })
          .unwrap()
          .then((res) => {});
      }
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  return {
    visibleModal,
    control,
    formFields,
    onSaveBusinessDetails,
    onClose,
    onNo,
    onYes,
  };
};
