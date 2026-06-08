// hooks/useFindIdForm.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findMemberId } from "@api/memberFetch.js";

const maskId = (id) => {
  if (!id) return "";
  if (id.length <= 2) return "*".repeat(id.length);
  return id.slice(0, -2) + "**";
};

export const useFindIdForm = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [info, setInfo] = useState({ msg: "", color: "gray" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setInfo({ msg: "", color: "gray" });

    if (!company.trim() || !name.trim() || !email.trim()) {
      setInfo({ msg: "모든 필드를 입력해주세요.", color: "red" });
      return;
    }

    setLoading(true);

    try {
      const data = await findMemberId({ company, name, email });

      if (data && data.id) {
        setInfo({
          msg: `회원님의 아이디는 ${maskId(data.id)}입니다.`,
          color: "green",
        });
      } else {
        setInfo({ msg: "회원정보를 찾을 수 없습니다.", color: "red" });
      }
    } catch (error) {
      console.error("아이디 찾기 에러:", error);
      setInfo({ msg: "서버와의 연결이 원활하지 않습니다.", color: "red" });
    } finally {
      setLoading(false);
    }
  };

  return {
    company,
    setCompany,
    name,
    setName,
    email,
    setEmail,
    info,
    loading,
    handleSubmit,
    goToLogin: () => navigate("/login"),
  };
};
