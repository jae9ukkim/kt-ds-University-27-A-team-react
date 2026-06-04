import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  cancelSurvey,
  createSurvey,
  fetchSurveyById,
  saveSurveyDraft,
  startSurvey,
} from "../../../../services/surveyApi";
import { isSurveyExpired } from "../data/surveyColumns";

export const QUESTION_TYPE = {
  INPUT: "입력형",
  RADIO: "선택형",
  CHECKBOX: "다중선택형",
  SCALE: "척도형",
};

const useSurveyDetail = () => {
  const [srvyRspId, setSrvyRspId] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [survey, setSurvey] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { surveyId } = useParams();
  const navigate = useNavigate();

  const STORAGE_KEYS = {
    ANSWERS: `survey-${surveyId}`,
    STEP: `survey-step-${surveyId}`,
    RESPONSE: `survey-response-${surveyId}`,
    TOKEN: `survey-token-${surveyId}`,
  };

  const clearStorage = () => {
    localStorage.removeItem(STORAGE_KEYS.ANSWERS);
    localStorage.removeItem(STORAGE_KEYS.STEP);
    localStorage.removeItem(STORAGE_KEYS.RESPONSE);
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
  };

  const [answers, setAnswers] = useState(() => {
    try {
      const savedAnswers = localStorage.getItem(STORAGE_KEYS.ANSWERS);
      return savedAnswers ? JSON.parse(savedAnswers) : {};
    } catch (error) {
      return {};
    }
  });

  const isExpired = survey?.endDt ? isSurveyExpired(survey.endDt) : false;
  const isViewMode =
    survey?.srvyRspStatus === "SUBMITTED" ||
    survey?.srvyRspStatus === "CANCELED" ||
    survey?.srvyRspStatus === "EXPIRED" ||
    isExpired;

  const currentField = survey?.fields?.[currentStep];

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/survey");
  };

  useEffect(() => {
    const fetchSurvey = async () => {
      try {
        const data = await fetchSurveyById(surveyId);
        const expired = isSurveyExpired(data?.endDt);
        setSurvey(data);

        if (
          data?.srvyRspStatus === "SUBMITTED" ||
          data?.srvyRspStatus === "CANCELED" ||
          expired
        ) {
          const parsedAnswers = {};
          data.fields?.forEach((field) => {
            field.questions?.forEach((question) => {
              const questionAnswers = question.answers || [];
              if (!questionAnswers.length) return;

              const isCheckbox =
                question.qitemTypeName === QUESTION_TYPE.CHECKBOX;
              if (isCheckbox) {
                parsedAnswers[question.srvyQitemId] = {
                  choiceIds: questionAnswers
                    .map((a) => a.choiceId)
                    .filter(Boolean),
                };
              } else {
                const answer = questionAnswers[0];
                parsedAnswers[question.srvyQitemId] = {
                  answerText: answer?.answerText ?? "",
                  choiceId: answer?.choiceId ?? "",
                };
              }
            });
          });
          setAnswers(parsedAnswers);
        }
      } catch (error) {
        console.error("설문 조회 실패", error);
      }
    };
    fetchSurvey();
  }, [surveyId]);

  useEffect(() => {
    if (!survey?.fields) return;
    const savedStep = localStorage.getItem(STORAGE_KEYS.STEP);
    if (savedStep !== null) {
      const parsedStep = Number(savedStep);
      if (
        !Number.isNaN(parsedStep) &&
        parsedStep >= 0 &&
        parsedStep < survey?.fields?.length
      ) {
        setCurrentStep(parsedStep);
      }
    }
  }, [surveyId, survey?.fields?.length]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  useEffect(() => {
    if (!survey || isViewMode || srvyRspId) return;
    const saved = localStorage.getItem(STORAGE_KEYS.RESPONSE);
    if (saved) {
      setSrvyRspId(saved);
      return;
    }
    const run = async () => {
      try {
        const response = await startSurvey(surveyId);
        setSrvyRspId(response.srvyRspId);
        localStorage.setItem(STORAGE_KEYS.RESPONSE, response.srvyRspId);
        if (response?.accessToken) {
          localStorage.setItem(STORAGE_KEYS.TOKEN, response.accessToken);
        }
      } catch (error) {
        console.error("설문 시작 실패", error);
      }
    };
    run();
  }, [survey, surveyId, isViewMode, srvyRspId]);

  useEffect(() => {
    if (!surveyId || isViewMode) return;
    localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(answers));
  }, [answers, surveyId, isViewMode]);

  useEffect(() => {
    if (!surveyId || isViewMode) return;
    localStorage.setItem(STORAGE_KEYS.STEP, String(currentStep));
  }, [currentStep, surveyId, isViewMode]);

  const handleChange = (questionId, value, qitemTypeName) => {
    if (isViewMode) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: {
        ...prev[questionId],
        ...(qitemTypeName === QUESTION_TYPE.INPUT
          ? { answerText: value }
          : { choiceId: value }),
      },
    }));
  };

  const handleCheckboxChange = (questionId, value, checked) => {
    if (isViewMode) return;
    setAnswers((prev) => {
      const current = prev[questionId]?.choiceIds || [];
      let updated = checked
        ? current.includes(value)
          ? current
          : [...current, value]
        : current.filter((id) => id !== value);
      return { ...prev, [questionId]: { choiceIds: updated } };
    });
  };

  const validateCurrentStep = () => {
    if (!currentField) return false;
    const requiredQuestions = currentField.questions.filter(
      (q) => q.requiredYn === "Y",
    );
    for (const question of requiredQuestions) {
      const answer = answers[question.srvyQitemId];
      const isSubjective = question.qitemTypeName === QUESTION_TYPE.INPUT;
      const isCheckbox = question.qitemTypeName === QUESTION_TYPE.CHECKBOX;

      if (isSubjective && !answer?.answerText?.trim()) {
        alert(`${question.srvyQitem} 문항은 필수입니다.`);
        return false;
      }
      if (isCheckbox && (!answer?.choiceIds || answer.choiceIds.length === 0)) {
        alert(`${question.srvyQitem} 문항은 필수입니다.`);
        return false;
      }
      if (!isSubjective && !isCheckbox && !answer?.choiceId) {
        alert(`${question.srvyQitem} 문항은 필수입니다.`);
        return false;
      }
    }
    return true;
  };

  const createPayload = () => ({
    srvyRspId,
    lastPositionStep: currentStep,
    lastPositionId: currentField?.questions?.at(-1)?.srvyQitemId ?? null,
    answers: Object.entries(answers).flatMap(([questionId, answer]) => {
      if (answer?.choiceIds && Array.isArray(answer.choiceIds)) {
        if (answer.choiceIds.length === 0) return [];
        return answer.choiceIds.map((choiceId) => ({
          srvyQitemId: questionId,
          answerText: null,
          choiceId,
        }));
      }
      return [
        {
          srvyQitemId: questionId,
          answerText: answer?.answerText ?? null,
          choiceId: answer?.choiceId ?? null,
        },
      ];
    }),
  });

  const submitSurvey = async () => {
    if (isViewMode || isSubmitting) return;
    try {
      setIsSubmitting(true);
      if (!srvyRspId) return;
      await createSurvey(surveyId, createPayload());
      alert("설문이 제출되었습니다.");
      clearStorage();
      goBack();
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const cancelOnClickHandler = async () => {
    if (isViewMode || isSubmitting) return;
    if (
      !window.confirm(
        "설문을 취소하시겠습니까?\n취소 시 다시 응답할 수 없습니다.",
      )
    )
      return;
    try {
      setIsSubmitting(true);
      await cancelSurvey(surveyId);
      clearStorage();
      alert("설문 응답이 취소되었습니다.");
      goBack();
    } catch (error) {
      console.error("설문 취소 실패", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const tempSaveHandler = async () => {
    if (isViewMode || isSubmitting) return;
    try {
      setIsSubmitting(true);
      await saveSurveyDraft(surveyId, createPayload());
      alert("임시 저장 완료되었습니다.");
    } catch (error) {
      alert("임시 저장 실패");
    } finally {
      setIsSubmitting(false);
    }
  };

  const moveStep = (nextStep) => {
    if (nextStep > currentStep + 1) return;
    if (nextStep > currentStep && !validateCurrentStep()) return;
    setCurrentStep(nextStep);
  };

  return {
    survey,
    answers,
    currentStep,
    currentField,
    isViewMode,
    isExpired,
    isSubmitting,
    setCurrentStep,
    handleChange,
    handleCheckboxChange,
    validateCurrentStep,
    submitSurvey,
    cancelOnClickHandler,
    tempSaveHandler,
    moveStep,
    goBack,
  };
};

export default useSurveyDetail;
