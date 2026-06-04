import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useMemo } from "react";
import Button from "../../../../components/common/button/Button";
import Select from "../../../../components/common/Select/Select";
import Table from "../../../../components/common/table/Table";
import Modal from "../../../../components/common/Modal/Modal";
import InputGroup from "../../../../components/common/inputGroup/InputGroup";
import Pagination from "../../../../components/common/Pagination/Pagination"; // 추가

const ITEM_PER_PAGE = 10;

const ManagerFAQList = () => {
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [categoryOptions, setCategoryOptions] = useState([]);
  const [currentPage, setCurrentPage] = useState(1); // 추가
  const [faqState, setFaqState] = useState({
    list: [],
    loading: true,
    error: null,
  });

  const filteredFaqList = useMemo(() => {
    const filtered =
      selectedCategory === ""
        ? faqState.list
        : faqState.list.filter(
            (row) => String(row.envVO?.envVarId) === selectedCategory,
          );
    return filtered.map((item, index) => ({ ...item, rnum: index + 1 }));
  }, [faqState.list, selectedCategory]);

  // 현재 페이지에 해당하는 데이터만 슬라이싱
  const paginatedFaqList = useMemo(() => {
    const start = (currentPage - 1) * ITEM_PER_PAGE;
    return filteredFaqList.slice(start, start + ITEM_PER_PAGE);
  }, [filteredFaqList, currentPage]);

  // 카테고리 변경 시 1페이지로 리셋
  const onCategoryChangeHandler = (e) => {
    setSelectedCategory(e.target.value);
    setCurrentPage(1);
  };

  const dialogRef = useRef();
  const addCategoryDialogRef = useRef();
  const deleteCategoryDialogRef = useRef();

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

  // FAQ + 카테고리 동시 조회
  useEffect(() => {
    const fetchFaqs = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const [faqRes, catRes] = await Promise.all([
          fetch("http://localhost:8080/api/findAllFaq"),
          fetch("http://localhost:8080/api/manager/prnt-env/200/chld-env", {
            headers: { Authorization: token },
          }),
        ]);

        if (!faqRes.ok) throw new Error(`HTTP error! status: ${faqRes.status}`);

        const faqData = await faqRes.json();
        const catData = await catRes.json();
        const categories = catData.result?.result ?? [];

        const list = (faqData.result?.result ?? []).map((item, index) => {
          const matchedCat = categories.find(
            (cat) => cat.envVarName === item.envVO?.envVarName,
          );
          return {
            ...item,
            rnum: index + 1,
            envVO: {
              ...item.envVO,
              envVarId: matchedCat?.envVarId ?? item.envVO?.envVarId,
            },
          };
        });

        setFaqState((prev) => ({ ...prev, list }));
        setCategoryOptions(categories);
      } catch (err) {
        console.error("FAQ 목록 조회 실패:", err);
        setFaqState((prev) => ({
          ...prev,
          error: "데이터를 불러오는 데 실패했습니다.",
        }));
      } finally {
        setFaqState((prev) => ({ ...prev, loading: false }));
      }
    };
    fetchFaqs();
  }, []);

  const gotoWriteHandler = () => navigate("/manager/faq/write");
  const gotoModifyFormHandler = (id) => navigate(`/manager/faq/Modify/${id}`);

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
      await deleteFaqHandler(faqModalState.selectedFaq.faqId);
    } else {
      await disclosureHandler();
    }
  };

  const disclosureHandler = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const res = await fetch(
        `http://localhost:8080/api/faqDisclosure/${faqModalState.selectedFaq.faqId}`,
        {
          method: "PUT",
          headers: { Authorization: token },
        },
      );
      const data = await res.json();
      if (data.result) {
        setFaqState((prev) => ({
          ...prev,
          list: prev.list.map((faq) =>
            faq.faqId === faqModalState.selectedFaq.faqId
              ? {
                  ...faq,
                  disclosure: faq.disclosure === "비공개" ? "공개" : "비공개",
                }
              : faq,
          ),
        }));
        onFaqModalCloseHandler();
      } else {
        alert("변경에 실패했습니다.");
      }
    } catch (err) {
      console.error("공개여부 변경 실패:", err);
    }
  };

  const deleteFaqHandler = async (faqId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/faqDeletePage/${faqId}`,
        { method: "DELETE" },
      );
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (data.result) {
        setFaqState((prev) => ({
          ...prev,
          list: prev.list.filter((item) => item.faqId !== faqId),
        }));
        onFaqModalCloseHandler();
      } else {
        alert("삭제에 실패했습니다.");
      }
    } catch (err) {
      console.error(err);
      alert("오류가 발생했습니다.");
    }
  };

  const onAddCategoryClickHandler = () => {
    addCategoryDialogRef.current.showModal();
  };

  const onAddCategoryCloseHandler = () => {
    setNewCategory({ envVarId: "", envVarName: "" });
    addCategoryDialogRef.current.close();
  };

  const onAddCategoryConfirmHandler = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const res = await fetch(
        "http://localhost:8080/api/manager/prnt-env/200/chld-env",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify({
            envVarId: newCategory.envVarId,
            envVarName: newCategory.envVarName,
          }),
        },
      );
      const data = await res.json();
      if (data.result) {
        alert("분야가 추가되었습니다.");
        onAddCategoryCloseHandler();
        setCategoryOptions((prev) => [
          ...prev,
          {
            envVarId: newCategory.envVarId,
            envVarName: newCategory.envVarName,
          },
        ]);
      } else {
        alert("추가에 실패했습니다.");
      }
    } catch (err) {
      console.error("분야 추가 실패:", err);
      alert("오류가 발생했습니다.");
    }
  };

  const onDeleteCategoryClickHandler = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const response = await fetch(
        "http://localhost:8080/api/manager/prnt-env/200/chld-env",
        { headers: { Authorization: token } },
      );
      const data = await response.json();
      setDeleteCategoryState((prev) => ({
        ...prev,
        list: data.result?.result ?? [],
      }));
    } catch (err) {
      console.error("분야 목록 조회 실패:", err);
    }
    deleteCategoryDialogRef.current.showModal();
  };

  const onDeleteCategoryCloseHandler = () => {
    setDeleteCategoryState({ list: [], selectedId: null });
    deleteCategoryDialogRef.current.close();
  };

  const onDeleteCategoryConfirmHandler = async () => {
    const token = localStorage.getItem("accessToken");
    if (!deleteCategoryState.selectedId)
      return alert("삭제할 분야를 선택해주세요.");

    if (categoryOptions.length <= 1)
      return alert("문의 분야는 최소 1개 이상 존재해야 합니다.");

    const isUsed = faqState.list.some(
      (faq) => String(faq.envVO?.envVarId) === deleteCategoryState.selectedId,
    );

    if (isUsed) {
      return alert(
        "해당 분야를 사용 중인 FAQ가 존재합니다. 먼저 FAQ를 수정하거나 삭제해주세요.",
      );
    }
    try {
      const res = await fetch(
        `http://localhost:8080/api/manager/prnt-env/200/chld-env/${deleteCategoryState.selectedId}`,
        {
          method: "DELETE",
          headers: { Authorization: token },
        },
      );
      const data = await res.json();
      if (data.result) {
        alert("분야가 삭제되었습니다.");
        setCategoryOptions((prev) =>
          prev.filter(
            (cat) => String(cat.envVarId) !== deleteCategoryState.selectedId,
          ),
        );
        if (selectedCategory === deleteCategoryState.selectedId) {
          setSelectedCategory("");
        }
        onDeleteCategoryCloseHandler();
      } else {
        alert("삭제에 실패했습니다.");
      }
    } catch (err) {
      console.error("분야 삭제 실패:", err);
      alert("오류가 발생했습니다.");
    }
  };

  const columns = [
    {
      header: "번호",
      key: "id",
      render: (row) => row.rnum,
    },
    { header: "분야", key: "category", render: (row) => row.envVO?.envVarName },
    { header: "질문", key: "question", render: (row) => row.title },
    {
      header: "공개 여부",
      key: "isPublic",
      render: (row) => (
        <span
          style={{ cursor: "pointer", textDecoration: "underline" }}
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

  if (faqState.loading) return <p>불러오는 중...</p>;
  if (faqState.error) return <p style={{ color: "red" }}>{faqState.error}</p>;

  return (
    <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
      <div style={{ flex: 1 }}>
        <div style={{ marginBottom: "12px" }}>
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
        <Table columns={columns} data={paginatedFaqList} /> {/* 교체 */}
        <Pagination
          totalItems={filteredFaqList.length}
          itemPerPage={ITEM_PER_PAGE}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
        <div style={{ marginTop: "12px" }}>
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
        <p>삭제할 분야를 선택하세요.</p>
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

export default ManagerFAQList;
