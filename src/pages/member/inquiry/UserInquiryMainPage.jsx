import { useEffect, useRef, useState } from "react";
import Table from "../../../components/common/table/Table";
import { InfoModal } from "../../../components/common/Modal/Modal";

const UserInquiryMainPage = () => {
  const [faqList, setFaqList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const modalRef = useRef();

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
        const filtered = (data.result?.result ?? [])
          .filter((item) => item.disclosure !== "비공개")
          .map((item, index) => ({ ...item, rnum: index + 1 }));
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

  const openAnswerHandler = (row) => {
    setSelectedFaq(row);
    modalRef.current.showModal();
  };

  const columns = [
    { header: "번호", key: "id", render: (row) => row.rnum },
    {
      header: "문의 유형",
      key: "category",
      render: (row) => row.envVO?.envVarName,
    },
    {
      header: "질문",
      key: "question",
      render: (row) => (
        <div
          onClick={() => openAnswerHandler(row)}
          style={{ cursor: "pointer" }}
        >
          {row.title}
        </div>
      ),
    },
  ];

  if (loading) return <p>불러오는 중...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      <Table columns={columns} data={faqList} />
      <InfoModal dialogRef={modalRef} title="답변">
        <p>{selectedFaq?.content}</p>
      </InfoModal>
    </>
  );
};

export default UserInquiryMainPage;
