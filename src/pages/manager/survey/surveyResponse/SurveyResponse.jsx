import { useEffect, useState } from "react";
import surveyStyles from "../Survey.module.css";
import { fetchSurveyAnswerStat } from "../fetch/surveyFetch";
import { useParams } from "react-router-dom";
import MergeTable from "../../../../components/common/mergeTable/MergeTable";
import Table from "../../../../components/common/table/Table";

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
    <div className="container">
      <h1 className={surveyStyles.pageTitle}>[{answerData?.srvyTtl}] 답변</h1>
      {answerData?.fields.map(({ srvyFld, questions }) => {
        return (
          <>
            <div className={surveyStyles.sectionCategory}>
              <div>설문 영역</div>
              <div>{srvyFld}</div>
            </div>
            {questions?.map(
              ({ srvyQitem, qitemTypeName, options, answers }) => {
                return (
                  <>
                    {qitemTypeName !== "입력형" && (
                      <div className={surveyStyles.tableSection}>
                        <MergeTable
                          headerRows={createMergeHeader(srvyQitem, options)}
                          columns={createMergeColumns(options)}
                          data={createMergeData(options)}
                        />
                      </div>
                    )}
                    {qitemTypeName === "입력형" && (
                      <Table
                        columns={inputColumns(srvyQitem)}
                        data={changeInputTypeData(answers)}
                      />
                    )}
                    <br></br>
                  </>
                );
              },
            )}
          </>
        );
      })}
    </div>
  );
};

export default SurveyResponse;
