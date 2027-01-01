import BookingList from '../components/booking-list';
import { getRequests } from '../data/bookings';

export default function Requests() {
    return <BookingList getBookings={getRequests} isOwner />;
}
