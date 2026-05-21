import { Link } from "react-router-dom";
import ListandDelete from "../../jys/page/survey/ListandDelete";

const MyPage = () => {
  return (
    <div style={{ padding: "24px", maxWidth: "720px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "16px" }}>마이페이지</h1>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "20px",
          background: "#fff",
        }}
      >
        <ListandDelete
          title="내가 작성한 설문"
          description="내가 작성한 설문 리스트입니다."
          columns={[{ header: "설문 제목", accessor: "title" }]}
          data={[
            { id: 1, title: "설문 1" },
            { id: 2, title: "설문 2" },
            { id: 3, title: "설문 3" },
          ]}
        />
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {/* 비밀번호 체크 페이지로 이동 CheckPassword.jsx */}
          <Link
            to="/check-password"
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #0070f3",
              background: "#0070f3",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            회원 정보 조회/수정
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
