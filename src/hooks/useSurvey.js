import { useEffect, useState } from "react";
import { mapServerAnswers } from "../utils/surveyMapper";
import { fetchSurveyById } from "../pages/member/survey/fetch/fetchSurveys";
import { isSurveyExpired } from "../pages/member/survey/data/surveyColumns";

export const useSurvey = (surveyId) => {
  const [survey, setSurvey] = useState(null);
  const [answersFromServer, setAnswersFromServer] = useState({});

  const isExpired = survey?.endDt ? isSurveyExpired(survey.endDt) : false;

  const isViewMode =
    survey?.srvyRspStatus === "SUBMITTED" ||
    survey?.srvyRspStatus === "CANCELED" ||
    survey?.srvyRspStatus === "EXPIRED" ||
    isExpired;

  useEffect(() => {
    if (!surveyId) return;

    const load = async () => {
      const data = await fetchSurveyById(surveyId);

      setSurvey(data);

      if (
        data?.srvyRspStatus === "SUBMITTED" ||
        data?.srvyRspStatus === "CANCELED" ||
        isSurveyExpired(data?.endDt)
      ) {
        setAnswersFromServer(mapServerAnswers(data));
      }
    };

    load();
  }, [surveyId]);

  return {
    survey,
    setSurvey,
    answersFromServer,
    isExpired,
    isViewMode,
  };
};
