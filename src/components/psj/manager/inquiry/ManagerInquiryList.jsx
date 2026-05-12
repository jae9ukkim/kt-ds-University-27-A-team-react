import { useNavigate } from "react-router-dom";
import styles from "./ManagerInquiryList.module.css";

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

  return (
    <>
      <div className={styles.container}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>번호</th>
              <th>문의유형</th>
              <th>답변상태</th>
              <th>대기일</th>
              <th>회사</th>
              <th>문의자</th>
              <th>등록 일시</th>
              <th>답변자</th>
              <th>제목</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.map((item) => {
              const waitDays = getWaitDay(item.date);
              const isUrgent = waitDays > 5 && item.status === "답변대기";

              return (
                <tr key={item.id} className={isUrgent ? styles.urgent : ""}>
                  <td>{item.id}</td>
                  <td>{item.type}</td>
                  <td>
                    <span
                      className={`${styles.statusBadge} ${item.status === "답변대기" ? styles.waiting : styles.completed}`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td>{waitDays}일</td>
                  <td>{item.company}</td>
                  <td>{item.user}</td>
                  <td>{item.date}</td>
                  <td>{item.answerer}</td>
                  <td
                    className={styles.titleCell}
                    onClick={() => gotoDetailHandler(item.id)}
                    style={{ cursor: "pointer" }}
                  >
                    {item.title}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};
