import { useNavigate, useParams } from "react-router-dom";
import Button from "../../../common/button/Button";

export const UserInquiryContentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const gotoReInquiryHandler = () => {
    navigate("/user/inquiry/write");
  };

  return (
    <div>
      <div>
        <h2>문의 제목</h2>
        <p>문의 내용</p>
        <p>문의 내용</p>
        <p>문의 내용</p>
        <p>문의 내용</p>
      </div>
      <div>
        <h3>답변 내용</h3>
        <p>답변 내용이 여기에 표시됩니다.</p>
        <p>답변 내용이 여기에 표시됩니다.</p>
        <p>답변 내용이 여기에 표시됩니다.</p>
      </div>
      <Button text="재문의 하기" onClick={gotoReInquiryHandler} />
    </div>
  );
};
