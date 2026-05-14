import styles from "./EnvironmentVariableLayout.module.css";
import TopVariablePanel from "../../components/pages/manager/environmentVariable/TopVariablePanel.jsx";
import SubVariablePanel from "../../components/pages/manager/environmentVariable/SubVariablePanel.jsx";

const EnvironmentVariableLayout = () => {
  return (
    <>
      <h1>환경 변수 관리</h1>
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
