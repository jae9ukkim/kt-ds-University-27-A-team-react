import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "../../common/button/Button";
import InputGroup from "../../common/inputGroup/InputGroup";
import Modal from "../../common/Modal/Modal";
import { useRef, useState } from "react";

const MemberInformation = () => {
  // 새로고침하면 내용 사라지는 문제 있음 -> 새로고침해도 유지되도록 수정 필요
  const { userInfo } = useSelector((state) => state.user);
  // 조회 겸 수정페이지로 해야함
  const navigate = useNavigate();
  const modalRef = useRef();

  const [checkboxes, setCheckboxes] = useState({
    confirm1: false,
    confirm2: false,
    confirm3: false,
  });
  const [textbox, setTextbox] = useState("");
  // 2. secretChecked를 useState가 아닌 일반 변수로 선언하여 실시간으로 계산합니다.
  // 체크박스 3개가 모두 true이고, textbox의 공백을 제거(trim)한 길이가 0보다 커야 true가 됩니다.
  const secretChecked =
    checkboxes.confirm1 &&
    checkboxes.confirm2 &&
    checkboxes.confirm3 &&
    textbox.trim().length > 0;

  const handleSecretChange = () => {
    modalRef.current.showModal();
  };

  // 3. secretChecked 상태를 여기서 직접 업데이트할 필요가 없어졌으므로 체크박스 상태만 변경합니다.
  const handleCheckboxChange = (checkboxName) => {
    setCheckboxes((prev) => ({
      ...prev,
      [checkboxName]: !prev[checkboxName],
    }));
  };

  const token = localStorage.getItem("accessToken");
  // api 연동
  const handleDeleteAccount = async () => {
    // 실제 탈퇴 로직 추가 필요 (API 호출 등)
    const response = await fetch("http://localhost:8080/api/member/withdraw", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ delRsn: textbox }), // 탈퇴 사유를 서버로 전송
    });
    const result = await response.json();

    if (result.message) {
      alert("탈퇴되었습니다");
      navigate("/login");
      localStorage.removeItem("accessToken");
      window.location.reload();
    } else {
      alert("탈퇴에 실패했습니다. 다시 시도해주세요.");
    }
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
          confirmText="탈퇴하기"
          isDisabled={!secretChecked}
          onConfirm={() => {
            handleDeleteAccount();
          }}
        >
          <div style={{ margin: "16px 0" }}>
            {/* <InputGroup
              type="checkbox"
              name="confirm1"
              label="설문에 참여한 정보들은 제거되지 않으며 회원의 이름과 아이디,
            이메일만 제거됩니다."
              value="radio"
              onChange={() => {}}
              options={[{ value: "확인", label: "확인" }]}
            />
            <InputGroup
              type="checkbox"
              name="confirm2"
              label="탈퇴 후 동일한 아이디와 이메일로 재 가입하더라도 설문 참여 정보는
            조회할 수 없습니다."
              value="radio"
              // onChange={() => {}}
              options={[{ value: "확인", label: "확인" }]}
            /> */}
            <label
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <input
                type="checkbox"
                style={{ marginRight: "8px" }}
                checked={checkboxes.confirm1}
                onChange={() => handleCheckboxChange("confirm1")}
              />
              <span>
                설문에 참여한 정보들은 제거되지 않으며 회원의 이름과 아이디,
                이메일만 제거됩니다.
              </span>
            </label>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <input
                type="checkbox"
                style={{ marginRight: "8px" }}
                checked={checkboxes.confirm2}
                onChange={() => handleCheckboxChange("confirm2")}
              />
              <span>
                탈퇴 후 동일한 아이디와 이메일로 재 가입하더라도 설문 참여
                정보는 조회할 수 없습니다.
              </span>
            </label>

            <label style={{ display: "flex", alignItems: "center" }}>
              <input
                type="checkbox"
                style={{ marginRight: "8px" }}
                checked={checkboxes.confirm3}
                onChange={() => handleCheckboxChange("confirm3")}
              />
              <span>탈퇴 사유를 입력했으며 탈퇴에 동의합니다.</span>
            </label>
          </div>
          <textarea
            placeholder="탈퇴 사유를 입력해주세요."
            value={textbox}
            onChange={(e) => setTextbox(e.target.value)}
            style={{ width: "100%", height: "100px", marginTop: "12px" }}
          />
        </Modal>
      </div>
    </div>
  );
};

export default MemberInformation;
