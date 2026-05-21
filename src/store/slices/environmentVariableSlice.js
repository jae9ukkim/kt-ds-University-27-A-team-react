import { createSlice } from "@reduxjs/toolkit";

const normalizeVariables = (payload) => {
  let list = [];

  if (Array.isArray(payload)) {
    list = payload;
  } else if (
    payload?.ENVIRONMENT_VARIABLE &&
    Array.isArray(payload.ENVIRONMENT_VARIABLE)
  ) {
    list = payload.ENVIRONMENT_VARIABLE;
  } else if (payload?.result && Array.isArray(payload.result)) {
    list = payload.result;
  } else if (payload?.data && Array.isArray(payload.data)) {
    list = payload.data;
  }

  const normalized = list.map((item) => {
    const rawId =
      item.ENV_VAR_ID ?? item.envVarId ?? item.ENVIRONMENT_VARIABLE_ID;
    const rawTopId =
      item.PRNT_ENV_VAR_ID ??
      item.prntEnvVarId ??
      item.TOP_ENVIRONMENT_VARIABLE_ID ??
      null;
    const normalizedId = rawId != null ? String(rawId) : null;
    const normalizedTopId = rawTopId != null ? String(rawTopId) : null;

    const result = {
      ENVIRONMENT_VARIABLE_ID: normalizedId,
      ENVIRONMENT_VARIABLE_NAME:
        item.ENV_VAR_NAME ?? item.envVarName ?? item.ENVIRONMENT_VARIABLE_NAME,
      TOP_ENVIRONMENT_VARIABLE_ID: normalizedTopId,
      prntEnvVarId: normalizedTopId,
      REGIST_USER: item.ENV_REG_USER ?? item.envRegUser ?? item.REGIST_USER,
      REGIST_DATE: item.ENV_REG_DT ?? item.envRegDt ?? item.REGIST_DATE,
      MODIFY_USER: item.ENV_MDF_USER ?? item.envMdfUser ?? item.MODIFY_USER,
      MODIFY_DATE: item.ENV_MDF_DT ?? item.envMdfDt ?? item.MODIFY_DATE,
    };
    return result;
  });

  return normalized;
};

