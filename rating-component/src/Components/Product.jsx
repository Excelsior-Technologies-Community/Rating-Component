import React, { useState } from "react";
import Rating from "./Rating";

const Product = () => {
    const [rating, setRating] = useState(0);

    return (
        <div className="p-6 max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-3">Rate this Product</h2>

            <Rating rating={rating} onRate={setRating} />

            <p className="mt-4 text-lg">
                Selected Rating: <strong>{rating} ⭐</strong>
            </p>
        </div>
    );
};

export default Product;
