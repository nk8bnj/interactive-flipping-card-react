import React, { useState } from 'react';
import { useSound } from '../hooks/useSound';

interface CardProps {
	id: number;
	frontImage: string;
	backImage: string;
}

export const Card: React.FC<CardProps> = ({ id, frontImage, backImage }) => {
	const [isFlipped, setIsFlipped] = useState(false);
	const playSound = useSound();

	const handleClick = () => {
		setIsFlipped(!isFlipped);
		playSound();
	};

	return (
		<div
			className="group perspective-[1000px] w-[350px] h-[650px] cursor-pointer"
			onClick={handleClick}
		>
			<div
				className={`
          relative w-full h-full 
          transition-transform duration-700 ease-in-out 
          transform-3d
          ${isFlipped ? 'transform-3d' : ''}
        `}
			>
				{/* Front */}
				<div className="absolute inset-0 w-full h-full [backface-hidden] rounded-2xl overflow-hidden shadow-(--shadow-lg) bg-(--bg-secondary) transition-colors duration-300">
					<img src={frontImage} alt={`Car ${id} front`} className="w-full h-full object-cover" />
				</div>

				{/* Back */}
				<div className="absolute inset-0 w-full h-full [backface-:hidden] transform-[rotateY(180deg)] rounded-2xl overflow-hidden shadow-(--shadow-lg) bg-(--bg-secondary) transition-colors duration-300">
					<img src={backImage} alt={`Car ${id} back`} className="w-full h-full object-cover" />
				</div>
			</div>
		</div>
	);
};
