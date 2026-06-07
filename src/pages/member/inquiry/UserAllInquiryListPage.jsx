import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchAllInquiries } from "@slices/inquirySlice";

import Table from "@common/table/Table";
import Pagination from "@common/Pagination/Pagination";
import styles from "./MemberInquiry.module.css";

const UserAllInquiryListPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { allInquiries, allTotalCount, itemPerPage, loading, error } =
    useSelector((state) => state.inquiry);

  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchAllInquiries(currentPage));
  }, [dispatch, currentPage]);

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
          className={styles.pointer}
          onClick={() => gotoDetailHandler(item.questionBoardId)}
        >
          {item.title}
        </div>
      ),
    },
    { header: "작성자", key: "author", render: (item) => item.memberVO?.name },
    { header: "작성일", key: "createdAt", render: (item) => item.regDt },
    { header: "상태", key: "status" },
    // ← 공개 여부 컬럼 제거
  ];

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <Table columns={columns} data={allInquiries} />

      <Pagination
        totalItems={allTotalCount}
        itemPerPage={itemPerPage}
        currentPage={currentPage}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </>
  );
};

export default UserAllInquiryListPage;
