import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./EnvironmentVariableLayout.module.css";
import TopVariablePanel from "../../pages/manager/environmentVariable/TopVariablePanel.jsx";
import SubVariablePanel from "../../pages/manager/environmentVariable/SubVariablePanel.jsx";
import EnvErrorMessage from "../../pages/manager/environmentVariable/EnvErrorMessage.jsx";
import {
  fetchSubVariables,
  fetchTopVariables,
} from "../../store/slices/environmentVariableThunks.js";

const EnvironmentVariableLayout = () => {
  const dispatch = useDispatch();
  const { isLoading, selectTopId } = useSelector((state) => state.environment);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadVariables = async () => {
      setError(null);

      try {
        await dispatch(fetchTopVariables());
      } catch (e) {
        setError(e.message || "환경 변수 데이터를 불러오지 못했습니다.");
      }
    };

    loadVariables();
  }, [dispatch]);

  useEffect(() => {
    if (!selectTopId) {
      return;
    }

    const loadChildren = async () => {
      setError(null);

      try {
        await dispatch(fetchSubVariables(selectTopId));
      } catch (e) {
        setError(e.message || "하위 환경 변수 데이터를 불러오지 못했습니다.");
      }
    };

    loadChildren();
  }, [dispatch, selectTopId]);

  return (
    <>
      {isLoading && <p>환경 변수 데이터를 불러오는 중입니다...</p>}
      <EnvErrorMessage error={error} onClose={() => setError(null)} />
      <div className={styles.variableAlignment}>
        <div className={styles.panel}>
          <TopVariablePanel />
        </div>
        <div className={styles.panel}>
          <SubVariablePanel />
        </div>
      </div>
    </>
  );
};

export default EnvironmentVariableLayout;