const initialState = {
  variables: [], // 전체 환경 변수 (백엔드에서 로드)
  selectTopId: null, // 선택된 상위 환경 변수 ID
  selectSubId: null, // 선택된 하위 환경 변수 ID
  editingTopVariable: null, // 상세 폼에서 수정 중인 상위 변수 (임시)
  editingSubVariable: null, // 상세 폼에서 수정 중인 하위 변수 (임시)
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
      state.variables = normalizeVariables(action.payload);
      state.error = null;
    },
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    addSavedVariable(state, action) {
      const incoming = normalizeVariables([action.payload])[0];
      if (!incoming) {
        return;
      }
      state.variables.push(incoming);
      if (incoming.TOP_ENVIRONMENT_VARIABLE_ID === null) {
        state.selectTopId = incoming.ENVIRONMENT_VARIABLE_ID;
        state.editingTopVariable = JSON.parse(JSON.stringify(incoming));
      } else {
        state.selectSubId = incoming.ENVIRONMENT_VARIABLE_ID;
      }
    },
    appendVariables(state, action) {
      const incoming = normalizeVariables(action.payload);
      const merged = new Map();

      state.variables.forEach((item) => {
        merged.set(item.ENVIRONMENT_VARIABLE_ID, item);
      });

      incoming.forEach((item) => {
        const existing = merged.get(item.ENVIRONMENT_VARIABLE_ID);
        merged.set(item.ENVIRONMENT_VARIABLE_ID, {
          ...existing,
          ...item,
        });
      });

      state.variables = Array.from(merged.values());
    },
    clearNewTopVariable(state) {
      state.newTopVariable = null;
    },
    clearNewSubVariable(state) {
      state.newSubVariable = null;
    },
    // 상위 변수 선택
    selectTopVariable(state, action) {
      const normalizedId =
        action.payload != null ? String(action.payload) : null;
      state.selectTopId = normalizedId;
      state.selectSubId = null;
      state.newTopVariable = null;
      const selected = state.variables.find(
        (v) => v.ENVIRONMENT_VARIABLE_ID === state.selectTopId,
      );
      if (selected) {
        state.editingTopVariable = JSON.parse(JSON.stringify(selected));
      }
      state.newSubVariable = null;
    },
    updateEditingTopVariable(state, action) {
      const { field, value } = action.payload;
      if (state.editingTopVariable) {
        state.editingTopVariable[field] = value;
      }
    },
    updateEditingSubVariable(state, action) {
      const { field, value } = action.payload;
      if (state.editingSubVariable) {
        state.editingSubVariable[field] = value;
      }
    },
    clearEditingSubVariable(state) {
      state.editingSubVariable = null;
    },
    // 하위 변수 선택
    selectSubVariable(state, action) {
      state.selectSubId =
        action.payload != null ? String(action.payload) : null;
      state.newSubVariable = null;
      const selected = state.variables.find(
        (v) => v.ENVIRONMENT_VARIABLE_ID === state.selectSubId,
      );
      if (selected) {
        state.editingSubVariable = JSON.parse(JSON.stringify(selected));
      }
    },
    // 상위 변수 추가
    addTopVariable(state) {
      state.selectTopId = null;
      state.selectSubId = null;
      state.editingTopVariable = null;
      state.newTopVariable = {
        NEW_ROW_KEY: "new-top-variable",
        ENVIRONMENT_VARIABLE_ID: null,
        ENVIRONMENT_VARIABLE_NAME: null,
        REGIST_USER: null,
        REGIST_DATE: null,
        MODIFY_USER: null,
        MODIFY_DATE: null,
      };

      state.newSubVariable = null;
    },
    // 하위 변수 추가
    addSubVariable(state) {
      const topId = state.selectTopId;

      if (!topId) {
        state.error =
          "상위 변수를 먼저 선택해야 하위 변수를 추가할 수 있습니다.";
        return;
      }

      state.selectSubId = null;
      state.newSubVariable = {
        NEW_ROW_KEY: "new-sub-variable",
        TOP_ENVIRONMENT_VARIABLE_ID: topId,
        ENVIRONMENT_VARIABLE_NAME: null,
        REGIST_USER: null,
        REGIST_DATE: null,
        MODIFY_USER: null,
        MODIFY_DATE: null,
      };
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
    replaceVariable(state, action) {
      const incoming = normalizeVariables([action.payload])[0];
      if (!incoming) return;

      const index = state.variables.findIndex(
        (v) => v.ENVIRONMENT_VARIABLE_ID == incoming.ENVIRONMENT_VARIABLE_ID,
      );

      if (index >= 0) {
        // 병합 대신 교체
        state.variables[index] = incoming;

        // 선택된 상위 변수라면 상세정보도 갱신
        if (
          incoming.TOP_ENVIRONMENT_VARIABLE_ID === null &&
          state.selectTopId === incoming.ENVIRONMENT_VARIABLE_ID
        ) {
          state.editingTopVariable = JSON.parse(JSON.stringify(incoming));
        }

        // 선택된 하위 변수라면 상세정보도 갱신
        if (
          incoming.TOP_ENVIRONMENT_VARIABLE_ID !== null &&
          state.selectSubId === incoming.ENVIRONMENT_VARIABLE_ID
        ) {
          state.editingSubVariable = JSON.parse(JSON.stringify(incoming));
        }
      } else {
        state.variables.push(incoming);
      }
    },
    updateNewTopVariable(state, action) {
      const { field, value } = action.payload;
      if (state.newTopVariable) {
        state.newTopVariable[field] = value;
      }
      state.newSubVariable = null;
    },
    updateNewSubVariable(state, action) {
      const { field, value } = action.payload;
      if (state.newSubVariable) {
        state.newSubVariable[field] = value;
      }
    },
    resetSubVariable(state) {
      state.selectSubId = null;
      state.newSubVariable = null;
      state.editingSubVariable = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  setVariables,
  setLoading,
  setError,
  addSavedVariable,
  appendVariables,
  replaceVariable,
  clearNewTopVariable,
  clearNewSubVariable,
  selectTopVariable,
  selectSubVariable,
  addTopVariable,
  addSubVariable,
  updateVariableName,
  updateNewTopVariable,
  updateNewSubVariable,
  updateEditingTopVariable,
  clearEditingTopVariable,
  updateEditingSubVariable,
  clearEditingSubVariable,
  resetSubVariable,
  clearError,
} = environmentSlice.actions;

export default environmentSlice.reducer;
