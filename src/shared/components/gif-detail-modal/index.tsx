import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import type { IGif } from '../../../types/giphy.types';

interface GifDetailModalProps {
    gif: IGif;
    onClose: () => void;
}

export const GifDetailModal: React.FC<GifDetailModalProps> = ({ gif, onClose }) => {
    const creationDate = new Date(gif.import_datetime).toLocaleDateString();

    const [isCopied, setIsCopied] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(gif.images.original.url).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Не вдалося скопіювати посилання');
        });
    };

    const handleDownload = async () => {
        setIsDownloading(true);
        try {
            const response = await fetch(gif.images.original.url);
            const blob = await response.blob();

            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;

            const filename = gif.title.replace(/[^a-z0-9]/gi, '_').toLowerCase() || 'giphy';
            a.download = `${filename}.gif`;

            document.body.appendChild(a);
            a.click();

            document.body.removeChild(a);
            URL.revokeObjectURL(url);

        } catch (err) {
            console.error('Download failed: ', err);
            alert('Не вдалося завантажити GIF. Спробуйте відкрити у новій вкладці та зберегти.');
        } finally {
            setIsDownloading(false);
        }
    };

    const modalContent = (
        <div className="modal show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.7)' }} onClick={onClose}>
            <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{gif.title || 'No Title'}</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body text-center">
                        <img
                            src={gif.images.original.url}
                            alt={gif.title}
                            className="img-fluid rounded"
                        />
                        <div className="text-start mt-3">
                            <p>
                                <strong>Автор:</strong> {gif.user ? gif.user.display_name : 'Unknown'}
                            </p>
                            <p>
                                <strong>Дата завантаження:</strong> {creationDate}
                            </p>
                        </div>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCopyLink}
                            disabled={isCopied}
                        >
                            {isCopied ? 'Скопійовано!' : 'Копіювати посилання'}
                        </button>
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleDownload}
                            disabled={isDownloading}
                        >
                            {isDownloading ? 'Завантаження...' : 'Завантажити GIF'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

    return ReactDOM.createPortal(modalContent, document.body);
};