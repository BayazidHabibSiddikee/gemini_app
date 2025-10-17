
import React from 'react';

interface GeneratedImageProps {
    imageSrc: string | null;
    isLoading: boolean;
    error: string | null;
}

const Spinner: React.FC = () => (
    <svg className="animate-spin h-12 w-12 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const ErrorIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageSrc, isLoading, error }) => {
    return (
        <div className="w-full max-w-2xl aspect-square bg-gray-900 border-2 border-gray-800 rounded-lg flex items-center justify-center p-4 mt-4 text-center">
            {isLoading && (
                <div>
                    <Spinner />
                    <p className="text-lg mt-4 text-blue-300 animate-pulse">Unifying timelines...</p>
                    <p className="text-sm text-gray-400 mt-2">The AI is weaving memories together. This may take a moment.</p>
                </div>
            )}
            {!isLoading && error && (
                <div className="text-red-400">
                    <ErrorIcon />
                    <p className="font-bold">Oops! Something went wrong.</p>
                    <p className="text-sm mt-1">{error}</p>
                </div>
            )}
            {!isLoading && !error && imageSrc && (
                <img src={imageSrc} alt="Generated unified" className="max-w-full max-h-full object-contain rounded-md shadow-2xl shadow-blue-500/10" />
            )}
            {!isLoading && !error && !imageSrc && (
                <div className="text-gray-500 p-8">
                    <h2 className="text-2xl font-bold text-gray-300">Your unified memory will appear here.</h2>
                    <p className="mt-2">Upload your childhood and current photos, describe the perfect scene, and let the magic happen.</p>
                </div>
            )}
        </div>
    );
};

export default GeneratedImage;
