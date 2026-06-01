import { useEffect, useState } from "react";
import MemberSurveyList from "../surveyList/MemberSurveyList";
import surveyMemberColumns from "../data/surveyMemberColumns";
import { fetchMySurveys } from "../../../components/jys/fetch/fetchSurveys";

const MyPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getSurveys = async () => {
      try {
        const res = await fetchMySurveys();
        console.log(res);
        console.log(res?.surveyList);

        const list = res?.surveyList ?? [];

        const processed = list.map((item) => ({
          ...item,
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
