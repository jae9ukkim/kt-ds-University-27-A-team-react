import { ManagerLayout } from "../layout/ManagerLayout";

export const ManagerFAQmodifyForm = () => {
  return (
    <ManagerLayout>
      <section>
        <select>
          <option value="">분야 선택</option>
          <option value="계정">계정</option>
          <option value="결제">결제</option>
          <option value="기타">기타</option>
        </select>
        <input type="text" placeholder="질문을 입력하세요" />
        <textarea placeholder="답변을 입력하세요"></textarea>
        <button>수정하기</button>
      </section>
    </ManagerLayout>
  );
};
