import React from "react";

const ErrorPage = ({errorMessage ,onRetry }) => {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Something went wrong!</h1>
      <p className="text-lg py-2">Please try again.</p>
      <p className="text-red-600 py-3">{errorMessage}</p>
      <button className="p-4 font-medium text-xl" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
};

export default ErrorPage;
