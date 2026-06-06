import { useEffect, useState } from "react";
import { fetchSurveyById, startSurvey } from "@api/SurveysMemberfetch";
import { isSurveyExpired } from "../pages/member/survey/data/surveyColumns";

export const useSurvey = (surveyId) => {
  const [survey, setSurvey] = useState(null);
  const [answersFromServer, setAnswersFromServer] = useState({});
  const [srvyRspId, setSrvyRspId] = useState(null);

  const isExpired = survey?.endDt ? isSurveyExpired(survey.endDt) : false;

  const isViewMode =
    survey?.srvyRspStatus === "SUBMITTED" ||
    survey?.srvyRspStatus === "CANCELED" ||
    survey?.srvyRspStatus === "EXPIRED" ||
    isExpired;

  const statusMessageClass =
    survey?.srvyRspStatus === "SUBMITTED"
      ? "success"
      : survey?.srvyRspStatus === "CANCELED"
        ? "danger"
        : survey?.srvyRspStatus === "EXPIRED"
          ? "warning"
          : "default";

  useEffect(() => {
    if (!surveyId) return;

    const init = async () => {
      const data = await fetchSurveyById(surveyId);
      setSurvey(data);

      // 이미 진행중이면 그대로 사용
      if (data?.srvyRspId) {
        setSrvyRspId(data.srvyRspId);
        return;
      }

      // 없으면 start
      const res = await startSurvey(surveyId);
      console.log("startSurvey response:", res);

      const newId =
        res?.srvyRspId || res?.data?.srvyRspId || res?.result?.srvyRspId;

      if (!newId) {
        console.error("startSurvey 응답 구조 확인 필요:", res);
        return;
      }

      setSrvyRspId(newId);
    };

    init();
  }, [surveyId]);

  return {
    survey,
    setSurvey,
    answersFromServer,
    isExpired,
    isViewMode,
    srvyRspId,
    statusMessageClass,
  };
};
