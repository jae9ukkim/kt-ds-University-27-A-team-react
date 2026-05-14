import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";

const inquiries = [
  {
    id: 1,
    category: "계정 및 인증",
    title: "로그인이 안돼요",
    status: "답변대기",
  },
  {
    id: 2,
    category: "계정 및 인증",
    title: "비밀번호 변경 문의",
    status: "답변완료",
  },
  {
    id: 3,
    category: "데이터 및 분석",
    title: "로그 기록 데이터 추출 가능 여부 확인 부탁드립니다.",
    status: "답변대기",
  },
];

const UserInquiryListPage = () => {
  const navigate = useNavigate();

  const gotoDetailHandler = (id) => {
    navigate(`/user/inquiry/${id}`);
  };
  const colums = [
    { header: "번호", key: "id" },
    { header: "문의 유형", key: "category" },
    {
      header: "제목",
      key: "title",
      render: (item) => (
        <div onClick={gotoDetailHandler} style={{ cursor: "pointer" }}>
          {item.title}
        </div>
      ),
    },
    { header: "답변상태", key: "status" },
  ];
  return (
    <>
      <Table columns={colums} data={inquiries} />
    </>
  );
};

export default UserInquiryListPage;
