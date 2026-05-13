import { Outlet, useNavigate } from "react-router-dom";
import styles from "./Layout.module.css";

export const ManagerLayout = () => {
  const navigate = useNavigate();

  const titleMap = {
    "/manager/faq/list": "자주 묻는 질문 관리",
    "/manager/inquiry/listpage": "1:1 문의 관리",
    "/manager/dashboard": "대시보드",
  };

  const currentTitle = titleMap[location.pathname] || "관리자 시스템";

  const gotoDashboadrHandler = () => {
    navigate("dashboard");
  };

  const gotoFaqHandler = () => {
    navigate("faq/list");
  };

  const gotoInquiryList = () => {
    navigate("inquiry/listpage");
  };
  return (
    <div className={styles.wrapper}>
      <aside className={styles.leftSide}>
        <div>
          <ul>
            <li onClick={gotoDashboadrHandler} style={{ cursor: "pointer" }}>
              대시보드
            </li>
            <li onClick={gotoInquiryList} style={{ cursor: "pointer" }}>
              1:1 문의
            </li>
            <li onClick={gotoFaqHandler} style={{ cursor: "pointer" }}>
              자주 묻는 질문
            </li>
          </ul>
        </div>
        <nav>
          <ul>
            <li>로그 아웃</li>
          </ul>
        </nav>
      </aside>
      <div className={styles.mainsection}>
        <header>
          <h2>{currentTitle}</h2>
          <span>관리자</span>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
