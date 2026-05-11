import { MemberLayout } from "../components/layout/MemberLayout";

export const InquiryWritePage = () => {
  return (
    <MemberLayout>
      <section>
        <input type="text" placeholder="제목을 입력하세요" />
        <textarea placeholder="내용을 입력하세요"></textarea>
        <p>※ 문의 내용은 수정할 수 없으며 재 문의하기로 문의 완수 있습니다.</p>
        <button>등록하기</button>
      </section>
    </MemberLayout>
  );
};
