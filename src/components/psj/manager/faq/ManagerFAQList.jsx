import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";
import Button from "../../../common/button/Button";
import Modal from "../../../common/modal/Modal";
import { useState, useRef } from "react";

const faqs = [
  {
    id: 1,
    category: "계정 및 인증",
    question: "비밀번호를 잊어버렸어요",
    isPublic: true,
  },
  {
    id: 2,
    category: "설문 설계 및 기능",
    question: "설문 문항 수정이 안됩니다",
    isPublic: false,
  },
  {
    id: 3,
    category: "기타",
    question: "고객센터 운영시간이 어떻게 되나요",
    isPublic: true,
  },
];

const CATEGORIES = ["계정 및 인증", "설문 설계 및 기능", "기타"];

const ManagerFAQList = () => {
  const navigate = useNavigate();
  const [faqList, setFaqList] = useState(faqs);
  const [selectedFaq, setSelectedFaq] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  const dialogRef = useRef();

  const gotoWriteHandler = () => navigate("/manager/faq/write");

  const gotoModifyFormHandler = (id) => navigate(`/manager/faq/Modify/${id}`);

  const onQuestionClickHandler = (item) => {
    setSelectedFaq(item);
    dialogRef.current.showModal();
  };

  const onConfirmHandler = () => {
    setFaqList((prev) =>
      prev.map((faq) =>
        faq.id === selectedFaq.id ? { ...faq, isPublic: !faq.isPublic } : faq,
      ),
    );
  };

  const onCloseHandler = () => setSelectedFaq(null);

  const columns = [
    { header: "번호", key: "id" },
    { header: "분야", key: "category" },
    {
      header: "질문",
      key: "question",
      render: (item) => (
        <span
          style={{ cursor: "pointer", textDecoration: "underline" }}
          onClick={() => onQuestionClickHandler(item)}
        >
          {item.question}
        </span>
      ),
    },
    {
      header: "공개 여부",
      key: "isPublic",
      render: (item) => (item.isPublic ? "공개" : "비공개"),
    },
    {
      header: "수정",
      key: "fix",
      render: (item) => (
        <Button
          text="수정하기"
          onClick={() => gotoModifyFormHandler(item.id)}
        />
      ),
    },
    {
      header: "삭제",
      key: "delete",
      render: () => <Button text="삭제" />,
    },
  ];

  const filteredFaqs = selectedCategory
    ? faqList.filter((faq) => faq.category === selectedCategory)
    : [];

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
        <div>
          <h2>자주 묻는 질문 분야 선택</h2>
        </div>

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
            {CATEGORIES.map((cat) => (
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
                prev.filter((faq) => faq.category !== selectedCategory),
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
                  <li key={faq.id} style={{ marginBottom: "6px" }}>
                    {faq.question}{" "}
                    <span
                      style={{
                        color: faq.isPublic ? "green" : "gray",
                        fontSize: "12px",
                      }}
                    >
                      ({faq.isPublic ? "공개" : "비공개"})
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
        <div>{selectedFaq?.question}</div>
        <p>
          해당 FAQ를 {selectedFaq?.isPublic ? "비공개" : "공개"}로
          변경하시겠습니까?
        </p>
      </Modal>
    </div>
  );
};

export default ManagerFAQList;
