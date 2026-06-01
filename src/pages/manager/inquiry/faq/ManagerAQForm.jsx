import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "../../../../components/common/Select/Select";
import InputGroup from "../../../../components/common/inputGroup/InputGroup";
import Textarea from "../../../../components/common/textarea/Textarea";
import Button from "../../../../components/common/button/Button";

const ManagerFAQForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    envVarId: "",
    title: "",
    content: "",
  });

  const [categorySelectData, setCategorySelectData] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const response = await fetch(
          "http://localhost:8080/api/manager/prnt-env/200/chld-env",
          { headers: { Authorization: token } },
        );
        const data = await response.json();
        const categories = data.result?.result ?? [];
        setCategorySelectData(
          categories.map((cat) => ({
            value: cat.envVarId,
            name: cat.envVarName,
          })),
        );
      } catch (err) {
        console.error("분야 목록 조회 실패:", err);
      }
    };
    fetchCategories();
  }, []);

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
        alert("자주 받는 질문 등록에 성공했습니다.");
        navigate("/manager/faq/list");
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
