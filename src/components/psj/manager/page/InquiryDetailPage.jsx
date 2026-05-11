import { useParams } from "react-router-dom";
import { AdminLayout } from "../layout/AdminLayout";

export const InquiryDetailPage = () => {
  const { id } = useParams();
  return (
    <AdminLayout>
      <section>
        <h2>{id}번의 문의 제목</h2>
        <p>문의자: 김땡땡</p>
        <p>문의 내용: .....</p>
      </section>
      <section>
        <textarea></textarea>
        <button>답변하기</button>
      </section>
    </AdminLayout>
  );
};
