import React from "react";
import { FaDoorOpen, FaMapMarkerAlt, FaUsers, FaWifi, FaProjectDiagram, FaSnowflake, FaTv, FaVolumeUp } from 'react-icons/fa';
import { MdMeetingRoom, MdChair } from 'react-icons/md';
import { TbChalkboard } from 'react-icons/tb';

import type { Room } from '../types/index';

interface RoomCardProps {
    room: Room;
}

const classes = {
    // Optimized container size with responsive behavior
    Main: 'bg-white border-4 border-black rounded-none sm:w-[480px] sm:min-h-[380px] w-[300px] sm:max-h-[420px] max-h-[420px]  shadow-[8px_8px_0px_0px_#000] hover:shadow-[12px_12px_0px_0px_#000] flex flex-col transition-all duration-200 hover:-translate-x-1 hover:-translate-y-1 transform relative group',
    
    // Enhanced header layout
    Header: 'flex justify-between items-start p-6 flex-1',
    LeftSection: 'flex-1 sm:pr-4 flex flex-col justify-between h-full',
    
    // Enhanced title with better styling
    RoomTitle: 'text-xl font-black text-white mb-4 uppercase tracking-wide bg-red-500 border-3 border-black px-3 py-1 transform -rotate-1 shadow-[3px_3px_0px_0px_#000] w-fit hover:shadow-[4px_4px_0px_0px_#000] transition-all duration-200',
    
    // Improved details section
    DetailsSection: 'space-y-3 flex-1',
    DetailRow: 'flex justify-between items-center py-2 bg-gray-50 border-2 border-black px-3 hover:bg-gray-100 transition-colors duration-200',
    Label: 'text-black text-xs font-black uppercase tracking-wide flex items-center',
    Value: 'text-white text-sm font-bold text-right bg-red-500 border-2 border-black px-2 py-1 max-w-[120px] truncate uppercase shadow-[1px_1px_0px_0px_#000]',
    
    // Enhanced image placeholder - larger and always visible
    ImagePlaceholder: 'hidden sm:block w-32 h-36 bg-red-600 border-4 p-9 border-black rounded-none flex flex-col items-center justify-center text-white text-lg font-black shadow-[4px_4px_0px_0px_#000] transform rotate-1 uppercase tracking-wide flex-shrink-0 hover:rotate-2 transition-transform duration-200',
    
    // Enhanced button with better interactivity
    BookButton: 'w-full bg-red-500 hover:bg-red-600 border-t-4 border-black text-white font-black py-4 px-6 rounded-none uppercase tracking-wider text-base transition-all duration-200 shadow-[0_-2px_0px_0px_#000] hover:shadow-[0_-4px_0px_0px_#000] active:bg-red-700  transform  ',
    
    // Enhanced amenities display
    AmenitiesContainer: 'mt-2 flex flex-wrap gap-1',
    AmenityTag: 'inline-flex items-center bg-red-500 border-2 border-black text-white text-xs font-bold px-2 py-1 uppercase transform skew-x-3 hover:skew-x-6 transition-transform duration-200 shadow-[1px_1px_0px_0px_#000]',
    
    // Refined decorative elements
    DecorativeSquare1: 'absolute -top-2 -right-2 w-6 h-6 bg-red-500 border-2 border-black transform rotate-45 opacity-80 group-hover:rotate-90 transition-transform duration-300',
    DecorativeCircle1: 'absolute -bottom-2 -left-2 w-4 h-4 bg-black border-2 border-red-500 rounded-full opacity-70',
    DecorativeTriangle: 'absolute top-3 left-3 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-red-500 opacity-60',
};

const RoomCard: React.FC<RoomCardProps> = ({ room }) => {
    
    // Enhanced icon mapping for amenities
    const getAmenityIcon = (amenity: string) => {
        const iconMap: { [key: string]: React.ReactElement } = {
            'WiFi': <FaWifi className="mr-1" />,
            'Whiteboard': <TbChalkboard className="mr-1" />,
            'Air Conditioning': <FaSnowflake className="mr-1" />,
            'Smart TV': <FaTv className="mr-1" />,
            'Sound System': <FaVolumeUp className="mr-1" />,
            'Premium Chairs': <MdChair className="mr-1" />,
            'Smart Display': <FaTv className="mr-1" />,
        };
        return iconMap[amenity] || <MdMeetingRoom className="mr-1" />;
    };

    // Enhanced event handlers
    const handleBookClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        console.log('Book room clicked for:', room.name);
        alert(`Booking ${room.name} for ${room.capacity} people!`);
    };

    const handleCardHover = () => {
        console.log('Room card hovered:', room.name);
    };

    const handleButtonHover = (action: string) => {
        console.log(`${action} button hovered for room:`, room.name);
    };

    return (
        <div className="relative">
            {/* Enhanced decorative elements */}
            <div className={classes.DecorativeSquare1}></div>
            <div className={classes.DecorativeCircle1}></div>
            <div className={classes.DecorativeTriangle}></div>
            
            <div className={classes.Main} onMouseEnter={handleCardHover}>
                {/* Enhanced header layout */}
                <div className={classes.Header}>
                    <div className={classes.LeftSection}>
                        {/* Enhanced title with door icon */}
                        <h3 className={classes.RoomTitle}>
                            <FaDoorOpen className="inline mr-2" />
                            {room.name}
                        </h3>
                        
                        {/* Enhanced details section */}
                        <div className={classes.DetailsSection}>
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <FaUsers className="mr-2" />
                                    Capacity
                                </span>
                                <span className={classes.Value}>{room.capacity}</span>
                            </div>
                            
                            <div className={classes.DetailRow}>
                                <span className={classes.Label}>
                                    <FaMapMarkerAlt className="mr-2" />
                                    Location
                                </span>
                                <span className={classes.Value} title={room.location}>
                                    {room.location.length > 14
                                        ? room.location.substring(0, 20) + '...' 
                                        : room.location
                                    }
                                </span>
                            </div>
                            
                            {/* Enhanced amenities with icons */}
                            <div className="space-y-2">
                                <span className={classes.Label}>
                                    <MdMeetingRoom className="mr-2" />
                                    Amenities
                                </span>
                                <div className={classes.AmenitiesContainer}>
                                    {room.amenities.slice(0, 3).map((amenity, index) => (
                                        <span key={index} className={classes.AmenityTag}>
                                            {getAmenityIcon(amenity)}
                                            {amenity.length > 10 ? amenity.substring(0, 20) : amenity}
                                        </span>
                                    ))}
                                    {room.amenities.length > 3 && (
                                        <span className={classes.AmenityTag}>
                                            +{room.amenities.length - 3} more
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enhanced image placeholder with meeting icon */}
                    <div className={classes.ImagePlaceholder}>
                        <MdMeetingRoom className="text-4xl mb-2" />
                        <span className="text-sm">Room</span>
                    </div>
                </div>

                {/* Enhanced book button with events */}
                <button 
                    onClick={handleBookClick}
                    onMouseEnter={() => handleButtonHover('Book Now')}
                    onFocus={() => console.log('Book button focused for:', room.name)}
                    className={classes.BookButton}
                >
                    <FaDoorOpen className="inline mr-2" />
                    Book Now!
                </button>
            </div>
        </div>
    );
};

export default RoomCard;
