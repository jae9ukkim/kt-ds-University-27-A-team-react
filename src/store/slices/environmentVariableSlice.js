import { createSlice } from "@reduxjs/toolkit";
import environmentVariables from "../../components/dummyData/manager/environmentVariable/environmentVariable.json";

const initialState = {
  variables: environmentVariables.ENVIRONMENT_VARIABLE, // 전체 환경 변수
  selectTopId:
    environmentVariables.ENVIRONMENT_VARIABLE.find(
      (v) => v.TOP_ENVIRONMENT_VARIABLE_ID === null,
    )?.ENVIRONMENT_VARIABLE_ID || null, // 선택된 상위 환경 변수 ID
  selectSubId: null, // 선택된 하위 환경 변수 ID
  newTopVariable: null,
  newSubVariable: null,
  isLoading: false,
  error: null,
};

const environmentSlice = createSlice({
  name: "environment",
  initialState,
  reducers: {
    // 초기 데이터
    setVariables(state, action) {
      state.variables = action.payload;
    },
    // 상위 변수 선택
    selectTopVariable(state, action) {
      state.selectTopId = action.payload;
      state.selectSubId = null;
      state.newTopVariable = null;
    },
    // 하위 변수 선택
    selectSubVariable(state, action) {
      state.selectSubId = action.payload;
      state.newSubVariable = null;
    },
    // 상위 변수 추가
    addTopVariable(state) {
      ((state.selectTopId = null),
        (state.selectSubId = null),
        (state.newTopVariable = {
          ENVIRONMENT_VARIABLE_ID: null,
          ENVIRONMENT_VARIABLE_NAME: null,
          REGIST_USER: null,
          REGIST_DATE: null,
          MODIFY_USER: null,
          MODIFY_DATE: null,
        }));
    },
    // 하위 변수 추가
    addSubVariable(state, action) {
      const { topId } = action.payload;
      ((state.selectSubId = null),
        (state.newSubVariable = {
          ENVIRONMENT_VARIABLE_ID: null,
          TOP_ENVIRONMENT_VARIABLE_ID: topId,
          ENVIRONMENT_VARIABLE_NAME: null,
          REGIST_USER: null,
          REGIST_DATE: null,
          MODIFY_USER: null,
          MODIFY_DATE: null,
        }));
    },
    // 환경 변수명 수정
    updateVariableName(state, action) {
      const { id, name } = action.payload;
      const target = state.variables.find(
        (v) => v.ENVIRONMENT_VARIABLE_ID === id,
      );
      if (target) {
        target.ENVIRONMENT_VARIABLE_NAME = name;
      }
    },
    updateNewTopVariable(state, action) {
      const { field, value } = action.payload;
      if (state.newTopVariable) {
        state.newTopVariable[field] = value;
      }
    },
    updateNewSubVariable(state, action) {
      const { field, value } = action.payload;
      if (state.newSubVariable) {
        state.newSubVariable[field] = value;
      }
    },

    saveNewTopVariable(state, action) {
      const { id, name } = action.payload;
      if (!id || !name) {
        state.error = "환경 변수 ID와 명은 필수 입력값입니다.";
        return;
      }
      const exists = state.variables.some(
        (v) => v.ENVIRONMENT_VARIABLE_ID === id,
      );
      if (exists) {
        state.error = "이미 사용중인 아이디입니다. 다른 아이디를 입력하세요";
        return;
      }
      state.variables.push({
        ...state.newTopVariable,
        ENVIRONMENT_VARIABLE_ID: id,
        ENVIRONMENT_VARIABLE_NAME: name,
        REGIST_USER: "현재 사용자",
        REGIST_DATE: new Date().toISOString(),
      });
      state.newTopVariable = null;
      state.selectTopId = state.variables[0].ENVIRONMENT_VARIABLE_ID;
      state.error = null;
    },
    saveNewSubVariable(state, action) {
      const { id, name, topId } = action.payload;
      if (!id || !name) {
        state.error = "환경 변수 ID와 명은 필수 입력값입니다.";
        return;
      }
      const exists = state.variables.some(
        (v) => v.ENVIRONMENT_VARIABLE_ID === id,
      );
      if (exists) {
        state.error = "이미 사용중인 아이디입니다. 다른 아이디를 입력하세요";
        return;
      }
      state.variables.push({
        ...state.newSubVariable,
        ENVIRONMENT_VARIABLE_ID: id,
        ENVIRONMENT_VARIABLE_NAME: name,
        TOP_ENVIRONMENT_VARIABLE_ID: topId,
        REGIST_USER: "현재 사용자",
        REGIST_DATE: new Date().toISOString(),
      });
      state.newSubVariable = null;
      state.selectSubId = state.variables[0].ENVIRONMENT_VARIABLE_ID;
      state.error = null;
    },

    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  setVariables,
  selectTopVariable,
  selectSubVariable,
  addTopVariable,
  addSubVariable,
  updateVariableName,
  updateNewTopVariable,
  updateNewSubVariable,
  saveNewTopVariable,
  saveNewSubVariable,
  clearError,
} = environmentSlice.actions;

export default environmentSlice.reducer;
