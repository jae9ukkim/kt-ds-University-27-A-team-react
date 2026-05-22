import { useState } from "react";

const useEnvPanelError = () => {
  const [error, setError] = useState(null);

  const clearError = () => {
    setError(null);
  };

  return {
    error,
    setError,
    clearError,
  };
};

export default useEnvPanelError;
