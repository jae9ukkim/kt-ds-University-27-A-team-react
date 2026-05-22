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
    { value: "201", name: "계정 및 인증" },
    { value: "202", name: "설문 설계 및 기능" },
    { value: "203", name: "배포 및 수집" },
    { value: "204", name: "데이터 및 분석" },
    { value: "299", name: "기타" },
  ];

  const responseOption = [
    { value: "", name: "전체 상태" },
    { value: "답변완료", name: "완료" },
    { value: "미응답", name: "미완료" },
  ];

  const getWaitDay = (regDt) => {
    const today = new Date();
    console.log("22222222", today);
    const writeDate = new Date(regDt);
    console.log("333333333", writeDate);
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
        console.log("첫번째 항목 envVO 확인:", data.result?.result?.[0]?.envVO);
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
    return inquiries.filter((row) => {
      const matchCategory =
        selectedCategory === "" ||
        String(row.envVO?.envVarId) === selectedCategory;

      const matchStatus =
        selectedStatus === "" ||
        row.memberInquiryBoardVO?.status === selectedStatus;

      const matchTitle =
        titleKeyword === "" ||
        row.memberInquiryBoardVO?.title?.includes(titleKeyword);

      const matchUser =
        userKeyword === "" || row.memberVO?.name?.includes(userKeyword);

      return matchCategory && matchStatus && matchTitle && matchUser;
    });
  }, [inquiries, selectedCategory, selectedStatus, titleKeyword, userKeyword]);

  const gotoDetailHandler = (id) => {
    navigate(`/manager/inquiry/${id}`);
  };

  const columns = [
    {
      header: "번호",
      key: "id",
      render: (row) => row.memberInquiryBoardVO.questionBoardId,
    },
    { header: "문의유형", key: "type", render: (row) => row.envVO?.envVarName },
    {
      header: "답변상태",
      key: "status",
      render: (row) => (
        <span
          className={`${styles.statusBadge} ${
            row.memberInquiryBoardVO?.status === "미응답"
              ? styles.waiting
              : styles.completed
          }`}
        >
          {row.memberInquiryBoardVO?.status}
        </span>
      ),
    },
    {
      header: "대기일",
      key: "waitDay",
      render: (row) => `${getWaitDay(row.memberInquiryBoardVO?.regDt)}일`,
    },
    {
      header: "회사",
      key: "company",
      render: (row) => row.memberVO?.company,
    },
    { header: "문의자", key: "user", render: (row) => row.memberVO?.name },
    {
      header: "등록 일시",
      key: "regDt",
      render: (row) => row.memberInquiryBoardVO?.regDt,
    },
    { header: "답변자", key: "answerer", render: (row) => row.managerVO?.name },
    {
      header: "제목",
      key: "title",
      render: (row) => (
        <div
          className={styles.titleCell}
          onClick={() =>
            gotoDetailHandler(row.memberInquiryBoardVO?.questionBoardId)
          }
        >
          {row.memberInquiryBoardVO?.title}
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
