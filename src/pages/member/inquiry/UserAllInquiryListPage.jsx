import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { setAllCurrentPage, fetchAllInquiries } from "@slices/inquirySlice";

import Table from "@common/table/Table";
import Pagination from "@common/Pagination/Pagination";
import styles from "./MemberInquiry.module.css";

const UserAllInquiryListPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { allInquiries, allCurrentPage, itemPerPage, loading, error } =
    useSelector((state) => state.inquiry);

  // 전체 문의 데이터 조회
  useEffect(() => {
    dispatch(fetchAllInquiries());
  }, [dispatch]);

  const paginatedInquiries = useMemo(() => {
    const start = (allCurrentPage - 1) * itemPerPage;
    return allInquiries.slice(start, start + itemPerPage);
  }, [allInquiries, allCurrentPage, itemPerPage]);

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
    { header: "공개 여부", key: "isSecret" },
  ];

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      <Table columns={columns} data={paginatedInquiries} />

      <Pagination
        totalItems={allInquiries.length}
        itemPerPage={itemPerPage}
        currentPage={allCurrentPage}
        onPageChange={(page) => dispatch(setAllCurrentPage(page))}
      />
    </>
  );
};

export default UserAllInquiryListPage;
