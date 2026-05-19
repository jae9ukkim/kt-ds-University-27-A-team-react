import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";

const UserInquiryListPage = () => {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/inquiryViewPage",
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setInquiries(data.result?.result ?? []);
      } catch (err) {
        console.error("문의 목록 조회 실패:", err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchInquiries();
  }, []);

  const gotoDetailHandler = (questionBoardId) => {
    navigate(`/user/inquiry/${questionBoardId}`);
  };

  const columns = [
    { header: "문의 날짜", key: "regDt" },
    {
      header: "문의 유형",
      key: "envVarName",
      render: (item) => <span>{item.envVO?.envVarName}</span>,
    },
    {
      header: "제목",
      key: "title",
      render: (item) => (
        <div
          onClick={() => gotoDetailHandler(item.questionBoardId)}
          style={{ cursor: "pointer" }}
        >
          {item.title}
        </div>
      ),
    },
    { header: "답변상태", key: "status" },
  ];

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;

  return <Table columns={columns} data={inquiries} />;
};

export default UserInquiryListPage;
