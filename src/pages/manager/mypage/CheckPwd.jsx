import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../../store/slices/userSlice";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Message from "../../../components/common/message/Message";
import Button from "../../../components/common/button/Button";
import { verifyManagerPassword } from "../fetch/fetch.js";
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
    <>
      <div className={styles.wrapper}>
        <div className="check-password-container">
          <h1>비밀번호 확인</h1>

          <div>
            <div className="password-input-group">
              <InputGroup
                type="password"
                placeholder="비밀번호를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {errorMessage && <Message message={errorMessage} color="red" />}
            </div>

            <Button text="확인" onClick={handleSubmit} />
          </div>

          <div className="attempt-count">시도: {failCount}/5</div>
        </div>
      </div>
    </>
  );
};
export default CheckPwd;
