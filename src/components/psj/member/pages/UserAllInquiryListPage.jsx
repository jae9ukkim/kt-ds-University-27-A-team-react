import { useNavigate } from "react-router-dom";
import Table from "../../../common/table/Table";

const QAList = [
  {
    id: 5,
    category: "데이터 및 분석",
    title: "대량 데이터 처리 시 성능 최적화 제안",
    author: "최현우",
    createdAt: "2026-05-22",
    status: "답변완료",
    isSecret: false,
  },
  {
    id: 4,
    category: "계정 및 인증",
    title: "개인 정보 암호화 방식에 대해 문의드립니다.",
    author: "박**",
    createdAt: "2026-05-21",
    status: "답변완료",
    isSecret: true,
  },
  {
    id: 3,
    category: "서비스 이용/오류",
    title: "API 연동 중 403 권한 오류가 발생합니다.",
    author: "이영희",
    createdAt: "2026-05-20",
    status: "답변대기",
    isSecret: false,
  },
  {
    id: 2,
    category: "계정 및 인증",
    title: "계정 보안 설정 강화 방법 문의",
    author: "김**",
    createdAt: "2026-05-18",
    status: "답변대기",
    isSecret: true,
  },
  {
    id: 1,
    category: "데이터 및 분석",
    title: "로그 기록 데이터 추출 가능 여부 확인 부탁드립니다.",
    author: "홍길동",
    createdAt: "2026-05-15",
    status: "답변완료",
    isSecret: false,
  },
];

const UserAllInquiryListPage = () => {
  const navigate = useNavigate();

  const gotoDetailHandler = (id) => {
    navigate(`/user/inquiry/${id}`);
  };

  const columns = [
    { header: "번호", key: "id" },
    { header: "카테고리", key: "category" },
    {
      header: "제목",
      key: "title",
      render: (item) => (
        <div onClick={gotoDetailHandler} style={{ cursor: "pointer" }}>
          {item.isSecret ? item.title : "비밀글입니다."}
        </div>
      ),
    },
    { header: "작성자", key: "author" },
    { header: "작성일", key: "createdAt" },
    { header: "상태", key: "status" },
    {
      header: "공개 여부",
      key: "isSecret",
      render: (item) => (item.isSecret ? "공개" : "비공개"),
    },
  ];

  return (
    <>
      <Table columns={columns} data={QAList} />
    </>
  );
};

export default UserAllInquiryListPage;
