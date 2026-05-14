import { Outlet, useLocation } from "react-router-dom";
import styles from "./Layout.module.css";
import Sidebar from "../../components/common/sidebar/Sidebar";

const ManagerLayout = () => {
  const location = useLocation();
  const titleMap = {
    "/manager/faq/list": "자주 묻는 질문 관리",
    "/manager/inquiry/listpage": "1:1 문의 관리",
    "/manager/dashboard": "대시보드",
  };

  const currentTitle = titleMap[location.pathname] || "관리자 시스템";

  const menuList = [
    {
      title: "대시보드",
      path: "dashboard",
    },
    {
      title: "1:1 문의",
      path: "inquiry/listpage",
    },
    {
      title: "자주 묻는 질문",
      path: "faq/list",
    },
  ];
  return (
    <div className={styles.mainLayout}>
      <Sidebar menuList={menuList} maintitle="관리자" />
      <div className={styles.container}>
        <h2 className={styles.pageTitle}>{currentTitle}</h2>
        <Outlet />
      </div>
    </div>
  );
};

export default ManagerLayout;
