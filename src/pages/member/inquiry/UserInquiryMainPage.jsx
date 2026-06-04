import { useEffect, useRef, useState } from "react";
import Table from "../../../components/common/table/Table";
import { InfoModal } from "../../../components/common/Modal/Modal";
import Pagination from "../../../components/common/Pagination/Pagination"; // 경로 맞게 수정

const ITEM_PER_PAGE = 10; // 페이지당 항목 수

const UserInquiryMainPage = () => {
  const [faqList, setFaqList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // 추가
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

  // 현재 페이지에 해당하는 데이터만 슬라이싱
  const paginatedList = faqList.slice(
    (currentPage - 1) * ITEM_PER_PAGE,
    currentPage * ITEM_PER_PAGE,
  );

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
      <Table columns={columns} data={paginatedList} />{" "}
      {/* faqList → paginatedList */}
      <Pagination
        totalItems={faqList.length}
        itemPerPage={ITEM_PER_PAGE}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      <InfoModal dialogRef={modalRef} title="답변">
        <p>{selectedFaq?.content}</p>
      </InfoModal>
    </>
  );
};

export default UserInquiryMainPage;
