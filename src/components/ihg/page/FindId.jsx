import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Message from "../../common/message/Message";
import InputGroup from "../../common/inputGroup/InputGroup";
import Button from "../../common/button/Button";

const mockMembers = [
  {
    company: "회사A",
    name: "홍길동",
    email: "hong@example.com",
    id: "honggildong",
  },
  {
    company: "회사B",
    name: "김철수",
    email: "kim@example.com",
    id: "kimchulsu",
  },
];

const maskId = (id) => {
  if (!id) return "";
  if (id.length <= 2) return "*".repeat(id.length);
  return id.slice(0, -2) + "**";
};

const FindId = () => {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    console.log("아이디 찾기 시도:", { company, name, email });
    event.preventDefault();
    const member = mockMembers.find(
      (m) =>
        m.company === company.trim() &&
        m.name === name.trim() &&
        m.email === email.trim(),
    );

    if (member) {
      setResult(`회원님의 아이디는 ${maskId(member.id)}입니다.`);
    } else {
      setResult("회원정보를 찾을 수 없습니다");
    }
  };

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 20 }}>
      <h1>아이디 찾기</h1>
      <div>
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
        <div
          style={{
            marginTop: 16,
            display: "flex",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <Button text="찾기" onClick={handleSubmit} />
        </div>
      </div>
      {result && <Message message={result} color="red" />}
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Button text="로그인 하러 가기" onClick={() => navigate("/login")} />
      </div>
    </div>
  );
};

export default FindId;
