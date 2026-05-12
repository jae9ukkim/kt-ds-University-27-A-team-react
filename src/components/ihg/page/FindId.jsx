import { useState } from "react";
import { Link } from "react-router-dom";
import Message from "../../common/message/Message";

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

export default function FindId() {
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");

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
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>
            회사명
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            회원명
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </label>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>
            이메일
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: 8, marginTop: 4 }}
            />
          </label>
        </div>
        <button type="submit" style={{ padding: "10px 16px" }}>
          찾기
        </button>
      </form>
      {result && (
        //  <div style={{ marginTop: 20, fontWeight: 600 }}>{result}</div>
        <Message message={result} />
      )}
      <Link to="/login">로그인 하러 가기</Link>
    </div>
  );
}
