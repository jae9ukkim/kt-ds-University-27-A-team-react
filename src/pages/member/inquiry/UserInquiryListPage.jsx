import { useEffect, useRef, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "./MemberInquiry.module.css";

import {
  setCurrentPage,
  fetchMyInquiries,
  deleteInquiryThunk,
} from "@slices/inquirySlice";

import Table from "@common/table/Table";
import Modal from "@common/Modal/Modal";
import Pagination from "@common/Pagination/Pagination";

const UserInquiryListPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { inquiries, currentPage, itemPerPage, loading, error } = useSelector(
    (state) => state.inquiry,
  );

  const [selectedId, setSelectedId] = useState(null);
  const modalRef = useRef();

  // 문의 내역 전체 조회
  useEffect(() => {
    dispatch(fetchMyInquiries());
  }, [dispatch]);

  const paginatedInquiries = useMemo(() => {
    const start = (currentPage - 1) * itemPerPage;
    return inquiries.slice(start, start + itemPerPage);
  }, [inquiries, currentPage, itemPerPage]);

  const gotoDetailHandler = (questionBoardId) => {
    navigate(`/user/inquiry/${questionBoardId}`);
  };

  const openDeleteModalHandler = (e, questionBoardId) => {
    e.stopPropagation();
    setSelectedId(questionBoardId);
    modalRef.current.showModal();
  };

  // 문의 삭제
  const deleteInquiryHandler = () => {
    dispatch(deleteInquiryThunk(selectedId));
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
          className={styles.pointer}
          onClick={() => gotoDetailHandler(item.questionBoardId)}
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
        itemPerPage={itemPerPage}
        currentPage={currentPage}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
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
