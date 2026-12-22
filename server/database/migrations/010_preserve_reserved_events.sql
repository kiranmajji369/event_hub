UPDATE events e SET seating_mode='reserved' WHERE EXISTS (SELECT 1 FROM event_sessions es JOIN event_seats seats ON seats.session_id=es.id WHERE es.event_id=e.id);
