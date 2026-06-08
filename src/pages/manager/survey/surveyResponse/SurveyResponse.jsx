import { useEffect, useState } from "react";
import { fetchSurveyAnswerStat } from "@api/surveyManagerFetch";
import { useParams } from "react-router-dom";
import MergeTable from "@common/mergeTable/MergeTable";
import Table from "@common/table/Table";
import styles from "./SurveyResponse.module.css";

const SurveyResponse = () => {
  const { surveyType, surveyId } = useParams();
  const [error, setError] = useState();
  const [answerData, setAnswerData] = useState();

  useEffect(() => {
    const loadAnswer = async () => {
      const fetchResult = await fetchSurveyAnswerStat(surveyType, surveyId);
      if (fetchResult.error) {
        setError(fetchResult.error);
      } else {
        setAnswerData(fetchResult.result);
      }
    };

    loadAnswer();
  }, [surveyType, surveyId]);

  const createMergeHeader = (srvyQitem, options) => {
    return [
      [
        { content: "설문제목" },
        { content: srvyQitem, colSpan: options.length },
      ],
      [
        { content: "설문답변" },
        ...options.map((option) => {
          return { content: option.label };
        }),
      ],
    ];
  };

  const createMergeColumns = (options) => {
    return [
      {
        header: "설문답변",
        key: "answer",
        width: "120px",
      },
      ...options.map((label, srvyOptionId) => {
        return { header: label, key: srvyOptionId, width: "100px" };
      }),
    ];
  };

  const createMergeData = (options) => {
    return [
      {
        answer: "답변 수",
        ...options.map((option) => option.optCnt),
      },
    ];
  };

  const inputColumns = (srvyQitem) => {
    return [
      {
        header: "설문 제목",
        key: "srvyQitem",
        align: "center",
        width: "300px",
      },
      {
        header: srvyQitem,
        key: "answerText",
        align: "left",
      },
    ];
  };

  const changeInputTypeData = (answers) => {
    const inputData = answers
      ?.filter((item) => item.answerText !== null)
      .map((item) => {
        if (item.answerText !== null) {
          return { srvyQitem: "답변", answerText: item.answerText };
        }
      });
    return inputData.length > 0 ? inputData : null;
  };

  return (
    <div className={styles.responseWrapper}>
      <div className={styles.reportHeader}>
        <h1 className={styles.pageTitle}>{answerData?.srvyTtl}</h1>
        <div className={styles.reportSubTitle}>설문 응답 결과 보고서</div>
      </div>

      {answerData?.fields?.map(({ srvyFld, questions }) => (
        <section key={srvyFld}>
          <div className={styles.sectionCategory}>{srvyFld}</div>

          {questions?.map(
            ({ srvyQitem, qitemTypeName, options, answers }, idx) => (
              <div key={`${srvyQitem}-${idx}`} className={styles.questionCard}>
                <div className={styles.questionTitle}>
                  Q{idx + 1}. {srvyQitem}
                </div>

                {qitemTypeName !== "입력형" ? (
                  <MergeTable
                    headerRows={createMergeHeader(srvyQitem, options)}
                    columns={createMergeColumns(options)}
                    data={createMergeData(options)}
                  />
                ) : (
                  <Table
                    columns={inputColumns(srvyQitem)}
                    data={changeInputTypeData(answers)}
                  />
                )}
              </div>
            ),
          )}
        </section>
      ))}
    </div>
  );
};

export default SurveyResponse;
