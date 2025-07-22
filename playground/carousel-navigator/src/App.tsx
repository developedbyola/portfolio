import clsx from 'clsx';
import React from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';

type NavigatorProps = {
  activeIndex: number;
  isAnimating: boolean;
  setIsAnimating: React.Dispatch<React.SetStateAction<boolean>>;
  backgroundColor: {
    soft: string;
    base: string;
    subtle: string;
    invert: string;
    inactive: string;
  };
};

const navigatorContext = React.createContext<NavigatorProps | null>(null);

const useNavigator = () => {
  const context = React.useContext(navigatorContext);

  if (!context) {
    throw new Error('useNavigator must be used within a NavigatorProvider');
  }

  return context;
};

type BigButtonProps = {
  disabled?: boolean;
  onClick?: () => void;
  placeIcon: 'left' | 'right';
};

const BigButton = ({ placeIcon, onClick, disabled }: BigButtonProps) => {
  const Icon = placeIcon === 'left' ? ChevronLeft : ChevronRight;
  const { backgroundColor } = useNavigator();
  const btnRef = React.useRef<HTMLButtonElement>(null!);

  return (
    <button
      ref={btnRef}
      disabled={disabled}
      onClick={() => onClick?.()}
      onMouseOver={() => {
        gsap.fromTo(
          btnRef.current,
          {
            x: 0,
          },
          {
            x: 5,
            yoyo: true,
            repeat: -1,
            duration: 0.1,
            ease: 'power1.inOut',
          }
        );
      }}
      onMouseLeave={() => {
        gsap.to(btnRef.current, {
          x: 0,
          duration: 0.1,
          ease: 'power1.inOut',
        });
      }}
      className={clsx(
        'h-[56px] rounded-full aspect-square flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out',
        backgroundColor.base,
        disabled && 'cursor-not-allowed opacity-50 pointer-events-none'
      )}
    >
      <Icon
        size={28}
        strokeWidth={3.5}
        className='text-white'
      />
    </button>
  );
};

type SmallButtonProps = {
  index: number;
  onClick?: () => void;
};
const SmallButton = ({ onClick, index }: SmallButtonProps) => {
  const { backgroundColor, activeIndex, isAnimating, setIsAnimating } =
    useNavigator();
  const btnRef = React.useRef<HTMLButtonElement>(null!);
  const innerRef = React.useRef<HTMLDivElement>(null!);

  const isActive = index === activeIndex;

  useGSAP(() => {
    if (isActive) {
      gsap.to(btnRef.current, {
        width: '42px',
        duration: 0.8,
        onComplete: () => {
          setIsAnimating(false);
        },
        ease: 'elastic.out(1.2, 0.4)',
      });
    } else {
      gsap.to(btnRef.current, {
        width: '14px',
        duration: 0.3,
        onComplete: () => {
          setIsAnimating(false);
        },
        ease: 'power2.out',
      });
    }
  }, [isActive]);

  return (
    <button
      ref={btnRef}
      onClick={() => {
        if (isAnimating) return;
        onClick?.(); // Add click animation to all buttons
      }}
      className={clsx(
        'h-[14px] p-0.5 rounded-full transition-colors duration-300 ease-in-out cursor-pointer small-button',
        backgroundColor.subtle
      )}
    >
      <div
        ref={innerRef}
        className={clsx(
          'w-full h-full rounded-full',
          isActive ? backgroundColor.invert : 'bg-transparent'
        )}
      />
    </button>
  );
};

const backgroundColors = [
  {
    soft: 'bg-pink-100',
    base: 'bg-pink-600',
    subtle: 'bg-pink-300',
    invert: 'bg-white',
    inactive: 'bg-pink-200',
  },
  {
    soft: 'bg-yellow-100',
    base: 'bg-yellow-600',
    subtle: 'bg-yellow-400',
    invert: 'bg-white',
    inactive: 'bg-yellow-200',
  },
  {
    soft: 'bg-purple-100',
    base: 'bg-purple-600',
    subtle: 'bg-purple-400',
    invert: 'bg-white',
    inactive: 'bg-purple-200',
  },
  {
    soft: 'bg-sky-100',
    base: 'bg-sky-600',
    subtle: 'bg-sky-400',
    invert: 'bg-white',
    inactive: 'bg-sky-200',
  },
];

const App = () => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isAnimating, setIsAnimating] = React.useState(false);

  const backgroundColor = backgroundColors[activeIndex];

  const onNext = () => {
    setIsAnimating(true);
    if (activeIndex >= backgroundColors.length) return;
    setActiveIndex(activeIndex + 1);
  };

  const onPrevious = () => {
    setIsAnimating(true);
    if (activeIndex <= 0) return;
    setActiveIndex(activeIndex - 1);
  };

  return (
    <navigatorContext.Provider
      value={{
        activeIndex,
        isAnimating,
        setIsAnimating,
        backgroundColor,
      }}
    >
      <section
        className={clsx('min-h-dvh flex flex-col items-center justify-center')}
      >
        <div
          className={clsx(
            'p-1 rounded-full flex items-center gap-2 justify-between',
            backgroundColor.soft
          )}
        >
          <BigButton
            placeIcon='left'
            disabled={activeIndex === 0}
            onClick={() => onPrevious()}
          />
          <div className='flex gap-1 w-[112px] justify-center'>
            {Array.from(backgroundColors).map((_, index) => {
              return (
                <SmallButton
                  key={index}
                  index={index}
                  onClick={() => setActiveIndex(index)}
                />
              );
            })}
          </div>
          <BigButton
            placeIcon='right'
            onClick={() => onNext()}
            disabled={activeIndex === backgroundColors.length - 1}
          />
        </div>
      </section>
    </navigatorContext.Provider>
  );
};

export default App;
