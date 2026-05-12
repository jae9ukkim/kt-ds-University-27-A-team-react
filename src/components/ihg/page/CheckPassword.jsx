import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";

const CheckPassword = () => {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [failCount, setFailCount] = useState(0);
  const [tempPassword] = useState("1234"); // 임시 비밀번호
  const navigate = useNavigate();

  useEffect(() => {
    console.log("임시 비밀번호:", tempPassword);
  }, []);

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === tempPassword) {
      setErrorMessage("");
      setFailCount(0);
      navigate("/member-information");
    } else {
      const newFailCount = failCount + 1;
      setFailCount(newFailCount);
      setErrorMessage("비밀번호가 일치하지 않습니다");
      setPassword("");

      if (newFailCount >= 5) {
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    }
  };

  return (
    <div className="check-password-container">
      <h1>비밀번호 확인</h1>
      <form onSubmit={handleSubmit}>
        <div className="password-input-group">
          <label htmlFor="password">비밀번호</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="비밀번호를 입력하세요"
            disabled={failCount >= 5}
          />
          {errorMessage && <Message message={errorMessage} color="red" />}
          {failCount >= 5 && (
            <Message
              message="로그인이 만료되었습니다. 로그인 페이지로 이동합니다."
              color="red"
            />
          )}
        </div>
        <button type="submit" disabled={failCount >= 5}>
          확인
        </button>
      </form>
      <div className="attempt-count">시도: {failCount}/5</div>
    </div>
  );
};

export default CheckPassword;
