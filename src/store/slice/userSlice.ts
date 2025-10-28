import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../rootReducer";
export interface IToken {
  accessToken: string;
  refreshToken: string;
}

export interface IUser {
  email: string;
  firstName: string;
  lastName: string;
  id: string;
  amountOfAssessments: number;
  amountOfReviews: number;
}

export interface IBusiness {
  logo: string;
  businessName: string;
  contactNumber: string;
  address: string;
  country: string;
  city: string;
  province: string;
  postCode: number | string;
}
// Define a type for the slice state
interface UserState {
  user: Partial<IUser> | null;
  token: IToken | null;
  isAuthorized: boolean;
  business: IBusiness | null;
}

// Define the initial state using that type
const initialState: UserState = {
  user: null,
  isAuthorized: false,
  token: null,
  business: null,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<IUser>) => {
      state.user = action.payload;
    },
    setToken: (state, action: PayloadAction<IToken>) => {
      state.token = action.payload;
    },
    setIsAuthorized: (state) => {
      state.isAuthorized = true;
    },
    setBusiness: (state, action: PayloadAction<IBusiness>) => {
      state.business = action.payload;
    },
    setEditAccount: (
      state,
      action: PayloadAction<{ data: Partial<IBusiness> } & { fullName: string }>
    ) => {
      state.user = {
        email: String(state.user?.email),
        firstName: String(action.payload.fullName.split(" ")[0]),
        lastName: String(action.payload.fullName.split(" ")[1]),
      };
      state.business = {
        ...state.business,
        ...action.payload.data,
      } as IBusiness;
    },
    logout: (state) => {
      return { ...initialState };
    },
  },
});

export const {
  setUser,
  setToken,
  setEditAccount,
  setBusiness: setBusiness,
  setIsAuthorized,
  logout,
} = userSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectUser = (state: RootState) => state.user.user;
export const selectToken = (state: RootState) => state.user.token;
export const selectBuissines = (state: RootState) => state.user.business;
export const selectIsAuthorized = (state: RootState) => state.user.isAuthorized;

export default userSlice.reducer;
