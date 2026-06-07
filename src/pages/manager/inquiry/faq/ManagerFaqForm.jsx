import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Select from "@common/Select/Select";
import InputGroup from "@common/inputGroup/InputGroup";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import { fetchCategories, createFaqThunk } from "@slices/faqSlice";

const ManagerFaqForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { categoryOptions } = useSelector((state) => state.faq);

  const [formData, setFormData] = useState({
    envVarId: "",
    title: "",
    content: "",
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const onSubmitHandler = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
      navigate("/login");
      return;
    }

    // ← 분야 선택 검증
    if (!formData.envVarId) {
      alert("분야를 선택해주세요.");
      return;
    }

    const body = new FormData();
    body.append("envVarId", formData.envVarId);
    body.append("title", formData.title);
    body.append("content", formData.content);

    const result = await dispatch(createFaqThunk(body));
    if (result.meta.requestStatus === "fulfilled") {
      alert("자주 받는 질문 등록에 성공했습니다.");
      navigate("/manager/faq/list");
    } else {
      alert("등록에 실패했습니다.");
    }
  };

  return (
    <>
      <div>
        <Select
          options={[
            { value: "", name: "분야를 선택해주세요" },
            ...categoryOptions.map((cat) => ({
              value: cat.envVarId,
              name: cat.envVarName,
            })),
          ]}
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

export default ManagerFaqForm;
