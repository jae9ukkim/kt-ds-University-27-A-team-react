import { useEffect, useRef, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Table from "../../../components/common/table/Table";
import Modal from "../../../components/common/Modal/Modal";
import Pagination from "../../../components/common/Pagination/Pagination";

const ITEM_PER_PAGE = 10;

const UserInquiryListPage = () => {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const modalRef = useRef();

  useEffect(() => {
    const fetchInquiries = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const response = await fetch("http://localhost:8080/api/inquiryPage", {
          headers: { Authorization: token },
        });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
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

  const paginatedInquiries = useMemo(() => {
    const start = (currentPage - 1) * ITEM_PER_PAGE;
    return inquiries.slice(start, start + ITEM_PER_PAGE);
  }, [inquiries, currentPage]);

  const gotoDetailHandler = (questionBoardId) => {
    navigate(`/user/inquiry/${questionBoardId}`);
  };

  const openDeleteModalHandler = (e, questionBoardId) => {
    e.stopPropagation();
    setSelectedId(questionBoardId);
    modalRef.current.showModal();
  };

  const deleteInquiryHandler = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/inquiryDeletePage/${selectedId}`,
        { method: "DELETE" },
      );
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (data.result) {
        setInquiries((prev) =>
          prev.filter((item) => item.questionBoardId !== selectedId),
        );
      } else {
        alert("삭제에 실패했습니다.");
      }
    } catch (err) {
      console.error(err);
      alert("오류가 발생했습니다.");
    }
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
    {
      header: "",
      key: "delete",
      render: (item) =>
        !item.answerId ? (
          <button
            onClick={(e) => openDeleteModalHandler(e, item.questionBoardId)}
          >
            삭제
          </button>
        ) : null,
    },
  ];

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <Table columns={columns} data={paginatedInquiries} />
      <Pagination
        totalItems={inquiries.length}
        itemPerPage={ITEM_PER_PAGE}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      <Modal
        dialogRef={modalRef}
        title="문의 삭제"
        onConfirm={deleteInquiryHandler}
      >
        정말 삭제하시겠습니까?
      </Modal>
    </>
  );
};

export default UserInquiryListPage;
