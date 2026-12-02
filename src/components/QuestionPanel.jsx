import "../styles/questionPanel.css";

function QuestionPanel({
  question,
  setQuestion,
  textareaRef,
  isInterviewRunning,
  loading,
  generateAnswer,
  clearQuestionAndAnswer,
  screenshotImage,
  onTakeScreenshot,
  onRemoveScreenshot,
}) {
  const handleKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      if (!loading && (question.trim() || screenshotImage)) {
        generateAnswer();
      }
    }
  };

  return (
    <div className="question-panel">
      <div className="question-header">
        <h2 className="panel-title">Question</h2>
        {isInterviewRunning && (
          <span
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#22c55e",
              marginLeft: "auto",
            }}
          >
            ● Listening
          </span>
        )}
      </div>

      <div className="question-content">
        <textarea
          ref={textareaRef}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="The interviewer's question will appear here... (Ctrl + Enter to generate)"
          className="question-box"
        />

        {screenshotImage && (
          <div className="screenshot-preview-bar">
            <span className="screenshot-badge-text">📸 Attached:</span>
            <img
              src={screenshotImage}
              alt="Screenshot preview"
              className="screenshot-thumb"
            />
            <button
              type="button"
              onClick={onRemoveScreenshot}
              disabled={loading}
              className="screenshot-remove-btn"
            >
              ✕ Remove
            </button>
          </div>
        )}
      </div>

      <div className="question-footer">
        {/* Top Row: Clear and Generate Answer */}
        <div className="footer-top-row">
          <button
            type="button"
            className="clear-btn"
            onClick={clearQuestionAndAnswer}
          >
            🗑 Clear
          </button>

          <button
            type="button"
            disabled={loading || (!question.trim() && !screenshotImage)}
            onClick={generateAnswer}
            className="generate-btn"
          >
            {loading ? "⚡ Generating..." : "✨ Generate Answer"}
          </button>
        </div>

        {/* Bottom Row: Dedicated Screenshot Button */}
        <button
          type="button"
          onClick={onTakeScreenshot}
          className={`screenshot-btn ${screenshotImage ? "screenshot-attached" : ""}`}
          disabled={loading}
        >
          {screenshotImage ? "✓ Screen Attached" : "📸 Take Screenshot"}
        </button>
      </div>
    </div>
  );
}

export default QuestionPanel;