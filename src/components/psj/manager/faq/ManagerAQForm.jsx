import { useState } from "react";
import Button from "../../../common/button/Button";
import InputGroup from "../../../common/inputGroup/InputGroup";
import Select from "../../../common/Select/Select";
import Textarea from "../../../common/textarea/Textarea";
import { useNavigate } from "react-router-dom";

const ManagerFAQForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    envVarId: "",
    title: "",
    content: "",
  });

  const categorySelectData = [
    { value: "201", name: "계정 및 인증" },
    { value: "202", name: "설문 설계 및 기능" },
    { value: "203", name: "배포 및 수집" },
    { value: "204", name: "데이터 및 분석" },
    { value: "299", name: "기타" },
  ];

  const onSubmitHandler = async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
      navigate("/login");
      return;
    }

    const result = new FormData();
    result.append("envVarId", formData.envVarId);
    result.append("title", formData.title);
    result.append("content", formData.content);

    console.log(result);

    try {
      const res = await fetch("http://localhost:8080/api/faqWrite", {
        method: "POST",
        headers: {
          Authorization: token,
        },
        body: result,
      });

      const data = await res.json();

      if (data.result) {
        alert("문의가 등록되었습니다.");
        navigate("/user/inquiry/list");
      } else {
        alert(data.message || "등록에 실패했습니다.");
      }
    } catch (err) {
      console.error("등록 실패:", err);
    }
  };

  return (
    <>
      <div>
        <Select
          options={categorySelectData}
          value={formData.envVarId}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, envVarId: e.target.value }))
          }
        />
        <InputGroup
          label="제목"
          type="text"
          placeholder="제목을 입력하세요"
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
        />
        <Textarea
          placeholder="내용을 입력하세요"
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, content: e.target.value }))
          }
        />
        <Button text="등록하기" onClick={onSubmitHandler} variant="primary" />
      </div>
    </>
  );
};
export default ManagerFAQForm;
