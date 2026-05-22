const EnvErrorMessage = ({ error, onClose }) => {
  if (!error) {
    return null;
  }

  return (
    <div className="modal">
      <p>{error}</p>
      <button type="button" onClick={onClose}>
        닫기
      </button>
    </div>
  );
};

export default EnvErrorMessage;
