import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./EnvironmentVariableLayout.module.css";
import TopVariablePanel from "../../pages/manager/environmentVariable/TopVariablePanel.jsx";
import SubVariablePanel from "../../pages/manager/environmentVariable/SubVariablePanel.jsx";
import {
  clearError,
  setLoading,
  setError,
  setVariables,
  selectTopVariable,
  appendVariables,
} from "../../store/slices/environmentVariableSlice.js";
import {
  getParentEnvs,
  getChildrenByParent,
} from "../../pages/manager/environmentVariable/fetch/envfetch.js";

const EnvironmentVariableLayout = () => {
  const dispatch = useDispatch();
  const { isLoading, error, selectTopId } = useSelector(
    (state) => state.environment,
  );

  useEffect(() => {
    const loadVariables = async () => {
      dispatch(setLoading(true));
      dispatch(clearError());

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
      } catch (e) {
        dispatch(
          setError(e.message || "환경 변수 데이터를 불러오지 못했습니다."),
        );
      } finally {
        dispatch(setLoading(false));
      }
    };

    loadVariables();
  }, [dispatch]);

  useEffect(() => {
    if (!selectTopId) {
      return;
    }

    const loadChildren = async () => {
      dispatch(setLoading(true));
      dispatch(clearError());

      try {
        const data = await getChildrenByParent(selectTopId);
        const payload = Array.isArray(data) ? data : (data?.result ?? data);
        dispatch(appendVariables(payload));
      } catch (e) {
        dispatch(
          setError(e.message || "하위 환경 변수 데이터를 불러오지 못했습니다."),
        );
      } finally {
        dispatch(setLoading(false));
      }
    };

    loadChildren();
  }, [dispatch, selectTopId]);

  return (
    <>
      <h1>환경 변수 관리</h1>
      {isLoading && <p>환경 변수 데이터를 불러오는 중입니다...</p>}
      {error && (
        <div className="error-modal">
          <p>{error}</p>
          <button type="button" onClick={() => dispatch(clearError())}>
            닫기
          </button>
        </div>
      )}
      <div className={styles.variableAlignment}>
        <div>
          <TopVariablePanel />
        </div>
        <div>
          <SubVariablePanel />
        </div>
      </div>
    </>
  );
};

export default EnvironmentVariableLayout;
