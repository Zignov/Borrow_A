import BookingList from '../../components/booking-list';
import { getMyBookings } from '../../data/bookings';

export default function Rentals() {
    return <BookingList getBookings={getMyBookings} />;
}
