import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Table from "../../../components/common/table/Table";

const UserAllInquiryListPage = () => {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchInquiries = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const response = await fetch(
          "http://localhost:8080/api/inquiryViewPage",
          { headers: { Authorization: token } },
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("보낸 데이터", data);
        const filtered = (data.result?.result ?? []).filter(
          (item) => item.status !== "미응답",
        );
        setInquiries(filtered);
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
    { header: "작성자", key: "author", render: (item) => item.memberVO?.name },
    { header: "작성일", key: "createdAt", render: (item) => item.regDt },
    { header: "상태", key: "status" },
    {
      header: "공개 여부",
      key: "isSecret",
    },
  ];

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <Table columns={columns} data={inquiries} />
    </>
  );
};

export default UserAllInquiryListPage;
