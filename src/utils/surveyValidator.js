import { QUESTION_TYPE } from "./surveyConstants";

export const validateStep = (field, answers) => {
  const required = field.questions.filter((q) => q.requiredYn === "Y");

  for (const q of required) {
    const answer = answers[q.srvyQitemId];

    const isInput = q.qitemTypeName === QUESTION_TYPE.INPUT;
    const isCheckbox = q.qitemTypeName === QUESTION_TYPE.CHECKBOX;

    if (isInput && !answer?.answerText?.trim()) {
      alert(`${q.srvyQitem} 문항은 필수입니다.`);
      return false;
    }

    if (isCheckbox && !answer?.choiceIds?.length) {
      alert(`${q.srvyQitem} 문항은 필수입니다.`);
      return false;
    }

    if (!isInput && !isCheckbox && !answer?.choiceId) {
      alert(`${q.srvyQitem} 문항은 필수입니다.`);
      return false;
    }
  }

  return true;
};
