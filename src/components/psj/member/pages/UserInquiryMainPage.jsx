import Table from "../../../common/table/Table";

const faqs = [
  {
    id: 1,
    category: "계정",
    question: "비밀번호를 잊어버렸어요",
    answer: "비밀번호 찾기 페이지에서 재설정 가능합니다",
  },
  {
    id: 2,
    category: "결제",
    question: "환불은 어떻게 하나요",
    answer: "고객센터로 문의해주세요",
  },
  {
    id: 3,
    category: "기타",
    question: "고객센터 운영시간이 어떻게 되나요",
    answer: "평일 09:00 ~ 18:00",
  },
];

const columns = [
  { header: "번호", key: "id" },
  { header: "문의 유형", key: "category" },
  { header: "질문", key: "question" },
  { header: "답변", key: "answer" },
];

export const UserInquiryMainPage = () => {
  return (
    <>
      <h2>자주 받는 질문</h2>
      <Table columns={columns} data={faqs} />
    </>
  );
};
