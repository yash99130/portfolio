import { useMemo, useState } from 'react';
import { useModal } from '../../context/ModalContext';
import { siteConfig } from '../../data/siteConfig';
import {
  BOOKING_DETAILS,
  formatDateKey,
  formatDisplayDate,
  formatShortDate,
  getTimeSlotsForDate,
  isDateAvailable,
} from '../../data/bookingData';
import ModalOverlay from './ModalOverlay';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function BookingSidebar({ step, selectedDate, selectedTime }) {
  return (
    <aside className="modal-sidebar">
      <div className="modal-brand">
        <div className="modal-brand-icon">{siteConfig.logo}</div>
        <span className="modal-brand-name">{siteConfig.name}</span>
      </div>

      <span className="modal-badge">
        <i className="fas fa-calendar-check" /> Free Discovery Call
      </span>

      <h2 className="modal-sidebar-title">Book a time that works for you</h2>
      <p className="modal-sidebar-desc">
        Pick a slot below and I&apos;ll send you a calendar invite with a Google Meet link right
        after.
      </p>

      <ul className="modal-detail-list">
        {BOOKING_DETAILS.map((item) => (
          <li key={item.label}>
            <span className="modal-detail-icon">
              <i className={item.icon} />
            </span>
            <div>
              <strong>{item.label}</strong>
              <span>{item.value}</span>
            </div>
          </li>
        ))}
      </ul>

      {selectedDate && selectedTime && step === 3 && (
        <div className="modal-selection-box">
          <span className="modal-selection-label">Your selection</span>
          <div className="modal-selection-values">
            <span>{formatShortDate(selectedDate)}</span>
            <span>{selectedTime}</span>
          </div>
        </div>
      )}

      <a href={siteConfig.emailHref} className="modal-sidebar-email">
        <span>Prefer email first?</span>
        <strong>{siteConfig.email}</strong>
        <i className="fas fa-arrow-right" />
      </a>
    </aside>
  );
}

function StepIndicator({ step }) {
  const steps = ['Select Date', 'Select Time', 'Your Details'];

  return (
    <div className="modal-steps">
      {steps.map((label, index) => {
        const num = index + 1;
        const done = step > num;
        const active = step === num;

        return (
          <div key={label} className={`modal-step${done ? ' done' : ''}${active ? ' active' : ''}`}>
            <span className="modal-step-num">
              {done ? <i className="fas fa-check" /> : num}
            </span>
            <span className="modal-step-label">{label}</span>
          </div>
        );
      })}
    </div>
  );
}

