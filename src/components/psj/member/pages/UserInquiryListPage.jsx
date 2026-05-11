import { useNavigate } from "react-router-dom";
import { UserLayout } from "../components/layout/UserLayout";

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

  return (
    <UserLayout>
      <table>
        <thead>
          <tr>
            <th>제목</th>
            <th>답변상태</th>
            <th>삭제</th>
          </tr>
        </thead>
        <tbody>
          {inquiries.map((item) => (
            <tr key={item.id}>
              <td
                onClick={() => gotoDetailHandler(item.id)}
                style={{ cursor: "pointer" }}
              >
                {item.title}
              </td>
              <td>{item.status}</td>
              <td>
                <button disabled={item.status === "답변완료"}>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </UserLayout>
  );
};
