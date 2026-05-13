import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";

const inquiries = [
  { id: 1, title: "로그인이 안돼요", status: "답변대기" },
  { id: 2, title: "비밀번호 변경 문의", status: "답변완료" },
  { id: 3, title: "결제 오류 문의", status: "답변대기" },
];

export const UserInquiryListPage = () => {
  const navigate = useNavigate();

  const gotoDetailHandler = (id) => {
    navigate(`/user/inquiry/${id}`);
  };
  const colums = [
    { header: "번호", key: "id" },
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
