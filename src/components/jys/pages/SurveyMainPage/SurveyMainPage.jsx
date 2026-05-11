import surveyListData from "../../data/surveyListData";
import SurveyPagination from "../../survey/SurveyPagination/SurveyPagination";
import SurveyTable from "../../survey/SurveyTable/SurveyTable";
import styles from "./SurveyMainPage.module.css";

// 설문 메인 페이지
const SurveyMainPage = () => {
  return (
    <div className={styles.mainPage}>
      <h1 className={styles.title}>진행 중인 설문</h1>

      <SurveyTable surveys={surveyListData} />

      <SurveyPagination />
    </div>
  );
};

export default SurveyMainPage;
