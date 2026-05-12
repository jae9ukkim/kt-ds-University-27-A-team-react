import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";

const FindPassword = () => {
  const [id, setId] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState("search");
  const [message, setMessage] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const passwordRule =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
  const isPasswordValid = passwordRule.test(password);
  console.log("비밀번호 유효성:", isPasswordValid, password);
  const isPasswordMatched = password && password === confirmPassword;
  console.log(
    "비밀번호 일치 여부:",
    isPasswordMatched,
    password,
    confirmPassword,
  );
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const found = id.trim() && company.trim() && name.trim() && email.trim();

    if (!found) {
      setMessage("회원정보를 찾을 수 없습니다.");
      setSearchResult(false);
      return;
    }

    setMessage(
      "입력하신 이메일로 비밀번호 변경 링크를 전송했습니다. 이메일을 확인해 주세요.",
    );
    setSearchResult(true);
  };

  const handleConfirmLink = () => {
    setStep("reset");
    setMessage("");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!isPasswordValid) {
      setMessage("비밀번호 규칙을 확인해주세요.");
      return;
    }
    if (!isPasswordMatched) {
      setMessage("비밀번호와 비밀번호 확인이 일치하지 않습니다.");
      return;
    }
    setMessage("비밀번호가 변경되었습니다. 다시 로그인해주세요");
    setStep("done");
  };

  return (
    <div
      style={{
        maxWidth: 480,
        margin: "0 auto",
        padding: 24,
        fontFamily: "sans-serif",
      }}
    >
      {step === "search" && (
        <form onSubmit={handleSearchSubmit}>
          <h2>비밀번호 찾기</h2>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="userId">아이디</label>
            <input
              id="userId"
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="company">회사명</label>
            <input
              id="company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="userName">회원명</label>
            <input
              id="userName"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="email">이메일</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
          <button type="submit" style={{ padding: "10px 16px" }}>
            찾기
          </button>
        </form>
      )}

      {searchResult === false && (
        // <div style={{ marginTop: 20, color: "#d32f2f" }}>{message}</div>
        <Message message={message} color="r##d32f2f" />
      )}

      {searchResult === true && step === "search" && (
        <div
          style={{
            marginTop: 20,
            padding: 16,
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        >
          {/* <p>{message}</p> */}
          <Message message={message} />
          <button onClick={handleConfirmLink} style={{ padding: "10px 16px" }}>
            확인
          </button>
        </div>
      )}

      {step === "reset" && (
        <form onSubmit={handlePasswordSubmit} style={{ marginTop: 24 }}>
          <h2>비밀번호 변경</h2>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="newPassword">비밀번호</label>
            <input
              id="newPassword"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <label htmlFor="confirmPassword">비밀번호 확인</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </div>
          <p style={{ marginBottom: 12, color: "#555" }}>
            소문자/대문자/숫자/특수문자 포함 8자리 이상 입력해주세요.
          </p>
          <button
            type="submit"
            disabled={!isPasswordValid || !isPasswordMatched}
            style={{
              padding: "10px 16px",
              backgroundColor:
                !isPasswordValid || !isPasswordMatched ? "#ccc" : "#1976d2",
              color: "#fff",
              border: "none",
              cursor:
                !isPasswordValid || !isPasswordMatched
                  ? "not-allowed"
                  : "pointer",
            }}
          >
            비밀번호 변경
          </button>
          {message && (
            // <div style={{ marginTop: 16, color: "#d32f2f" }}>{message}</div>
            <Message message={message} color="r##d32f2f" />
          )}
        </form>
      )}

      {step === "done" && (
        <div
          style={{
            marginTop: 24,
            padding: 16,
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        >
          <p>비밀번호가 변경되었습니다. 다시 로그인해주세요</p>
          <button
            onClick={() => {
              navigate("/login");
            }}
            style={{ padding: "10px 16px" }}
          >
            로그인 하러 가기
          </button>
        </div>
      )}
    </div>
  );
};

export default FindPassword;
