import React from "react";
import RoomCard from '../components/RoomCard';
import type { Room } from '../types/index';

const classes = {
    // Clean container without overlap issues
    Container: 'min-h-screen bg-white relative',
    
    // Simple background elements that don't interfere
    BackgroundElements: 'absolute inset-0 pointer-events-none overflow-hidden',
    BgShape1: 'absolute top-20 right-20 w-8 h-8 bg-red-500 opacity-20 transform rotate-45',
    BgShape2: 'absolute bottom-40 left-20 w-6 h-6 bg-red-500 opacity-15',
    
    Content: 'container mx-auto px-8 py-16 relative z-10',
    
    // Fixed header with better spacing
    Header: 'text-center mb-16',
    Title: 'text-6xl font-black text-black mb-6 uppercase tracking-wider',
    TitleAccent: 'text-red-500',
    Subtitle: 'text-xl font-bold text-white uppercase tracking-wide bg-red-500 border-3 border-black px-6 py-3 inline-block shadow-[4px_4px_0px_0px_#000]',
    
    // FIXED GRID - proper spacing and no overlap
    Grid: 'max-w-[1300px] sm:mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 justify-items-center',
};

// Sample data
const roomsData: Room[] = [
    {
        id: 'ROOM001',
        name: 'Conference Room A',
        location: 'Floor 1, East Wing',
        capacity: 8,
        amenities: ['Projector', 'Whiteboard', 'WiFi', 'Air Conditioning'],
        status: 'available',
        description: 'Perfect for team meetings and presentations.'
    },
    {
        id: 'ROOM002',
        name: 'Conference Room B',
        location: 'Floor 2, North Wing',
        capacity: 14,
        amenities: ['Smart TV', 'Whiteboard', 'WiFi', 'Sound System'],
        status: 'available',
        description: 'Ideal for larger team meetings and presentations.'
    },
    {
        id: 'ROOM003',
        name: 'Executive Boardroom',
        location: 'Floor 3, Center',
        capacity: 12,
        amenities: ['Premium Chairs', 'Smart Display'],
        status: 'available',
        description: 'Executive level meeting room for important discussions.'
    },
    {
        id: 'ROOM004',
        name: 'Creative Studio',
        location: 'Floor 2, West Wing',
        capacity: 6,
        amenities: ['Design Boards', 'Comfortable Seating', 'WiFi'],
        status: 'available',
        description: 'Open creative space for brainstorming sessions.'
    },
    {
        id: 'ROOM005',
        name: 'Training Room',
        location: 'Floor 1, North Wing',
        capacity: 20,
        amenities: ['Projector', 'Sound System', 'Individual Desks'],
        status: 'available',
        description: 'Large training facility for workshops and seminars.'
    },
    {
        id: 'ROOM006',
        name: 'Phone Booth',
        location: 'Floor 1, Corner',
        capacity: 2,
        amenities: ['Soundproof', 'WiFi', 'Phone'],
        status: 'available',
        description: 'Private space for confidential calls.'
    }
];

const Rooms: React.FC = () => {
    

    return (
        <div className={classes.Container}>
            {/* Minimal background elements */}
            <div className={classes.BackgroundElements}>
                <div className={classes.BgShape1}></div>
                <div className={classes.BgShape2}></div>
            </div>
            
            <div className={classes.Content}>
                {/* Clean header */}
                <div className={classes.Header}>
                    <h1 className={classes.Title}>
                        MEETING <span className={classes.TitleAccent}>ROOMS</span>
                    </h1>
                    <p className={classes.Subtitle}>
                        Find Your Perfect Space
                    </p>
                </div>

                {/* Stats section */}
                

                {/* FIXED GRID - No overlapping */}
                <div className={classes.Grid}>
                    {roomsData.map((room) => (
                        <RoomCard 
                            key={room.id} 
                            room={room}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Rooms;
