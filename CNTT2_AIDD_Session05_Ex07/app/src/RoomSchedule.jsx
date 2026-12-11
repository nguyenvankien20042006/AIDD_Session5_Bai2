import {useEffect, useState} from 'react';
import {formatDate} from './dateUtils.js';

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [roomsError, setRoomsError] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingsError, setBookingsError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setRooms(data);
        if (data.length > 0) {
          setSelectedRoomId(String(data[0].id));
          setBookingsLoading(true);
        }
        setRoomsLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setRoomsError(err.message);
        setRoomsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedRoomId) return;
    let active = true;
    setBookingsLoading(true);
    setBookingsError('');
    fetch(`/api/bookings?roomId=${encodeURIComponent(selectedRoomId)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được lịch của phòng');
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        const roomBookings = data
          .filter((item) => String(item.roomId) === String(selectedRoomId) && !item.cancelledAt && !item.cancelled_at)
          .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
        setBookings(roomBookings);
        setBookingsLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setBookingsError(err.message);
        setBookingsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedRoomId]);

  if (roomsLoading) {
    return <p className="status-text">Đang tải danh sách phòng...</p>;
  }

  if (roomsError) {
    return <p className="error-text">{roomsError}</p>;
  }

  if (rooms.length === 0) {
    return (
      <div className="empty-state">
        <p>Chưa có phòng họp nào.</p>
      </div>
    );
  }

  return (
    <section aria-label="Lịch theo phòng">
      <label htmlFor="room-schedule-select">
        Chọn phòng
        <select
          id="room-schedule-select"
          value={selectedRoomId}
          onChange={(event) => {
            setBookingsLoading(true);
            setSelectedRoomId(event.target.value);
          }}
        >
          {rooms.map((room) => (
            <option key={room.id} value={String(room.id)}>
              {room.name}
            </option>
          ))}
        </select>
      </label>

      {bookingsLoading ? (
        <p className="status-text">Đang tải lịch đặt phòng...</p>
      ) : bookingsError ? (
        <p className="error-text">{bookingsError}</p>
      ) : bookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
