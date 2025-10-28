import { yupResolver } from "@hookform/resolvers/yup";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import {
  selectCurrentAssessment,
  selectPurchaseOptions,
  setPremisesAssessment,
  setStatusProgress,
} from "@src/store/slice/assessmentSlice";
import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { schema } from "./validation";
import { dispatchNavigation } from "@src/utils/dispatchNavigation";
import { useNavigation, useRoute } from "@react-navigation/native";
import {
  AddAssessmentBasicDetailsAssessmentProp,
  AddAssessmentProp,
} from "@src/navigation/AddAssessmentStack.types";
import {
  addAssessmentToList,
  editAssessment,
  selectAssessments,
} from "@src/store/slice/assessmentsSlice";
import type { IFormFields as IFormFids } from "@src/core/FormCustom/FormCustom";
import type { IAssessment, IPremises } from "@src/store/slice/assessment.types";
import {
  editAssessmentSelect,
  selectAssessment_1,
  setAssessmentPremise,
  setAssessmentSelect,
  setAssessmentToList,
} from "@src/store/slice/assessment_1";
import { useCreateAssessmentMutation } from "@src/service/userApi/userApi";
import { pick } from "lodash";

export const useData = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<AddAssessmentProp["navigation"]>();
  const currentPurchaseOptions = useAppSelector(selectPurchaseOptions);
  const assessmentId =
    useRoute<AddAssessmentBasicDetailsAssessmentProp["route"]>().params
      ?.assessmentId;
  const currentAssessment =
    assessmentId && (useAppSelector(selectAssessment_1) as IAssessment);
  const _selectAssessment = useAppSelector(selectAssessment_1) as IAssessment;
  const [createAssessment, { error }] = useCreateAssessmentMutation();

  //TODO: Edit assessment
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<IPremises>({
    mode: "all",

    defaultValues:
      assessmentId && _selectAssessment
        ? {
            namePremises: _selectAssessment.premises.namePremises,
            address: _selectAssessment.premises.address,
            city: _selectAssessment.premises.city,
            photo: _selectAssessment.premises.photo,
            postCode: _selectAssessment.premises.postCode,
            responsiblePerson: _selectAssessment.premises.responsiblePerson,
            personsConsulted: _selectAssessment.premises.personsConsulted,
            assessor: _selectAssessment.premises.assessor,
            reportValidatedBy: _selectAssessment.premises.reportValidatedBy,
            dateFireRiskAssessment:
              _selectAssessment.premises.dateFireRiskAssessment,
            datePreviousFireRiskAssessment:
              _selectAssessment.premises.datePreviousFireRiskAssessment,
            suggestedDateForReview:
              _selectAssessment.premises.suggestedDateForReview,
          }
        : {},
    reValidateMode: "onChange",
    resolver: yupResolver(schema),
  });

  const [visiblePopup, setVisiblePopup] = useState<boolean>(true);

  const onTogglePopup = useCallback(() => {
    setVisiblePopup((prev) => !prev);
  }, []);

  const formFields: IFormFids[] = [
    {
      name: "address",
      label: "Address of premises",
      required: true,
      placeholder: "Address line 1",
    },
    {
      name: "city",
      label: "",
      placeholder: "City",
      required: true,
    },
    {
      name: "postCode",
      label: "",
      placeholder: "Post code",
      required: true,
    },
    {
      label: "Responsible person",
      name: "responsiblePerson",
      required: true,
    },
    {
      label: "Person(s) consulted",
      name: "personsConsulted",
      required: true,
    },
    {
      label: "Assessor",
      name: "assessor",
      required: true,
    },
    {
      label: "Report validated by",
      name: "reportValidatedBy",
      required: true,
    },
    {
      label: "Date of Fire Risk Assessment",
      name: "dateFireRiskAssessment",
      required: true,
      type: "date",
    },
    {
      label: "Date of previous Fire Risk Assessment",
      name: "datePreviousFireRiskAssessment",
      required: true,
      type: "date",
    },
    {
      label: "Suggested date for review",
      name: "suggestedDateForReview",
      required: true,
      type: "date",
    },
  ];
  const onContinue = handleSubmit(
    useCallback(
      (data) => {
        createAssessment({
          name: data.namePremises || "Properddasty Assessment 2024",
          propertyType: _selectAssessment.type.toLowerCase() || "residential",
          country: _selectAssessment.country.name || "United Kingdom",
          address: data.address || "123 Business St.",
          city: data.city || "London",
          postcode: data.postCode || "EC1A 1BB",
          responsiblePerson: data.responsiblePerson || "John Doe",
          personsConsulted:
            ([data.personsConsulted] as unknown as string) ||
            (["Alice Smith"] as unknown as string),
          accessor: data.assessor || "Jane Williams",
          reportValidatedBy: data.reportValidatedBy || "Dr. Richard Lee",
          dateOfAssessment: data.dateFireRiskAssessment || "2024-01-01",
          dateOfPreviousAssessment:
            data.datePreviousFireRiskAssessment || "2024-01-01",
          suggestedDateForReview: data.suggestedDateForReview || "2024-01-01",
        })
          .unwrap()
          .then((res) => {
            console.log("CREATE ASSESSMENT API", res);

            dispatch(setPremisesAssessment(data));
            dispatch(
              setAssessmentToList({
                ..._selectAssessment,
                premises: { ...data, progress: 0 },
              })
            );
            dispatch(setAssessmentPremise(data));
            dispatch(setStatusProgress(0));
            dispatchNavigation({
              dispatch: navigation.dispatch,
              route: "LandingPage",
              actionType: "PUSH",
            });
            console.log(res, "CREATE ASSESSMENT API");
          })
          .catch((err) => {
            console.log(err.data.message);
          });
        dispatch(
          addAssessmentToList({
            ...currentAssessment,
            id: new Date().valueOf().toString(),
            status: 0,
            premises: { ...data, progress: 0 },
          })
        );
      },
      [currentAssessment, dispatch]
    )
  );
  const onEdit = handleSubmit(
    useCallback((data) => {
      console.log("EDIT");
      typeof assessmentId === "string" &&
        dispatch(
          editAssessment({
            ...currentAssessment,
            id: assessmentId,
            status: 0,
            premises: { ...data, progress: 0 },
          } as IAssessment)
        );
      dispatch(setAssessmentSelect(_selectAssessment));
      dispatch(
        editAssessmentSelect({
          ..._selectAssessment,
          premises: { ...data, progress: 0 },
        } as IAssessment)
      );
      setTimeout(() => {
        dispatchNavigation({
          dispatch: navigation.dispatch,
          route: "AssessmentsScreen",

          actionType: "POP_TO_TOP",
        });
      }, 500);
    }, [])
  );
  return {
    control,
    formFields,
    isValid,
    visiblePopup,
    currentPurchaseOptions,
    onTogglePopup,
    onContinue: typeof assessmentId !== "string" ? onContinue : onEdit,
  };
};
