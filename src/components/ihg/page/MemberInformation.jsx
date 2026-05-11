import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const MemberInformation = () => {
  const { userInfo } = useSelector((state) => state.user);
  // 조회 겸 수정페이지로 해야함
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
        <div style={{ marginBottom: "20px" }}>
          <strong
            style={{ display: "block", marginBottom: "8px", fontSize: "18px" }}
          >
            내 정보
          </strong>
          <div style={{ lineHeight: "1.75" }}>
            <div>이름: {userInfo.userName}</div>
            <div>이메일: {userInfo.email}</div>
            <div>회사명: {userInfo.companyName}</div>
            <div>가입일: {userInfo.joinedDate}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {/* // 비밀번호 변경 페이지로 이동 CheckPassword.jsx */}
          <Link
            to="/find-password"
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #999",
              background: "#f5f5f5",
              color: "#333",
              cursor: "pointer",
            }}
          >
            비밀번호 변경
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MemberInformation;
