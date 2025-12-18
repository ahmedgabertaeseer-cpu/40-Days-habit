import React, { useState, useRef, useEffect } from 'react';

interface Props {
  onComplete: () => void;
  label: string;
  className?: string;
  isCompleted?: boolean;
  disabled?: boolean;
}

export const LongPressButton: React.FC<Props> = ({ onComplete, label, className, isCompleted, disabled }) => {
  const [progress, setProgress] = useState(0);
  const [isPressing, setIsPressing] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const DURATION = 1500; // 1.5s

  const startPress = (e: React.MouseEvent | React.TouchEvent) => {
    if (isCompleted || disabled) return;
    setIsPressing(true);
  };

  const endPress = () => {
    if (isCompleted) return;
    setIsPressing(false);
    setProgress(0);
    if (intervalRef.current) {
      cancelAnimationFrame(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isPressing && !isCompleted) {
      let startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const p = Math.min((elapsed / DURATION) * 100, 100);
        setProgress(p);

        if (p < 100) {
          intervalRef.current = requestAnimationFrame(animate);
        } else {
          onComplete();
          setIsPressing(false);
          setProgress(100);
        }
      };
      intervalRef.current = requestAnimationFrame(animate);
    } else {
       if (intervalRef.current) cancelAnimationFrame(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) cancelAnimationFrame(intervalRef.current);
    };
  }, [isPressing, isCompleted, onComplete]);

  return (
    <button
      onMouseDown={startPress}
      onMouseUp={endPress}
      onMouseLeave={endPress}
      onTouchStart={startPress}
      onTouchEnd={endPress}
      onContextMenu={(e) => e.preventDefault()}
      disabled={disabled || isCompleted}
      className={`relative overflow-hidden select-none outline-none touch-none ${className}`}
      style={{ WebkitUserSelect: 'none', userSelect: 'none', WebkitTouchCallout: 'none' }}
    >
      {/* Background Fill */}
      {!isCompleted && (
        <div 
          className="absolute top-0 left-0 bottom-0 bg-accent/20 dark:bg-accent/30 z-0"
          style={{ width: `${progress}%`, transition: isPressing ? 'none' : 'width 0.2s ease-out' }}
        />
      )}
      
      {/* Label */}
      <div className="relative z-10 flex items-center justify-center gap-2">
         {isCompleted && <span className="animate-fade-in">✓</span>}
         <span className="transition-opacity duration-200">
            {isCompleted ? "Committed" : label}
         </span>
      </div>
    </button>
  );
};