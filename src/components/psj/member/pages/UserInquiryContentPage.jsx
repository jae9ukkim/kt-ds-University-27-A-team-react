import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../common/button/Button";
import { useEffect, useState } from "react";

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

const value = {
  fontSize: "15px",
  color: "#1a1a1a",
  lineHeight: "1.6",
};

const UserInquiryContentPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const [inquiry, setInquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const result = await fetch(
          `http://localhost:8080/api/inquiryViewPage/${questionBoardId}`,
        );
        if (!result.ok) {
          throw new Error(`HTTP error! status: ${result.status}`);
        }

        const data = await result.json();
        console.log("받아온 상세 데이터:", data);

        setInquiry(data ?? null);
      } catch (err) {
        console.error(err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [questionBoardId]);

  const gotoReInquiryHandler = () => {
    navigate("/user/inquiry/write");
  };
  const gotoFixInquiryHandler = () => {
    navigate(`/user/inquiry/fix/${questionBoardId}`, {
      state: { inquiry },
    });
  };

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;
  if (!inquiry) return <div>문의 내용을 찾을 수 없습니다.</div>;

  return (
    <div style={{ maxWidth: "auto", padding: "32px 20px" }}>
      {/* 제목 */}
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
        {inquiry.title}
      </h2>

      {/* 문의 내용 */}
      <div style={box}>
        <div style={label}>문의 내용</div>
        <div style={value}>{inquiry.content}</div>
      </div>

      {/* 답변 내용 */}
      <div style={box}>
        <div style={label}>답변 내용</div>
        <div
          style={{
            ...value,
            color: inquiry.answerVO?.answerContent ? "#1a1a1a" : "#aaa",
          }}
        >
          {inquiry.answerVO?.answerContent ?? "아직 답변이 없습니다."}
        </div>
      </div>

      {/* 첨부파일 */}
      <div style={{ ...box, marginBottom: "24px" }}>
        <div style={label}>첨부파일</div>
        <div style={value}>
          {inquiry.files && inquiry.files.length > 0 ? (
            inquiry.files.map((file) => (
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

      {/* 버튼 */}
      <div style={{ display: "flex", gap: "10px" }}>
        {inquiry.answerId ? (
          <Button text="재문의 하기" onClick={gotoReInquiryHandler} />
        ) : (
          <Button text="수정하기" onClick={gotoFixInquiryHandler} />
        )}
      </div>
    </div>
  );
};

export default UserInquiryContentPage;
