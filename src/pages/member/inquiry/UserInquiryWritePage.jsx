import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import InputGroup from "@common/inputGroup/InputGroup";
import Select from "@common/Select/Select";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import { getCategories, createInquiry } from "../../../services/memberApi";

const UserInquiryWritePage = () => {
  const [categorySelectData, setCategorySelectData] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        const categories = data.result?.result ?? [];
        setCategorySelectData(
          // 기본데이터 값을 입력해주세요 추가
          [
            { name: "문의 분야를 선택해주세요" },
            ...categories.map((cat) => ({
              value: cat.envVarId,
              name: cat.envVarName,
            })),
          ],
        );
        console.log("카테고리 조회 성공:", categories);
      } catch (err) {
        console.error("분야 목록 조회 실패:", err);
      }
    };
    fetchCategories();
  }, []);

  const [formData, setFormData] = useState({
    envVarId: "",
    title: "",
    content: "",
  });
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selected]);
    e.target.value = "";
  };

  const handleFileRemove = (indexToRemove) => {
    setFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const submitHandler = async () => {
    if (!formData.envVarId === "") {
      alert("문의 분야를 선택해주세요.");
      return;
    }

    const result = new FormData();
    result.append("envVarId", formData.envVarId);
    result.append("title", formData.title);
    result.append("content", formData.content);
    files.forEach((file) => result.append("attachFile", file));

    console.log(result);

    try {
      const data = await createInquiry(result);

      if (data.result) {
        alert("문의가 등록되었습니다.");
        navigate("/user/inquiry/list");
      } else {
        alert(data.message || "등록에 실패했습니다.");
      }
    } catch (err) {
      console.error("등록 실패:", err);
      alert("문의 등록 중 오류가 발생했습니다.");
    }
  };

  return (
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

      <div>
        <InputGroup type="file" multiple onChange={handleFileChange} />

        {files.length > 0 && (
          <ul>
            {files.map((file, index) => (
              <li key={index}>
                <span>{file.name}</span>
                <span>({(file.size / 1024).toFixed(1)} KB)</span>
                <Button
                  text="삭제하기"
                  onClick={() => handleFileRemove(index)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      <Button text="등록하기" onClick={submitHandler} />
    </div>
  );
};

export default UserInquiryWritePage;
