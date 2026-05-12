import { Outlet, useNavigate } from "react-router-dom";
import styles from "./Layout.module.css";

export const UserLayout = () => {
  const navigate = useNavigate();

  const titleMap = {
    "/user/allinquiry/List": "Q&A 전체 보기",
    "/user/inquiry/list": "문의 내역",
    "/user/inquiry/write": "1:1 문의",
  };

  const currentTitle = titleMap[location.pathname] || "사용자 시스템";

  const gotoAllInquiryList = () => {
    navigate("/user/allinquiry/List");
  };

  const gotoInquiryList = () => {
    navigate("/user/inquiry/list");
  };

  const gotoInquiryWrite = () => {
    navigate("inquiry/write");
  };

  return (
    <div className={styles.wrapper}>
      <aside className={styles.leftSide}>
        <nav>
          <ul>
            <li onClick={gotoAllInquiryList} style={{ cursor: "pointer" }}>
              Q&A 전체보기
            </li>
            <li onClick={gotoInquiryList} style={{ cursor: "pointer" }}>
              문의 내역
            </li>
            <li onClick={gotoInquiryWrite} style={{ cursor: "pointer" }}>
              1:1 문의
            </li>
          </ul>
        </nav>
      </aside>
      <div className={styles.mainsection}>
        <header>
          <h2>{currentTitle}</h2>
          <span>사용자</span>
        </header>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
