import styles from "./SurveyMainLayout.module.css";
import Sidebar from "../../../components/common/sidebar/Sidebar";
import { Outlet } from "react-router-dom";

// 설문 메인 페이지
const SurveyMainLayout = () => {
  return (
    <div className={styles.mainLayout}>
      {/* 왼쪽 사이드바 */}
      <Sidebar />

      {/* 오른쪽 컨텐츠 */}
      <div className={styles.container}>
        <Outlet />
      </div>
    </div>
  );
};

export default SurveyMainLayout;
