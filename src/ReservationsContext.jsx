
import { createContext, useState } from 'react';
import { reservations as initialReservations } from '../data/reservations';

const ReservationsContext = createContext();

export const ReservationsProvider = ({ children }) => {
  const [reservations, setReservations] = useState(initialReservations);

  const addReservation = (newReservation) => {
    setReservations([...reservations, { ...newReservation, id: reservations.length + 1 }]);
  };

  return (
    <ReservationsContext.Provider value={{ reservations, addReservation }}>
      {children}
    </ReservationsContext.Provider>
  );
};

export default ReservationsContext;
