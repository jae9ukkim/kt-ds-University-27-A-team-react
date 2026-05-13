import styles from "./EnvironmentVariableLayout.module.css";
import TopVariablePanel from "../../components/ksw/manager/environmentVariable/TopVariablePanel.jsx";
import SubVariablePanel from "../../components/ksw/manager/environmentVariable/SubVariablePanel.jsx";

const EnvironmentVariableLayout = () => {
  return (
    <div className={styles.variableAlignment}>
      <h1>환경 변수 관리</h1>
      <div>
        <TopVariablePanel />
      </div>
      <div>
        <SubVariablePanel />
      </div>
    </div>
  );
};

export default EnvironmentVariableLayout;
