import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Button from "../../common/button/Button";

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
            <div>아이디: {userInfo.userId}</div>
            <div>
              이름:
              <input type="text" defaultValue={userInfo.userName} />
            </div>
            <div>
              이메일:
              <input type="email" defaultValue={userInfo.email} />
              <div>
                이메일 변경시 이메일 인증하는 코드 추가 - Signup.jsx에 있음 해당
                기능 컴포넌트로 분리 후 재사용하는 방향으로 수정 필요
              </div>
            </div>
            <div>
              회사명:
              <input type="text" defaultValue={userInfo.companyName} />
            </div>
            <div>가입일: {userInfo.joinedDate}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Button
            text="정보 수정"
            onClick={() => alert("정보가 수정되었습니다")}
          />
          {/* // 비밀번호 변경 페이지로 이동 ChangePassword.jsx */}
          <Link
            to="/change-password"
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
