import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "@slices/userSlice";
import InputGroup from "@common/inputGroup/InputGroup";
import Message from "@common/message/Message";
import Button from "@common/button/Button";
import { verifyManagerPassword } from "@api/managerFetch.js";
import styles from "../mypage/CheckPwd.module.css";
const CheckPwd = () => {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [failCount, setFailCount] = useState(0);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userInfo = useSelector((state) => state.user.userInfo);
  const role = userInfo?.role;

  const forceLogout = () => {
    localStorage.removeItem("accessToken");
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleSubmit = async () => {
    if (!password.trim()) {
      setErrorMessage("비밀번호를 입력해주세요.");
      return;
    }

    const result = await verifyManagerPassword(password);

    if (result.error || result.ok === false) {
      const nextFailCount = failCount + 1;

      setFailCount(nextFailCount);

      if (nextFailCount >= 5) {
        alert(
          "비밀번호 확인 실패 횟수를 초과했습니다. 로그인 페이지로 이동합니다.",
        );
        forceLogout();
        return;
      }

      setErrorMessage("비밀번호가 일치하지 않습니다.");
      return;
    }

    setErrorMessage("");
    setFailCount(0);

    alert("비밀번호가 확인되었습니다.");

    if (role === "ROLE_SUPER") {
      navigate("/superManagerMyPage");
    } else {
      navigate("/managerMyPage");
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
export default CheckPwd;
