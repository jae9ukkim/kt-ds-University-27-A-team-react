import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "@slices/userSlice";
import InputGroup from "@common/inputGroup/InputGroup";
import Message from "@common/message/Message";
import Button from "@common/button/Button";
import { verifyPassword } from "@api/memberFetch";
import styles from "./CheckPassword.module.css";

const CheckPassword = () => {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [failCount, setFailCount] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    //안의 값이 없으면 그냥 return
    if (!password.trim()) {
      setErrorMessage("비밀번호를 입력해주세요.");
      return;
    }

    console.log("비밀번호 확인 시도:", password);
    // console.log("저장된 토큰:", token);
    try {
      const result = await verifyPassword(password);
      console.log("비밀번호 검증 응답:", result);
      if (result.error) {
        setErrorMessage("비밀번호가 일치하지 않습니다.");
        setFailCount((prev) => prev + 1);
        if (failCount + 1 >= 5) {
          // 로그아웃 시 로컬 스토리지에서 토큰 제거
          localStorage.removeItem("accessToken");
          // Redux 상태 업데이트
          dispatch(logout());
          setErrorMessage(
            "로그인이 만료되었습니다. 로그인 페이지로 이동합니다.",
          );
          navigate("/login", { replace: true });
        }
      } else {
        setErrorMessage("");
        alert("비밀번호가 확인되었습니다. 다음 단계로 이동합니다.");
        // navigate("/member-information");
        navigate("/mypage/member-information");
      }
    } catch (error) {
      console.error("비밀번호 검증 실패:", error);
      setErrorMessage(
        "비밀번호 검증 중 오류가 발생했습니다. 다시 시도해주세요.",
      );
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>비밀번호 확인</h1>

        <div className={styles.attemptCount}>
          비밀번호 확인 시도 : {failCount}/5
        </div>

        <div className={styles.inputWrapper}>
          <InputGroup
            label="비밀번호"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {errorMessage && (
            <div className={styles.errorMessage}>
              <Message message={errorMessage} color="red" />
            </div>
          )}
        </div>

        <div className={styles.buttonWrapper}>
          <Button text="확인" onClick={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default CheckPassword;
