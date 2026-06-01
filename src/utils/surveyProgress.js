import { QUESTION_TYPE } from "./surveyConstants";

export const isAnswered = (question, answer) => {
  if (question.requiredYn !== "Y") return true;

  if (!answer) return false;

  const type = question.qitemTypeName;

  // 주관식
  if (type === QUESTION_TYPE.INPUT) {
    return !!answer?.answerText?.trim();
  }

  // 다중선택
  if (type === QUESTION_TYPE.CHECKBOX) {
    return Array.isArray(answer?.choiceIds) && answer.choiceIds.length > 0;
  }

  // 단일 선택 / 척도
  return !!answer?.choiceId;
};
