import Table from "../../../common/table/Table";
import styles from "./Dashboard.module.css";
const dummyStats = {
  totalInquiry: 142,
  unanswered: 23,
  faqCount: 58,
};

const Inquiries = [
  {
    id: 5,
    category: "보안/신고",
    title: "의심스러운 로그인 시도가 감지되었습니다",
    author: "김철수",
    createdAt: "2026-05-13",
    answered: false,
  },
  {
    id: 4,
    category: "데이터 요청",
    title: "지난 분기 서비스 이용 내역 통계 자료 요청",
    author: "이영희",
    createdAt: "2026-05-12",
    answered: false,
  },
  {
    id: 3,
    category: "개선 제안",
    title: "메인 화면 UI 컴포넌트 배치 최적화 제안",
    author: "박민준",
    createdAt: "2026-05-11",
    answered: false,
  },
  {
    id: 2,
    category: "서비스 이용/오류",
    title: "특정 브라우저에서 결제 페이지 무한 로딩 현상",
    author: "최지수",
    createdAt: "2026-05-10",
    answered: true,
  },
  {
    id: 1,
    category: "서비스 이용/오류",
    title: "모바일 앱 환경에서 폰트 깨짐 현상 제보",
    author: "홍길동",
    createdAt: "2026-05-09",
    answered: false,
  },
];

// <th>번호</th>
// <th>제목</th>
// <th>작성자</th>
// <th>작성일</th>
// <th>답변 상태</th>
const ManagerDashboard = () => {
  const columns = [
    { header: "번호", key: "id" },
    { header: "제목", key: "title" },
    { header: "작성자", key: "author" },
    { header: "작성일", key: "createdAt" },
    {
      header: "답변 상태",
      key: "answered",
      render: (item) =>
        item.answered ? (
          "완료"
        ) : (
          <span className={styles.unanswered}>미완료</span>
        ),
    },
  ];
  return (
    <div className={styles.dashboard}>
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>전체 문의 수</span>
          <span className={styles.state}>{dummyStats.totalInquiry}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>미답변 문의 수</span>
          <span className={`${styles.state} ${styles.unanswered}`}>
            {dummyStats.unanswered}
          </span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>FAQ 등록 수</span>
          <span className={styles.state}>{dummyStats.faqCount}</span>
        </div>
      </div>

      <div className={styles.tableSection}>
        <h3 className={styles.tableTitle}>최근 문의 목록</h3>
        <Table columns={columns} data={Inquiries} />
      </div>
    </div>
  );
};
export default ManagerDashboard;
