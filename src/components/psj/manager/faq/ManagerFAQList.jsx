import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";
import Button from "../../../common/button/Button";
import Modal from "../../../common/modal/Modal";
import { useState, useRef, useEffect } from "react";

const ManagerFAQList = () => {
  const navigate = useNavigate();
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const dialogRef = useRef();
  const [faqList, setFaqList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/findAllFaq");
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        setFaqList(data.result?.result ?? []);
      } catch (err) {
        console.error("FAQ 목록 조회 실패:", err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

  const gotoWriteHandler = () => navigate("/manager/faq/write");
  const gotoModifyFormHandler = (id) => navigate(`/manager/faq/Modify/${id}`);

  const onQuestionClickHandler = (item) => {
    setSelectedFaq(item);
    dialogRef.current.showModal();
  };

  const onConfirmHandler = async () => {
    const token = localStorage.getItem("accessToken");
    try {
      const res = await fetch(
        `http://localhost:8080/api/faqDisclosure/${selectedFaq.faqId}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      const data = await res.json();
      if (data.result) {
        setFaqList((prev) =>
          prev.map((faq) =>
            faq.faqId === selectedFaq.faqId
              ? {
                  ...faq,
                  disclosure: faq.disclosure === "비공개" ? "공개" : "비공개",
                }
              : faq,
          ),
        );
        dialogRef.current.close();
        setSelectedFaq(null);
      } else {
        alert("변경에 실패했습니다.");
      }
    } catch (err) {
      console.error("공개여부 변경 실패:", err);
    }
  };

  const onCloseHandler = () => {
    dialogRef.current.close();
    setSelectedFaq(null);
  };

  const categories = [
    ...new Set(faqList.map((faq) => faq.envVO?.envVarName).filter(Boolean)),
  ];

  const filteredFaqs = selectedCategory
    ? faqList.filter((faq) => faq.envVO?.envVarName === selectedCategory)
    : [];

  const columns = [
    { header: "번호", key: "id", render: (row) => row.faqId },
    { header: "분야", key: "category", render: (row) => row.envVO?.envVarName },
    {
      header: "질문",
      key: "question",
      render: (row) => (
        <span
          style={{ cursor: "pointer", textDecoration: "underline" }}
          onClick={() => onQuestionClickHandler(row)}
        >
          {row.title}
        </span>
      ),
    },
    {
      header: "공개 여부",
      key: "isPublic",
      render: (item) => item.disclosure ?? "비공개", // ✅ disclosure로 수정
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
      render: () => <Button text="삭제" />,
    },
  ];

  if (loading) return <p>불러오는 중...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ display: "flex", gap: "24px", alignItems: "flex-start" }}>
      <div style={{ flex: 1 }}>
        <h2>자주 묻는 질문 대상목록</h2>
        <Table columns={columns} data={faqList} />
        <div style={{ marginTop: "12px" }}>
          <Button
            text="등록하기"
            onClick={gotoWriteHandler}
            variant="primary"
          />
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <h2>자주 묻는 질문 분야 선택</h2>
        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ padding: "6px 12px", fontSize: "14px" }}
          >
            <option value="">분야 선택</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <Button
            text="삭제"
            onClick={() => {
              if (!selectedCategory) return;
              setFaqList((prev) =>
                prev.filter(
                  (faq) => faq.envVO?.envVarName !== selectedCategory,
                ),
              );
              setSelectedCategory("");
            }}
          />
        </div>

        {selectedCategory && (
          <div>
            <h3 style={{ marginBottom: "8px" }}>{selectedCategory} 항목</h3>
            {filteredFaqs.length > 0 ? (
              <ul style={{ paddingLeft: "16px" }}>
                {filteredFaqs.map((faq) => (
                  <li key={faq.faqId} style={{ marginBottom: "6px" }}>
                    {faq.title}{" "}
                    <span
                      style={{
                        color: faq.disclosure === "공개" ? "green" : "gray",
                        fontSize: "12px",
                      }}
                    >
                      ({faq.disclosure ?? "비공개"})
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "#888" }}>해당 분야의 FAQ가 없습니다.</p>
            )}
          </div>
        )}
      </div>

      <Modal
        dialogRef={dialogRef}
        title="공개 여부 변경"
        onConfirm={onConfirmHandler}
        onClose={onCloseHandler}
      >
        <div>{selectedFaq?.title}</div>
        <p>
          해당 FAQ를 {selectedFaq?.disclosure === "공개" ? "비공개" : "공개"}로
          변경하시겠습니까?
        </p>
      </Modal>
    </div>
  );
};

export default ManagerFAQList;
