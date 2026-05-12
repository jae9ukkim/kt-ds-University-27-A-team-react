import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";
import InputGroup from "../../common/inputGroup/InputGroup";
import Button from "../../common/button/Button";

const CheckPassword = () => {
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [failCount, setFailCount] = useState(0);
  const [tempPassword] = useState("1234"); // 임시 비밀번호
  const navigate = useNavigate();

  useEffect(() => {
    console.log("임시 비밀번호:", tempPassword);
  }, []);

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
          <InputGroup
            label="비밀번호"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errorMessage && <Message message={errorMessage} color="red" />}
          {failCount >= 5 && (
            <Message
              message="로그인이 만료되었습니다. 로그인 페이지로 이동합니다."
              color="red"
            />
          )}
        </div>
        <Button text="확인" type="submit"></Button>
      </form>
      <div className="attempt-count">시도: {failCount}/5</div>
    </div>
  );
};

export default CheckPassword;
