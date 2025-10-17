
import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import GeneratedImage from './components/GeneratedImage';
import { generateUnifyImage } from './services/geminiService';

const App: React.FC = () => {
    const [childImage, setChildImage] = useState<string | null>(null);
    const [currentImage, setCurrentImage] = useState<string | null>(null);
    const [prompt, setPrompt] = useState<string>('a surreal time-machine-like room with glowing clocks');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fileToDataUrl = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const handleChildImageUpload = async (file: File) => {
        try {
            const dataUrl = await fileToDataUrl(file);
            setChildImage(dataUrl);
        } catch (e) {
            setError('Failed to read child image file.');
        }
    };

    const handleCurrentImageUpload = async (file: File) => {
        try {
            const dataUrl = await fileToDataUrl(file);
            setCurrentImage(dataUrl);
        } catch (e) {
            setError('Failed to read current image file.');
        }
    };

    const handleSubmit = async () => {
        if (!childImage || !currentImage) {
            setError('Please upload both a childhood and current photo.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);
        try {
            const result = await generateUnifyImage(childImage, currentImage, prompt);
            setGeneratedImage(result);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            setError(`Failed to generate image. ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-black text-white min-h-screen flex flex-col items-center p-4 sm:p-8">
            <Header />
            <main className="w-full max-w-6xl flex flex-col items-center gap-8">
                <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                    <ImageUploader title="Childhood Photo" imageSrc={childImage} onImageChange={handleChildImageUpload} />
                    <ImageUploader title="Current Photo" imageSrc={currentImage} onImageChange={handleCurrentImageUpload} />
                </div>
                <div className="w-full max-w-2xl">
                    <label htmlFor="prompt" className="block text-lg font-bold mb-2 text-blue-400">Describe the Scene</label>
                    <input
                        id="prompt"
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        className="w-full p-3 bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                        placeholder="e.g., a snowy forest, Area 51, under the sea..."
                    />
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={isLoading || !childImage || !currentImage}
                    className="px-8 py-4 bg-blue-600 text-white font-bold text-xl rounded-lg hover:bg-blue-700 transition-all duration-300 disabled:bg-gray-700 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
                >
                    {isLoading ? 'Unifying...' : 'Unify Images'}
                </button>
                <GeneratedImage imageSrc={generatedImage} isLoading={isLoading} error={error} />
            </main>
        </div>
    );
};

export default App;
