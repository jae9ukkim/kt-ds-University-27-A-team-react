import Table from "../../../common/table/Table";

const faqs = [
  {
    id: 1,
    category: "계정 및 인증",
    question: "비밀번호를 잊어버렸어요",
    answer: "비밀번호 찾기 페이지에서 재설정 가능합니다",
  },
  {
    id: 2,
    category: "설문 설계 및 기능",
    question: "분기문은 어떻게 설정하나요?",
    answer:
      "설문 편집 페이지의 '로직 설정' 메뉴에서 답변에 따른 문항 이동 규칙을 지정할 수 있습니다.",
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

const UserInquiryMainPage = () => {
  return (
    <>
      <Table columns={columns} data={faqs} />
    </>
  );
};

export default UserInquiryMainPage;
