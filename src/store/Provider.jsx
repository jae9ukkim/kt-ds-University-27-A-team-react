import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";
import surveyReducer from "../components/ksw/manager/store/slices/surveySlice.js";

const toolkitStore = configureStore({
  // toolkit store에 slice store 등록
  reducer: {
    auth: authReducer,
    user: userReducer,
    survey: surveyReducer,
  },
});

export const ToolkitProvider = ({ children }) => {
  return <Provider store={toolkitStore}>{children}</Provider>;
};
