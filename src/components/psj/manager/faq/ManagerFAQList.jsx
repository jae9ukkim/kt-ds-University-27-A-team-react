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

const ManagerFAQList = () => {
  const navigate = useNavigate();
  const [faqList, setFaqList] = useState(faqs);
  const [selectedFaq, setSelectedFaq] = useState(null);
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

  return (
    <>
      <Table columns={columns} data={faqList} />
      <div>
        <Button text="등록하기" onClick={gotoWriteHandler} variant="primary" />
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
    </>
  );
};
export default ManagerFAQList;
