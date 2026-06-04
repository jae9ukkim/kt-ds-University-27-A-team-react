import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Select from "@common/Select/Select";
import InputGroup from "@common/inputGroup/InputGroup";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import { createFaq, fetchFaqCategories } from "../../../../services/faqApi";

const ManagerFAQForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    envVarId: "",
    title: "",
    content: "",
  });

  const [categorySelectData, setCategorySelectData] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categories = await fetchFaqCategories();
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
    loadCategories();
  }, []);

  const onSubmitHandler = async () => {
    try {
      await createFaq(formData);
      alert("자주 받는 질문 등록에 성공했습니다.");
      navigate("/manager/faq/list");
    } catch (err) {
      console.error("등록 실패:", err);
      alert(err.message || "등록에 실패했습니다.");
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
