import { isAnswered } from "./surveyProgress";

export const calculateProgress = (survey, answers) => {
  const questions = survey.fields.flatMap((field) => field.questions);

  const required = questions.filter((q) => q.requiredYn === "Y");

  const answered = required.filter((q) =>
    isAnswered(q, answers[q.srvyQitemId]),
  );

  const total = required.length;

  return {
    progress: total === 0 ? 0 : Math.round((answered.length / total) * 100),
    answeredCount: answered.length,
    total,
  };
};
