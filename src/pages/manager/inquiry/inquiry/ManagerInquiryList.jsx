import { useState, useEffect, useRef } from "react";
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

  const { managerInquiries, managerTotalCount, managerCurrentPage, error } =
    useSelector((state) => state.inquiry);
  const { categoryOptions } = useSelector((state) => state.faq);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [titleKeyword, setTitleKeyword] = useState("");
  const [userKeyword, setUserKeyword] = useState("");

  const debounceTimer = useRef(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // 카테고리/상태 바뀌면 즉시 조회
  useEffect(() => {
    dispatch(
      fetchAllInquiriesForManager({
        pageNo: managerCurrentPage,
        status: selectedStatus,
        envVarId: selectedCategory,
        title: titleKeyword,
        memberName: userKeyword,
      }),
    );
  }, [dispatch, managerCurrentPage, selectedStatus, selectedCategory]);

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      dispatch(setManagerCurrentPage(1));
      dispatch(
        fetchAllInquiriesForManager({
          pageNo: 1,
          status: selectedStatus,
          envVarId: selectedCategory,
          title: titleKeyword,
          memberName: userKeyword,
        }),
      );
    }, 250);

    return () => clearTimeout(debounceTimer.current);
  }, [titleKeyword, userKeyword]);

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
  };
  const onUserKeywordChangeHandler = (e) => {
    setUserKeyword(e.target.value);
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

  // loading 제거 → 기존 데이터 유지하면서 백그라운드 갱신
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
      <Table columns={columns} data={managerInquiries} />
      <Pagination
        totalItems={managerTotalCount}
        itemPerPage={ITEM_PER_PAGE}
        currentPage={managerCurrentPage}
        onPageChange={(page) => dispatch(setManagerCurrentPage(page))}
      />
    </div>
  );
};

export default ManagerInquiryList;
