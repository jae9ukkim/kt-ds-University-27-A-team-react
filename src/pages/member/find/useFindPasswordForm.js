// hooks/useFindPasswordForm.js
import { useState } from "react";
import { findMemberPassword } from "@api/memberFetch.js";

export const useFindPasswordForm = () => {
  const [id, setId] = useState("");
  const [company, setCompany] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [info, setInfo] = useState({ msg: "", color: "gray" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setInfo({ msg: "", color: "gray" });

    if (!id.trim() || !company.trim() || !name.trim() || !email.trim()) {
      setInfo({ msg: "모든 필드를 입력해주세요.", color: "red" });
      return;
    }

    setLoading(true);

    try {
      // 💡 API 통신 및 데이터 처리
      const result = await findMemberPassword({ id, company, name, email });

      if (result.error) {
        setInfo({ msg: result.error, color: "red" });
        return;
      }

      setInfo({
        msg: "입력하신 이메일로 비밀번호 변경 링크를 전송했습니다. 이메일을 확인해 주세요.",
        color: "green",
      });
    } catch (error) {
      console.error("비밀번호 찾기 에러:", error);
      setInfo({
        msg: "서버 연결에 실패했습니다. 다시 시도해주세요.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    id,
    setId,
    company,
    setCompany,
    name,
    setName,
    email,
    setEmail,
    info,
    loading,
    handleSubmit,
  };
};
