import { useState } from 'react';

const CodeOutput = ({ code, className }) => {
  const [buttonText, setButtonText] = useState('Copy');

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setButtonText('Copied!');
      setTimeout(() => {
        setButtonText('Copy');
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  };

  return (
    <aside className={`${className} flex flex-col`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-[var(--color-text-primary)]">Generated Python Code</h2>
        <button 
          onClick={handleCopy}
          className="bg-[var(--color-panel-header)] hover:bg-[var(--color-accent)] text-[var(--color-text-primary)] font-bold py-1 px-3 rounded text-sm"
        >
          {buttonText}
        </button>
      </div>
      <pre className="bg-[var(--color-background)] rounded p-2 flex-1 overflow-auto text-sm text-[var(--color-text-primary)] whitespace-pre-wrap">
        {code}
      </pre>
    </aside>
  );
};

export default CodeOutput;