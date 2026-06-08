import { useState, useMemo } from "react";
import { useDispatch } from "react-redux";
import { logout } from "@slices/userSlice";
import InputGroup from "@common/inputGroup/InputGroup";
import Button from "@common/button/Button";
import { changeMemberPassword } from "@api/memberFetch";
import { useNavigate } from "react-router-dom";
import styles from "./ChangePassword.module.css";

const validatePassword = (password) => {
  const lengthCheck = password.length >= 8;
  const lowerCheck = /[a-z]/.test(password);
  const upperCheck = /[A-Z]/.test(password);
  const numberCheck = /[0-9]/.test(password);
  const specialCheck = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  return lengthCheck && lowerCheck && upperCheck && numberCheck && specialCheck;
};

const ChangePassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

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
      const result = await changeMemberPassword(currentPassword, newPassword);
      console.log("비밀번호 변경 API 응답:", result);
      if (result.message) {
        alert(result.message || "비밀번호가 성공적으로 변경되었습니다.");
        localStorage.removeItem("accessToken");
        // Redux 상태 업데이트
        dispatch(logout());
        navigate("/login", { replace: true });
      } else {
        alert(result.error || "비밀번호 변경에 실패했습니다.");
      }
    } catch (error) {
      console.error("비밀번호 변경 에러:", error);
      alert("서버 통신 중 오류가 발생했습니다.");
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>비밀번호 변경</h1>

        <p className={styles.description}>
          안전한 계정 관리를 위해 비밀번호를 변경해주세요.
        </p>

        <div className={styles.inputWrapper}>
          <InputGroup
            label="현재 비밀번호"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />

          <div>
            <InputGroup
              label="새 비밀번호"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            {newPassword.length > 0 && (
              <div
                className={`${styles.message} ${
                  passwordInfo.isValid ? styles.success : styles.error
                }`}
              >
                {passwordInfo.msg}
              </div>
            )}
          </div>

          <div>
            <InputGroup
              label="새 비밀번호 확인"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {confirmPassword.length > 0 && (
              <div
                className={`${styles.message} ${
                  isMatch ? styles.success : styles.error
                }`}
              >
                {isMatch
                  ? "✓ 새 비밀번호와 일치합니다."
                  : "✕ 새 비밀번호와 일치하지 않습니다."}
              </div>
            )}
          </div>
        </div>

        <div className={styles.buttonWrapper}>
          <Button text="취소" variant="outline" onClick={() => navigate(-1)} />

          <Button
            text="비밀번호 변경"
            onClick={handlePasswordChange}
            disabled={!canSubmit}
            variant={canSubmit ? "primary" : "disabled"}
          />
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
