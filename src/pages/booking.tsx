import React, { useState, useEffect, useRef } from 'react';
import { 
    FaDoorOpen, 
    FaCalendarPlus, 
    FaClock, 
    FaEdit, 
    FaTimes, 
    FaCheckCircle,
    FaExclamationTriangle,
    FaSpinner
} from 'react-icons/fa';
import { MdMeetingRoom } from 'react-icons/md';
import DatePicker from 'react-datepicker';
import Modal from 'react-modal';
import type { Room } from '../types/index';
import type { Booking } from '../types/booking';
import bookingService from '../services/BookingServices';
import RoomService from '../services/RoomServices';
import 'react-datepicker/dist/react-datepicker.css';
import { useAuth } from '../context/AuthContext';
import RoomAvailabilitySearch from '../components/RoomSearch';
import BookingList from '../components/BookingList';

// Set app element for accessibility
Modal.setAppElement('#root');

interface BookingFormData {
    roomId: string;
    startTime: Date;
    endTime: Date;
    description: string;
}

const classes = {
    // Page Container
    Container: 'sm:p-8 p-4 bg-white min-h-screen',
    Header: 'text-center mb-12',
    Title: 'text-5xl font-black text-black mb-4 uppercase tracking-widest transform -skew-x-3',
    Subtitle: 'text-xl font-bold text-white bg-red-500 border-4 border-black px-6 py-3 inline-block shadow-[6px_6px_0px_0px_#000] uppercase tracking-wide transform ',
    
    // Carousel Container
    CarouselWrapper: 'relative mb-16',
    CarouselScrollArea: 'overflow-hidden px-16',
    CarouselContainer: 'flex gap-8 overflow-x-auto scroll-smooth pb-4',
    
    // Navigation Buttons
    NavButtonLeft: 'absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-red-500 hover:bg-red-600 border-4 border-black text-white p-2 shadow-[6px_6px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] transform  transition-all duration-200',
    NavButtonRight: 'absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-red-500 hover:bg-red-600 border-4 border-black text-white p-2 shadow-[6px_6px_0px_0px_#000] hover:shadow-[8px_8px_0px_0px_#000] transform transition-all duration-200',
    
    // Card Styling - Based on RoomCard.tsx
    CarouselItem: 'bg-white border-4 border-black rounded-none min-w-[550px] min-h-[400px] max-h-[420px] shadow-[8px_8px_0px_0px_#000] flex flex-col transition-all duration-200 relative group',
    CardHeader: 'flex justify-between items-start p-6 flex-1',
    CardLeftSection: 'flex-1 sm:pr-4 flex flex-col justify-between h-full',
    CardImagePlaceholder: 'hidden sm:block w-40 h-60 bg-red-600 border-4 p-9 border-black rounded-none flex flex-col items-center justify-center text-white text-lg font-black shadow-[4px_4px_0px_0px_#000] transform uppercase tracking-wide flex-shrink-0  transition-transform duration-200',
    
    // Room Title - Red Background with Icon
    RoomTitle: 'text-xl font-black text-white mb-4 uppercase tracking-wide bg-red-500 border-3 border-black px-3 py-1 transform shadow-[3px_3px_0px_0px_#000] w-fit hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-200',
    
    // Detail Rows - Matching Your Layout
    DetailSection: 'space-y-3 flex-1',
    DetailRow: 'flex justify-between items-center py-2 bg-gray-50 border-2 border-black px-3 hover:bg-gray-100 transition-colors duration-200',
    DetailLabel: 'text-black text-xs font-black uppercase tracking-wide flex items-center',
    DetailValue: 'text-white text-sm font-bold text-right bg-red-500 border-2 border-black px-2 py-1 max-w-[120px] truncate uppercase shadow-[1px_1px_0px_0px_#000]',
    
    // Amenities Section
    AmenitiesSection: 'mt-4',
    AmenitiesLabel: 'text-black font-black text-sm uppercase tracking-wide mb-3',
    AmenitiesContainer: 'mt-2 flex flex-wrap gap-1',
    AmenityTag: 'inline-flex items-center bg-red-500 border-2 border-black text-white text-xs font-bold px-2 py-1 uppercase transform skew-x-3 hover:skew-x-6 transition-transform duration-200 shadow-[1px_1px_0px_0px_#000]',
    
    // Book Button - Matching Red Style
    BookButton: 'w-full bg-red-500 hover:bg-red-600 border-t-4 border-black text-white font-black py-4 px-6 rounded-none uppercase tracking-wider text-base transition-all duration-200 shadow-[0_-2px_0px_0px_#000] hover:shadow-[0_-4px_0px_0px_#000] active:bg-red-700 transform',
    
    // Decorative Elements
    DecorativeSquare1: 'absolute -top-2 -right-2 w-6 h-6 bg-red-500 border-2 border-black transform rotate-45 opacity-80  transition-transform duration-300',
    DecorativeCircle1: 'absolute -bottom-2 -left-2 w-4 h-4 bg-black border-2 border-red-500 rounded-full opacity-70',
    DecorativeTriangle: 'absolute top-3 left-3 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-red-500 opacity-60',
    
    // Previous Modal Styles (Clean White Background)
    ModalOverlay: 'fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4',
    ModalContent: 'bg-white border-4 border-black max-w-2xl w-full shadow-[12px_12px_0px_0px_#000] p-8',
    ModalHeader: 'flex justify-between items-center mb-6',
    ModalTitle: 'text-3xl font-black text-text-primary uppercase tracking-widest',
    CloseButton: 'text-text-secondary hover:text-error text-3xl cursor-pointer transform hover:scale-110 transition-all duration-200',
    
    // Form Styles
    Form: 'space-y-6',
    FormGroup: 'space-y-2',
    Label: 'text-text-primary font-black text-sm uppercase tracking-widest flex items-center',
    RoomInfo: 'font-bold text-lg text-primary mb-4 bg-primary-light border-2 border-primary p-4 transform',
    Input: 'w-full bg-bg-tertiary border-3 border-border rounded-none px-4 py-3 text-text-primary font-bold placeholder-text-muted focus:outline-none focus:border-primary transition-all duration-200',
    TextArea: 'w-full bg-bg-tertiary border-3 border-border rounded-none px-4 py-3 text-text-primary font-bold placeholder-text-muted focus:outline-none focus:border-primary transition-all duration-200 resize-none h-24',
    
    // Button Group
    ButtonGroup: 'flex justify-end space-x-4 pt-6',
    CancelButton: 'bg-bg-tertiary hover:bg-surface border-3 border-border text-text-primary font-black py-3 px-6 uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200',
    SubmitButton: 'bg-primary hover:bg-primary-hover border-3 border-border text-text-on-primary font-black py-3 px-8 uppercase tracking-wide shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200',
    
    // Bookings List
    BookingsList: 'space-y-6',
    BookingsTitle: 'text-3xl font-black text-black uppercase tracking-widest mb-8 text-center',
    BookingCard: 'bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] transform hover:-translate-x-1 hover:-translate-y-1 transition-all duration-200',
    BookingHeader: 'flex justify-between items-center mb-6',
    BookingRoomName: 'text-2xl font-black text-red-500 uppercase tracking-wide flex items-center gap-3',
    BookingTime: 'text-black font-bold flex items-center gap-2 bg-red-500 border-2 border-black text-white px-4 py-2',
    BookingDescription: 'text-black font-bold mb-4 flex items-center gap-2',
    BookingMeta: 'text-sm text-gray-600 font-bold',
    BookingTodayBadge: 'absolute -top-1 -right-1 bg-red-600 text-white text-xs font-black px-2 py-1 border-2 border-black uppercase shadow-[2px_2px_0px_0px_#000] transform ',
    BookingTomorrowBadge: 'absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-black px-2 py-1 border-2 border-black uppercase shadow-[2px_2px_0px_0px_#000] transform ',
    BookingCompletedBadge: 'absolute -top-1 -right-1 bg-gray-600 text-white text-xs font-black px-2 py-1 border-2 border-black uppercase shadow-[2px_2px_0px_0px_#000] transform  flex items-center gap-1',
    
    // Messages
    ErrorMessage: 'text-error bg-error bg-opacity-20 border-2 border-error px-4 py-3 text-sm font-bold uppercase tracking-wide transform mb-4 shadow-[4px_4px_0px_0px_#000]',
    SuccessMessage: 'text-success bg-success bg-opacity-20 border-2 border-success px-4 py-3 text-sm font-bold uppercase tracking-wide transform mb-4 shadow-[4px_4px_0px_0px_#000]',
    
    // Empty State
    EmptyState: 'text-center py-16',
    EmptyIcon: 'text-8xl text-gray-400 mx-auto mb-6',
    EmptyTitle: 'text-2xl font-black text-gray-600 uppercase tracking-wide mb-4',
    EmptySubtitle: 'text-lg font-bold text-gray-500 uppercase',
};

