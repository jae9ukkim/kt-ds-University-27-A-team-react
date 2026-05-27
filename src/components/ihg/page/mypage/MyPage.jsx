import { useEffect, useState } from "react";
import { fetchMySurveys } from "../../../jys/fetch/fetchSurveys";
import MemberSurveyList from "../surveyList/MemberSurveyList";
import surveyMemberColumns from "../../data/surveyMemberColumns";

const MyPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getSurveys = async () => {
      try {
        const res = await fetchMySurveys();
        const list = res?.surveyList ?? [];

        const processed = list.map((item, index) => ({
          ...item,
          rowNo: index + 1,
        }));

        setData(processed);
      } catch (e) {
        console.error(e);
        setData([]);
      }
    };

    getSurveys();
  }, []);

  return (
    <MemberSurveyList
      title="내가 작성한 설문"
      description="내가 응답한 설문 리스트"
      data={data}
      columns={surveyMemberColumns}
    />
  );
};

export default MyPage;
