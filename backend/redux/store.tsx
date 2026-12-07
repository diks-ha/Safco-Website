import { configureStore } from "@reduxjs/toolkit";
import { queriesApi } from "./api/queriesApi";
import { loginApi } from "./api/loginApi";
import { collectionsApi } from "./api/collectionsApi";
import { blogsApi } from "./api/blogsApi";


export const store = configureStore({
  reducer: {
    [loginApi.reducerPath]: loginApi.reducer,
    [collectionsApi.reducerPath]: collectionsApi.reducer,
    [queriesApi.reducerPath]: queriesApi.reducer,
    [blogsApi.reducerPath]: blogsApi.reducer,
   
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loginApi.middleware,
      collectionsApi.middleware,
      queriesApi.middleware,
      blogsApi.middleware,

    ),
});
