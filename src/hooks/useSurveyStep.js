import { useEffect, useState } from "react";
import { loadJSON, saveValue } from "../utils/surveyStorage";

export const useSurveyStep = (surveyId, fieldLength, isViewMode) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!surveyId) return;
    if (!fieldLength) return;

    const saved = loadJSON(`survey-step-${surveyId}`);

    if (saved !== null && saved >= 0 && saved < fieldLength) {
      setCurrentStep(saved);
    }
  }, [surveyId, fieldLength]);

  useEffect(() => {
    if (isViewMode) return;
    saveValue(`survey-step-${surveyId}`, currentStep);
  }, [currentStep, surveyId, isViewMode]);

  const moveStep = (next) => {
    if (next > currentStep + 1) return;
    setCurrentStep(next);
  };

  return {
    currentStep,
    setCurrentStep,
    moveStep,
  };
};
