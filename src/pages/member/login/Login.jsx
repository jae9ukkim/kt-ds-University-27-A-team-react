import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../../../store/slices/userSlice";
import { useDispatch } from "react-redux";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Message from "../../../components/common/message/Message";
import Button from "../../../components/common/button/Button";

const Login = () => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [resError, setResError] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    if (token) {
      // 이미 로그인된 상태이므로 메인 페이지로 이동
      navigate("/");
    }
  }, [navigate, token]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    setLoading(true);
    try {
      // 실제 로그인 API 호출 로직을 여기에 추가
      await new Promise((resolve) => setTimeout(resolve, 500));
      console.log("로그인 시도:", { id, password });
      // 로그인 후 이동이나 상태 갱신을 처리
    } catch (e) {
      setResError("");
      setError("로그인 중 오류가 발생했습니다. 다시 시도해주세요.", e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!id.trim() || !password.trim()) {
      setResError("");
      setError("이메일과 비밀번호를 모두 입력해주세요.");
      return;
    }
    // 1. 로그인 API 호출 (실제 구현에서는 백엔드와 통신해야 함)
    // localhost:8080/api/member/login 으로 호출
    const response = await fetch("http://localhost:8080/api/member/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, pwd: password }),
    });

    // console.log("API 응답:", response);

    const mockUser = await response.json();
    // console.log("로그인 성공:", mockUser);
    console.log("로그인 API 응답:", mockUser);
    if (mockUser.error) {
      setError("");
      console.log("백엔드에서 던져준 로그인 실패:", mockUser.error);
      if (mockUser.error === "Internal Server Error") {
        setResError("아이디 또는 비밀번호가 일치하지 않습니다.");
        return;
      }
      setResError(mockUser.error);
      return;
    }
    localStorage.setItem("accessToken", mockUser.accessToken);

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
          label="아이디"
          type="id"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="아이디를 입력하세요"
        />
        <InputGroup
          label="비밀번호"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호를 입력하세요"
        />
        {resError && <Message message={resError} color="red" />}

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
      <div
        style={{
          marginTop: 16,
          display: "flex",
          justifyContent: "space-around",
        }}
      >
        <Button text="아이디 찾기" onClick={() => navigate("/find-id")} />
        <Button
          text="비밀번호 찾기"
          onClick={() => navigate("/find-password")}
        />
      </div>
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Button text="관리자 로그인" onClick={() => navigate("/admin/login")} />
      </div>
    </div>
  );
};

export default Login;
