import { UserLayout } from "../components/layout/UserLayout";

export const UserInquiryWritePage = () => {
  return (
    <UserLayout>
      <section>
        <input type="text" placeholder="제목을 입력하세요" />
        <textarea placeholder="내용을 입력하세요"></textarea>
        <p>문의 내용은 답변이 완료되면 수정이 불가능합니다.</p>
        <button>등록하기</button>
      </section>
    </UserLayout>
  );
};
