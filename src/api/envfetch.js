import request from "./config.js";

const mapVariableToBackend = (item) => {
  const payload = {
    envVarId: item.ENVIRONMENT_VARIABLE_ID ?? item.ENV_VAR_ID ?? item.envVarId,
    envVarName:
      item.ENVIRONMENT_VARIABLE_NAME ?? item.ENV_VAR_NAME ?? item.envVarName,
    envRegUser: item.REGIST_USER ?? item.ENV_REG_USER ?? item.envRegUser,
    envMdfUser: item.MODIFY_USER ?? item.ENV_MDF_USER ?? item.envMdfUser,
  };

  const prntEnvVarId =
    item.TOP_ENVIRONMENT_VARIABLE_ID ??
    item.PRNT_ENV_VAR_ID ??
    item.prntEnvVarId;

  if (prntEnvVarId !== undefined && prntEnvVarId !== null) {
    payload.prntEnvVarId = prntEnvVarId;
  }

  return payload;
};

// 상위 변수 전체 조회
export const getParentEnvs = async () => {
  return await request("/manager/prnt-env", { method: "GET" });
};

// 상위 변수 상세 조회
export const getParentById = async (envVarId) => {
  return await request(`/manager/prnt-env/${encodeURIComponent(envVarId)}`, {
    method: "GET",
  });
};

// 선택한 상위 변수의 하위 전체 조회
export const getChildrenByParent = async (prntEnvVarId) => {
  return await request(
    `/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env`,
    {
      method: "GET",
    },
  );
};

// 선택한 상위 변수의 하위 상세 조회
export const getChildById = async (prntEnvVarId, envVarId) => {
  return await request(
    `/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env/${encodeURIComponent(envVarId)}`,
    { method: "GET" },
  );
};
// 상위 환경 변수 생성
export const createParentEnv = async (body) => {
  return await request("/manager/prnt-env", {
    method: "POST",
    body: JSON.stringify(mapVariableToBackend(body)),
  });
};

// 상위 환경 변수 수정
export const updateParentEnv = async (envVarId, body) => {
  return await request(`/manager/prnt-env/${encodeURIComponent(envVarId)}`, {
    method: "PUT",
    body: JSON.stringify(mapVariableToBackend(body)),
  });
};

// 하위 환경 변수 생성
export const createChildEnv = async (prntEnvVarId, body) => {
  return await request(
    `/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env`,
    {
      method: "POST",
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );
};

// 하위 환경 변수 수정
export const updateChildEnv = async (prntEnvVarId, envVarId, body) => {
  return await request(
    `/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env/${encodeURIComponent(envVarId)}`,
    {
      method: "PUT",
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );
};

// legacy alias used by components
export const createEnvironmentVariable = createParentEnv;
export const updateEnvironmentVariable = updateParentEnv;
