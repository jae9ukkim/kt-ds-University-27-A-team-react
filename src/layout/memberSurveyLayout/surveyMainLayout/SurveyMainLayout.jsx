import styles from "./SurveyMainLayout.module.css";
import Sidebar from "../../../components/common/sidebar/Sidebar";
import { Outlet } from "react-router-dom";

// 경로
const menuList = [
  {
    title: "설문 조회",
    path: "/survey",
  },

  {
    title: "만족도 조사",
    path: "/survey/type/satisfaction",
  },

  {
    title: "사전 / 사후 설문",
    path: "/survey/type/pre-post",
  },
];

// 설문 메인 페이지
const SurveyMainLayout = () => {
  return (
    <div className={styles.mainLayout}>
      {/* 왼쪽 사이드바 */}
      <Sidebar menuList={menuList} maintitle="설문 서비스" />

      {/* 오른쪽 컨텐츠 */}
      <div className={styles.container}>
        <Outlet />
      </div>
    </div>
  );
};

export default SurveyMainLayout;
