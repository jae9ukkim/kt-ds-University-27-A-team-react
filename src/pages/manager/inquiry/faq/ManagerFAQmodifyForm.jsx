import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "@common/Select/Select";
import InputGroup from "@common/inputGroup/InputGroup";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import { fetchFaqById, updateFaq } from "../../../../services/faqApi";

const ManagerFAQModifyForm = () => {
  const [categorySelectData, setCategorySelectData] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/manager/prnt-env/200/chld-env",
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

  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category: "",
    title: "",
    answer: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaq = async () => {
      try {
        const faq = await fetchFaqById(id);

        setFormData({
          category: faq.envVarId ?? "",
          title: faq.title ?? "",
          answer: faq.content ?? "",
        });
      } catch (err) {
        console.error("FAQ 조회 실패:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFaq();
  }, [id]);

  const onModifyHandler = async () => {
    try {
      await updateFaq(id, {
        envVarId: formData.category,
        title: formData.title,
        content: formData.answer,
      });
      alert("수정이 완료되었습니다.");
      navigate("/manager/faq/list");
    } catch (err) {
      console.error("수정 실패:", err);
      alert(err.message || "수정에 실패했습니다.");
    }
  };

  if (loading) return <p>불러오는 중...</p>;

  return (
    <div>
      <Select
        options={categorySelectData}
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
      />
      <InputGroup
        label="제목"
        type="text"
        name="title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
      />
      <label>답변</label>
      <Textarea
        placeholder="내용을 입력하세요"
        value={formData.answer}
        onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
      />
      <Button text="수정하기" onClick={onModifyHandler} variant="primary" />
    </div>
  );
};

export default ManagerFAQModifyForm;
