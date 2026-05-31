import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../common/button/Button";
import InputGroup from "../../common/inputGroup/InputGroup";
import { useDispatch } from "react-redux";
import { logout } from "../../../store/slices/userSlice";

const validatePassword = (password) => {
  const lengthCheck = password.length >= 8;
  const lowerCheck = /[a-z]/.test(password);
  const upperCheck = /[A-Z]/.test(password);
  const numberCheck = /[0-9]/.test(password);
  const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  return lengthCheck && lowerCheck && upperCheck && numberCheck && specialCheck;
};

const ChangePassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const token = localStorage.getItem("accessToken");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordInfo = useMemo(() => {
    if (newPassword.length === 0) {
      return {
        msg: "비밀번호를 입력해 주세요.",
        color: "gray",
        isValid: false,
      };
    }
    if (validatePassword(newPassword)) {
      return {
        msg: "안전한 비밀번호 양식입니다.",
        color: "green",
        isValid: true,
      };
    }
    return {
      msg: "8자리 이상 소문자/대문자/숫자/특수문자를 모두 포함해야 합니다.",
      color: "red",
      isValid: false,
    };
  }, [newPassword]);

  const isMatch = useMemo(() => {
    if (confirmPassword.length === 0) return null;
    return newPassword === confirmPassword;
  }, [newPassword, confirmPassword]);

  const canSubmit = useMemo(() => {
    return (
      currentPassword.trim().length > 0 &&
      passwordInfo.isValid &&
      isMatch === true
    );
  }, [currentPassword, passwordInfo, isMatch]);

  const handlePasswordChange = async () => {
    if (!canSubmit) return;

    try {
      const response = await fetch(
        "http://localhost:8080/api/member/change-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            currentPassword: currentPassword,
            newPassword: newPassword,
          }),
        },
      );

      const result = await response.json();

      if (response.ok && !result.error) {
        alert(result.message || "비밀번호가 성공적으로 변경되었습니다.");
        localStorage.removeItem("accessToken");
        // Redux 상태 업데이트
        dispatch(logout());
      } else {
        alert(result.error || "비밀번호 변경에 실패했습니다.");
      }
    } catch (error) {
      console.error("비밀번호 변경 에러:", error);
      alert("서버 통신 중 오류가 발생했습니다.");
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "20px" }}>비밀번호 변경</h1>

      <div style={{ marginBottom: "20px" }}>
        <InputGroup
          label="현재 비밀번호"
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="현재 비밀번호를 입력하세요"
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <InputGroup
          label="새 비밀번호"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="새 비밀번호를 입력하세요"
        />
        {newPassword.length > 0 && (
          <div
            style={{
              color: passwordInfo.color,
              fontSize: "13px",
              marginTop: "4px",
            }}
          >
            {passwordInfo.msg}
          </div>
        )}
      </div>

      <div style={{ marginBottom: "24px" }}>
        <InputGroup
          label="새 비밀번호 확인"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="새 비밀번호를 다시 입력하세요"
        />
        {confirmPassword.length > 0 && (
          <div
            style={{
              color: isMatch ? "green" : "red",
              fontSize: "13px",
              marginTop: "4px",
            }}
          >
            {isMatch
              ? "✓ 새 비밀번호와 일치합니다."
              : "✕ 새 비밀번호와 일치하지 않습니다."}
          </div>
        )}
      </div>

      <Button
        text="비밀번호 변경"
        onClick={handlePasswordChange}
        disabled={!canSubmit}
        variant={canSubmit ? "primary" : "disabled"}
      />
    </div>
  );
};

export default ChangePassword;
