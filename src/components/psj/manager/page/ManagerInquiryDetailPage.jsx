import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Textarea from "../../../common/textarea/Textarea";
import Button from "../../../common/button/Button";
import Table from "../../../common/table/Table";

const ManagerInquiryDetailPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getWaitDay = (regDt) => {
    const today = new Date();
    const writeDate = new Date(regDt);
    return Math.floor((today - writeDate) / (1000 * 60 * 60 * 24));
  };
  useEffect(() => {
    const fetchInquiries = async () => {
      const token = localStorage.getItem("accessToken");

      if (!token) {
        alert("로그인이 필요한 서비스입니다. 다시 로그인해주세요.");
        navigate("/login");
        return;
      }
      try {
        const response = await fetch(
          `http://localhost:8080/api/findInquiry/${questionBoardId}`,
          {
            headers: { Authorization: token },
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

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
    fetchInquiries();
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

  const [answerContent, setAnswerContent] = useState("");

  const onAnswerHandler = async () => {
    const token = localStorage.getItem("accessToken");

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
    <>
      <div>
        <h2>{questionBoardId}번의 문의 제목</h2>
        <p>
          상태: <strong>{inquiries[0]?.memberInquiryBoardVO?.status}</strong>
        </p>

        <Table columns={columns} data={inquiries} />
        <p>문의 내용: {inquiries[0]?.memberInquiryBoardVO?.content}</p>
      </div>

      <div>
        <Textarea
          placeholder="답변을 등록해주세요!!"
          value={answerContent}
          onChange={(e) => setAnswerContent(e.target.value)}
        />
        <Button text="답변하기" onClick={onAnswerHandler} />
      </div>
    </>
  );
};

export default ManagerInquiryDetailPage;
