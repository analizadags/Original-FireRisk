import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { rootReducer } from "./rootReducer";
import { configureStore } from "@reduxjs/toolkit";
import { countryApi } from "@src/service/countryApi/countryApi";
import { setupListeners } from "@reduxjs/toolkit/query";
import { userApi } from "@src/service/userApi/userApi";
import { authApi } from "@src/service/authApi/authApi";
import { supportApi } from "@src/service/supportApi/supportApi";
const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  // blacklist: ["assessment"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      immutableCheck: false,
      serializableCheck: false,
    }).concat(
      countryApi.middleware,
      userApi.middleware,
      authApi.middleware,
      supportApi.middleware
    ),
});
export const persistor = persistStore(store);

// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
setupListeners(store.dispatch);
