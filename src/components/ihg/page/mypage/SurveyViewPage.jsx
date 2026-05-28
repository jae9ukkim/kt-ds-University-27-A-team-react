import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Button from "../../../common/button/Button";
import { cancelSurvey, fetchSurveyById } from "../../../jys/fetch/fetchSurveys";
import SurveyDetailLayout from "../../../../layout/memberSurveyLayout/surveyDetailLayout/SurveyDetailLayout";
import styles from "./SurveyViewPage.module.css";

const SurveyViewPage = () => {
  const { surveyId } = useParams();
  const [data, setData] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    console.log("useEffect 진입");

    const fetchData = async () => {
      console.log("API 호출 직전:", surveyId);

      const res = await fetchSurveyById(surveyId);

      console.log("API 응답:", res);
      setData(res);
    };

    fetchData();
  }, [surveyId]);

  if (!data) return <div>로딩중...</div>;

  const isInProgress =
    data.status === "IN_PROGRESS" && new Date(data.endDt) > new Date();

  return (
    <SurveyDetailLayout
      title={data.srvyTtl}
      statusMessage={
        data.status === "SUBMITTED"
          ? "제출 완료되었습니다."
          : data.status === "CANCELED"
            ? "취소되었습니다."
            : "진행 중입니다."
      }
      statusMessageClass={
        data.status === "SUBMITTED"
          ? "complete"
          : data.status === "CANCELED"
            ? "canceled"
            : "progress"
      }
      actions={
        <>
          <Button text="닫기" onClick={() => history.back()} />

          {isInProgress && (
            <Button
              text="취소"
              variant="cancel"
              disabled={isSubmitting}
              onClick={async () => {
                const ok = window.confirm("취소하시겠습니까?");
                if (!ok) return;

                try {
                  setIsSubmitting(true);
                  await cancelSurvey(surveyId);
                  alert("취소 완료");
                  window.location.reload();
                } finally {
                  setIsSubmitting(false);
                }
              }}
            />
          )}
        </>
      }
    >
      <div className={styles.surveyDetailWrap}>
        {data.fields?.map((field) => (
          <div key={field.srvyFldId} className={styles.fieldCard}>
            {/* 분야 */}
            <div className={styles.fieldTitle}>{field.srvyFld}</div>

            {/* 질문 */}
            <div className={styles.questionList}>
              {field.questions.map((q, idx) => (
                <div key={q.srvyQitemId} className={styles.questionItem}>
                  <div className={styles.questionText}>
                    <span className={styles.qNumber}>{idx + 1}.</span>
                    {q.srvyQitem}
                  </div>

                  <div className={styles.answerBox}>
                    {q.answer?.answerText ||
                      q.options?.find(
                        (opt) => opt.srvyOptionId === q.answer?.choiceId,
                      )?.srvyOption ||
                      "응답 없음"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SurveyDetailLayout>
  );
};

export default SurveyViewPage;
