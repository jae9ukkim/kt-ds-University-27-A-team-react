import { useNavigate } from "react-router-dom";
import { MemberLayout } from "../components/layout/MemberLayout";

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

export const MainPage = () => {
  const navigate = useNavigate();

  const gotoFaqHandler = () => {
    navigate("/faq");
  };

  const gotoInquiryHandler = () => {
    navigate("/inquiry/write");
  };

  return (
    <MemberLayout>
      <section>
        <table>
          <thead>
            <tr>
              <th>분야</th>
              <th>질문</th>
              <th>답변</th>
            </tr>
          </thead>
          <tbody>
            {faqs.map((item) => (
              <tr key={item.id}>
                <td>{item.category}</td>
                <td>{item.question}</td>
                <td>{item.answer}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button onClick={gotoFaqHandler}>Q&A 전체보기</button>
        <button onClick={gotoInquiryHandler}>1대1 문의하기</button>
      </section>
    </MemberLayout>
  );
};
