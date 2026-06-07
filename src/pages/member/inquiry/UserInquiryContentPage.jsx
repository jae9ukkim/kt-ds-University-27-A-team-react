import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "./MemberInquiry.module.css";
import {
  fetchInquiryDetail,
  fetchReQuestions,
  createReInquiryThunk,
  clearCurrentInquiry,
} from "@slices/inquirySlice";
import { downloadFile } from "@api/inquiryfetch";
import Button from "@common/button/Button";

const UserInquiryContentPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentInquiry, reQuestions, loading, error } = useSelector(
    (state) => state.inquiry,
  );

  const token = localStorage.getItem("accessToken");
  const payload = token ? JSON.parse(atob(token.split(".")[1])) : null;
  const myUuid = payload?.identify ?? null;

  const [showReInquiry, setShowReInquiry] = useState(false);
  const [reContent, setReContent] = useState("");
  const [reFiles, setReFiles] = useState([]);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    dispatch(fetchInquiryDetail(questionBoardId));
    dispatch(fetchReQuestions(questionBoardId));
    return () => {
      dispatch(clearCurrentInquiry());
    };
  }, [dispatch, questionBoardId]);

  const gotoFixInquiryHandler = () => {
    navigate(`/user/inquiry/fix/${questionBoardId}`, {
      state: { inquiry: currentInquiry },
    });
  };

  const handleReFileChange = (e) => {
    const selected = Array.from(e.target.files);
    setReFiles((prev) => [...prev, ...selected]);
    e.target.value = "";
  };

  const handleReFileRemove = (indexToRemove) => {
    setReFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const submitReInquiryHandler = () => {
    if (isSubmittingRef.current) return;
    if (!reContent.trim()) {
      alert("내용을 입력해주세요.");
      return;
    }

    isSubmittingRef.current = true;

    const formData = new FormData();
    formData.append("questionboardid", questionBoardId);
    formData.append("questionBoardId", questionBoardId);
    formData.append("content", reContent);
    reFiles.forEach((file) => formData.append("attachFIle", file));

    alert("재문의가 등록되었습니다.");
    setShowReInquiry(false);
    setReContent("");
    setReFiles([]);

    dispatch(
      createReInquiryThunk({
        questionBoardId,
        answerId: currentInquiry.answerId,
        formData,
      }),
    ).finally(() => {
      isSubmittingRef.current = false;
    });
  };

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;
  if (!currentInquiry) return <div>문의 내용을 찾을 수 없습니다.</div>;

  return (
    <div className={styles.contentWrapper}>
      <h2 className={styles.contentH2}>{currentInquiry.title}</h2>

      <div className={styles.box}>
        <div className={styles.label}>문의 내용</div>
        <div className={styles.value}>{currentInquiry.content}</div>
        <div className={styles.label}>첨부파일</div>
        <div className={styles.value}>
          {currentInquiry.files && currentInquiry.files.length > 0 ? (
            currentInquiry.files.map((file) => (
              <div key={file.fileNum} className={styles.key}>
                <span
                  className={styles.file}
                  onClick={() =>
                    downloadFile(
                      file.filesGroupId,
                      file.fileNum,
                      file.displayName,
                    ).catch(() => alert("파일 다운로드에 실패했습니다."))
                  }
                >
                  {file.displayName}
                </span>
              </div>
            ))
          ) : (
            <span className={styles.files}>첨부파일 없음</span>
          )}
        </div>
      </div>

      <div className={styles.answerbox}>
        <div className={styles.value}>답변 내용</div>
        <div
          className={`${styles.inquiryAnswer} ${currentInquiry.answerVO?.answerContent ? styles.hasContent : ""}`}
        >
          {currentInquiry.answerVO?.answerContent ?? "아직 답변이 없습니다."}
        </div>
      </div>

      {reQuestions.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          {reQuestions.map((re) => (
            <div key={re.requestionId}>
              <div className={styles.box}>
                <div className={styles.reInquiry}>재문의 내용</div>
                <div className={styles.value}>{re.content}</div>
                <div className={styles.requestionContent}>{re.regDt}</div>
              </div>
              <div className={styles.box2}>
                <div className={styles.l}>재문의 답변</div>
                <div
                  className={`${styles.value} ${re.answerVO?.answerContent ? styles.hasContent : ""}`}
                >
                  {re.answerVO?.answerContent ?? "아직 답변이 없습니다."}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!showReInquiry && (
        <div className={styles.contentButton}>
          {currentInquiry.answerId &&
          currentInquiry.uuid === myUuid &&
          (reQuestions.length === 0 ||
            reQuestions[reQuestions.length - 1]?.answerVO?.answerContent) ? (
            <Button text="재문의 하기" onClick={() => setShowReInquiry(true)} />
          ) : !currentInquiry.answerId && currentInquiry.uuid === myUuid ? (
            <Button text="수정하기" onClick={gotoFixInquiryHandler} />
          ) : null}
        </div>
      )}

      {showReInquiry && (
        <div className={styles.requetionForm}>
          <h3 className={styles.requetionH3}>재문의 작성</h3>
          <div className={styles.box3}>
            <div className={styles.label}>문의 내용</div>
            <textarea
              value={reContent}
              onChange={(e) => setReContent(e.target.value)}
              rows={6}
              className={styles.requetionTextarea}
              placeholder="재문의 내용을 입력해주세요."
            />
          </div>

          <div className={styles.box4}>
            <div className={styles.label}>첨부파일</div>
            <div className={styles.writeFileBox}>
              <div className={styles.writeFileTop}>
                <label className={styles.writeFileLabel}>
                  📎 파일 선택
                  <input
                    type="file"
                    multiple
                    onChange={handleReFileChange}
                    className={styles.writeFileInput}
                  />
                </label>
                <span className={styles.writeFileHint}>
                  {reFiles.length === 0
                    ? "선택된 파일 없음"
                    : `${reFiles.length}개 파일 선택됨`}
                </span>
              </div>

              {reFiles.length > 0 && (
                <ul className={styles.writeFileList}>
                  {reFiles.map((file, index) => (
                    <li key={index} className={styles.writeFileItem}>
                      <span className={styles.writeFileName}>{file.name}</span>
                      <span className={styles.writeFileSize}>
                        ({(file.size / 1024).toFixed(1)} KB)
                      </span>
                      <Button
                        text="삭제"
                        onClick={() => handleReFileRemove(index)}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <Button text="등록하기" onClick={submitReInquiryHandler} />
            <Button
              text="취소"
              onClick={() => {
                setShowReInquiry(false);
                setReContent("");
                setReFiles([]);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default UserInquiryContentPage;
