import React, { useState, useRef, useEffect } from 'react';

// Tombol salin dengan konfirmasi langsung di tombol (tanpa pop-up).
const CopyButton = ({ value, label = 'Salin', className = '' }) => {
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleCopy = async () => {
    const digits = value.replace(/\s/g, '');
    try {
      await navigator.clipboard.writeText(digits);
      setStatus('done');
    } catch (err) {
      setStatus('fail');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus('idle'), 2500);
  };

  const text = status === 'done' ? 'Tersalin' : status === 'fail' ? 'Gagal, salin manual' : label;

  return (
    <button type="button" onClick={handleCopy} className={className} aria-live="polite">
      {status === 'done' ? (
        <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
        </svg>
      ) : (
        <svg className="w-4 h-4 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
        </svg>
      )}
      {text}
    </button>
  );
};

export default CopyButton;
