import { useParams } from "react-router-dom";
import { useState } from "react";
import Textarea from "../../../common/textarea/Textarea";
import Button from "../../../common/button/Button";
import Table from "../../../common/table/Table";

const ManagerInquiryDetailPage = () => {
  const { id } = useParams();
  const [answer, setAnswer] = useState("대기");

  const inquiryData = {
    registrant: "김*당",
    company: "가나다라마바사아자",
    registeredAt: "2026-04-26 13:01:24",
    updatedAt: "2026-04-26 13:01:24",
    answerDueDay: "3일",
    answerRegistrant: "관리자 A",
    answerRegisteredAt: "2026-04-26 13:01:24",
    answerCount: "n회",
  };

  const columns = [
    { header: "등록자", key: "registrant" },
    { header: "회사명", key: "company" },
    { header: "등록일", key: "registeredAt" },
    { header: "수정일", key: "updatedAt" },
    { header: "답변 대기일", key: "answerDueDay" },
    { header: "답변 등록자", key: "answerRegistrant" },
    { header: "답변 등록일", key: "answerRegisteredAt" },
    { header: "답변 횟수", key: "answerCount" },
  ];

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

        <Table columns={columns} data={[inquiryData]} />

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
