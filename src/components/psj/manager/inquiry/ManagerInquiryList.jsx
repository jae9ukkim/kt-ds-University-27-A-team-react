import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ManagerInquiryList.module.css";
import Table from "../../../common/table/Table";
import Select from "../../../common/Select/Select";
import InputGroup from "../../../common/inputGroup/InputGroup";

const ManagerInquiryList = () => {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [titleKeyword, setTitleKeyword] = useState("");
  const [userKeyword, setUserKeyword] = useState("");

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
  useEffect(() => {
    const fetchInquiries = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const response = await fetch(
          "http://localhost:8080/api/findAllInquiryViewPage",
          {
            headers: { Authorization: token },
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log("백엔드에서 넘어온 전체 데이터:", data);
        setInquiries(data.result?.result ?? []);
      } catch (err) {
        console.error("문의 목록 조회 실패:", err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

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
  }, [inquiries, selectedCategory, selectedStatus, titleKeyword, userKeyword]);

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

  if (loading) return <div>로딩중 ...</div>;
  if (error) return <div>{error}</div>;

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
