import Sidebar from "../../components/common/sidebar/Sidebar";
import styles from "./MembetMypage.module.css";
import { Outlet } from "react-router-dom";

// 경로
const menuList = [
  {
    title: "마이페이지",
    path: "/mypage",
  },
  {
    title: "회원 정보 조회/수정",
    path: "/member-information",
  },
];

// 설문 메인 페이지
const MembetMypage = () => {
  return (
    <div className={styles.mainLayout}>
      {/* 왼쪽 사이드바 */}
      <Sidebar menuList={menuList} maintitle="마이페이지" />

      {/* 오른쪽 컨텐츠 */}
      <div className={styles.container}>
        <Outlet />
      </div>
    </div>
  );
};

export default MembetMypage;
