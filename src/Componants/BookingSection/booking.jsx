import { useState } from 'react';
import './booking.css';

const STORAGE_KEY = 'salon_bookings';

function Booking({ showBookingOnly, onFormSubmit }) {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEntry = {
      id: Date.now(),
      name: name.trim(),
      number: number.trim(),
      message: message.trim(),
      createdAt: new Date().toLocaleString('en-IN'),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, newEntry]));
    } catch (error) {
      console.error('LocalStorage error:', error);
    }

    setName('');
    setNumber('');
    setMessage('');

    if (onFormSubmit) {
      onFormSubmit(newEntry);
    }
  };

  return (
    <section className={`BookingSection ${showBookingOnly ? 'activeBooking' : ''}`}>
      <div className="FormPannel">
        <form onSubmit={handleSubmit} className="formbooking">
          <h2 className="panelHeading">Book Appointment</h2>
          <input
            type="text"
            placeholder="Your Name :"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Your Number :"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Message :"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit" className="submitBtn">SUBMIT REQUEST</button>
        </form>
      </div>
    </section>
  );
}

export default Booking;