import { useNavigate } from "react-router-dom";

export const AdminLayout = ({ children }) => {
  const navigate = useNavigate();

  const gotoFaqHandler = () => {
    navigate("/manager/faq/list");
  };

  const gotohomeHandler = () => {
    navigate("/");
  };

  const gotoInquiryList = () => {
    navigate("/manager/inquiry");
  };
  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: "200px" }}>
        <nav>
          <ul>
            <li>대시보드</li>
            {/* 전체 문의수, 미답변 문의 수, faq 등록 수 */}
            <li onClick={gotoInquiryList}>1:1 문의</li>
            <li onClick={gotoFaqHandler}>자주 묻는 질문</li>
          </ul>
        </nav>
        <nav>
          <ul>
            <li onClick={gotohomeHandler}>로그 아웃</li>
          </ul>
        </nav>
      </aside>
      <div>
        <header>
          <h2>1:1 문의 관리</h2>
          <span>관리자</span>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
};
