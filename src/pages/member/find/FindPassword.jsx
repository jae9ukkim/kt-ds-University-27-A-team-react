import { useState } from "react";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Button from "../../../components/common/button/Button";
import Message from "../../../components/common/message/Message";

const FindPassword = () => {
  const [id, setId] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const handleSearchSubmit = async () => {
    const found = id.trim() && company.trim() && name.trim() && email.trim();

    if (!found) {
      setMessage("모든 필드를 입력해주세요.");
      setSearchResult(false);
      return;
    }

    const response = await fetch(
      "http://localhost:8080/api/member/find-password",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, company, name, email }),
      },
    );
    const result = await response.json();
    console.log("비밀번호 찾기 응답:", result);

    if (result.error) {
      setMessage(result.error);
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

      {message && (
        <Message message={message} color={searchResult ? "green" : "red"} />
      )}
    </div>
  );
};

export default FindPassword;
