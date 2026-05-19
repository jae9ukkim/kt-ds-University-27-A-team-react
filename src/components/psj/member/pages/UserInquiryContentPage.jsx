import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../common/button/Button";
import { useEffect, useState } from "react";

const UserInquiryContentPage = () => {
  const { questionBoardId } = useParams();
  const navigate = useNavigate();
  const [inquiry, setInquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const result = await fetch(
          `http://localhost:8080/api/inquiryViewPage/${questionBoardId}`,
        );
        if (!result.ok) {
          throw new Error(`HTTP error! status: ${result.status}`);
        }

        const data = await result.json();
        console.log("받아온 상세 데이터:", data);

        setInquiry(data ?? null);
      } catch (err) {
        console.error(err);
        setError("데이터를 불러오는 데 실패했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchResult();
  }, [questionBoardId]);

  const gotoReInquiryHandler = () => {
    navigate("/user/inquiry/write");
  };

  if (loading) return <div>로딩 중...</div>;
  if (error) return <div>{error}</div>;
  if (!inquiry) return <div>문의 내용을 찾을 수 없습니다.</div>;

  return (
    <div>
      <div>
        <h2>{inquiry.title}</h2>
        <div>
          문의 내용: <div>{inquiry.content}</div>
        </div>
      </div>
      <div>
        <div>
          답변 내용: <div>{inquiry.answerId ?? "아직 답변이 없습니다."}</div>
        </div>
      </div>
      {inquiry.answerId ? (
        <Button text="재문의 하기" onClick={gotoReInquiryHandler} />
      ) : null}
    </div>
  );
};

export default UserInquiryContentPage;
