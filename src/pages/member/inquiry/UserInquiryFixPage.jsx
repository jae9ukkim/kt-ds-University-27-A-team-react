import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";

import { updateInquiryThunk } from "@slices/inquirySlice";

import InputGroup from "@common/inputGroup/InputGroup";
import Textarea from "@common/textarea/Textarea";
import Button from "@common/button/Button";

const UserInquiryFixPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const { inquiry } = location.state ?? { inquiry: {} };

  const [title, setTitle] = useState(inquiry.title ?? "");
  const [content, setContent] = useState(inquiry.content ?? "");
  const [attachFiles, setAttachFiles] = useState([]);
  const [deleteFileNum, setDeleteFileNum] = useState([]);
  const [existingFiles, setExistingFiles] = useState(inquiry.files ?? []);

  // 기존 서버 파일 삭제
  const deleteExistingFileHandler = (fileNum) => {
    setDeleteFileNum((prev) => [...prev, fileNum]);
    setExistingFiles((prev) => prev.filter((file) => file.fileNum !== fileNum));
  };

  // 수정 완료
  const updateInquiry = async () => {
    if (!title.trim()) {
      alert("제목을 입력해주세요.");
      return;
    }
    if (!content.trim()) {
      alert("내용을 입력해주세요.");
      return;
    }

    const token = localStorage.getItem("accessToken");
    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
      navigate("/login");
      return;
    }

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("filesGroupId", inquiry.filesGroupId ?? "");

    // 신규 추가 파일
    attachFiles.forEach((file) => {
      formData.append("attachFile", file);
    });

    // 삭제 대상 파일 번호
    deleteFileNum.forEach((num) => {
      formData.append("deleteFileNum", num);
    });

    const resultAction = await dispatch(
      updateInquiryThunk({ questionBoardId, formData }),
    );

    // 성공 여부 판별
    if (updateInquiryThunk.fulfilled.match(resultAction)) {
      const data = resultAction.payload;
      if (data.result) {
        alert("수정이 완료되었습니다.");
        navigate(`/user/inquiry/${questionBoardId}`);
      } else {
        alert(data.message || "수정에 실패했습니다.");
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>문의 수정</h2>

      <div style={{ marginBottom: "16px" }}>
        <InputGroup
          label="제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <span
          style={{
            fontSize: "14px",
            fontWeight: "600",
            display: "block",
            marginBottom: "6px",
          }}
        >
          내용
        </span>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "24px" }}>
        <span
          style={{
            fontSize: "14px",
            fontWeight: "600",
            display: "block",
            marginBottom: "6px",
          }}
        >
          첨부파일
        </span>

        {existingFiles.length > 0 && (
          <div style={{ marginBottom: "10px", paddingLeft: "10px" }}>
            {existingFiles.map((file) => (
              <div
                key={file.fileNum}
                style={{
                  marginBottom: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span style={{ fontSize: "14px" }}>{file.displayName}</span>
                <Button
                  text="삭제"
                  onClick={() => deleteExistingFileHandler(file.fileNum)}
                />
              </div>
            ))}
          </div>
        )}

        <input
          type="file"
          multiple
          onChange={(e) => setAttachFiles(Array.from(e.target.files))}
        />
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <Button text="수정완료" onClick={updateInquiry} />
        <Button
          text="취소"
          onClick={() => navigate(`/user/inquiry/${questionBoardId}`)}
        />
      </div>
    </div>
  );
};

export default UserInquiryFixPage;
