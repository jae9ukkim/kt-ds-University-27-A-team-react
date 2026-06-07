const ReportSummary = ({ summary }) => {
  return (
    <div className="report-summary">
      <h2>{summary.surveyTitle}</h2>
      <p>{summary.surveyId}</p>
    </div>
  );
};

export default ReportSummary;
