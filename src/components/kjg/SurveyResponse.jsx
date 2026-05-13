import { useState } from "react";
import reponseResult from "./surveyResponseData.json";
import tableStyles from "../common/table/Table.module.css";
import surveyStyles from "./Survey.module.css";

const SurveyResponse = () => {
  const [{ surveyTitle, results }, setResponseResult] = useState(reponseResult);

  return (
    <div className="container">
      <h1>[{surveyTitle}] 답변</h1>
      {results.map(({ category, questions }) => {
        return (
          <>
            <div className={`flex ${surveyStyles.category}`}>
              <div>설문 영역</div>
              <div>{category}</div>
            </div>
            {questions.map(({ question_text, question_type, responses }) => {
              return (
                <>
                  {/* <div className="flex-row">
                    <div></div>
                    <div></div>
                  </div> */}
                  {question_type !== "input" && (
                    <table className={tableStyles.table}>
                      <thead>
                        <tr>
                          <th>설문 제목</th>
                          <th colSpan={Object.keys(responses).length}>
                            {question_text}
                          </th>
                        </tr>
                        <tr>
                          <th>설문 답변</th>
                          {Object.keys(responses).map((key) => {
                            return <th>{key}</th>;
                          })}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>답변 수</td>
                          {Object.values(responses).map((value) => {
                            return <td>{value}</td>;
                          })}
                        </tr>
                      </tbody>
                    </table>
                  )}
                  {question_type === "input" && (
                    <table className={tableStyles.table}>
                      <thead>
                        <tr>
                          <th>설문 제목</th>
                          <th>{question_text}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {responses.map((value) => {
                          return (
                            <tr>
                              <td>설문 답변</td>
                              <td>{value}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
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
