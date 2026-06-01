import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import InputGroup from "../../../components/common/inputGroup/InputGroup";
import Textarea from "../../../components/common/textarea/Textarea";
import Button from "../../../components/common/button/Button";

const UserInquiryFixPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { inquiry } = location.state;

  const [title, setTitle] = useState(inquiry.title);
  const [content, setContent] = useState(inquiry.content);
  const [attachFiles, setAttachFiles] = useState([]);
  const [deleteFileNum, setDeleteFileNum] = useState([]);
  const [existingFiles, setExistingFiles] = useState(inquiry.files ?? []);

  const deleteExistingFileHandler = (fileNum) => {
    setDeleteFileNum((prev) => [...prev, fileNum]);
    setExistingFiles((prev) => prev.filter((file) => file.fileNum !== fileNum));
  };

  const updateInquiry = async () => {
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);
      formData.append("filesGroupId", inquiry.filesGroupId ?? "");

      attachFiles.forEach((file) => {
        formData.append("attachFile", file);
      });

      deleteFileNum.forEach((num) => {
        formData.append("deleteFileNum", num);
      });

      const result = await fetch(
        `http://localhost:8080/api/inquiryfixPage/${questionBoardId}`,
        {
          method: "PUT",
          body: formData,
        },
      );

      if (!result.ok) throw new Error(`HTTP error! status: ${result.status}`);

      const data = await result.json();

      if (data.result) {
        alert("수정이 완료되었습니다.");
        navigate(`/user/inquiry/${questionBoardId}`);
      } else {
        alert("수정에 실패했습니다.");
      }
    } catch (err) {
      console.error(err);
      alert("오류가 발생했습니다.");
    }
  };

  return (
    <div>
      <div>
        <h2>문의 수정</h2>
        <div>
          <InputGroup
            label="제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          내용
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div>
          첨부파일:
          {existingFiles.length > 0 && (
            <div>
              {existingFiles.map((file) => (
                <div key={file.fileNum}>
                  <span>{file.displayName}</span>
                  <button
                    onClick={() => deleteExistingFileHandler(file.fileNum)}
                  >
                    삭제
                  </button>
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
      </div>
      <Button text="수정완료" onClick={updateInquiry} />
      <Button
        text="취소"
        onClick={() => navigate(`/user/inquiry/${questionBoardId}`)}
      />
    </div>
  );
};

export default UserInquiryFixPage;
