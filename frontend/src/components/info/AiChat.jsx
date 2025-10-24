import { useState, useRef, useEffect } from "react";
import API from "../../services/api";

export default function AIChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [conversationHistory, setConversationHistory] = useState([]);
  const chatEndRef = useRef(null);

  // Auto scroll to latest message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userMessage }]);
    setInput("");
    setLoading(true);

    try {
      const res = await API.post("/chat/stream", {
        message: userMessage,
        conversationHistory,
      });

      const aiReply = res.data.reply;

      setMessages((prev) => [...prev, { sender: "ai", text: aiReply }]);
      setConversationHistory((prev) => [
        ...prev,
        { role: "user", content: userMessage },
        { role: "model", content: aiReply },
      ]);
    } catch (err) {
      const errorMessage =
        err.response?.data?.reply ||
        err.response?.data?.details ||
        "Oops! Something went wrong. Please try again.";

      setMessages((prev) => [...prev, { sender: "ai", text: errorMessage }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setConversationHistory([]);
  };

  return (
    <section className="py-16 px-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-3xl font-bold flex-1 text-center">Ask AI</h2>
        {messages.length > 0 && (
          <button
            onClick={handleClearChat}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded text-sm"
          >
            Clear Chat
          </button>
        )}
      </div>

      <div className="border rounded p-4 h-96 overflow-y-auto mb-4 bg-gray-50">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <svg
              className="w-16 h-16 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
              />
            </svg>
            <p>Ask any question</p>
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className={`my-2 p-3 rounded max-w-[80%] ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white ml-auto text-right"
                  : "bg-gray-200 text-gray-900 mr-auto text-left"
              }`}
            >
              <div className="whitespace-pre-wrap">{msg.text}</div>
            </div>
          ))
        )}

        {loading && (
          <div className="my-2 p-3 rounded max-w-[80%] bg-gray-200 text-gray-900 mr-auto text-left">
            <div className="flex items-center gap-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                ></div>
                <div
                  className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                ></div>
              </div>
              <span className="text-sm">AI is thinking...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        placeholder="Type your question here... (Press Enter to send)"
        className="w-full p-4 border rounded mb-2 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        rows={3}
      />

      <button
        onClick={handleSend}
        disabled={loading || !input.trim()}
        className={`w-full py-3 rounded text-white font-semibold transition-colors ${
          loading || !input.trim()
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
            Thinking...
          </span>
        ) : (
          "Ask AI"
        )}
      </button>
    </section>
  );
}
