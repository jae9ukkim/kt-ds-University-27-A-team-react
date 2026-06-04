import { useEffect, useState, useMemo } from "react";
import styles from "./Dashboard.module.css";
import Table from "../../../../components/common/table/Table";
import Pagination from "../../../../components/common/Pagination/Pagination";

const ITEM_PER_PAGE = 10;

const ManagerDashboard = () => {
  const [inquiries, setInquiries] = useState([]);
  const [stats, setStats] = useState({
    totalInquiry: 0,
    unanswered: 0,
    faqCount: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1); // 추가

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const [inquiryRes, faqRes] = await Promise.all([
          fetch("http://localhost:8080/api/findAllInquiryViewPage", {
            headers: { Authorization: token },
          }),
          fetch("http://localhost:8080/api/findAllFaq"),
        ]);

        if (!inquiryRes.ok)
          throw new Error(`HTTP error! status: ${inquiryRes.status}`);
        if (!faqRes.ok) throw new Error(`HTTP error! status: ${faqRes.status}`);

        const inquiryData = await inquiryRes.json();
        const faqData = await faqRes.json();

        const allInquiries = inquiryData.result?.result ?? [];
        const unanswered = allInquiries.filter(
          (item) => item.memberInquiryBoardVO?.status !== "답변완료",
        );
        const faqList = faqData.result?.result ?? [];

        setInquiries(
          unanswered.map((item, index) => ({ ...item, rnum: index + 1 })),
        );
        setStats({
          totalInquiry: allInquiries.length,
          unanswered: unanswered.length,
          faqCount: faqList.length,
        });
      } catch (err) {
        console.error("데이터 조회 실패:", err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // 현재 페이지 슬라이싱
  const paginatedInquiries = useMemo(() => {
    const start = (currentPage - 1) * ITEM_PER_PAGE;
    return inquiries.slice(start, start + ITEM_PER_PAGE);
  }, [inquiries, currentPage]);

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
        <Table columns={columns} data={paginatedInquiries} /> {/* 교체 */}
        <Pagination
          totalItems={inquiries.length}
          itemPerPage={ITEM_PER_PAGE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default ManagerDashboard;