function CalendarStep({ viewDate, onViewChange, selectedDate, onSelectDate }) {
  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < startOffset; i += 1) cells.push(null);
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(new Date(year, month, day));
    }
    return cells;
  }, [viewDate]);

  const slotCounts = useMemo(() => {
    const counts = {};
    calendarDays.forEach((date) => {
      if (!date || !isDateAvailable(date)) return;
      const available = getTimeSlotsForDate(date).filter((s) => !s.booked).length;
      if (available > 0) counts[formatDateKey(date)] = available;
    });
    return counts;
  }, [calendarDays]);

  return (
    <div className="booking-calendar">
      <div className="booking-calendar-header">
        <button
          type="button"
          className="booking-nav-btn"
          onClick={() => onViewChange(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
          aria-label="Previous month"
        >
          <i className="fas fa-chevron-left" />
        </button>
        <h3>
          {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
        </h3>
        <button
          type="button"
          className="booking-nav-btn"
          onClick={() => onViewChange(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
          aria-label="Next month"
        >
          <i className="fas fa-chevron-right" />
        </button>
      </div>

      <div className="booking-weekdays">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="booking-days">
        {calendarDays.map((date, index) => {
          if (!date) return <span key={`empty-${index}`} className="booking-day empty" />;

          const available = isDateAvailable(date);
          const selected = selectedDate && formatDateKey(selectedDate) === formatDateKey(date);
          const slots = slotCounts[formatDateKey(date)];

          return (
            <button
              key={formatDateKey(date)}
              type="button"
              className={`booking-day${available ? ' available' : ''}${selected ? ' selected' : ''}`}
              disabled={!available}
              onClick={() => onSelectDate(date)}
            >
              <span>{date.getDate()}</span>
              {slots ? <em>{slots}</em> : null}
            </button>
          );
        })}
      </div>

      <div className="booking-legend">
        <span><i className="dot available" /> Available</span>
        <span><i className="dot booked" /> Booked</span>
      </div>
    </div>
  );
}

export default function BookNowModal() {
  const { bookOpen, closeBookModal } = useModal();
  const [step, setStep] = useState(1);
  const [viewDate, setViewDate] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [mode, setMode] = useState('manual');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const timeSlots = selectedDate ? getTimeSlotsForDate(selectedDate) : [];

  const resetAndClose = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedTime(null);
    setSubmitted(false);
    setForm({ name: '', email: '', message: '' });
    closeBookModal();
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!bookOpen) return null;

  return (
    <ModalOverlay open={bookOpen} onClose={resetAndClose} labelledBy="book-modal-title">
      <div className="modal-layout">
        <BookingSidebar step={step} selectedDate={selectedDate} selectedTime={selectedTime} />

        <div className="modal-main">
          <button type="button" className="modal-close" onClick={resetAndClose} aria-label="Close">
            <i className="fas fa-times" />
          </button>

          <div className="modal-mode-toggle">
            <button
              type="button"
              className={mode === 'manual' ? 'active' : ''}
              onClick={() => setMode('manual')}
            >
              <i className="fas fa-keyboard" /> Manual
            </button>
            <button type="button" className="disabled" disabled title="Coming soon">
              <i className="fas fa-microphone" /> AI Voice
            </button>
          </div>

          {submitted ? (
            <div className="modal-success">
              <div className="modal-success-icon">
                <i className="fas fa-check" />
              </div>
              <h3 id="book-modal-title">Booking confirmed!</h3>
              <p>
                Thanks {form.name.split(' ')[0] || 'there'}! A calendar invite for{' '}
                <strong>{selectedDate && formatDisplayDate(selectedDate)}</strong> at{' '}
                <strong>{selectedTime}</strong> will be sent to <strong>{form.email}</strong>.
              </p>
              <button type="button" className="modal-primary-btn" onClick={resetAndClose}>
                Done
              </button>
            </div>
          ) : (
            <>
              <StepIndicator step={step} />

              {step === 1 && (
                <div className="modal-step-content">
                  <CalendarStep
                    viewDate={viewDate}
                    onViewChange={setViewDate}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                  />
                  <div className="modal-step-actions">
                    <button
                      type="button"
                      className="modal-primary-btn"
                      disabled={!selectedDate}
                      onClick={() => setStep(2)}
                    >
                      Next <i className="fas fa-arrow-right" />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && selectedDate && (
                <div className="modal-step-content">
                  <div className="modal-selected-date">
                    <span>{formatDisplayDate(selectedDate)}</span>
                    <button type="button" onClick={() => setStep(1)}>Change</button>
                  </div>
                  <div className="booking-time-grid">
                    {timeSlots.map(({ time, booked }) => (
                      <button
                        key={time}
                        type="button"
                        className={`booking-time-slot${booked ? ' booked' : ''}${selectedTime === time ? ' selected' : ''}`}
                        disabled={booked}
                        onClick={() => setSelectedTime(time)}
                      >
                        <span>{time}</span>
                        {booked && <em>Booked</em>}
                      </button>
                    ))}
                  </div>
                  <div className="modal-step-actions split">
                    <button type="button" className="modal-ghost-btn" onClick={() => setStep(1)}>
                      <i className="fas fa-arrow-left" /> Back
                    </button>
                    <button
                      type="button"
                      className="modal-primary-btn"
                      disabled={!selectedTime}
                      onClick={() => setStep(3)}
                    >
                      Next <i className="fas fa-arrow-right" />
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && selectedDate && selectedTime && (
                <div className="modal-step-content">
                  <div className="modal-selected-date">
                    <span>
                      {formatDisplayDate(selectedDate)} at {selectedTime}
                    </span>
                    <button type="button" onClick={() => setStep(2)}>Change</button>
                  </div>

                  <form className="modal-form" onSubmit={handleConfirm}>
                    <div className="modal-field">
                      <label htmlFor="book-name">Full name</label>
                      <input
                        id="book-name"
                        type="text"
                        placeholder="John Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="modal-field">
                      <label htmlFor="book-email">Email address</label>
                      <input
                        id="book-email"
                        type="email"
                        placeholder="john@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="modal-field">
                      <label htmlFor="book-message">What are you looking for? (optional)</label>
                      <textarea
                        id="book-message"
                        rows={4}
                        placeholder="Briefly describe your project or idea..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                    <button type="submit" className="modal-primary-btn full">
                      <i className="fas fa-check-circle" /> Confirm Booking
                    </button>
                    <button type="button" className="modal-ghost-btn center" onClick={() => setStep(2)}>
                      <i className="fas fa-arrow-left" /> Back to time selection
                    </button>
                  </form>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </ModalOverlay>
  );
}
