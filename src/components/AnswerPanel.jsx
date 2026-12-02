import { useEffect, useRef, useState } from "react";
import "../styles/answerPanel.css";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function AnswerPanel({ answerData, loading, onDownloadReport, qaCount = 0 }) {
  const answerBodyRef = useRef(null);
  const previousAnswerRef = useRef("");
  const [copied, setCopied] = useState(false);

  const answerText = typeof answerData === "string" ? answerData : "";
  const hasAnswer = answerText.trim().length > 0;

  useEffect(() => {
    const previousAnswer = previousAnswerRef.current;

    const isNewAnswer =
      !answerText ||
      previousAnswer === "" ||
      (answerText !== previousAnswer && !answerText.startsWith(previousAnswer));

    if (isNewAnswer) {
      requestAnimationFrame(() => {
        if (answerBodyRef.current) {
          answerBodyRef.current.scrollTop = 0;
        }
      });
    }

    previousAnswerRef.current = answerText;
  }, [answerText]);

  const scrollToTop = () => {
    const answerBody = answerBodyRef.current;
    if (!answerBody) return;

    answerBody.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    answerBody.focus({ preventScroll: true });
  };

  const scrollToBottom = () => {
    const answerBody = answerBodyRef.current;
    if (!answerBody) return;

    answerBody.scrollTo({
      top: answerBody.scrollHeight,
      behavior: "smooth",
    });

    answerBody.focus({ preventScroll: true });
  };

  const handleAnswerKeyDown = (event) => {
    const answerBody = answerBodyRef.current;
    if (!answerBody) return;

    if (event.key === "Home" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      scrollToTop();
    }

    if (event.key === "End" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      scrollToBottom();
    }
  };

  const copyAnswer = () => {
    navigator.clipboard.writeText(answerText || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="answer-panel">
      <div className="answer-header">
        <h2 className="answer-title">Interview Answer</h2>

        {hasAnswer && (
          <div className="answer-scroll-actions">
            <button
              type="button"
              className="answer-scroll-btn"
              onClick={scrollToTop}
              title="Scroll answer to top"
            >
              ↑ Top
            </button>

            <button
              type="button"
              className="answer-scroll-btn"
              onClick={scrollToBottom}
              title="Scroll answer to bottom"
            >
              ↓ Bottom
            </button>
          </div>
        )}
      </div>

      <div
        ref={answerBodyRef}
        className="answer-body"
        tabIndex={0}
        onKeyDown={handleAnswerKeyDown}
        aria-label="Interview answer content"
      >
        {loading && !hasAnswer ? (
          <div className="loading-container">
            <div className="loader"></div>
            <div className="loading-text">AI is thinking...</div>
          </div>
        ) : !hasAnswer ? (
          <div className="empty-container">
            <h3>AI is waiting...</h3>
            <p>
              Ask a question or click
              <b> Generate Answer </b>
              to receive an interview-ready response.
            </p>
          </div>
        ) : (
          <div className="stream-card">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="markdown-h1">{children}</h1>
                ),
                h2: ({ children }) => (
                  <h2 className="markdown-h2">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="markdown-h3">{children}</h3>
                ),
                p: ({ children }) => (
                  <p className="markdown-p">{children}</p>
                ),
                li: ({ children }) => (
                  <li className="markdown-li">{children}</li>
                ),
                strong: ({ children }) => (
                  <strong className="markdown-strong">{children}</strong>
                ),
                code({ inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || "");
                  const codeText = String(children).replace(/\n$/, "");
                  const isBlock = !inline && (match || codeText.includes("\n"));

                  if (isBlock) {
                    return (
                      <div className="code-block-container">
                        <SyntaxHighlighter
                          style={oneDark}
                          language={match ? match[1] : "text"}
                          PreTag="div"
                          customStyle={{
                            borderRadius: "12px",
                            fontSize: "20px",
                            padding: "20px",
                            margin: "18px 0",
                            lineHeight: "1.7",
                            background: "#0d1117",
                            border: "1px solid rgba(148, 163, 184, 0.16)",
                          }}
                          codeTagProps={{
                            style: {
                              fontSize: "20px",
                              fontFamily:
                                "Consolas, Monaco, 'Courier New', Courier, monospace",
                            },
                          }}
                          {...props}
                        >
                          {codeText}
                        </SyntaxHighlighter>
                      </div>
                    );
                  }

                  return (
                    <code className="inline-code" {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {answerText}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {(hasAnswer || qaCount > 0) && (
        <div
          className="copy-footer"
          style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}
        >
          <button
            type="button"
            className="copy-btn"
            onClick={onDownloadReport}
            disabled={qaCount === 0}
            style={{
              background: qaCount > 0 ? "#16a34a" : "#334155",
              cursor: qaCount > 0 ? "pointer" : "not-allowed",
              opacity: qaCount > 0 ? 1 : 0.6,
            }}
          >
            📥 Download Q&A ({qaCount})
          </button>

          {hasAnswer && (
            <button
              type="button"
              className="copy-btn"
              onClick={copyAnswer}
            >
              {copied ? "✓ Copied" : "📋 Copy"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default AnswerPanel;