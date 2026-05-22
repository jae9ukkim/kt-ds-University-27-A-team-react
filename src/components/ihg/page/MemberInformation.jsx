import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "../../common/button/Button";
import InputGroup from "../../common/inputGroup/InputGroup";
import Modal from "../../common/Modal/Modal";
import { useRef } from "react";

const MemberInformation = () => {
  // 새로고침하면 내용 사라지는 문제 있음 -> 새로고침해도 유지되도록 수정 필요
  const { userInfo } = useSelector((state) => state.user);
  // 조회 겸 수정페이지로 해야함
  const navigate = useNavigate();
  const modalRef = useRef();
  const handleSecretChange = () => {
    modalRef.current.showModal();
  };
  if (!userInfo) {
    return <div>회원 정보를 불러오는 중입니다...</div>;
  }
  return (
    <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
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
          <div
            style={{ display: "block", marginBottom: "8px", fontSize: "18px" }}
          >
            내 정보
          </div>
          <div style={{ lineHeight: "1.75" }}>
            <div>아이디: {userInfo.user.id}</div>
            <InputGroup
              label="이름"
              type="text"
              value={userInfo.user.name}
              onChange={() => {}}
            />
            <InputGroup
              label="이메일"
              type="email"
              value={userInfo.user.email}
              onChange={() => {}}
            />
            <div>
              이메일 변경시 이메일 인증하는 코드 추가 - Signup.jsx에 있음 해당
              기능 컴포넌트로 분리 후 재사용하는 방향으로 수정 필요
            </div>
            <InputGroup
              label="회사명"
              type="text"
              value={userInfo.user.company}
              onChange={() => {}}
            />
            <div>가입일: {userInfo.user.regDt}</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: 12,
            alignItems: "center",
            justifyContent: "space-around",
          }}
        >
          <Button
            text="정보 수정"
            onClick={() => alert("정보가 수정되었습니다")}
          />
          <Button
            text="비밀번호변경으로 이동"
            onClick={() => navigate("/change-password")}
          />
        </div>
        <div
          style={{
            marginTop: 16,
            display: "flex",
            gap: 12,
            alignItems: "center",
            justifyContent: "end",
          }}
        >
          <Button
            text="회원 탈퇴"
            onClick={handleSecretChange}
            variant="danger"
          />
        </div>
        <Modal
          dialogRef={modalRef}
          title="정말 탈퇴하시겠습니까?"
          onConfirm={() => {
            alert("탈퇴되었습니다");
            navigate("/login");
            localStorage.removeItem("accessToken");
            window.location.reload();
          }}
        >
          <div>탈퇴하시겠습니까?</div>
        </Modal>
      </div>
    </div>
  );
};

export default MemberInformation;
