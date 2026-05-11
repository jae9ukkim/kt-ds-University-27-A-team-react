import { useNavigate } from "react-router-dom";
import { ManagerLayout } from "../layout/ManagerLayout";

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
  return (
    <ManagerLayout>
      <button onClick={gotoWriteHandler}>등록하기</button>
      <table>
        <thead>
          <tr>
            <th>번호</th>
            <th>분야</th>
            <th>질문</th>
            <th>공개여부</th>
            <th>수정</th>
            <th>삭제</th>
          </tr>
        </thead>
        <tbody>
          {faqs.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.category}</td>
              <td>{item.question}</td>
              <td>{item.isPublic ? "공개" : "비공개"}</td>
              <td>
                <button onClick={gotoModifyFormHandler}>수정</button>
              </td>
              <td>
                <button>삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ManagerLayout>
  );
};
