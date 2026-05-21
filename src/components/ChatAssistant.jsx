import React, { useState, useRef, useEffect } from 'react';

// system prompt with all the property data baked in so the model can answer questions
const systemPrompt = `You are a helpful assistant for the UPYOG Property Tax Dashboard.
You have access to data about 1000 properties across 10 Indian cities.

Keep answers short (1-3 sentences). Be specific with numbers.

If someone asks about chart bars being taller, explain that taller bars = more properties or higher collection.

City-wise breakdown:
Delhi: 93 props, 51 approved, 24 rejected, 18 pending, ₹2,41,690 collected
Mumbai: 106 props, 67 approved, 14 rejected, 25 pending, ₹3,58,746 collected
Pune: 86 props, 50 approved, 16 rejected, 20 pending, ₹1,74,695 collected
Bengaluru: 101 props, 62 approved, 18 rejected, 21 pending, ₹2,53,905 collected
Chennai: 100 props, 64 approved, 18 rejected, 18 pending, ₹2,30,060 collected
Hyderabad: 91 props, 61 approved, 13 rejected, 17 pending, ₹1,99,490 collected
Ahmedabad: 108 props, 61 approved, 20 rejected, 27 pending, ₹1,86,940 collected
Kolkata: 106 props, 68 approved, 20 rejected, 18 pending, ₹2,25,127 collected
Jaipur: 100 props, 60 approved, 19 rejected, 21 pending, ₹1,44,490 collected
Lucknow: 109 props, 66 approved, 23 rejected, 20 pending, ₹1,65,027 collected

Quick facts: Total ₹23,80,170 collected. 61% overall approval rate. Mumbai has highest collection. Lucknow has most properties (109). Hyderabad best approval rate (67%).`;

const suggestedQuestions = [
  'Which city has the highest collection?',
  "Why is Mumbai's bar the tallest?",
  'Which city has the most rejections?',
  'Compare Pune and Jaipur registrations',
  'Which city has the best approval rate?',
];

export default function ChatAssistant({ T }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! Ask me anything about the UPYOG property tax data. You can also try one of the suggested questions below.' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef(null);

  // auto-scroll to bottom when new messages come in
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollTop = chatEndRef.current.scrollHeight;
    }
  }, [messages]);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  async function handleSend(text) {
    const msg = text || input;
    if (!msg.trim()) return;

    const updated = [...messages, { role: 'user', content: msg.trim() }];
    setMessages(updated);
    setInput('');
    setIsLoading(true);

    try {
      // build the conversation history for gemini (last 10 msgs only)
      const history = updated
        .filter(m => m.role === 'user' || m.role === 'assistant')
        .slice(-10)
        .map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        }));

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

      const resp = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: history,
          generationConfig: { maxOutputTokens: 250 }
        }),
      });

      if (!resp.ok) {
        const errBody = await resp.json().catch(() => ({}));
        throw new Error(errBody.error?.message || `API returned ${resp.status}`);
      }

      const data = await resp.json();
      const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, no response.';
      setMessages([...updated, { role: 'assistant', content: aiReply }]);
    } catch (err) {
      setMessages([...updated, { role: 'assistant', content: `❌ ${err.message}` }]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter' && !isLoading) handleSend();
  }

  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.border}`,
      borderRadius: 12, padding: 20,
      display: 'flex', flexDirection: 'column',
    }}>
      <h3 style={{ margin: '0 0 12px 0', fontSize: 15, fontWeight: 600, color: T.text }}>
        AI Assistant <span style={{ fontSize: 12, fontWeight: 400, color: T.textFaint }}>powered by Gemini</span>
      </h3>

      {/* chat messages area */}
      <div ref={chatEndRef} style={{
        height: 320, overflowY: 'auto', marginBottom: 12,
        display: 'flex', flexDirection: 'column', gap: 10, padding: '8px 4px',
      }}>
        {messages.map((m, idx) => (
          <div key={idx} style={{
            display: 'flex',
            justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
            alignItems: 'flex-start', gap: 8,
          }}>
            {m.role === 'assistant' && (
              <div style={{
                width: 28, height: 28, borderRadius: '50%', background: T.tabActive,
                color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, flexShrink: 0,
              }}>AI</div>
            )}
            <div style={{
              maxWidth: '75%', padding: '10px 14px', borderRadius: 12,
              fontSize: 13, lineHeight: 1.5,
              background: m.role === 'user' ? T.chatUserBg : T.chatAiBg,
              color: m.role === 'user' ? T.chatUserTx : T.text,
              borderTopLeftRadius: m.role === 'assistant' ? 4 : 12,
              borderTopRightRadius: m.role === 'user' ? 4 : 12,
            }}>{m.content}</div>
            {m.role === 'user' && (
              <div style={{
                width: 28, height: 28, borderRadius: '50%', background: T.chatUserBg,
                color: T.chatUserTx, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, flexShrink: 0,
              }}>U</div>
            )}
          </div>
        ))}
        {isLoading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: T.tabActive,
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, fontWeight: 700,
            }}>AI</div>
            <div style={{
              padding: '10px 14px', borderRadius: 12, background: T.chatAiBg,
              color: T.textMuted, fontSize: 13
            }}>Thinking...</div>
          </div>
        )}
      </div>

      {/* quick suggestion chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {suggestedQuestions.map((q, i) => (
          <button
            key={i}
            onClick={() => setInput(q)}
            style={{
              padding: '5px 12px', borderRadius: 16,
              border: `1px solid ${T.border2}`, background: T.surface2,
              color: T.textMuted, fontSize: 12, cursor: 'pointer',
              transition: 'background 0.2s', whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = T.tabActive; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.surface2; e.currentTarget.style.color = T.textMuted; }}
          >{q}</button>
        ))}
      </div>

      {/* input bar */}
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask about property tax data..."
          style={{
            flex: 1, padding: '10px 14px', borderRadius: 10,
            border: `1px solid ${T.border}`, background: T.inputBg,
            color: T.text, fontSize: 13, outline: 'none',
            transition: 'border-color 0.2s',
          }}
          onFocus={e => { e.currentTarget.style.borderColor = T.tabActive; }}
          onBlur={e => { e.currentTarget.style.borderColor = T.border; }}
        />
        <button
          onClick={() => handleSend()}
          disabled={isLoading || !input.trim()}
          style={{
            padding: '10px 20px', borderRadius: 10, border: 'none',
            background: T.tabActive, color: '#fff', fontWeight: 600,
            fontSize: 13,
            cursor: isLoading || !input.trim() ? 'not-allowed' : 'pointer',
            opacity: isLoading || !input.trim() ? 0.5 : 1,
            transition: 'opacity 0.2s',
          }}
        >Send</button>
      </div>
    </div>
  );
}