import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputGroup from "@common/inputGroup/InputGroup";
import Button from "@common/button/Button";
import Message from "@common/message/Message";
import { findMemberId } from "../../../services/memberApi";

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

    try {
      const data = await findMemberId(company, name, email);
      console.log("아이디 찾기 응답:", data);

      if (data.id) {
        setResult(`회원님의 아이디는 ${maskId(data.id)}입니다.`);
      } else {
        setResult("회원정보를 찾을 수 없습니다");
      }
    } catch (error) {
      console.error("아이디 찾기 에러:", error);
      setResult("아이디를 찾는 중 오류가 발생했습니다.");
    }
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
      <h2>아이디 찾기</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <InputGroup
          label="회사명"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <InputGroup
          label="회원명"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <InputGroup
          label="이메일"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Button text="찾기" onClick={handleSubmit} />
      </div>
      {result && <Message message={result} />}
      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Button text="로그인 하러 가기" onClick={() => navigate("/login")} />
      </div>
    </div>
  );
};

export default FindId;
