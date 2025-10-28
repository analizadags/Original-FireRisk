import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch} from './configureStore';
import type {RootState} from './rootReducer';
// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
