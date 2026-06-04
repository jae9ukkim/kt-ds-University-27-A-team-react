import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputGroup from "@common/inputGroup/InputGroup";
import Button from "@common/button/Button";
import Message from "@common/message/Message";
import { findMemberPassword } from "../../../services/memberApi";

const FindPassword = () => {
  const [id, setId] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const navigate = useNavigate();

  const handleSearchSubmit = async () => {
    const found = id.trim() && company.trim() && name.trim() && email.trim();

    if (!found) {
      setMessage("모든 필드를 입력해주세요.");
      setSearchResult(false);
      return;
    }

    try {
      const result = await findMemberPassword(id, company, name, email);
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
    } catch (error) {
      console.error("비밀번호 찾기 에러:", error);
      setMessage("비밀번호를 찾는 중 오류가 발생했습니다.");
      setSearchResult(false);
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
      <h2>비밀번호 찾기</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          marginBottom: 16,
        }}
      >
        <InputGroup
          label="아이디"
          type="text"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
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
        <Button text="찾기" onClick={handleSearchSubmit} />
      </div>

      {message && (
        <Message message={message} color={searchResult ? "green" : "red"} />
      )}

      <div style={{ marginTop: 16, display: "flex", justifyContent: "center" }}>
        <Button text="로그인 하러 가기" onClick={() => navigate("/login")} />
      </div>
    </div>
  );
};

export default FindPassword;
