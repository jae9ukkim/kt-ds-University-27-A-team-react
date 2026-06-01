export const createSurveyPayload = ({
  srvyRspId,
  currentStep,
  currentField,
  answers,
}) => ({
  srvyRspId,
  lastPositionStep: currentStep,
  lastPositionId: currentField?.questions?.at(-1)?.srvyQitemId ?? null,

  answers: Object.entries(answers).flatMap(([questionId, answer]) => {
    if (Array.isArray(answer?.choiceIds)) {
      if (!answer.choiceIds.length) return [];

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
