import { useNavigate } from "react-router-dom";
import styles from "./ManagerInquiryList.module.css";
import Table from "../../../common/table/Table";

const inquiries = [
  {
    id: 1,
    type: "계정",
    status: "답변대기",
    date: "2024-01-01",
    company: "A회사",
    user: "홍길동",
    answerer: "-",
    title: "로그인이 안돼요",
  },
  {
    id: 2,
    type: "결제",
    status: "답변완료",
    date: "2024-01-02",
    company: "B회사",
    user: "김철수",
    answerer: "관리자1",
    title: "비밀번호 변경 문의",
  },
];

const getWaitDay = (date) => {
  const today = new Date();
  const writeDate = new Date(date);
  return Math.floor((today - writeDate) / (1000 * 60 * 60 * 24));
};

export const ManagerInquiryList = () => {
  const navigate = useNavigate();

  const gotoDetailHandler = (id) => {
    console.log("이동!", id);
    navigate(`/manager/inquiry/${id}`);
  };

  const columns = [
    { header: "번호", key: "id" },
    { header: "문의유형", key: "type" },
    {
      header: "답변상태",
      key: "status",
      render: (item) => (
        <span
          className={`${styles.statusBadge} ${
            item.status === "답변대기" ? styles.waiting : styles.completed
          }`}
        >
          {item.status}
        </span>
      ),
    },
    {
      header: "대기일",
      key: "waitDay",
      render: (item) => `${getWaitDay(item.date)}일`,
    },
    { header: "회사", key: "company" },
    { header: "문의자", key: "user" },
    { header: "등록 일시", key: "date" },
    { header: "답변자", key: "answerer" },
    {
      header: "제목",
      key: "title",
      render: (item) => (
        <div
          className={styles.titleCell}
          onClick={() => gotoDetailHandler(item.id)}
        >
          {item.title}
        </div>
      ),
    },
  ];

  return (
    <div>
      <h2 className={styles.pageTitle}>문의 내역 관리</h2>
      <Table columns={columns} data={inquiries} />
    </div>
  );
};
