import { useState } from 'react';
import type { IncorrectAnswer } from '../types';

interface Props {
  score: number;
  total: number;
  percentage: number;
  incorrectAnswers: IncorrectAnswer[];
}

export const EmailForm: React.FC<Props> = ({
  score,
  total,
  percentage,
  incorrectAnswers,
}) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Please enter an email address' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const emailData = {
        email,
        score,
        total,
        percentage,
        incorrectAnswers: incorrectAnswers.map(
          (a) => `${a.word} - Your answer: ${a.userAnswer}`
        ).join('\n'),
        timestamp: new Date().toLocaleString(),
      };

      const backendUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
      const response = await fetch(`${backendUrl}/api/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `Results sent to ${email}!`,
        });
        setEmail('');
      } else {
        const error = await response.json();
        setMessage({
          type: 'error',
          text: error.message || 'Failed to send email',
        });
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: 'Error sending email. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="email-section">
      <h3>Send Results via Email (Optional)</h3>
      <form onSubmit={handleSubmit} className="email-form">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="email-input"
          disabled={loading}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || !email.trim()}
        >
          {loading ? 'Sending...' : 'Send Results'}
        </button>
      </form>
      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
    </div>
  );
};
