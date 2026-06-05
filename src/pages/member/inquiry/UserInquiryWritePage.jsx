import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import {
  fetchInquiryCategories,
  createInquiryThunk,
} from "@slices/inquirySlice";

import InputGroup from "@common/inputGroup/InputGroup";
import Select from "@common/Select/Select";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import styles from "./MemberInquiry.module.css";

const UserInquiryWritePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categories } = useSelector((state) => state.inquiry);

  const [formData, setFormData] = useState({
    envVarId: "",
    title: "",
    content: "",
  });
  const [files, setFiles] = useState([]);

  useEffect(() => {
    dispatch(fetchInquiryCategories());
  }, [dispatch]);

  // 파일 추가
  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selected]);
    e.target.value = "";
  };

  const handleFileRemove = (indexToRemove) => {
    setFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const submitHandler = async () => {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.!!!!");
      navigate("/login");
      return;
    }

    if (formData.envVarId === "") {
      alert("문의 분야를 선택해주세요.");
      return;
    }

    if (!formData.title.trim()) {
      alert("제목을 입력해주세요.");
      return;
    }

    if (!formData.content.trim()) {
      alert("내용을 입력해주세요.");
      return;
    }

    const sendData = new FormData();
    sendData.append("envVarId", formData.envVarId);
    sendData.append("title", formData.title);
    sendData.append("content", formData.content);
    files.forEach((file) => sendData.append("attachFile", file));

    const resultAction = await dispatch(createInquiryThunk(sendData));

    if (createInquiryThunk.fulfilled.match(resultAction)) {
      const data = resultAction.payload;
      if (data.result) {
        alert("문의가 등록되었습니다.");
        navigate("/user/inquiry/list");
      } else {
        alert(data.message || "등록에 실패했습니다.");
      }
    }
  };

  return (
    <div className={styles.writeWrapper}>
      {/* 문의 분야 선택 */}
      <div className={styles.writeSelect}>
        <Select
          options={categories}
          value={formData.envVarId}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, envVarId: e.target.value }))
          }
        />
      </div>

      {/* 제목 입력 */}
      <div className={styles.writeTitle}>
        <InputGroup
          label="제목"
          placeholder="제목을 입력하세요"
          value={formData.title}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, title: e.target.value }))
          }
        />
      </div>

      {/* 내용 입력 */}
      <div className={styles.writeContent}>
        <Textarea
          placeholder="내용을 입력하세요"
          value={formData.content}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, content: e.target.value }))
          }
        />
      </div>

      {/* 첨부파일 구역 */}
      <div className={styles.writeFileSection}>
        <InputGroup type="file" multiple onChange={handleFileChange} />

        {files.length > 0 && (
          <ul className={styles.writeFileList}>
            {files.map((file, index) => (
              <li key={index} className={styles.writeFileItem}>
                <span className={styles.writeFileName}>{file.name}</span>
                <span className={styles.writeFileSize}>
                  (({(file.size / 1024).toFixed(1)} KB)
                </span>
                <Button
                  text="삭제하기"
                  onClick={() => handleFileRemove(index)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 최종 제출 버튼 */}
      <Button text="등록하기" onClick={submitHandler} />
    </div>
  );
};

export default UserInquiryWritePage;
