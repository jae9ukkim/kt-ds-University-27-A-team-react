const QAList = [
  {
    id: 1,
    title: "배송은 언제쯤 시작될까요?",
    author: "홍길동",
    createdAt: "2024-03-15",
    status: "답변완료",
    isSecret: false,
    category: "배송",
  },
  {
    id: 2,
    title: "비밀번호를 분실했습니다. 어떻게 찾나요?",
    author: "김**",
    createdAt: "2024-03-18",
    status: "답변대기",
    isSecret: true,
    category: "계정",
  },
  {
    id: 3,
    title: "제품 교환 절차가 궁금합니다.",
    author: "이영희",
    createdAt: "2024-03-20",
    status: "답변대기",
    isSecret: false,
    category: "교환/반품",
  },
  {
    id: 4,
    title: "개인 정보 관련 문의드립니다.",
    author: "박**",
    createdAt: "2024-03-21",
    status: "답변완료",
    isSecret: true,
    category: "기타",
  },
  {
    id: 5,
    title: "대량 구매 시 할인이 가능한가요?",
    author: "최현우",
    createdAt: "2024-03-22",
    status: "답변완료",
    isSecret: false,
    category: "구매/결제",
  },
];

export const UserAllInquiryListPage = () => {
  return (
    <>
      <section>
        <table>
          <thead>
            <tr>
              <th>번호</th>
              <th>카테고리</th>
              <th>제목</th>
              <th>작성자</th>
              <th>작성일</th>
              <th>상태</th>
            </tr>
          </thead>
          <tbody>
            {QAList.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.category}</td>
                <td>
                  {item.isSecret && <span>비밀글</span>}
                  {item.isSecret ? "비밀글입니다." : item.title}
                </td>
                <td>{item.author}</td>
                <td>{item.createdAt}</td>
                <td>
                  <span>{item.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
};
