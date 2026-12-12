import { useState } from 'react';

const AVAILABLE_SPACES = [
  { id: 'reading-room-a', name: 'Main Reading Room — Desk A (Quiet)' },
  { id: 'study-carrel-3', name: 'East Wing Study Carrel 3 (1 person)' },
  { id: 'seminar-room-b', name: 'Seminar Room B (Up to 6 people)' },
  { id: 'archive-booth', name: 'Special Collections Booth' },
];

export default function SpaceBookingPage() {
  const [space, setSpace] = useState(AVAILABLE_SPACES[0].id);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setConfirmation(null);

    if (!space || !date || !startTime || !endTime) {
      setError('Please select a space, date, start time, and end time.');
      return;
    }

    if (endTime <= startTime) {
      setError('End time must be later than start time.');
      return;
    }

    setIsSubmitting(true);

    const selectedSpace = AVAILABLE_SPACES.find((s) => s.id === space);
    setConfirmation({
      spaceName: selectedSpace ? selectedSpace.name : space,
      date,
      startTime,
      endTime,
    });
    setIsSubmitting(false);
  };

  return (
    <section className="container page-section booking-section">
      <div className="booking-card">
        <div className="auth-header">
          <p className="eyebrow">Study &amp; Research Spaces</p>
          <h1 className="page-title">Reserve a Library Space</h1>
          <p className="page-subtitle">
            Book a quiet reading desk, individual carrel, or group seminar room.
          </p>
        </div>

        {error && (
          <div className="form-alert form-alert-error" role="alert">
            {error}
          </div>
        )}

        {confirmation && (
          <div className="form-alert form-alert-success" role="status">
            Reservation requested for <strong>{confirmation.spaceName}</strong> on{' '}
            <strong>{confirmation.date}</strong> from{' '}
            <strong>{confirmation.startTime}</strong> to{' '}
            <strong>{confirmation.endTime}</strong>.
          </div>
        )}

        <form onSubmit={handleSubmit} className="booking-form" noValidate>
          <div className="form-field">
            <label htmlFor="booking-space" className="form-label">
              Space
            </label>
            <select
              id="booking-space"
              name="space"
              value={space}
              onChange={(e) => setSpace(e.target.value)}
              className="form-input"
              required
            >
              {AVAILABLE_SPACES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="booking-date" className="form-label">
              Date
            </label>
            <input
              id="booking-date"
              name="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="booking-start-time" className="form-label">
                Start time
              </label>
              <input
                id="booking-start-time"
                name="startTime"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="booking-end-time" className="form-label">
                End time
              </label>
              <input
                id="booking-end-time"
                name="endTime"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="form-input"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary btn-full"
          >
            {isSubmitting ? 'Submitting...' : 'Request Space Booking'}
          </button>
        </form>
      </div>
    </section>
  );
}

