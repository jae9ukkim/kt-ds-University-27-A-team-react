import {
  createSurvey,
  saveSurveyDraft,
  cancelSurvey,
} from "../pages/member/survey/fetch/fetchSurveys";
import { createSurveyPayload } from "../utils/surveyPayload";
import { clearSurveyStorage } from "../utils/surveyStorage";

export const useSurveySubmit = ({
  surveyId,
  srvyRspId,
  currentStep,
  currentField,
  answers,
  storageKeys,
  goBack,
  isViewMode,
}) => {
  const submit = async () => {
    if (isViewMode) return;

    const payload = createSurveyPayload({
      srvyRspId,
      currentStep,
      currentField,
      answers,
    });

    await createSurvey(surveyId, payload);

    clearSurveyStorage(storageKeys);
    goBack();
  };

  const tempSave = async () => {
    const payload = createSurveyPayload({
      srvyRspId,
      currentStep,
      currentField,
      answers,
    });

    await saveSurveyDraft(surveyId, payload);
  };

  const cancel = async () => {
    await cancelSurvey(surveyId);
    clearSurveyStorage(storageKeys);
    goBack();
  };

  return { submit, tempSave, cancel };
};
