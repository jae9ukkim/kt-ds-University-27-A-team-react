import { useEffect, useState } from "react";
import { loadJSON, saveJSON } from "../utils/surveyStorage";
import { QUESTION_TYPE } from "../utils/surveyConstants";

export const useSurveyAnswers = (surveyId, isViewMode, serverAnswers) => {
  const [answers, setAnswers] = useState(() => {
    return loadJSON(`survey-${surveyId}`, {}) || {};
  });

  useEffect(() => {
    if (Object.keys(serverAnswers).length) {
      setAnswers(serverAnswers);
    }
  }, [serverAnswers]);

  useEffect(() => {
    if (isViewMode) return;
    saveJSON(`survey-${surveyId}`, answers);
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
