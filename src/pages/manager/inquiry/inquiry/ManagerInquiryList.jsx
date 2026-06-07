import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import styles from "./ManagerInquiryList.module.css";
import Select from "@common/Select/Select";
import InputGroup from "@common/inputGroup/InputGroup";
import Table from "@common/table/Table";
import Pagination from "@common/Pagination/Pagination";
import {
  fetchAllInquiriesForManager,
  setManagerCurrentPage,
} from "@slices/inquirySlice";
import { fetchCategories } from "@slices/faqSlice";

const ITEM_PER_PAGE = 10;

const ManagerInquiryList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { managerInquiries, managerCurrentPage, loading, error } = useSelector(
    (state) => state.inquiry,
  );
  const { categoryOptions } = useSelector((state) => state.faq);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [titleKeyword, setTitleKeyword] = useState("");
  const [userKeyword, setUserKeyword] = useState("");

  useEffect(() => {
    dispatch(fetchAllInquiriesForManager());
    dispatch(fetchCategories());
  }, [dispatch]);

  const filteredInquiries = useMemo(() => {
    return managerInquiries
      .filter((row) => {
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
      })
      .sort((a, b) => {
        const aStatus = a.memberInquiryBoardVO?.status;
        const bStatus = b.memberInquiryBoardVO?.status;

        if (aStatus === "미응답" && bStatus !== "미응답") return -1;
        if (aStatus !== "미응답" && bStatus === "미응답") return 1;

        const aDate = new Date(a.memberInquiryBoardVO?.regDt ?? 0);
        const bDate = new Date(b.memberInquiryBoardVO?.regDt ?? 0);
        return aDate - bDate;
      });
  }, [
    managerInquiries,
    selectedCategory,
    selectedStatus,
    titleKeyword,
    userKeyword,
  ]);

  const paginatedInquiries = useMemo(() => {
    const start = (managerCurrentPage - 1) * ITEM_PER_PAGE;
    return filteredInquiries.slice(start, start + ITEM_PER_PAGE);
  }, [filteredInquiries, managerCurrentPage]);

  const onCategoryChangeHandler = (e) => {
    setSelectedCategory(e.target.value);
    dispatch(setManagerCurrentPage(1));
  };
  const onStatusChangeHandler = (e) => {
    setSelectedStatus(e.target.value);
    dispatch(setManagerCurrentPage(1));
  };
  const onTitleKeywordChangeHandler = (e) => {
    setTitleKeyword(e.target.value);
    dispatch(setManagerCurrentPage(1));
  };
  const onUserKeywordChangeHandler = (e) => {
    setUserKeyword(e.target.value);
    dispatch(setManagerCurrentPage(1));
  };

  const responseOption = [
    { value: "", name: "전체 상태" },
    { value: "답변완료", name: "완료" },
    { value: "미응답", name: "미완료" },
  ];

  const getWaitDay = (regDt) => {
    const today = new Date();
    const writeDate = new Date(regDt);
    return Math.floor((today - writeDate) / (1000 * 60 * 60 * 24));
  };

  const gotoDetailHandler = (id) => navigate(`/manager/inquiry/${id}`);

  const columns = [
    { header: "번호", key: "id", render: (row) => row.rnum },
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
      render: (row) => {
        const regDtStr = row.memberInquiryBoardVO?.regDt;
        if (!regDtStr) return "-";
        const waitDay = getWaitDay(regDtStr);
        const isCompleted = row.memberInquiryBoardVO?.status === "답변완료";
        const isOver5DaysAndNotCompleted = !isCompleted && waitDay >= 5;
        return (
          <span
            style={{
              color: isOver5DaysAndNotCompleted ? "red" : "inherit",
              fontWeight: isOver5DaysAndNotCompleted ? "bold" : "normal",
            }}
          >
            {waitDay}일
          </span>
        );
      },
    },
    { header: "회사", key: "company", render: (row) => row.memberVO?.company },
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
          options={[
            { value: "", name: "전체 분야" },
            ...categoryOptions.map((cat) => ({
              value: String(cat.envVarId),
              name: cat.envVarName,
            })),
          ]}
          variant="primary"
          style={{ width: "20%" }}
          value={selectedCategory}
          onChange={onCategoryChangeHandler}
        />
        <Select
          options={responseOption}
          variant="primary"
          style={{ width: "20%" }}
          value={selectedStatus}
          onChange={onStatusChangeHandler}
        />
      </div>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}
      >
        <InputGroup
          label="제목"
          type="text"
          value={titleKeyword}
          onChange={onTitleKeywordChangeHandler}
        />
        <InputGroup
          label="문의자"
          type="text"
          value={userKeyword}
          onChange={onUserKeywordChangeHandler}
        />
      </div>
      <h2 className={styles.pageTitle}>문의 내역 관리</h2>
      <Table columns={columns} data={paginatedInquiries} />
      <Pagination
        totalItems={filteredInquiries.length}
        itemPerPage={ITEM_PER_PAGE}
        currentPage={managerCurrentPage}
        onPageChange={(page) => dispatch(setManagerCurrentPage(page))}
      />
    </div>
  );
};

export default ManagerInquiryList;
