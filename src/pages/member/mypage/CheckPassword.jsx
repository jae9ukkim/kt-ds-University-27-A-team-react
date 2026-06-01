import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../../store/slices/userSlice";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Message from "../../../components/common/message/Message";
import Button from "../../../components/common/button/Button";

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

    const token = localStorage.getItem("accessToken");
    console.log("비밀번호 확인 시도:", password);
    // console.log("저장된 토큰:", token);
    const response = await fetch(
      "http://localhost:8080/api/member/verify-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ pwd: password }),
      },
    );

    const result = await response.json();
    console.log("비밀번호 검증 결과:", result);
    if (result.error) {
      setErrorMessage("비밀번호가 일치하지 않습니다.");
      setFailCount((prev) => prev + 1);
      if (failCount + 1 >= 5) {
        // 로그아웃 시 로컬 스토리지에서 토큰 제거
        localStorage.removeItem("accessToken");
        // Redux 상태 업데이트
        dispatch(logout());
        setErrorMessage("로그인이 만료되었습니다. 로그인 페이지로 이동합니다.");
        navigate("/login", { replace: true });
      }
    } else {
      setErrorMessage("");
      alert("비밀번호가 확인되었습니다. 다음 단계로 이동합니다.");
      // navigate("/member-information");
      navigate("/mypage/member-information");
    }
  };

  return (
    <div className="check-password-container">
      <h1>비밀번호 확인</h1>
      <div>
        <div className="password-input-group">
          <InputGroup
            label="비밀번호"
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
  );
};

export default CheckPassword;
