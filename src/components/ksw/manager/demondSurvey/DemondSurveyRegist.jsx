import { useState } from "react";

const DemondSurveyRegist = () => {
  const [viewMode, setViewMode] = useState("firstPage");
  const [surveyFields, setSurveyFields] = useState([]);
  const [survey, setSurvey] = useState([]);
  const [category, setCategory] = useState("");
  const [required, setRequired] = useState("required");
  const [scaleCount, setScaleCount] = useState([]);
  const [selectCount, setSelectCount] = useState([]);

  // 입력값 변경 핸들러
  const onSurveyFieldChangeHandler = (index, value) => {
    const newFields = [...surveyFields];
    newFields[index] = value;
    setSurveyFields(newFields);
  };

  const onSurveyChangeHandler = (index, value) => {
    const newSurvey = [...survey];
    newSurvey[index] = value;
    setSurvey(newSurvey);
  };

  // 설문분야 추가
  const onAddSurveyFieldClickHandler = () => {
    setSurveyFields([...surveyFields, ""]);
  };

  // 설문 추가
  const onAddSurveyClickHandler = () => {
    setSurvey([...survey, ""]);
  };

  // 다음, 이전
  const onViewNextPageButtonClickHandler = (viewName) => {
    setViewMode(viewName);
  };

  // 척도 수
  const onScaleChangeHandler = (e) => {
    const count = Number(e.target.value);
    setScaleCount(Array(count).fill(""));
  };

  const onScaleCountValueChangeHander = (index, value) => {
    const newScaleCount = [...scaleCount];
    newScaleCount[index] = value;
    setScaleCount(newScaleCount);
  };

  const onAddSelectCountClickHandler = () => {
    setSelectCount([...selectCount, ""]);
  };

  const onSelectCountChangeHandler = (index, value) => {
    const newSelectInput = [...selectCount];
    newSelectInput[index] = value;
    setSelectCount(newSelectInput);
  };

  return (
    <>
      <thead className="title">새 설문 등록</thead>
      {viewMode === "firstPage" && (
        <tbody>
          <tr className="surveyName">
            <input type="text" placeholder="설문 제목을 입력하세요." required />
          </tr>
          <tr className="surveyBuName">
            <input
              type="text"
              placeholder="설문 부 제목을 입력하세요."
              required
            />
          </tr>
          <tr className="surveyMan">
            <input
              type="text"
              placeholder="설문자를 입력하세요. Ex> 주식회사 케이티디에스"
              required
            />
          </tr>
          <div className="row-array">
            <tr className="surveyStart">
              <td>설문 시작 일자</td>
              <input type="date" required />
            </tr>
            <tr className="surveyEnd">
              <td>설문 종료 일자</td>
              <input type="date" required />
            </tr>
            {/* 시작일 > 종료일 ==> 검증처리 */}
          </div>
          <textarea
            name=""
            id=""
            placeholder="설문 개요를 입력하세요."
            required
          ></textarea>
          <tr>
            <button
              onClick={onViewNextPageButtonClickHandler.bind(
                this,
                "secondPage",
              )}
            >
              다음
            </button>
          </tr>
        </tbody>
      )}
      {viewMode === "secondPage" && (
        <tbody>
          <tr>
            <button onClick={onAddSurveyFieldClickHandler}>
              설문 분야 추가
            </button>
            {surveyFields.map((field, fieldindex) => (
              <div>
                <div key={fieldindex}>
                  <input
                    placeholder="설문 분야를 입력하세요."
                    value={field}
                    onChange={(e) =>
                      onSurveyFieldChangeHandler(fieldindex, e.target.value)
                    }
                  />
                  <button>삭제</button> {/*핸들러 필요*/}
                  <button onClick={onAddSurveyClickHandler}>설문 추가</button>
                </div>
              </div>
            ))}
            <div>
              {survey.map((survey, index) => (
                <div>
                  <div key={index}>
                    <input
                      placeholder="설문을 입력하세요."
                      value={survey}
                      onChange={(e) =>
                        onSurveyChangeHandler(index, e.target.value)
                      }
                    />
                    <button>삭제</button> {/*핸들러 필요*/}
                    <tr className="row-array">
                      설문 유형
                      <select
                        id="category"
                        onChange={(e) => setCategory(e.target.value)}
                      >
                        <option value="">유형을 선택해주세요.</option>
                        <option value="scale">척도형</option>
                        <option value="input">입력형</option>
                        <option value="select">선택형</option>
                      </select>
                      <select
                        id="required"
                        onChange={(e) => setRequired(e.target.value)}
                      >
                        {/*해당값 가진 설문은 필수값으로 지정해줘야함. */}
                        <option value="required">필수</option>
                        <option value="optional">선택</option>
                      </select>
                    </tr>
                    <tr>
                      {
                        //카테고리가 척도형일때
                        category === "scale" && (
                          <>
                            <div>
                              척도 수
                              <input
                                type="number"
                                min={"1"}
                                onChange={onScaleChangeHandler}
                              />
                            </div>
                            <div className="row-array">
                              척도선택안
                              {scaleCount.map((count, index) => (
                                <tr key={index}>
                                  <input
                                    type="text"
                                    value={count}
                                    onChange={(e) =>
                                      onScaleCountValueChangeHander(
                                        index,
                                        e.target.value,
                                      )
                                    }
                                  />
                                </tr>
                              ))}
                            </div>
                          </>
                        )
                      }
                      {
                        //카테고리가 입력형일때
                        category === "input" && null
                        /*<input
                            type="text"
                            placeholder="답변을 입력해주세요."
                          />*/ //==> 사용자에게 보여야 하는 부분
                      }
                      {
                        //카테고리가 선택형일때
                        category === "select" && (
                          <div>
                            선택 안
                            <button onClick={onAddSelectCountClickHandler}>
                              선택 값 추가
                            </button>
                            {selectCount.map((selectCount, index) => (
                              <div>
                                <div key={index}>
                                  <input
                                    type="text"
                                    placeholder="선택값을 입력하세요."
                                    value={selectCount}
                                    onChange={(e) =>
                                      onSelectCountChangeHandler(
                                        index,
                                        e.target.value,
                                      )
                                    }
                                  />
                                  <button>X</button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )
                      }
                    </tr>
                  </div>
                </div>
              ))}
            </div>
          </tr>
          <div className="row-array">
            <tr>
              <button
                onClick={onViewNextPageButtonClickHandler.bind(
                  this,
                  "firstPage",
                )}
              >
                이전
              </button>
            </tr>
            <tr>
              <button>저장</button>
            </tr>
          </div>
        </tbody>
      )}
    </>
  );
};

export default DemondSurveyRegist;
