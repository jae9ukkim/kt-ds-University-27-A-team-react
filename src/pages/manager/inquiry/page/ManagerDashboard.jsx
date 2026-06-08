import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./Dashboard.module.css";
import Table from "@common/table/Table";
import Pagination from "@common/Pagination/Pagination";
import {
  fetchAllInquiriesForManager,
  fetchFaqs,
  setManagerCurrentPage,
} from "@slices/inquirySlice";

const ITEM_PER_PAGE = 10;

const ManagerDashboard = () => {
  const dispatch = useDispatch();

  const {
    managerInquiries,
    faqs,
    managerCurrentPage: currentPage,
    loading,
    error,
  } = useSelector((state) => state.inquiry);

  useEffect(() => {
    dispatch(fetchAllInquiriesForManager());
    dispatch(fetchFaqs());
  }, [dispatch]);

  const stats = useMemo(() => {
    const totalInquiry = managerInquiries.length;
    const unanswered = managerInquiries.filter(
      (item) => item.memberInquiryBoardVO?.status !== "답변완료",
    ).length;

    return {
      totalInquiry,
      unanswered,
      faqCount: faqs.length,
    };
  }, [managerInquiries, faqs]);

  const unansweredInquiries = useMemo(() => {
    return managerInquiries
      .filter((item) => item.memberInquiryBoardVO?.status !== "답변완료")
      .map((item, index) => ({ ...item, rnum: index + 1 }));
  }, [managerInquiries]);

  const paginatedInquiries = useMemo(() => {
    const start = (currentPage - 1) * ITEM_PER_PAGE;
    return unansweredInquiries.slice(start, start + ITEM_PER_PAGE);
  }, [unansweredInquiries, currentPage]);

  const handlePageChange = (page) => {
    dispatch(setManagerCurrentPage(page));
  };

  const columns = [
    { header: "번호", key: "id", render: (row) => row.rnum },
    {
      header: "제목",
      key: "title",
      render: (item) => item.memberInquiryBoardVO?.title,
    },
    { header: "작성자", key: "author", render: (item) => item.memberVO?.name },
    {
      header: "작성일",
      key: "createdAt",
      render: (item) => item.memberInquiryBoardVO?.regDt,
    },
    {
      header: "답변 상태",
      key: "answered",
      render: (item) =>
        item.memberInquiryBoardVO?.status === "답변완료" ? (
          "완료"
        ) : (
          <span className={styles.unanswered}>미완료</span>
        ),
    },
  ];

  if (loading) return <div>로딩중 ...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className={styles.dashboard}>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>전체 문의 수</span>
          <span className={styles.state}>{stats.totalInquiry}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>미답변 문의 수</span>
          <span className={`${styles.state} ${styles.unanswered}`}>
            {stats.unanswered}
          </span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>FAQ 등록 수</span>
          <span className={styles.state}>{stats.faqCount}</span>
        </div>
      </div>

      <div className={styles.tableSection}>
        <h3 className={styles.tableTitle}>최근 문의 목록</h3>

        <Table columns={columns} data={paginatedInquiries} />

        <div className={styles.pagination}>
          <Pagination
            totalItems={unansweredInquiries.length}
            itemPerPage={ITEM_PER_PAGE}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;
