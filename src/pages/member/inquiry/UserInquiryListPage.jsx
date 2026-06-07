import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "./MemberInquiry.module.css";

import { fetchMyInquiries, deleteInquiryThunk } from "@slices/inquirySlice";

import Table from "@common/table/Table";
import Modal from "@common/Modal/Modal";
import Pagination from "@common/Pagination/Pagination";

const UserInquiryListPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { inquiries, myTotalCount, itemPerPage, loading, error } = useSelector(
    (state) => state.inquiry,
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);
  const modalRef = useRef();

  // 페이지 바뀔 때마다 백엔드에 pageNo 전달해서 재조회
  useEffect(() => {
    dispatch(fetchMyInquiries(currentPage));
  }, [dispatch, currentPage]);

  const gotoDetailHandler = (questionBoardId) => {
    navigate(`/user/inquiry/${questionBoardId}`);
  };

  const openDeleteModalHandler = (e, questionBoardId) => {
    e.stopPropagation();
    setSelectedId(questionBoardId);
    modalRef.current.showModal();
  };

  const deleteInquiryHandler = () => {
    dispatch(deleteInquiryThunk(selectedId)).then(() => {
      // 삭제 후 현재 페이지 재조회 (마지막 항목 삭제 시 이전 페이지로)
      const lastPage = Math.ceil((myTotalCount - 1) / itemPerPage);
      const nextPage = Math.min(currentPage, Math.max(1, lastPage));
      if (nextPage !== currentPage) {
        setCurrentPage(nextPage);
      } else {
        dispatch(fetchMyInquiries(currentPage));
      }
    });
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
      <Table columns={columns} data={inquiries} />

      <Pagination
        totalItems={myTotalCount}
        itemPerPage={itemPerPage}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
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
