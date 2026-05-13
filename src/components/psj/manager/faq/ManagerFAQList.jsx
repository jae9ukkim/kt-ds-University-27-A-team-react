import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";
import Button from "../../../common/button/Button";

const faqs = [
  {
    id: 1,
    category: "계정",
    question: "비밀번호를 잊어버렸어요",
    isPublic: true,
  },
  {
    id: 2,
    category: "결제",
    question: "환불은 어떻게 하나요",
    isPublic: false,
  },
  {
    id: 3,
    category: "기타",
    question: "고객센터 운영시간이 어떻게 되나요",
    isPublic: true,
  },
];

export const ManagerFAQList = () => {
  const navigate = useNavigate();

  const gotoWriteHandler = () => {
    navigate("/manager/faq/write");
  };

  const gotoModifyFormHandler = (id) => {
    navigate(`/manager/faq/Modify/${id}`);
  };
  const columns = [
    { header: "번호", key: "id" },
    { header: "분야", key: "category" },
    { header: "질문", key: "question" },
    {
      header: "공개 여부",
      key: "isPublic",
      render: (item) => (item.isPublic ? "공개" : "비공개"),
    },
    {
      header: "수정",
      key: "fix",
      render: () => <Button text="수정하기" onClick={gotoModifyFormHandler} />,
    },
    {
      header: "삭제",
      key: "delete",
      render: () => <Button text="삭제" />,
    },
  ];
  return (
    <>
      <Table columns={columns} data={faqs} />
      <Button text="등록하기" onClick={gotoWriteHandler} variant="primary" />
    </>
  );
};
