import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Button from "../../../components/common/button/Button";
import Message from "../../../components/common/message/Message";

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

  const handleSubmit = async () => {
    // 아무것도 없으면 패치 보내지 않음
    if (!company.trim() || !name.trim() || !email.trim()) {
      setResult("모든 필드를 입력해주세요.");
      return;
    }
    console.log("아이디 찾기 시도:", { company, name, email });

    const response = await fetch("http://localhost:8080/api/member/find-id", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ company, name, email }),
    });

    const data = await response.json();

    console.log("아이디 찾기 응답:", data);

    if (data.id) {
      setResult(`회원님의 아이디는 ${maskId(data.id)}입니다.`);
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
      {result && <Message message={result} />}
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Button text="로그인 하러 가기" onClick={() => navigate("/login")} />
      </div>
    </div>
  );
};

export default FindId;
