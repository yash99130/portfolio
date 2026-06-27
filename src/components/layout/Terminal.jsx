import { useCallback, useEffect, useRef, useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { terminalCommands } from '../../data/terminalData';

function processCommand(input) {
  const trimmed = input.trim().toLowerCase();
  const cmd = trimmed.split(/\s+/)[0];

  if (!trimmed) return [];
  if (cmd === 'clear') return null;
  if (terminalCommands[cmd]) return terminalCommands[cmd]();
  return [
    `<span class="term-error">zsh: command not found: ${cmd}</span>`,
    '<span class="term-out">Type <span class="term-cmd-hl">help</span> for available commands.</span>',
  ];
}

function OutputBlock({ input, lines, showPrompt = true }) {
  return (
    <>
      {showPrompt && input && (
        <div className="terminal-line terminal-output">
          <span className="terminal-prompt">$</span>{' '}
          <span className="term-cmd">{input}</span>
        </div>
      )}
      {lines && lines.length > 0 && (
        <div className="terminal-line terminal-output">
          {lines.map((line, index) =>
            line ? (
              <span
                key={index}
                className="term-out"
                dangerouslySetInnerHTML={{ __html: `${line}<br />` }}
              />
            ) : (
              <br key={index} />
            )
          )}
        </div>
      )}
    </>
  );
}

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState([]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [input, setInput] = useState('');
  const [bannerShown, setBannerShown] = useState(false);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, []);

  const closeTerminal = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleTerminal = useCallback(() => {
    setOpen((isOpen) => !isOpen);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, scrollToBottom]);

  useEffect(() => {
    if (!open) return;

    const timer = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    if (!history.length) {
      setHistory([{ type: 'welcome' }]);
    }

    return () => cancelAnimationFrame(timer);
  }, [open, history.length]);

  useEffect(() => {
    if (!open || bannerShown) return;

    const timer = setTimeout(() => {
      const lines = terminalCommands.banner();
      setHistory((prev) => [...prev, { type: 'banner', lines }]);
      setBannerShown(true);
    }, 600);

    return () => clearTimeout(timer);
  }, [open, bannerShown]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeTerminal();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeTerminal]);

  const runCommand = (value) => {
    const lines = processCommand(value);

    if (lines === null) {
      setHistory([{ type: 'welcome' }]);
      return;
    }

    setHistory((prev) => [...prev, { type: 'output', input: value, lines }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const value = input.trim();
      if (value) {
        setCmdHistory((prev) => {
          const next = [...prev, input];
          setHistoryIndex(next.length);
          return next;
        });
        runCommand(input);
        setInput('');
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const newIndex = Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(cmdHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < cmdHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(cmdHistory[newIndex]);
      } else {
        setHistoryIndex(cmdHistory.length);
        setInput('');
      }
    }
  };

  return (
    <>
      <button
        type="button"
        className={`terminal-fab${open ? ' open' : ''}`}
        id="terminalFab"
        aria-label={open ? 'Close terminal' : 'Open terminal'}
        aria-expanded={open}
        onClick={toggleTerminal}
      >
        {open ? <i className="fas fa-times" /> : <span className="terminal-fab-icon">&gt;_</span>}
      </button>

      <div
        className={`terminal-overlay${open ? ' open' : ''}`}
        aria-hidden={!open}
        onClick={closeTerminal}
      >
        <div
          className={`terminal${open ? ' open' : ''}`}
          id="terminal"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio terminal"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <button
                type="button"
                className="terminal-dot dot-red"
                aria-label="Close terminal"
                onClick={closeTerminal}
              />
              <span className="terminal-dot dot-yellow" aria-hidden="true" />
              <span className="terminal-dot dot-green" aria-hidden="true" />
            </div>
            <div className="terminal-title">
              {siteConfig.name.toLowerCase().split(' ')[0]} — zsh
            </div>
          </div>

          <div className="terminal-body" id="terminalBody" ref={bodyRef}>
            <div className="terminal-welcome-block">
              <p className="terminal-welcome-title">Welcome to Yash&apos;s Terminal</p>
              <p className="terminal-welcome-sub">
                Type <span className="term-cmd-hl">help</span> to see available commands.
              </p>
            </div>

            {history.map((entry, index) => {
              if (entry.type === 'welcome') return null;
              if (entry.type === 'banner') {
                return <OutputBlock key={index} input="" lines={entry.lines} showPrompt={false} />;
              }
              return <OutputBlock key={index} input={entry.input} lines={entry.lines} />;
            })}
          </div>

          <div className="terminal-input-line">
            <span className="terminal-prompt">$</span>
            <input
              ref={inputRef}
              type="text"
              className="terminal-input"
              id="terminalInput"
              placeholder="type help"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={!open}
            />
          </div>
        </div>
      </div>
    </>
  );
}
