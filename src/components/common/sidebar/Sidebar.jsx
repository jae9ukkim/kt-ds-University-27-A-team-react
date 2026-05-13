import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

const Sidebar = ({ maintitle, menuList }) => {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.sidebarTitle}>{maintitle}</h2>

      <nav className={styles.menu}>
        {menuList.map((menu) => (
          <NavLink
            key={menu.path}
            to={menu.path}
            end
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
