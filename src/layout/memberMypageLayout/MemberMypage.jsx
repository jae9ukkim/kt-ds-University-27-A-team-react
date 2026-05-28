import Sidebar from "../../components/common/sidebar/Sidebar";
import styles from "./MemberMypage.module.css";
import { Outlet, useLocation } from "react-router-dom";

// 설문 메인 페이지
const MemberMypage = () => {
  const location = useLocation();

  // 현재 경로가 회원정보 관련이면 동일 메뉴 path 사용
  const memberInfoPath =
    location.pathname === "/mypage/member-information"
      ? "/mypage/member-information"
      : "/mypage/check-password";

  // 경로
  const menuList = [
    {
      title: "마이페이지",
      path: "/mypage",
    },
    {
      title: "회원 정보 조회/수정",
      path: memberInfoPath,
    },
  ];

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

export default MemberMypage;
