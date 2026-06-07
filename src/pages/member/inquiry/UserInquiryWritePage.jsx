import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInquiryCategories,
  createInquiryThunk,
} from "@slices/inquirySlice";
import Select from "@common/Select/Select";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";
import InputGroup from "@common/inputGroup/InputGroup";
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    dispatch(fetchInquiryCategories());
  }, [dispatch]);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...selected]);
    e.target.value = "";
  };

  const handleFileRemove = (indexToRemove) => {
    setFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const submitHandler = async () => {
    if (isSubmittingRef.current) return;

    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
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

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    const sendData = new FormData();
    sendData.append("envVarId", formData.envVarId);
    sendData.append("title", formData.title);
    sendData.append("content", formData.content);
    files.forEach((file) => sendData.append("attachFile", file));

    alert("문의가 등록되었습니다.");
    navigate("/user/inquiry/list");

    dispatch(createInquiryThunk(sendData)).finally(() => {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    });
  };

  return (
    <div className={styles.writeWrapper}>
      <div className={styles.writeSelect}>
        <Select
          options={categories}
          value={formData.envVarId}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, envVarId: e.target.value }))
          }
        />
      </div>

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

      <div className={styles.writeContent}>
        <Textarea
          placeholder="내용을 입력하세요"
          value={formData.content}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, content: e.target.value }))
          }
        />
      </div>

      <div className={styles.writeFileBox}>
        <div className={styles.writeFileTop}>
          <label className={styles.writeFileLabel}>
            파일 선택
            <input
              type="file"
              multiple
              onChange={handleFileChange}
              className={styles.writeFileInput}
            />
          </label>
          <span className={styles.writeFileHint}>
            {files.length === 0
              ? "선택된 파일 없음"
              : `${files.length}개 파일 선택됨`}
          </span>
        </div>

        {files.length > 0 && (
          <ul className={styles.writeFileList}>
            {files.map((file, index) => (
              <li key={index} className={styles.writeFileItem}>
                <span className={styles.writeFileName}>{file.name}</span>
                <span className={styles.writeFileSize}>
                  ({(file.size / 1024).toFixed(1)} KB)
                </span>
                <Button text="삭제" onClick={() => handleFileRemove(index)} />
              </li>
            ))}
          </ul>
        )}
      </div>

      <Button
        text={isSubmitting ? "등록 중..." : "등록하기"}
        onClick={submitHandler}
        disabled={isSubmitting}
      />
    </div>
  );
};

export default UserInquiryWritePage;
