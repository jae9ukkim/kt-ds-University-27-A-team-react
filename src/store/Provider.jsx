import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
// import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";
import surveyReducer from "./slices/surveySlice.js";
import participantsReducer from "./slices/participantsSlice.js";
import environmentVariableReducer from "./slices/environmentVariableSlice.js";
import surveyListReducer from "./slices/surveyListSlice.js";

const toolkitStore = configureStore({
  // toolkit store에 slice store 등록
  reducer: {
    // auth: authReducer,
    user: userReducer,
    survey: surveyReducer,
    participants: participantsReducer,
    environment: environmentVariableReducer,
    surveyList: surveyListReducer,
  },
});

export const ToolkitProvider = ({ children }) => {
  return <Provider store={toolkitStore}>{children}</Provider>;
};
