import { useState } from 'react';

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', village: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="demo-form demo-form--success" role="status">
        <span className="demo-form__success-icon" aria-hidden="true">
          ✓
        </span>
        <p>
          <strong>धन्यवाद, {form.name || 'मित्र'}!</strong>
        </p>
        <p>यह काल्पनिक डेमो है — आपका संदेश सहेजा नहीं गया। वास्तविक आवेदन के लिए स्थानीय
          पंचायत से संपर्क करें।</p>
        <button type="button" className="btn btn--ghost" onClick={() => setSubmitted(false)}>
          फिर से भेजें
        </button>
      </div>
    );
  }

  return (
    <form className="demo-form" onSubmit={handleSubmit}>
      <label>
        <span>आपका नाम</span>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="उदा. गीता देवी"
          required
        />
      </label>
      <label>
        <span>गांव / वार्ड</span>
        <input
          type="text"
          value={form.village}
          onChange={(e) => setForm({ ...form, village: e.target.value })}
          placeholder="सूर्यपुरा — वार्ड ३"
        />
      </label>
      <label>
        <span>संदेश</span>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="आप किस विषय में जानकारी चाहते हैं?"
          required
        />
      </label>
      <button type="submit" className="btn btn--primary">
        डेमो संदेश भेजें
      </button>
    </form>
  );
}
