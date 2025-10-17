
import React, { useRef } from 'react';

interface ImageUploaderProps {
    title: string;
    imageSrc: string | null;
    onImageChange: (file: File) => void;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
);

const ImageUploader: React.FC<ImageUploaderProps> = ({ title, imageSrc, onImageChange }) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            onImageChange(event.target.files[0]);
        }
    };

    const handleClick = () => {
        inputRef.current?.click();
    };

    return (
        <div className="w-full">
            <h3 className="text-lg font-bold mb-2 text-center md:text-left">{title}</h3>
            <div 
                onClick={handleClick}
                className="aspect-square w-full bg-gray-900 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center cursor-pointer hover:border-blue-500 transition-colors duration-300 overflow-hidden relative group"
            >
                {imageSrc ? (
                    <>
                        <img src={imageSrc} alt={title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                           <p className="text-white text-lg font-semibold">Change Photo</p>
                        </div>
                    </>
                ) : (
                    <div className="text-center text-gray-400 p-4">
                        <UploadIcon />
                        <p className="font-semibold">Click to upload</p>
                        <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
                    </div>
                )}
            </div>
            <input 
                type="file" 
                ref={inputRef} 
                onChange={handleFileChange} 
                accept="image/png, image/jpeg, image/webp"
                className="hidden"
            />
        </div>
    );
};

export default ImageUploader;
