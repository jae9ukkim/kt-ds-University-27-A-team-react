import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Table from "@common/table/Table";
import Textarea from "@common/textarea/Textarea";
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

const value = {
  fontSize: "15px",
  color: "#1a1a1a",
  lineHeight: "1.6",
};

const ManagerInquiryDetailPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [reQuestions, setReQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answerContent, setAnswerContent] = useState("");

  const token = localStorage.getItem("accessToken");

  const getWaitDay = (regDt) => {
    const today = new Date();
    const writeDate = new Date(regDt);
    return Math.floor((today - writeDate) / (1000 * 60 * 60 * 24));
  };

  useEffect(() => {
    const fetchInquiries = async () => {
      if (!token) {
        alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
        navigate("/login");
        return;
      }
      try {
        const response = await fetch(
          `http://localhost:8080/api/findInquiry/${questionBoardId}`,
          { headers: { Authorization: token } },
        );
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log("백엔드에서 넘어온 전체 데이터:", data);
        setInquiries(data.result?.result ?? []);
      } catch (err) {
        console.error("문의 목록 조회 실패:", err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    const fetchReQuestions = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/requestion/${questionBoardId}`,
          { headers: { Authorization: token } },
        );
        if (!response.ok) return;
        const data = await response.json();
        setReQuestions(data ?? []);
      } catch (err) {
        console.error("재질문 조회 실패:", err);
      }
    };

    fetchInquiries();
    fetchReQuestions();
  }, [questionBoardId]);

  const columns = [
    {
      header: "등록자",
      key: "registrant",
      render: (row) => row.memberVO?.name,
    },
    {
      header: "회사명",
      key: "company",
      render: (row) => row.memberVO?.company,
    },
    {
      header: "등록일",
      key: "registeredAt",
      render: (row) => row.memberInquiryBoardVO?.regDt,
    },
    {
      header: "수정일",
      key: "updatedAt",
      render: (row) => row.memberInquiryBoardVO?.mdfyDt,
    },
    {
      header: "답변 대기일",
      key: "answerDueDay",
      render: (row) => `${getWaitDay(row.memberInquiryBoardVO?.regDt)}일`,
    },
    {
      header: "답변 등록자",
      key: "answerRegistrant",
      render: (row) => row.managerVO?.name,
    },
    {
      header: "답변 등록일",
      key: "answerRegisteredAt",
      render: (row) => row.answerVO?.answerRegistrationDate,
    },
    { header: "답변 횟수", key: "answerCount" },
  ];

  const onAnswerHandler = async () => {
    if (!answerContent || answerContent.trim() === "") {
      alert("답변을 입력해주세요.");
      return;
    }

    if (!token) {
      alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
      navigate("/login");
      return;
    }

    try {
      const formData = new URLSearchParams();
      formData.append("answerContent", answerContent);
      const response = await fetch(
        `http://localhost:8080/api/inquiryAnswerWrite/${questionBoardId}`,
        {
          method: "POST",
          headers: {
            Authorization: token,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formData.toString(),
        },
      );
      const data = await response.json();
      if (data.result) {
        alert("답변완료");
        setAnswerContent("");
        navigate("/manager/inquiry/listpage");
      } else {
        alert(data.message || "답변 등록 실패");
      }
    } catch (err) {
      console.error("등록 실패: ", err);
    }
  };

  if (loading) return <div>로딩중 ...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div style={{ padding: "32px 20px" }}>
      {/* 제목 및 상태 */}
      <h2
        style={{
          fontSize: "20px",
          fontWeight: "700",
          color: "#111",
          marginBottom: "8px",
          paddingBottom: "14px",
          borderBottom: "2px solid #e2e6ea",
        }}
      >
        {inquiries[0]?.memberVO?.name}님의 문의 제목
      </h2>
      <p style={{ marginBottom: "20px" }}>
        상태: <strong>{inquiries[0]?.memberInquiryBoardVO?.status}</strong>
      </p>

      {/* 테이블 */}
      <Table columns={columns} data={inquiries} />

      {/* 문의 내용 */}
      <div style={{ ...box, marginTop: "20px" }}>
        <div style={label}>문의 내용</div>
        <div style={value}>{inquiries[0]?.memberInquiryBoardVO?.content}</div>
      </div>

      {/* 답변 내용 */}
      <div
        style={{ ...box, borderLeft: "3px solid #3b82f6", marginLeft: "1rem" }}
      >
        <div style={label}>답변 내용</div>
        <div
          style={{
            ...value,
            color: inquiries[0]?.answerVO?.answerContent ? "#1a1a1a" : "#aaa",
          }}
        >
          {inquiries[0]?.answerVO?.answerContent ?? "아직 답변이 없습니다."}
        </div>
      </div>

      {/* 재질문 목록 */}
      {reQuestions.length > 0 && (
        <div style={{ marginBottom: "24px" }}>
          {reQuestions.map((re) => (
            <div key={re.requestionId}>
              {/* 재문의 내용 */}
              <div style={box}>
                <div style={{ ...label, color: "#3b82f6" }}>재문의 내용</div>
                <div style={value}>{re.content}</div>
                <div
                  style={{ fontSize: "12px", color: "#aaa", marginTop: "6px" }}
                >
                  {re.regDt}
                </div>
              </div>

              {/* 재문의 답변 - map 안에 있어야 함! */}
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
      {/* 답변 입력 */}
      <div
        style={{
          marginTop: "24px",
          borderTop: "2px solid #e2e6ea",
          paddingTop: "20px",
        }}
      >
        <Textarea
          placeholder="답변을 등록해주세요!!!!!"
          value={answerContent}
          onChange={(e) => setAnswerContent(e.target.value)}
        />
        <Button text="답변하기" onClick={onAnswerHandler} />
      </div>
    </div>
  );
};

export default ManagerInquiryDetailPage;
