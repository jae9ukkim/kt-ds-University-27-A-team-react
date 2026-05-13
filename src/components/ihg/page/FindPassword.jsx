import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";
import InputGroup from "../../common/inputGroup/InputGroup";
import Button from "../../common/button/Button";

const FindPassword = () => {
  const [id, setId] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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
  return (
    <div
      style={{
        maxWidth: 480,
        margin: "0 auto",
        padding: 24,
        fontFamily: "sans-serif",
      }}
    >
      <div>
        <h2>비밀번호 찾기</h2>
        <div style={{ marginBottom: 12 }}>
          <InputGroup
            label="아이디"
            type="text"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <InputGroup
            label="회사명"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <InputGroup
            label="회원명"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <InputGroup
            label="이메일"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Button text="찾기" onClick={handleSearchSubmit} />
        </div>
      </div>

      {searchResult === false && <Message message={message} color="#d32f2f" />}
    </div>
  );
};

export default FindPassword;
