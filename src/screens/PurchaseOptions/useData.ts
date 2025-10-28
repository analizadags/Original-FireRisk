import {useNavigation} from '@react-navigation/native';
import {AddAssessmentProp} from '@src/navigation/AddAssessmentStack.types';
import {useAppDispatch} from '@src/store/hooks';
import {setPurchaseOptions} from '@src/store/slice/assessmentSlice';
import {dispatchNavigation} from '@src/utils/dispatchNavigation';
import {useCallback} from 'react';
import {useForm} from 'react-hook-form';

export type CreditLevel =
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'FRA Review';
export interface IPurchaseOptions {
  lvl: CreditLevel;
  options: string;
  oldPrice?: number;
  price: number;
}
export interface DefaultPurchaseOptionsValue {
  purchaseOption: IPurchaseOptions;
}
export const useData = () => {
  const {
    control,
    handleSubmit,
    formState: {isDirty},
  } = useForm<DefaultPurchaseOptionsValue>({});
  const dispatch = useAppDispatch();
  const navigation = useNavigation<AddAssessmentProp['navigation']>();
  const listPurchaseOptions: IPurchaseOptions[] = [
    {
      lvl: 'Bronze',
      options: '1 Fire Risk Assessment',
      price: 19.99,
    },
    {
      lvl: 'Silver',
      options: '3 Fire Risk Assessment',
      oldPrice: 59.97,
      price: 54.99,
    },
    {
      lvl: 'Gold',
      options: '5 Fire Risk Assessment',
      oldPrice: 99.95,
      price: 89.99,
    },
    {
      lvl: 'Platinum',
      options: '10 Fire Risk Assessment',
      oldPrice: 199.95,
      price: 174.99,
    },
    {
      lvl: 'FRA Review',
      options: '2 Fire Risk Assessment Review',
      price: 15.99,
    },
  ];
  const onContinue = handleSubmit(
    useCallback(data => {
      dispatch(setPurchaseOptions(data.purchaseOption));

      dispatchNavigation({
        dispatch: navigation.dispatch,
        route: 'BasicDetailsAssessment',
        actionType: 'PUSH',
      });
    }, []),
  );

  return {control, listPurchaseOptions, isDirty, onContinue};
};
