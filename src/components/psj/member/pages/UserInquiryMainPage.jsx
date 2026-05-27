import { useEffect, useState } from "react";
import Table from "../../../common/table/Table";

const UserInquiryMainPage = () => {
  const [faqList, setFaqList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const response = await fetch("http://localhost:8080/api/findAllFaq", {
          headers: { Authorization: token },
        });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log("받아온 데이터", data);
        const filtered = (data.result?.result ?? [])
          .filter((item) => item.disclosure !== "비공개")
          .map((item, index) => ({
            ...item,
            rnum: index + 1,
          }));
        setFaqList(filtered);
      } catch (err) {
        console.error("FAQ 목록 조회 실패:", err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  const columns = [
    { header: "번호", key: "id", render: (row) => row.rnum },
    {
      header: "문의 유형",
      key: "category",
      render: (row) => row.envVO?.envVarName,
    },
    { header: "질문", key: "question", render: (row) => row.title },
    { header: "답변", key: "answer", render: (row) => row.content },
  ];

  if (loading) return <p>불러오는 중...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      <Table columns={columns} data={faqList} />
    </>
  );
};

export default UserInquiryMainPage;
