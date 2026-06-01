import { useEffect, useState } from "react";
import { loadJSON, saveJSON } from "../utils/surveyStorage";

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

  return { answers, setAnswers };
};
