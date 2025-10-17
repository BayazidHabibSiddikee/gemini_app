
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="w-full text-center py-6 sm:py-8">
            <h1 className="text-5xl md:text-6xl font-bold text-white tracking-wider">
                <span className="text-blue-500">U</span>
                <span className="text-red-500">n</span>
                <span>i</span>
                <span className="text-blue-500">f</span>
                <span className="text-red-500">y</span>
            </h1>
            <p className="text-gray-300 mt-2 text-md md:text-lg">Bring your past and present together.</p>
        </header>
    );
};

export default Header;
