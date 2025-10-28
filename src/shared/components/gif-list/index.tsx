import React from 'react';
import type { IGif } from '../../../types/giphy.types';

const cardStyle: React.CSSProperties = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    cursor: 'pointer',
    borderRadius: '8px',
};

const cardWrapperStyle: React.CSSProperties = {
    transition: 'transform 0.2s ease-in-out',
};

const handleMouseOver = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'scale(1.05)';
};
const handleMouseOut = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'scale(1)';
};

interface GifListProps {
    gifs: IGif[];
    onGifClick: (gif: IGif) => void;
}

export const GifList: React.FC<GifListProps> = ({ gifs, onGifClick }) => {
    return (
        <div className="row g-3">
            {
                gifs.map((gif) => (
                    <div key={gif.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                        <div
                            style={cardWrapperStyle}
                            onMouseOver={handleMouseOver}
                            onMouseOut={handleMouseOut}
                            onClick={() => onGifClick(gif)}
                        >
                            <img
                                src={gif.images.fixed_height.url}
                                alt={gif.title}
                                style={cardStyle}
                                className="shadow-sm"
                            />
                        </div>
                    </div>
                ))
            }
        </div>
    );
};