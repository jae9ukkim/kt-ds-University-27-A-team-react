import { useNavigate, useParams } from "react-router-dom";

export const UserInquiryContentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const gotoReInquiryHandler = () => {
    navigate("/user/inquiry/write");
  };

  return (
    <>
      <section>
        <h2>문의 제목</h2>
        <p>문의 내용</p>
      </section>
      <section>
        <h3>답변 내용</h3>
        <p>답변 내용이 여기에 표시됩니다.</p>
      </section>
      <button onClick={gotoReInquiryHandler}>재문의하기</button>
    </>
  );
};
