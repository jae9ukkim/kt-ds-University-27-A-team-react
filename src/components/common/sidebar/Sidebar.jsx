import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

const menuList = [
  {
    title: "설문 조회",
    path: "/survey",
  },

  {
    title: "만족도 조사",
    path: "/survey/satisfaction",
  },

  {
    title: "사전 / 사후 설문",
    path: "/survey/pre-post",
  },
];

const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.sidebarTitle}>설문 서비스</h2>

      <nav className={styles.menu}>
        {menuList.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `${styles.menuItem} ${isActive ? styles.active : ""}`
            }
          >
            {menu.title}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

{
  /* <div className={styles.mainLayout}>
  고정 사이드바 
  <Sidebar />

  오른쪽 내용만 변경
  <div className={styles.content}>
    <Outlet />
  </div>
</div>; 
=> 이렇게 작성해서 사용하기
*/
}
