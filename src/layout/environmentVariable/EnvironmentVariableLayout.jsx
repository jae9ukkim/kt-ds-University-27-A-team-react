import styles from "./EnvironmentVariableLayout.module.css";
import TopVariablePanel from "../../components/ksw/manager/environmentVariable/TopVariablePanel.jsx";
import SubVariablePanel from "../../components/ksw/manager/environmentVariable/SubVariablePanel.jsx";

const EnvironmentVariableLayout = () => {
  return (
    <>
      <h1>환경 변수 관리</h1>
      <div className={styles.variableAlignment}>
        <div>
          <TopVariablePanel />
        </div>
      </div>
      <div>
        <SubVariablePanel />
      </div>
    </>
  );
};

export default EnvironmentVariableLayout;
