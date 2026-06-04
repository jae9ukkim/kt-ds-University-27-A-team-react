const BASE_URL = "http://localhost:8080";
const token = localStorage.getItem("accessToken");

const parseResponse = async (response) => {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    console.error("API response error:", response.status, data);
    throw new Error("서버 요청 중 오류가 발생했습니다.");
  }
  const result = data?.result ?? data;
  return result;
};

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

const envApiFetch = async (url, options = {}) => {
  const response = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      Authorization: token,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  return parseResponse(response);
};

// 상위 변수 전체 조회
export const getParentEnvs = () =>
  envApiFetch("/api/manager/prnt-env", { method: "GET" });

// 상위 변수 상세 조회
export const getParentById = (envVarId) =>
  envApiFetch(`/api/manager/prnt-env/${encodeURIComponent(envVarId)}`, {
    method: "GET",
  });

// 선택한 상위 변수의 하위 전체 조회
export const getChildrenByParent = (prntEnvVarId) =>
  envApiFetch(
    `/api/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env`,
    {
      method: "GET",
    },
  );

// 선택한 상위 변수의 하위 상세 조회
export const getChildById = (prntEnvVarId, envVarId) =>
  envApiFetch(
    `/api/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env/${encodeURIComponent(envVarId)}`,
    {
      method: "GET",
    },
  );

// 상위 환경 변수 생성
export const createParentEnv = (body) =>
  envApiFetch("/api/manager/prnt-env", {
    method: "POST",
    body: JSON.stringify(mapVariableToBackend(body)),
  });

// 상위 환경 변수 수정
export const updateParentEnv = (envVarId, body) =>
  envApiFetch(`/api/manager/prnt-env/${encodeURIComponent(envVarId)}`, {
    method: "PUT",
    body: JSON.stringify(mapVariableToBackend(body)),
  });

// 하위 환경 변수 생성
export const createChildEnv = (prntEnvVarId, body) =>
  envApiFetch(
    `/api/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env`,
    {
      method: "POST",
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );

// 하위 환경 변수 수정
export const updateChildEnv = (prntEnvVarId, envVarId, body) =>
  envApiFetch(
    `/api/manager/prnt-env/${encodeURIComponent(prntEnvVarId)}/chld-env/${encodeURIComponent(envVarId)}`,
    {
      method: "PUT",
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );

// legacy alias used by components
export const createEnvironmentVariable = createParentEnv;
export const updateEnvironmentVariable = updateParentEnv;
