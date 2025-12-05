import React from "react";
import { FaStar } from "react-icons/fa";

const Rating = ({ rating, onRate }) => {
    return (
        <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    size={28}
                    onClick={() => onRate(star)}
                    className={`cursor-pointer transition-all ${
                        star <= rating ? "text-yellow-400" : "text-gray-400"
                    }`}
                />
            ))}
        </div>
    );
};

export default Rating;
