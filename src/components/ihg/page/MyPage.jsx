import { Link } from "react-router-dom";
import ListandDelete from "../../jys/page/survey/ListandDelete";
import { useEffect, useState } from "react";
import { fetchSurveys } from "../../jys/fetch/fetchSurveys";
import surveyColumns from "../../jys/data/surveyColumns";

const MyPage = () => {
  // 화면에 보여줄 설문 데이터 상태
  const [data, setData] = useState(null);
  useEffect(() => {
    const getSurveys = async () => {
      try {
        const res = await fetchSurveys();
        const surveyList = res?.surveyList ?? [];

        // 설문 목록에 화면용 번호(rowNo) 추가
        const processedData = surveyList.map((item, index) => ({
          ...item,
          rowNo: index + 1,
        }));

        setData(processedData); // 데이터 주입!
      } catch (error) {
        console.error("데이터를 가져오는 중 오류 발생:", error);
        setData([]); // 에러 발생 시 빈 배열로 세팅하여 로딩창 탈출
      }
    };

    getSurveys();
  }, []);

  return (
    <div style={{ padding: "24px", maxWidth: "80%", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "16px" }}>마이페이지</h1>
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "20px",
          background: "#fff",
        }}
      >
        {data === null ? (
          <div>설문 데이터를 불러오는 중입니다...</div>
        ) : (
          <ListandDelete
            title="내가 작성한 설문"
            description="내가 작성한 설문 리스트입니다."
            columns={surveyColumns}
            data={data}
          />
        )}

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
