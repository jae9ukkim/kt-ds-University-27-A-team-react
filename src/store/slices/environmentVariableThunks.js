import {
  addSavedVariable,
  appendVariables,
  clearNewSubVariable,
  clearNewTopVariable,
  replaceVariable,
  selectTopVariable,
  selectSubVariable,
  setLoading,
  setVariables,
} from "./environmentVariableSlice.js";
import {
  createChildEnv,
  createParentEnv,
  getChildById,
  getChildrenByParent,
  getParentById,
  getParentEnvs,
  updateChildEnv,
  updateParentEnv,
} from "../../pages/manager/environmentVariable/fetch/envfetch.js";

export const fetchTopVariables = () => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const data = await getParentEnvs();
    const payload = Array.isArray(data) ? data : (data?.result ?? data);
    const list = Array.isArray(payload)
      ? payload
      : (payload?.result ?? payload?.ENVIRONMENT_VARIABLE ?? []);

    dispatch(setVariables(list));

    const firstItem = Array.isArray(list) ? list[0] : undefined;
    const firstParentId =
      firstItem?.envVarId ?? firstItem?.ENVIRONMENT_VARIABLE_ID;
    if (firstParentId) {
      dispatch(selectTopVariable(firstParentId));
    }
  } catch (error) {
    throw console.error("Fetch top variables error:", error);
  } finally {
    dispatch(setLoading(false));
  }
};

export const fetchSubVariables = (topId) => async (dispatch) => {
  if (!topId) {
    return;
  }

  dispatch(setLoading(true));
  try {
    const data = await getChildrenByParent(topId);
    const payload = Array.isArray(data) ? data : (data?.result ?? data);
    dispatch(appendVariables(payload));
  } catch (error) {
    throw console.error("Fetch sub variables error:", error);
  } finally {
    dispatch(setLoading(false));
  }
};

export const saveTopVariable =
  ({ ENVIRONMENT_VARIABLE_ID, ENVIRONMENT_VARIABLE_NAME }) =>
  async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const payload = {
        ENVIRONMENT_VARIABLE_ID,
        ENVIRONMENT_VARIABLE_NAME,
      };
      const saved = await updateParentEnv(ENVIRONMENT_VARIABLE_ID, payload);

      let dataToUse = saved;
      if (typeof saved === "boolean" && saved === true) {
        dataToUse = await getParentById(ENVIRONMENT_VARIABLE_ID);
      }

      dispatch(replaceVariable(dataToUse));
      dispatch(selectTopVariable(ENVIRONMENT_VARIABLE_ID));
      return dataToUse;
    } catch (error) {
      throw console.error("Top env update error:", error);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const createTopVariable =
  ({ ENVIRONMENT_VARIABLE_ID, ENVIRONMENT_VARIABLE_NAME }) =>
  async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const payload = {
        envVarId: ENVIRONMENT_VARIABLE_ID,
        envVarName: ENVIRONMENT_VARIABLE_NAME,
      };
      const saved = await createParentEnv(payload);

      let dataToUse = saved;
      if (typeof saved === "boolean" && saved === true) {
        dataToUse = await getParentById(ENVIRONMENT_VARIABLE_ID);
      }

      dispatch(addSavedVariable(dataToUse));
      dispatch(clearNewTopVariable());
      dispatch(selectTopVariable(dataToUse.ENVIRONMENT_VARIABLE_ID));
      return dataToUse;
    } catch (e) {
      throw console.error("Top env create error:", e);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const saveSubVariable =
  ({
    TOP_ENVIRONMENT_VARIABLE_ID,
    ENVIRONMENT_VARIABLE_ID,
    ENVIRONMENT_VARIABLE_NAME,
  }) =>
  async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const payload = {
        ENVIRONMENT_VARIABLE_ID,
        ENVIRONMENT_VARIABLE_NAME,
        TOP_ENVIRONMENT_VARIABLE_ID,
      };

      await updateChildEnv(
        TOP_ENVIRONMENT_VARIABLE_ID,
        ENVIRONMENT_VARIABLE_ID,
        payload,
      );

      const refreshed = await getChildById(
        TOP_ENVIRONMENT_VARIABLE_ID,
        ENVIRONMENT_VARIABLE_ID,
      );

      dispatch(replaceVariable(refreshed));
      dispatch(selectSubVariable(ENVIRONMENT_VARIABLE_ID));
      return refreshed;
    } catch (e) {
      throw console.error("Sub env update error:", e);
    } finally {
      dispatch(setLoading(false));
    }
  };

export const createSubVariable =
  ({
    TOP_ENVIRONMENT_VARIABLE_ID,
    ENVIRONMENT_VARIABLE_ID,
    ENVIRONMENT_VARIABLE_NAME,
  }) =>
  async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const payload = {
        envVarId: ENVIRONMENT_VARIABLE_ID,
        envVarName: ENVIRONMENT_VARIABLE_NAME,
        prntEnvVarId: TOP_ENVIRONMENT_VARIABLE_ID,
      };

      await createChildEnv(TOP_ENVIRONMENT_VARIABLE_ID, payload);
      const refreshed = await getChildById(
        TOP_ENVIRONMENT_VARIABLE_ID,
        ENVIRONMENT_VARIABLE_ID,
      );

      dispatch(addSavedVariable(refreshed));
      dispatch(clearNewSubVariable());
      dispatch(selectSubVariable(ENVIRONMENT_VARIABLE_ID));
      return refreshed;
    } catch (e) {
      throw console.error("Sub env create error:", e);
    } finally {
      dispatch(setLoading(false));
    }
  };
