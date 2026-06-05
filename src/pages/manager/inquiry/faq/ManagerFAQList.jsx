import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Button from "@common/button/Button";
import Select from "@common/Select/Select";
import Table from "@common/table/Table";
import Modal from "@common/Modal/Modal";
import InputGroup from "@common/inputGroup/InputGroup";
import Pagination from "@common/Pagination/Pagination";
import {
  fetchFaqs,
  fetchCategories,
  toggleFaqDisclosure,
  deleteFaq,
  addCategory,
  deleteCategory,
  setSelectedCategory,
  setCurrentPage,
} from "@slices/faqSlice";
import styles from "./ManagerFaq.module.css";

const ITEM_PER_PAGE = 10;

const ManagerFaqList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    faqList,
    categoryOptions,
    selectedCategory,
    currentPage,
    loading,
    error,
  } = useSelector((state) => state.faq);

  // 로컬 상태 (모달 UI만)
  const [faqModalState, setFaqModalState] = useState({
    selectedFaq: null,
    mode: null,
  });
  const [newCategory, setNewCategory] = useState({
    envVarId: "",
    envVarName: "",
  });
  const [deleteCategoryState, setDeleteCategoryState] = useState({
    list: [],
    selectedId: null,
  });

  const dialogRef = useRef();
  const addCategoryDialogRef = useRef();
  const deleteCategoryDialogRef = useRef();

  useEffect(() => {
    dispatch(fetchFaqs());
  }, [dispatch]);

  const filteredFaqList = useMemo(() => {
    const filtered =
      selectedCategory === ""
        ? faqList
        : faqList.filter(
            (row) => String(row.envVO?.envVarId) === selectedCategory,
          );
    return filtered.map((item, index) => ({ ...item, rnum: index + 1 }));
  }, [faqList, selectedCategory]);

  const paginatedFaqList = useMemo(() => {
    const start = (currentPage - 1) * ITEM_PER_PAGE;
    return filteredFaqList.slice(start, start + ITEM_PER_PAGE);
  }, [filteredFaqList, currentPage]);

  const onCategoryChangeHandler = (e) => {
    dispatch(setSelectedCategory(e.target.value));
  };

  const gotoWriteHandler = () => navigate("/manager/faq/write");
  const gotoModifyFormHandler = (id) => navigate(`/manager/faq/Modify/${id}`);

  // FAQ 모달
  const onQuestionClickHandler = (item) => {
    setFaqModalState({ selectedFaq: item, mode: "disclosure" });
    dialogRef.current.showModal();
  };
  const onDeleteClickHandler = (item) => {
    setFaqModalState({ selectedFaq: item, mode: "delete" });
    dialogRef.current.showModal();
  };
  const onFaqModalCloseHandler = () => {
    dialogRef.current.close();
    setFaqModalState({ selectedFaq: null, mode: null });
  };
  const onFaqModalConfirmHandler = async () => {
    if (faqModalState.mode === "delete") {
      await dispatch(deleteFaq(faqModalState.selectedFaq.faqId));
    } else {
      await dispatch(toggleFaqDisclosure(faqModalState.selectedFaq.faqId));
    }
    onFaqModalCloseHandler();
  };

  // 카테고리 추가 모달
  const onAddCategoryClickHandler = () => {
    addCategoryDialogRef.current.showModal();
  };
  const onAddCategoryCloseHandler = () => {
    setNewCategory({ envVarId: "", envVarName: "" });
    addCategoryDialogRef.current.close();
  };
  const onAddCategoryConfirmHandler = async () => {
    const result = await dispatch(addCategory(newCategory));
    if (result.meta.requestStatus === "fulfilled") {
      alert("분야가 추가되었습니다.");
      onAddCategoryCloseHandler();
    } else {
      alert("추가에 실패했습니다.");
    }
  };

  // 카테고리 삭제 모달
  const onDeleteCategoryClickHandler = async () => {
    const result = await dispatch(fetchCategories());
    if (result.meta.requestStatus === "fulfilled") {
      setDeleteCategoryState((prev) => ({
        ...prev,
        list: result.payload,
      }));
    }
    deleteCategoryDialogRef.current.showModal();
  };
  const onDeleteCategoryCloseHandler = () => {
    setDeleteCategoryState({ list: [], selectedId: null });
    deleteCategoryDialogRef.current.close();
  };
  const onDeleteCategoryConfirmHandler = async () => {
    if (!deleteCategoryState.selectedId)
      return alert("삭제할 분야를 선택해주세요.");
    if (categoryOptions.length <= 1)
      return alert("문의 분야는 최소 1개 이상 존재해야 합니다.");

    const isUsed = faqList.some(
      (faq) => String(faq.envVO?.envVarId) === deleteCategoryState.selectedId,
    );
    if (isUsed)
      return alert(
        "해당 분야를 사용 중인 FAQ가 존재합니다. 먼저 FAQ를 수정하거나 삭제해주세요.",
      );

    const result = await dispatch(
      deleteCategory(deleteCategoryState.selectedId),
    );
    if (result.meta.requestStatus === "fulfilled") {
      alert("분야가 삭제되었습니다.");
      onDeleteCategoryCloseHandler();
    } else {
      alert("삭제에 실패했습니다.");
    }
  };

  const columns = [
    { header: "번호", key: "id", render: (row) => row.rnum },
    { header: "분야", key: "category", render: (row) => row.envVO?.envVarName },
    { header: "질문", key: "question", render: (row) => row.title },
    {
      header: "공개 여부",
      key: "isPublic",
      render: (row) => (
        <span
          className={styles.disclosureText}
          onClick={() => onQuestionClickHandler(row)}
        >
          {row.disclosure ?? "비공개"}
        </span>
      ),
    },
    {
      header: "수정",
      key: "fix",
      render: (item) => (
        <Button
          text="수정하기"
          onClick={() => gotoModifyFormHandler(item.faqId)}
        />
      ),
    },
    {
      header: "삭제",
      key: "delete",
      render: (item) => (
        <Button text="삭제" onClick={() => onDeleteClickHandler(item)} />
      ),
    },
  ];

  if (loading) return <p>불러오는 중...</p>;
  if (error) return <p className={styles.errorMessage}>{error}</p>;

  return (
    <div className={styles.listContainer}>
      <div className={styles.mainContent}>
        <div className={styles.filterSection}>
          <Select
            options={[
              { value: "", name: "전체" },
              ...categoryOptions.map((cat) => ({
                value: String(cat.envVarId),
                name: cat.envVarName,
              })),
            ]}
            value={selectedCategory}
            onChange={onCategoryChangeHandler}
          />
        </div>
        <Table columns={columns} data={paginatedFaqList} />
        <Pagination
          totalItems={filteredFaqList.length}
          itemPerPage={ITEM_PER_PAGE}
          currentPage={currentPage}
          onPageChange={(page) => dispatch(setCurrentPage(page))}
        />
        <div className={styles.actionButtonGroup}>
          <Button
            text="등록하기"
            onClick={gotoWriteHandler}
            variant="primary"
          />
          <Button
            text="문의 분야 추가하기"
            variant="primary"
            onClick={onAddCategoryClickHandler}
          />
          <Button
            text="문의 분야 삭제하기"
            variant="primary"
            onClick={onDeleteCategoryClickHandler}
          />
        </div>
      </div>

      {/* FAQ 공개여부 / 삭제 모달 */}
      <Modal
        dialogRef={dialogRef}
        title={faqModalState.mode === "delete" ? "FAQ 삭제" : "공개 여부 변경"}
        onConfirm={onFaqModalConfirmHandler}
        onClose={onFaqModalCloseHandler}
      >
        <div>{faqModalState.selectedFaq?.title}</div>
        {faqModalState.mode === "delete" ? (
          <p>해당 FAQ를 삭제하시겠습니까?</p>
        ) : (
          <p>
            해당 FAQ를{" "}
            {faqModalState.selectedFaq?.disclosure === "공개"
              ? "비공개"
              : "공개"}
            로 변경하시겠습니까?
          </p>
        )}
      </Modal>

      {/* 분야 추가 모달 */}
      <Modal
        dialogRef={addCategoryDialogRef}
        title="문의 분야 추가"
        onConfirm={onAddCategoryConfirmHandler}
        onClose={onAddCategoryCloseHandler}
      >
        <p>추가할 분야명을 입력하세요.</p>
        <InputGroup
          type="number"
          placeholder="환경변수 아이디를 입력해주세요."
          value={newCategory.envVarId}
          onChange={(e) =>
            setNewCategory((prev) => ({ ...prev, envVarId: e.target.value }))
          }
        />
        <InputGroup
          type="text"
          placeholder="문의 분야의 이름을 입력해주세요."
          value={newCategory.envVarName}
          onChange={(e) =>
            setNewCategory((prev) => ({ ...prev, envVarName: e.target.value }))
          }
        />
      </Modal>

      {/* 분야 삭제 모달 */}
      <Modal
        dialogRef={deleteCategoryDialogRef}
        title="문의 분야 삭제"
        onConfirm={onDeleteCategoryConfirmHandler}
        onClose={onDeleteCategoryCloseHandler}
      >
        <p>삭제할 분야를 선택하세요.!</p>
        <Select
          options={deleteCategoryState.list.map((cat) => ({
            value: cat.envVarId,
            name: cat.envVarName,
          }))}
          value={deleteCategoryState.selectedId ?? ""}
          onChange={(e) =>
            setDeleteCategoryState((prev) => ({
              ...prev,
              selectedId: e.target.value,
            }))
          }
        />
      </Modal>
    </div>
  );
};

export default ManagerFaqList;
