import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "./MemberInquiry.module.css";
import {
  fetchInquiryDetail,
  fetchReQuestions,
  createReInquiryThunk,
  clearCurrentInquiry,
} from "@slices/inquirySlice";

import Button from "@common/button/Button";

import InputGroup from "@common/inputGroup/InputGroup";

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
  console.log("myUuid:", myUuid);
  console.log("currentInquiry uuid:", currentInquiry?.uuid);

  const [showReInquiry, setShowReInquiry] = useState(false);
  const [reContent, setReContent] = useState("");
  const [reFiles, setReFiles] = useState([]);

  // 데이터 조회
  useEffect(() => {
    dispatch(fetchInquiryDetail(questionBoardId));
    dispatch(fetchReQuestions(questionBoardId));

    return () => {
      dispatch(clearCurrentInquiry());
    };
  }, [dispatch, questionBoardId]);

  // 수정 페이지 이동 핸들러
  const gotoFixInquiryHandler = () => {
    navigate(`/user/inquiry/fix/${questionBoardId}`, {
      state: { inquiry: currentInquiry },
    });
  };

  // 재문의 등록 제출 핸들러
  const submitReInquiryHandler = async () => {
    if (!reContent.trim()) {
      alert("내용을 입력해주세요.");
      return;
    }

    const formData = new FormData();
    formData.append("questionboardid", questionBoardId);
    formData.append("questionBoardId", questionBoardId);
    formData.append("content", reContent);
    reFiles.forEach((file) => formData.append("attachFIle", file));

    // Thunk 액션 디스패치 (인자로 ID 데이터 묶어서 전달)
    const resultAction = await dispatch(
      createReInquiryThunk({
        questionBoardId,
        answerId: currentInquiry.answerId,
        formData,
      }),
    );

    // 성공적으로 데이터가 등록 및 갱신 완료되었을 때만 양식 폼 닫기
    if (createReInquiryThunk.fulfilled.match(resultAction)) {
      alert("재문의가 등록되었습니다.");
      setShowReInquiry(false);
      setReContent("");
      setReFiles([]);
    }
  };

  // 로딩 및 데이터 검증 예외 처리 UI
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
                <a
                  href={`http://localhost:8080/api/files/download/${file.fileNum}`}
                  className={styles.file}
                >
                  {file.displayName}
                </a>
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

      {/*버튼*/}
      {!showReInquiry && (
        <div className={styles.contentButton}>
          {currentInquiry.answerId &&
          currentInquiry.uuid === myUuid && // 본인 글 확인
          (reQuestions.length === 0 ||
            reQuestions[reQuestions.length - 1]?.answerVO?.answerContent) ? (
            <Button text="재문의 하기" onClick={() => setShowReInquiry(true)} />
          ) : !currentInquiry.answerId && currentInquiry.uuid === myUuid ? (
            <Button text="수정하기" onClick={gotoFixInquiryHandler} />
          ) : null}
        </div>
      )}

      {/* 재문의 폼  */}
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
            <InputGroup
              type="file"
              multiple
              onChange={(e) => setReFiles(Array.from(e.target.files))}
            />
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
