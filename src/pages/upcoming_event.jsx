import { useState } from 'react';
import { X, Calendar } from 'lucide-react';
import nationalEventImg from '../assets/Events/national_event.jpg';
import './upcoming_event.css';

const events = [
  {
    id: 1,
    image: nationalEventImg,
    title: '5 Mindset Shifts for a Successful Career Journey',
    caption: '5 M indset Shifts for a Successful Career Journey',
  },
  {
    id: 2,
    image: nationalEventImg,
    title: '5 Mindset Shifts for a Successful Career Journey',
    caption: '5 Mindset Shifts for a Successful Career Journey',
  },
  {
    id: 3,
    image: nationalEventImg,
    title: '5 Mindset Shifts for a Successful Career Journey',
    caption: '5 Mindset Shifts for a Successful Career Journey',
  },
];

const UpcomingEvent = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <div className="upcoming-events-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container text-center animate-fade-in">
          <h1 className="heading-primary text-white">Upcoming Events</h1>
          <p className="subheading text-white">
            Explore our upcoming workshops, seminars, and career guidance events.
          </p>
        </div>
      </section>

      {/* Events Gallery */}
      <section className="section-padding container">
        <div className="events-year-heading">
          <Calendar size={26} className="events-year-icon" />
          <span>2026</span>
        </div>
        <div className="events-grid">
          {events.map((event) => (
            <div
              key={event.id}
              className="event-card"
              onClick={() => setSelectedEvent(event)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') setSelectedEvent(event);
              }}
            >
              <div className="event-image-wrapper">
                <img src={event.image} alt={event.title} className="event-image" />
              </div>
              <p className="event-caption">{event.caption}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedEvent && (
        <div
          className="event-modal-overlay"
          onClick={() => setSelectedEvent(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
        >
          <div className="event-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="event-modal-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event preview"
            >
              <X size={22} />
            </button>
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              className="event-modal-image"
            />
            <p className="event-modal-caption">{selectedEvent.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpcomingEvent;
