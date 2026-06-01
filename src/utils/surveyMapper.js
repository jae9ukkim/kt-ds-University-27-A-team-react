import { QUESTION_TYPE } from "./surveyConstants";

export const mapServerAnswers = (data) => {
  const parsed = {};

  data.fields?.forEach((field) => {
    field.questions?.forEach((question) => {
      const answers = question.answers || [];
      if (!answers.length) return;

      const isCheckbox = question.qitemTypeName === QUESTION_TYPE.CHECKBOX;

      if (isCheckbox) {
        parsed[question.srvyQitemId] = {
          choiceIds: answers.map((a) => a.choiceId).filter(Boolean),
        };
      } else {
        const a = answers[0];
        parsed[question.srvyQitemId] = {
          answerText: a?.answerText ?? "",
          choiceId: a?.choiceId ?? "",
        };
      }
    });
  });

  return parsed;
};
