import {
  CommonActions,
  StackActions,
  StackActionType,
} from '@react-navigation/native';
type DispatchNavigationPrpos = {
  dispatch: any;
  route: string;
  params?: {};
  actionType: StackActionType['type'];
};
export const dispatchNavigation = ({
  dispatch,
  route,
  actionType,
  params,
}: DispatchNavigationPrpos) => {
  switch (actionType) {
    case 'POP':
      dispatch(StackActions.pop(1));
      break;
    case 'PUSH':
      dispatch(StackActions.push(route, params));
      break;
    case 'REPLACE':
      dispatch(StackActions.replace(route, params));
    case 'POP_TO_TOP':
      dispatch(StackActions.popToTop());
    default:
      break;
  }
};
