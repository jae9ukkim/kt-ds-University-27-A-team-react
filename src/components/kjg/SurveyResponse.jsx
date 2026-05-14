import { useState } from "react";
import reponseResult from "./surveyResponseData.json";
import surveyStyles from "./Survey.module.css";
import Table from "../common/table/Table";
import MergeTable from "../common/mergeTable/MergeTable";

const SurveyResponse = () => {
  const [{ surveyTitle, results }, setResponseResult] = useState(reponseResult);

  const createMergeHeader = (question_text, responses) => {
    return [
      [
        { content: "설문제목" },
        { content: question_text, colSpan: Object.keys(responses).length },
      ],
      [
        { content: "설문답변" },
        ...Object.keys(responses).map((key) => {
          return { content: key };
        }),
      ],
    ];
  };

  const createMergeColumns = (responses) => {
    return [
      {
        header: "설문답변",
        key: "answer",
        width: "120px",
      },
      ...Object.keys(responses).map((ans, index) => {
        return { header: ans, key: index, width: "100px" };
      }),
    ];
  };

  const createMergeData = (responses) => {
    return [
      {
        answer: "답변 수",
        ...Object.values(responses),
      },
    ];
  };

  const inputColumns = [
    {
      header: "설문 제목",
      key: "question_title",
      align: "center",
      width: "300px",
    },
    {
      header: "설문 답변",
      key: "question_answer",
      align: "left",
    },
  ];

  const changeInputTypeData = (inputData) => {
    return inputData.map((item) => {
      return { question_title: "답변", question_answer: item };
    });
  };

  return (
    <div className="container">
      <h1 className={surveyStyles.pageTitle}>[{surveyTitle}] 답변</h1>
      {results.map(({ category, questions }) => {
        return (
          <>
            <div className={surveyStyles.sectionCategory}>
              <div>설문 영역</div>
              <div>{category}</div>
            </div>
            {questions.map(({ question_text, question_type, responses }) => {
              return (
                <>
                  {question_type !== "input" && (
                    <div className={surveyStyles.tableSection}>
                      <MergeTable
                        headerRows={createMergeHeader(question_text, responses)}
                        columns={createMergeColumns(responses)}
                        data={createMergeData(responses)}
                      />
                    </div>
                  )}
                  {question_type === "input" && (
                    <Table
                      columns={inputColumns}
                      data={changeInputTypeData(responses)}
                    />
                  )}
                  <br></br>
                </>
              );
            })}
          </>
        );
      })}
    </div>
  );
};

export default SurveyResponse;
