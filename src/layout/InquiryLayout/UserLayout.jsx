import { Outlet, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";
import Sidebar from "../../components/common/sidebar/Sidebar";

const UserLayout = () => {
  const location = useLocation();
  const titleMap = {
    "/user/allinquiry/List": "Q&A 전체 보기",
    "/user/inquiry/list": "문의 내역",
    "/user/inquiry/write": "1:1 문의",
    "/user/inquiry/mainpage": "자주 묻는 질문 게시판",
  };

  const currentTitle = titleMap[location.pathname] || "사용자 시스템";

  const menuList = [
    {
      title: "Q&A 전체보기",
      path: "/user/allinquiry/List",
    },
    {
      title: "문의 내역",
      path: "/user/inquiry/list",
    },
    {
      title: "1:1 문의",
      path: "inquiry/write",
    },
    {
      title: "자주 받는 질문",
      path: "inquiry/mainpage",
    },
  ];
  return (
    <div className={styles.mainLayout}>
      <Sidebar menuList={menuList} maintitle="고객센터" />
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>{currentTitle}</h2>
        <Outlet />
      </div>
    </div>
  );
};

export default UserLayout;
