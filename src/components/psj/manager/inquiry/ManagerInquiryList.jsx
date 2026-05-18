import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ManagerInquiryList.module.css";
import Table from "../../../common/table/Table";
import Select from "../../../common/Select/Select";
import InputGroup from "../../../common/inputGroup/InputGroup";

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
  {
    id: 3,
    type: "설문",
    status: "답변대기",
    date: "2024-01-05",
    company: "C회사",
    user: "이영희",
    answerer: "-",
    title: "설문 문항 수정이 안됩니다",
  },
  {
    id: 4,
    type: "배포",
    status: "답변완료",
    date: "2024-01-07",
    company: "D회사",
    user: "박민준",
    answerer: "관리자2",
    title: "설문 링크 공유 오류",
  },
  {
    id: 5,
    type: "데이터",
    status: "답변대기",
    date: "2024-01-10",
    company: "E회사",
    user: "최수진",
    answerer: "-",
    title: "응답 결과 엑셀 다운로드가 안돼요",
  },
  {
    id: 6,
    type: "기타",
    status: "답변완료",
    date: "2024-01-12",
    company: "F회사",
    user: "정다은",
    answerer: "관리자1",
    title: "서비스 이용 요금 문의",
  },
  {
    id: 7,
    type: "계정",
    status: "답변대기",
    date: "2024-01-15",
    company: "G회사",
    user: "강태양",
    answerer: "-",
    title: "계정 이메일 변경 요청",
  },
];

const categoryOption = [
  { value: "", name: "전체 유형" },
  { value: "계정", name: "계정 및 인증" },
  { value: "설문", name: "설문 설계 및 기능" },
  { value: "배포", name: "배포 및 수집" },
  { value: "데이터", name: "데이터 및 분석" },
  { value: "기타", name: "기타" },
  { value: "서비스 이용/오류", name: "서비스 이용/오류" },
];

const responseOption = [
  { value: "", name: "전체 상태" },
  { value: "답변완료", name: "완료" },
  { value: "답변대기", name: "미완료" },
];

const getWaitDay = (date) => {
  const today = new Date();
  const writeDate = new Date(date);
  return Math.floor((today - writeDate) / (1000 * 60 * 60 * 24));
};

const ManagerInquiryList = () => {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [titleKeyword, setTitleKeyword] = useState("");
  const [userKeyword, setUserKeyword] = useState("");

  const filteredInquiries = useMemo(() => {
    return inquiries.filter((item) => {
      const matchCategory =
        selectedCategory === "" || item.type === selectedCategory;
      const matchStatus =
        selectedStatus === "" || item.status === selectedStatus;
      const matchTitle =
        titleKeyword === "" || item.title.includes(titleKeyword);
      const matchUser = userKeyword === "" || item.user.includes(userKeyword);
      return matchCategory && matchStatus && matchTitle && matchUser;
    });
  }, [selectedCategory, selectedStatus, titleKeyword, userKeyword]);

  const gotoDetailHandler = (id) => {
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
      <div style={{ display: "flex", gap: "5px" }}>
        <Select
          options={categoryOption}
          variant="primary"
          style={{ width: "20%" }}
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        />
        <Select
          options={responseOption}
          variant="primary"
          style={{ width: "20%" }}
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
        }}
      >
        <InputGroup
          label="제목"
          type="text"
          value={titleKeyword}
          onChange={(e) => setTitleKeyword(e.target.value)}
        />
        <InputGroup
          label="문의자"
          type="text"
          value={userKeyword}
          onChange={(e) => setUserKeyword(e.target.value)}
        />
      </div>
      <h2 className={styles.pageTitle}>문의 내역 관리</h2>
      <Table columns={columns} data={filteredInquiries} />
    </div>
  );
};
export default ManagerInquiryList;
