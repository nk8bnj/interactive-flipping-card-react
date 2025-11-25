import React from 'react';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
	const { theme, toggleTheme } = useTheme();

	return (
		<button
			onClick={toggleTheme}
			className="
        w-12 h-12 rounded-full 
        bg-gray-200 dark:bg-gray-800 
        text-gray-800 dark:text-gray-200 
        flex items-center justify-center 
        text-2xl cursor-pointer shadow-md 
        transition-all duration-300 
        hover:scale-110 active:scale-95
      "
			aria-label="Toggle theme"
		>
			<span className="leading-none">
				{theme === 'light' ? '☀️' : '🌙️'}
			</span>
		</button>
	);
};
