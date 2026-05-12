import { useParams } from "react-router-dom";
import { ManagerLayout } from "../layout/ManagerLayout";
import { useState } from "react";

export const ManagerInquiryDetailPage = () => {
  const { id } = useParams();
  const [answer, setAnswer] = useState("대기");

  const onAnswerHandler = () => {
    setAnswer("완료");
  };

  return (
    <ManagerLayout>
      <section>
        <h2>{id}번의 문의 제목</h2>
        <p>
          상태: <strong>{answer}</strong>
        </p>
        <p>문의자: 김땡땡</p>
        <p>문의 내용: .....</p>
      </section>
      <section>
        <textarea></textarea>
        <button onClick={onAnswerHandler}>답변하기</button>
      </section>
    </ManagerLayout>
  );
};
