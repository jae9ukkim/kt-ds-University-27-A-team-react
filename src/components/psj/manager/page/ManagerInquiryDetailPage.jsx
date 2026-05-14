import { useParams } from "react-router-dom";
import { useState } from "react";
import Textarea from "../../../common/textarea/Textarea";
import Button from "../../../common/button/Button";

const ManagerInquiryDetailPage = () => {
  const { id } = useParams();
  const [answer, setAnswer] = useState("대기");

  const onAnswerHandler = () => {
    setAnswer("완료");
  };

  return (
    <>
      <div>
        <h2>{id}번의 문의 제목</h2>
        <p>
          상태: <strong>{answer}</strong>
        </p>
        <p>문의자: 김땡땡</p>
        <p>문의 내용: .....</p>
      </div>
      <div>
        <Textarea placeholder="답변을 등록해주세요!!" />
        <Button text="답변하기" onClick={onAnswerHandler} />
      </div>
    </>
  );
};
export default ManagerInquiryDetailPage;
