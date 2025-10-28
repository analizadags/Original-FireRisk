import { useForm } from "react-hook-form";
import { useCallback, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@src/store/hooks";
import { deleteAssessment } from "@src/store/slice/assessmentsSlice";
import {
  selectDeleteId,
  selectShowDeleteAssessmentModal,
  setShowDeleteAssessmentModal,
} from "@src/store/slice/assessmentSlice";
import { filterByDate } from "@src/utils/filterByDate";
import { useFocusEffect } from "@react-navigation/native";
import type { IAssessment } from "@src/store/slice/assessment.types";
import { useGetAllAssessmentsQuery } from "@src/service/userApi/userApi";

interface ISelectedFilterDefaultValues {
  filters: { ["Type of property"]: string; ["Period"]: string };
}

type AssessmentScreenType = "progress" | "completed";

export const useData = () => {
  const { control, getValues, setValue } =
    useForm<ISelectedFilterDefaultValues>({
      defaultValues: {
        filters: {
          ["Type of property"]: "All Types",
          ["Period"]: "Last 12 months",
        },
      },
    });
  const dispatch = useAppDispatch();
  // const assessments = useAppSelector(selectAssessmentList) as IAssessment[];
  const { data: assessments, error, refetch } = useGetAllAssessmentsQuery();
  const deleteId = useAppSelector(selectDeleteId);
  const showDeleteAssessmentModal = useAppSelector(
    selectShowDeleteAssessmentModal
  );
  const countInProgress = useMemo(
    () =>
      assessments?.filter((assessment: IAssessment) => !assessment?.completed)
        .length,
    [assessments]
  );
  const countCompleted = useMemo(
    () =>
      assessments?.filter((assessment: IAssessment) => assessment?.completed)
        .length,
    [assessments]
  );
  const [listAssessment, setListAssessment] =
    useState<IAssessment[]>(assessments);
  const [visibleFilter, setVisibleFilter] = useState<boolean>(false);
  const [screenType, setScreenType] =
    useState<AssessmentScreenType>("progress");
  const assessmentsByProgress = useMemo(
    () =>
      listAssessment?.filter((assessment: IAssessment) =>
        screenType === "progress" ? !assessment.completed : assessment.completed
      ),
    [listAssessment, screenType]
  );
  const onToggleFilter = useCallback(() => {
    setVisibleFilter((prev) => !prev);
  }, []);

  const onSwitchScreenType = useCallback(() => {
    setScreenType((prevType) =>
      prevType === "progress" ? "completed" : "progress"
    );
  }, []);

  const onApplyFilters = useCallback(() => {
    const { filters } = getValues();
    Object.entries(filters).forEach(([key, value]) => {
      if (key.toLowerCase().includes("type")) {
        if (value.toLowerCase().includes("all")) {
          setListAssessment(assessments);
        } else
          setListAssessment((prevAssessment) => [
            ...assessments.filter((assessment: IAssessment) =>
              assessment.propertyType
                .toString()
                .toLowerCase()
                .includes(value.toLowerCase())
            ),
          ]);
      } else if (value === "Last week") {
        if (value.toLowerCase().includes("all")) setListAssessment(assessments);
        else {
          console.log(value);

          setListAssessment((prevAssessment) =>
            [...assessments].filter((assessment: IAssessment) =>
              assessment.propertyType
                .toString()
                .toLowerCase()
                .includes(value.toLowerCase())
            )
          );
        }
      } else if (key === "Period") {
        const numberMatch = value.match(/\d+/);
        const periodNumber = numberMatch ? Number(numberMatch[0]) : null;

        if (periodNumber) {
          setListAssessment((prevAssessment) =>
            prevAssessment.filter((assessment: IAssessment) =>
              filterByDate(assessment.dateOfAssessment, periodNumber)
            )
          );
        }
      }
    });
    onToggleFilter();
  }, [getValues, assessments, onToggleFilter]);

  const onResetFilters = useCallback(() => {
    setValue("filters", {
      ["Type of property"]: "All Types",
      ["Period"]: "Last 12 months",
    });
    setListAssessment(assessments);
    onToggleFilter();
  }, [assessments, setValue, onToggleFilter]);

  const handleDeleteAssessment = useCallback(() => {
    dispatch(deleteAssessment({ id: deleteId }));
    handleHiddenDeleteAssessmentModal();
  }, [dispatch, deleteId]);

  const handleHiddenDeleteAssessmentModal = useCallback(() => {
    dispatch(setShowDeleteAssessmentModal({ show: false, id: "" }));
  }, [dispatch]);

  useFocusEffect(
    useCallback(() => {
      refetch();
      setListAssessment(assessments);
    }, [assessments])
  );
  return {
    showDeleteAssessmentModal,
    screenType,
    assessments: assessmentsByProgress,
    control,
    visibleFilter,
    countInProgress,
    countCompleted,
    onApplyFilters,
    onSwitchScreenType,
    onResetFilters,
    handleDeleteAssessment,
    handleHiddenDeleteAssessmentModal,
    onToggleFilter,
  };
};
