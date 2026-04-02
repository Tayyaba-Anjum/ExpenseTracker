import React from "react";

const BudgetAI = ({ getAdvice, advice, loading }) => {
  const formattedAdvice = advice
    ? advice.split("\n").filter((line) => line.trim() !== "")
    : [];

  return (
    <div className="container mt-4">
      <div className="card shadow-lg border-0 rounded-4 p-4">
        {/* Title */}
        <h4 className="mb-3 fw-bold text-center">💡 Smart Budget Insights</h4>

        {/* Button */}
        <div className="d-flex justify-content-center mb-3">
          <button
            className="btn btn-dark px-4 py-2 rounded-3"
            onClick={getAdvice}
            disabled={loading}
          >
            {loading ? "Analyzing..." : "Get AI Suggestions"}
          </button>
        </div>

        {/* Loader */}
        {loading && (
          <div className="text-center">
            <div className="spinner-border text-dark"></div>
          </div>
        )}

        {/* Advice Output */}
        {!loading && formattedAdvice.length > 0 && (
          <div className="mt-3">
            {formattedAdvice.map((point, index) => (
              <div
                key={index}
                className="p-3 mb-2 rounded-3"
                style={{
                  backgroundColor: "#f8f9fa",
                  borderLeft: "5px solid #212529",
                }}
              >
                {point}
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && formattedAdvice.length === 0 && (
          <p className="text-muted text-center mt-2">
            Click the button to get personalized budget advice.
          </p>
        )}
      </div>
    </div>
  );
};

export default BudgetAI;
