import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchInquiryDetail,
  fetchReQuestions,
  createReInquiryThunk,
  clearCurrentInquiry,
} from "@slices/inquirySlice";

import Button from "@common/button/Button";

const box = {
  border: "1px solid #dde1e7",
  borderRadius: "8px",
  padding: "14px 18px",
  backgroundColor: "#f8f9fb",
  marginBottom: "10px",
};
const label = {
  fontSize: "12px",
  fontWeight: "600",
  color: "#888",
  marginBottom: "6px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};
const value = { fontSize: "15px", color: "#1a1a1a", lineHeight: "1.6" };

const UserInquiryContentPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Redux Store 상태 구독
  const { currentInquiry, reQuestions, loading, error } = useSelector(
    (state) => state.inquiry,
  );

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
    <div style={{ maxWidth: "auto", padding: "32px 20px" }}>
      <h2
        style={{
          fontSize: "20px",
          fontWeight: "700",
          color: "#111",
          marginBottom: "20px",
          paddingBottom: "14px",
          borderBottom: "2px solid #e2e6ea",
        }}
      >
        {currentInquiry.title}
      </h2>

      {/* 오리지널 문의 내용 */}
      <div style={box}>
        <div style={label}>문의 내용</div>
        <div style={value}>{currentInquiry.content}</div>
        <div style={label}>첨부파일</div>
        <div style={value}>
          {currentInquiry.files && currentInquiry.files.length > 0 ? (
            currentInquiry.files.map((file) => (
              <div key={file.fileNum} style={{ marginTop: "4px" }}>
                <a
                  href={`http://localhost:8080/api/files/download/${file.fileNum}`}
                  style={{
                    color: "#3b82f6",
                    textDecoration: "none",
                    fontSize: "14px",
                  }}
                >
                  {file.displayName}
                </a>
              </div>
            ))
          ) : (
            <span style={{ color: "#aaa", fontSize: "14px" }}>
              첨부파일 없음
            </span>
          )}
        </div>
      </div>

      {/* 답변 내용 */}
      <div
        style={{ ...box, borderLeft: "3px solid #3b82f6", marginLeft: "1rem" }}
      >
        <div style={label}>답변 내용</div>
        <div
          style={{
            ...value,
            color: currentInquiry.answerVO?.answerContent ? "#1a1a1a" : "#aaa",
          }}
        >
          {currentInquiry.answerVO?.answerContent ?? "아직 답변이 없습니다."}
        </div>
      </div>

      {/*재질문 목록*/}
      {reQuestions.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          {reQuestions.map((re) => (
            <div key={re.requestionId}>
              <div style={box}>
                <div style={{ ...label, color: "#3b82f6" }}>재문의 내용</div>
                <div style={value}>{re.content}</div>
                <div
                  style={{ fontSize: "12px", color: "#aaa", marginTop: "6px" }}
                >
                  {re.regDt}
                </div>
              </div>
              <div
                style={{
                  ...box,
                  borderLeft: "3px solid #3b82f6",
                  marginLeft: "1rem",
                }}
              >
                <div style={label}>재문의 답변</div>
                <div
                  style={{
                    ...value,
                    color: re.answerVO?.answerContent ? "#1a1a1a" : "#aaa",
                  }}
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
        <div style={{ display: "flex", gap: "10px" }}>
          {currentInquiry.answerId &&
          (reQuestions.length === 0 ||
            reQuestions[reQuestions.length - 1]?.answerVO?.answerContent) ? (
            <Button text="재문의 하기" onClick={() => setShowReInquiry(true)} />
          ) : !currentInquiry.answerId ? (
            <Button text="수정하기" onClick={gotoFixInquiryHandler} />
          ) : null}
        </div>
      )}

      {/* 재문의 폼  */}
      {showReInquiry && (
        <div
          style={{
            marginTop: "20px",
            borderTop: "2px solid #e2e6ea",
            paddingTop: "20px",
          }}
        >
          <h3
            style={{
              fontSize: "16px",
              fontWeight: "700",
              color: "#111",
              marginBottom: "12px",
            }}
          >
            재문의 작성
          </h3>
          <div style={{ ...box, backgroundColor: "#fff" }}>
            <div style={label}>문의 내용</div>
            <textarea
              value={reContent}
              onChange={(e) => setReContent(e.target.value)}
              rows={6}
              style={{
                width: "100%",
                padding: "8px 0",
                border: "none",
                fontSize: "15px",
                color: "#1a1a1a",
                lineHeight: "1.6",
                resize: "vertical",
                backgroundColor: "transparent",
                boxSizing: "border-box",
              }}
              placeholder="재문의 내용을 입력해주세요."
            />
          </div>
          <div style={{ ...box, marginBottom: "24px" }}>
            <div style={label}>첨부파일</div>
            <input
              type="file"
              multiple
              onChange={(e) => setReFiles(Array.from(e.target.files))}
              style={{ fontSize: "14px", color: "#1a1a1a" }}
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
