import { useEffect, useState } from "react";
import { saveJSON } from "../utils/surveyStorage";
import { QUESTION_TYPE } from "../utils/surveyConstants";

export const useSurveyAnswers = (surveyId, isViewMode, serverAnswers) => {
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (!Array.isArray(serverAnswers) || serverAnswers.length === 0) return;

    const normalized = serverAnswers.reduce((acc, item) => {
      const qId = item.srvyQitemId;

      if (!acc[qId]) {
        acc[qId] = {
          answerText: item.answerText ?? "",
          choiceId: item.choiceId ?? null,
          choiceIds: [],
        };
      }

      // 객관식/체크박스 ID가 있다면 choiceIds 배열에 누적
      if (item.choiceId) {
        if (!acc[qId].choiceIds.includes(item.choiceId)) {
          acc[qId].choiceIds.push(item.choiceId);
        }
        // 단일 선택형을 위해 첫번째 choiceId도 유지
        acc[qId].choiceId = item.choiceId;
      }

      // 주관식 텍스트 업데이트
      if (item.answerText) {
        acc[qId].answerText = item.answerText;
      }

      return acc;
    }, {});

    setAnswers(normalized);
  }, [serverAnswers]);

  console.log("serverAnswers", serverAnswers);

  useEffect(() => {
    if (isViewMode) return;
    saveJSON(`survey-${surveyId}`, answers);
    console.log("normalized", answers);
  }, [answers, surveyId, isViewMode]);

  const handleChange = (questionId, value, type) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]:
        type === QUESTION_TYPE.INPUT
          ? {
              ...prev[questionId],
              answerText: value,
            }
          : {
              ...prev[questionId],
              choiceId: value,
            },
    }));
  };

  const handleCheckboxChange = (questionId, value, checked) => {
    setAnswers((prev) => {
      const current = prev[questionId]?.choiceIds || [];

      return {
        ...prev,
        [questionId]: {
          ...prev[questionId],
          choiceIds: checked
            ? [...current, value]
            : current.filter((id) => id !== value),
        },
      };
    });
  };

  return {
    answers,
    setAnswers,
    handleChange,
    handleCheckboxChange,
  };
};
