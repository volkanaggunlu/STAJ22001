import React from 'react';
import { Star } from 'lucide-react';

interface HalfStarProps {
    fill: number;
    size?: number;
}

export const HalfStar: React.FC<HalfStarProps> = ({ fill,
    // size = 24 
}) => {
    const percentage = Math.min(Math.max(fill, 0), 1) * 100;

    return (
        <div className="relative inline-block">
            <Star className="w-4 h-4 fill-muted stroke-muted"
            // size={size} 
            />
            <div className="absolute top-0 left-0 overflow-hidden" style={{ width: `${percentage}%` }}>
                <Star className="w-4 h-4 fill-yellow-400 stroke-yellow-400"
                // size={size} 
                />
            </div>
        </div>
    );
};

interface StarDisplayerProps {
    rating: number;
    totalStars?: number;
    size?: number;
}

export const StarDisplayer: React.FC<StarDisplayerProps> = ({ rating, totalStars = 5,
    // size = 24 
}) => {
    return (
        <div className="flex flex-row">
            {[...Array(totalStars)].map((_, index) => (
                <HalfStar
                    key={index}
                    fill={Math.max(Math.min(rating - index, 1), 0)}
                // size={size}
                />
            ))}
        </div>
    );
};

