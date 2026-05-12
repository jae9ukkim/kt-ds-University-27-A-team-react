import { Link } from "react-router-dom";

const MyPage = () => {
  return (
    <section style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "16px" }}>마이페이지</h1>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "20px",
          background: "#fff",
        }}
      >
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {/* 비밀번호 체크 페이지로 이동 CheckPassword.jsx */}
          <Link
            to="/check-password"
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #0070f3",
              background: "#0070f3",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            회원 정보 조회/수정
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MyPage;
