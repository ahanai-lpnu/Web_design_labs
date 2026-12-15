import React from "react";

const ErrorBanner = ({ message, onRetry, onClose, className = "" }) => {
  if (!message) return null;

  return (
    <div className={`alert-error ${className}`.trim()} role="alert">
      <span>{message}</span>
      <div className="alert-actions">
        {onRetry && (
          <button
            type="button"
            className="alert-retry"
            onClick={onRetry}
          >
            Retry
          </button>
        )}
        {onClose && (
          <button
            type="button"
            className="alert-close"
            onClick={onClose}
            aria-label="Close error message"
          >
            &times;
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorBanner;