import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Select from "@common/Select/Select";
import InputGroup from "@common/inputGroup/InputGroup";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import {
  fetchFaqDetail,
  fetchCategories,
  updateFaqThunk,
} from "@slices/faqSlice";

const ManagerFaqModifyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentFaq, categoryOptions } = useSelector((state) => state.faq);

  const [formData, setFormData] = useState({
    category: "",
    title: "",
    answer: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      await Promise.all([
        dispatch(fetchCategories()),
        dispatch(fetchFaqDetail(id)),
      ]);
      setLoading(false);
    };
    init();
  }, [dispatch, id]);

  useEffect(() => {
    if (currentFaq) {
      setFormData({
        category: currentFaq.envVarId ?? "",
        title: currentFaq.title ?? "",
        answer: currentFaq.content ?? "",
      });
    }
  }, [currentFaq]);

  const onModifyHandler = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
      navigate("/login");
      return;
    }

    const body = new FormData();
    body.append("envVarId", formData.category);
    body.append("title", formData.title);
    body.append("content", formData.answer);

    const result = await dispatch(updateFaqThunk({ id, formData: body }));
    if (result.meta.requestStatus === "fulfilled") {
      alert("수정이 완료되었습니다.");
      navigate("/manager/faq/list");
    } else {
      alert("수정에 실패했습니다.");
    }
  };

  if (loading) return <p>불러오는 중...</p>;

  return (
    <div>
      <Select
        options={categoryOptions.map((cat) => ({
          value: cat.envVarId,
          name: cat.envVarName,
        }))}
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

export default ManagerFaqModifyForm;
