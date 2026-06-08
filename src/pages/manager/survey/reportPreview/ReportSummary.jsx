const ReportSummary = ({ report }) => {
  const scaleQuestionCount = new Set(
    report?.scale?.map((item) => `${item.displayOrder}_${item.question}`),
  ).size;

  const choiceQuestionCount = new Set(
    report?.choice?.map((item) => `${item.displayOrder}_${item.question}`),
  ).size;

  const textQuestionCount = new Set(
    report?.text?.map((item) => `${item.displayOrder}_${item.question}`),
  ).size;

  const totalQuestionCount =
    scaleQuestionCount + choiceQuestionCount + textQuestionCount;

  const surveyCount = Math.max(
    ...[
      ...(report?.scale ?? []).map((item) => item.lvl),
      ...(report?.choice ?? []).map((item) => item.lvl),
      ...(report?.text ?? []).map((item) => item.lvl),
    ],
    0,
  );

  return (
    <section className="report-summary">
      <div className="summary-card">
        <span>비교 설문</span>
        <strong>{surveyCount}회</strong>
      </div>

      <div className="summary-card">
        <span>총 문항 수</span>
        <strong>{totalQuestionCount}개</strong>
      </div>

      <div className="summary-card">
        <span>척도형</span>
        <strong>{scaleQuestionCount}개</strong>
      </div>

      <div className="summary-card">
        <span>선택형</span>
        <strong>{choiceQuestionCount}개</strong>
      </div>

      <div className="summary-card">
        <span>입력형</span>
        <strong>{textQuestionCount}개</strong>
      </div>
    </section>
  );
};

export default ReportSummary;
