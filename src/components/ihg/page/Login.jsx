import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginSuccess } from "../../../store/slices/userSlice";
import { useDispatch } from "react-redux";
import Message from "../../common/message/Message";
import InputGroup from "../../common/inputGroup/InputGroup";
import Button from "../../common/button/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("이메일과 비밀번호를 모두 입력해주세요.");
      return;
    }

    setLoading(true);
    try {
      // 실제 로그인 API 호출 로직을 여기에 추가
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.log("로그인 시도:", { email, password });
      // 로그인 후 이동이나 상태 갱신을 처리
    } catch (e) {
      setError("로그인 중 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  const handleLogin = () => {
    // 1. 실제로는 백엔드 API를 호출해야 하지만, 테스트를 위해 가짜 데이터를 만듭니다.
    const mockUser = {
      userId: "testUser",
      userName: "홍길동",
      email: "test@example.com",
      companyName: "ABC 회사",
      joinedDate: "2024-01-10",
    };

    // 2. 로컬 스토리지에 가짜 토큰 저장
    localStorage.setItem("accessToken", "mock_token_123");

    // 3. 리덕스 상태를 강제로 업데이트 (이 순간 Header의 UI가 실시간으로 바뀜)
    dispatch(loginSuccess(mockUser));

    // 4. 메인 페이지로 이동
    navigate("/");
  };

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", padding: 24 }}>
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>로그인</h1>
      <div onSubmit={handleSubmit}>
        <InputGroup
          label="이메일"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@domain.com"
        />
        <InputGroup
          label="비밀번호"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호를 입력하세요"
        />

        {error && <Message message={error} color="red" />}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Button
            text={loading ? "로그인 중..." : "로그인"}
            onClick={handleLogin}
            disabled={loading}
          />
          <Button text="회원가입" onClick={() => navigate("/signup")} />
        </div>
      </div>
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Link to="/find-id" style={{ textDecoration: "none" }}>
          아이디 찾기
        </Link>
        <Link
          to="/find-password"
          style={{ textDecoration: "none", marginLeft: 16 }}
        >
          비밀번호 찾기
        </Link>
      </div>
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Link to="/admin/login" style={{ textDecoration: "none" }}>
          관리자 로그인
        </Link>
      </div>
    </div>
  );
};

export default Login;
