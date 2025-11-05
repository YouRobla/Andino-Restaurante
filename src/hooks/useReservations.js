
import { useContext } from 'react';
import ReservationsContext from '../ReservationsContext';

export const useReservations = () => useContext(ReservationsContext);
