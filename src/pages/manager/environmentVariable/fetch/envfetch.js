const BASE_URL = "http://localhost:8080";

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

// 상위 변수 전체 조회
export const getParentEnvs = async () => {
  const response = await fetch(`${BASE_URL}/api/manager/prnt-env`);
  return parseResponse(response);
};

// 상위 변수 상세 조회
export const getParentById = async (envVarId) => {
  const response = await fetch(
    `${BASE_URL}/api/manager/prnt-env/${encodeURIComponent(envVarId)}`,
  );
  return parseResponse(response);
};

// 선택한 상위 변수의 하위 전체 조회
export const getChildrenByParent = async (prntEnvVarId) => {
  const response = await fetch(
    `${BASE_URL}/api/manager/prnt-env/${encodeURIComponent(
      prntEnvVarId,
    )}/chld-env`,
  );
  return parseResponse(response);
};

// 선택한 상위 변수의 하위 상세 조회
export const getChildById = async (prntEnvVarId, envVarId) => {
  const response = await fetch(
    `${BASE_URL}/api/manager/prnt-env/${encodeURIComponent(
      prntEnvVarId,
    )}/chld-env/${encodeURIComponent(envVarId)}`,
  );
  return parseResponse(response);
};

// 단순 생성
export const createParentEnv = async (body) => {
  const response = await fetch(`${BASE_URL}/api/manager/prnt-env`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(mapVariableToBackend(body)),
  });
  return parseResponse(response);
};

export const updateParentEnv = async (envVarId, body) => {
  const response = await fetch(
    `${BASE_URL}/api/manager/prnt-env/${encodeURIComponent(envVarId)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );
  return parseResponse(response);
};

export const createChildEnv = async (prntEnvVarId, body) => {
  const response = await fetch(
    `${BASE_URL}/api/manager/prnt-env/${encodeURIComponent(
      prntEnvVarId,
    )}/chld-env`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );
  return parseResponse(response);
};

export const updateChildEnv = async (prntEnvVarId, envVarId, body) => {
  const response = await fetch(
    `${BASE_URL}/api/manager/prnt-env/${encodeURIComponent(
      prntEnvVarId,
    )}/chld-env/${encodeURIComponent(envVarId)}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapVariableToBackend(body)),
    },
  );
  return parseResponse(response);
};

// legacy alias used by components
export const createEnvironmentVariable = createParentEnv;
export const updateEnvironmentVariable = updateParentEnv;