const BookingsPage: React.FC = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
    const [formData, setFormData] = useState<BookingFormData>({
        roomId: '',
        startTime: new Date(),
        endTime: new Date(Date.now() + 60 * 60 * 1000),
        description: ''
    });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(false);
    const [bookingsLoading, setBookingsLoading] = useState(true);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const { user } = useAuth();
    const [preFilledBooking, setPreFilledBooking] = useState<{
    room?: any;
    timeSlot?: any;
    } | null>(null);


    // Load rooms and bookings from backend on component mount
    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const roomsData = await RoomService.getAllRooms();
                setRooms(roomsData);
                setFormData(prev => ({
                    ...prev,
                    roomId: roomsData[0]?.id || ''
                }));
            } catch (error) {
                console.error('Failed to fetch rooms:', error);
            }
        };

        const loadBookings = async () => {
            try {
                setBookingsLoading(true);
                
                // Get all bookings instead of just user bookings
                const response = await bookingService.getAllBookings();
                
                // Filter out cancelled bookings
                const activeBookings = response.bookings.filter(booking => 
                    booking.status !== 'cancelled'
                );
                
                // ...existing code...
                
                setBookings(activeBookings);
                
            } catch (error: any) {
                console.error('❌ Failed to load bookings:', error);
                setMessage({ 
                    type: 'error', 
                    text: 'Failed to load bookings: ' + (error.response?.data?.message || error.message)
                });
            } finally {
                setBookingsLoading(false);
            }
        };

        fetchRooms();
        if (user) {
            loadBookings();
        }
    }, [user]);

    // Extract loadBookings as a separate function to reuse after booking creation
    const reloadBookings = async () => {
        try {
            setBookingsLoading(true);
            
            // Get all bookings instead of just user bookings
            const response = await bookingService.getAllBookings();
            
            // Filter out cancelled bookings
            const activeBookings = response.bookings.filter(booking => 
                booking.status !== 'cancelled'
            );
            
            // ...existing code...
            
            setBookings(activeBookings);
            
        } catch (error: any) {
            console.error('❌ Failed to reload bookings:', error);
        } finally {
            setBookingsLoading(false);
        }
    };

  
    const openModalForRoom = (roomIdx: number) => {
        setIsModalOpen(true);
        setMessage(null);
        setSelectedRoomIdx(roomIdx);
        setFormData(prev => ({
            ...prev,
            roomId: rooms[roomIdx]?.id || ''
        }));
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setMessage(null);
        setFormData({
            roomId: rooms[0]?.id || '',
            startTime: new Date(),
            endTime: new Date(Date.now() + 60 * 60 * 1000),
            description: ''
        });
        setSelectedRoomIdx(0);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDateChange = (field: 'startTime' | 'endTime', date: Date | null) => {
        if (date) {
            setFormData(prev => ({
                ...prev,
                [field]: date
            }));
        }
    };

    const validateBooking = async (): Promise<boolean> => {
        if (!formData.roomId) {
            setMessage({ type: 'error', text: 'Please select a room' });
            return false;
        }

        if (formData.startTime >= formData.endTime) {
            setMessage({ type: 'error', text: 'End time must be after start time' });
            return false;
        }

        // Check if start time is in the past
        const now = new Date();
        const selectedDate = new Date(formData.startTime);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Start of today
        
        const selectedDateOnly = new Date(selectedDate);
        selectedDateOnly.setHours(0, 0, 0, 0); // Start of selected date
        
        console.log('🕐 Time validation debug:', {
            now: now.toISOString(),
            selectedStartTime: formData.startTime.toISOString(),
            selectedDateOnly: selectedDateOnly.toISOString(),
            today: today.toISOString(),
            isToday: selectedDateOnly.getTime() === today.getTime(),
            isFutureDate: selectedDateOnly > today,
            timeDifferenceMinutes: (formData.startTime.getTime() - now.getTime()) / (1000 * 60)
        });
        
        // If the selected date is today, check if the time is in the future
        if (selectedDateOnly.getTime() === today.getTime()) {
            if (formData.startTime <= now) {
                setMessage({ type: 'error', text: 'Start time must be in the future for today\'s bookings' });
                return false;
            }
        }
        // If the selected date is in the past, reject it
        else if (selectedDateOnly < today) {
            setMessage({ type: 'error', text: 'Cannot book meetings for past dates' });
            return false;
        }
        // If the selected date is in the future (tomorrow or later), allow any time

        // Removed checkAvailability logic
        return true;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);
        
        if (!formData.roomId) {
            setMessage({ type: 'error', text: 'Please select a room' });
            setLoading(false);
            return;
        }
        
        if (formData.startTime >= formData.endTime) {
            setMessage({ type: 'error', text: 'End time must be after start time' });
            setLoading(false);
            return;
        }
        
        // Check if start time is in the past
        const now = new Date();
        const selectedDate = new Date(formData.startTime);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Start of today
        
        const selectedDateOnly = new Date(selectedDate);
        selectedDateOnly.setHours(0, 0, 0, 0); // Start of selected date
        
        console.log('🕐 Submit validation debug:', {
            now: now.toISOString(),
            selectedStartTime: formData.startTime.toISOString(),
            selectedDateOnly: selectedDateOnly.toISOString(),
            today: today.toISOString(),
            isToday: selectedDateOnly.getTime() === today.getTime(),
            isFutureDate: selectedDateOnly > today,
            timeDifferenceMinutes: (formData.startTime.getTime() - now.getTime()) / (1000 * 60)
        });
        
        // If the selected date is today, check if the time is in the future
        if (selectedDateOnly.getTime() === today.getTime()) {
            if (formData.startTime <= now) {
                setMessage({ type: 'error', text: 'Start time must be in the future for today\'s bookings' });
                setLoading(false);
                return;
            }
        }
        // If the selected date is in the past, reject it
        else if (selectedDateOnly < today) {
            setMessage({ type: 'error', text: 'Cannot book meetings for past dates' });
            setLoading(false);
            return;
        }
        // If the selected date is in the future (tomorrow or later), allow any time

        try {
            // Validate booking
            const isValid = await validateBooking();
            if (!isValid) {
                setLoading(false);
                return;
            }

            const bookingData = {
                room_id: formData.roomId,
                date: formData.startTime.toISOString().split('T')[0],
                start_time: formData.startTime.toISOString(),
                end_time: formData.endTime.toISOString(),
                purpose: formData.description.trim() || undefined
            };

            // Create booking via API
            const response = await bookingService.createBooking(bookingData);
            
            // Backend returns booking in response.data, not response.booking
            const createdBooking = (response as any).data;
            if (!createdBooking || typeof createdBooking !== 'object') {
                console.error('❌ No valid booking object found in response.data');
                setMessage({ type: 'error', text: 'Booking creation failed: No booking returned from server.' });
                return;
            }
            
            // Instead of manually adding to local state, reload from backend
            await reloadBookings();
            
            setMessage({ type: 'success', text: 'Booking created successfully!' });
            
            // Close modal after short delay
            setTimeout(() => {
                closeModal();
            }, 1500);

        } catch (error: any) {
            console.error('❌ Failed to create booking:', error);
            
            let errorMessage = 'Failed to create booking';
            
            if (error.response?.status === 409) {
                errorMessage = 'Room is already booked for this time slot';
            } else if (error.response?.status === 400) {
                errorMessage = error.response.data?.message || 'Invalid booking data';
            } else if (error.response?.status === 403) {
                errorMessage = 'You do not have permission to book this room';
            } else if (!error.response) {
                errorMessage = 'Network error - please check your connection';
            }
            
            setMessage({ type: 'error', text: errorMessage });
        } finally {
            setLoading(false);
        }
    };


    const handleBookRoomFromSearch = (room: any, timeSlot: any) => {
    console.log('📝 Booking room from search:', { room, timeSlot });
    
    // Find the room index in your rooms array
    const roomIndex = rooms.findIndex(r => room._id === room._id || room.id === room._id);
    
    if (roomIndex !== -1) {
        // Pre-fill the booking form
        setFormData(prev => ({
            ...prev,
            roomId: room._id,
            startTime: new Date(timeSlot.start_time),
            endTime: new Date(timeSlot.end_time),
            description: ''
        }));
        
        setSelectedRoomIdx(roomIndex);
        setPreFilledBooking({ room, timeSlot });
        setIsModalOpen(true);
        setMessage(null);
    } else {
        console.error('Room not found in carousel');
        setMessage({ 
            type: 'error', 
            text: 'Room not found. Please select from the carousel below.' 
        });
    }
};

    // Handle booking cancellation from BookingList
    const handleCancelBookingFromList = async (bookingId: string) => {
        try {
            console.log('🗑️ Cancelling booking from All Bookings:', bookingId);
            
            await bookingService.cancelBooking(bookingId);
            
            console.log('✅ Booking cancelled, reloading list...');
            
            // Reload bookings after cancellation
            await reloadBookings();
            
            setMessage({ 
                type: 'success', 
                text: 'Booking cancelled successfully.' 
            });
            
        } catch (error: any) {
            console.error('❌ Failed to cancel booking:', error);
            
            let errorMessage = 'Failed to cancel booking';
            
            if (error.response?.status === 403) {
                errorMessage = 'You do not have permission to cancel this booking';
            } else if (error.response?.status === 404) {
                errorMessage = 'Booking not found or already cancelled';
            } else if (error.response?.status === 400) {
                errorMessage = error.response?.data?.message || 'Booking cannot be cancelled (may already be cancelled)';
            } else if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            }
            
            setMessage({ type: 'error', text: errorMessage });
        }
    };
    


 
    return (
        <div className={classes.Container}>
            {/* Header */}
            <div className={classes.Header}>
                <h1 className={classes.Title}>Book a room</h1>
                <p className={classes.Subtitle}>
                    <MdMeetingRoom className="inline mr-2" />
                    Choose Your Perfect Meeting Space
                </p>
            </div>
        
        <RoomAvailabilitySearch onBookRoom={handleBookRoomFromSearch} />
        {/* Bookings List */}
        <h2 className='text-2xl font-black text-text-primary mb-2 mt-2 uppercase tracking-widest'>Bookings</h2>
        <BookingList 
            bookings={bookings}
            bookingsLoading={bookingsLoading}
            getRoomById={(id: string) => rooms.find(r => r.id === id)}
            onCancelBooking={handleCancelBookingFromList}
            currentUserId={user?.id}
            showActions={true}
        />
        
        <Modal
                isOpen={isModalOpen}
                onRequestClose={closeModal}
                className={classes.ModalContent}
                overlayClassName={classes.ModalOverlay}
            >
                <div className={classes.ModalHeader}>
                    <h2 className={classes.ModalTitle}>
                        <FaEdit className="inline mr-3" />
                        Create Booking
                    </h2>
                    <button onClick={closeModal} className={classes.CloseButton}>
                        <FaTimes />
                    </button>
                </div>

                {/* Messages */}
                {message && (
                    <div className={message.type === 'error' ? classes.ErrorMessage : classes.SuccessMessage}>
                        {message.type === 'error' ? <FaExclamationTriangle /> : <FaCheckCircle />}
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className={classes.Form}>
                    {/* Room Info Display */}
                    <div className={classes.FormGroup}>
                        <label className={classes.Label}>
                            <FaDoorOpen className="mr-2" />
                            Selected Room
                        </label>
                        <div className={classes.RoomInfo}>
                            <strong>{rooms[selectedRoomIdx]?.name}</strong> - {rooms[selectedRoomIdx]?.location} 
                            <br />
                            <small>Capacity: {rooms[selectedRoomIdx]?.capacity} people</small>
                        </div>
                    </div>

                    {/* Start Time */}
                    <div className={classes.FormGroup}>
                        <label className={classes.Label}>
                            <FaClock className="mr-2" />
                            Start Time
                        </label>
                        <DatePicker
                            selected={formData.startTime}
                            onChange={(date: Date | null) => handleDateChange('startTime', date)}
                            showTimeSelect
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            dateFormat="MMMM d, yyyy h:mm aa"
                            minDate={new Date()}
                            className={classes.Input}
                            disabled={loading}
                            required
                        />
                    </div>

                    {/* End Time */}
                    <div className={classes.FormGroup}>
                        <label className={classes.Label}>
                            <FaClock className="mr-2" />
                            End Time
                        </label>
                        <DatePicker
                            selected={formData.endTime}
                            onChange={(date: Date | null) => handleDateChange('endTime', date)}
                            showTimeSelect
                            timeFormat="HH:mm"
                            timeIntervals={15}
                            dateFormat="MMMM d, yyyy h:mm aa"
                            minDate={formData.startTime}
                            className={classes.Input}
                            disabled={loading}
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className={classes.FormGroup}>
                        <label htmlFor="description" className={classes.Label}>
                            <FaEdit className="mr-2" />
                            Description (Optional)
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            placeholder="Purpose of the meeting..."
                            className={classes.TextArea}
                            disabled={loading}
                        />
                    </div>

                    {/* Button Group */}
                    <div className={classes.ButtonGroup}>
                        <button
                            type="button"
                            onClick={closeModal}
                            className={classes.CancelButton}
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={classes.SubmitButton}
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <FaSpinner className="inline mr-2 animate-spin" />
                                    Creating...
                                </>
                            ) : (
                                <>
                                    <FaCalendarPlus className="inline mr-2" />
                                    Create Booking
                                </>
                            )}
                        </button>
                    </div>
                </form>
        </Modal>
        </div>
    );
};

export default BookingsPage;
