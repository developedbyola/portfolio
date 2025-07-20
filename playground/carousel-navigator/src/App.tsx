import clsx from 'clsx';
import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type NavigatorProps = {
  activeIndex: number;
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

  return (
    <button
      disabled={disabled}
      onClick={() => onClick?.()}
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
  isActive?: boolean;
  onClick?: () => void;
};
const SmallButton = ({ isActive, onClick }: SmallButtonProps) => {
  const { backgroundColor } = useNavigator();

  return (
    <button
      onClick={() => onClick?.()}
      className={clsx(
        'w-3.5 h-3.5 p-0.5 rounded-full transition-all duration-300 ease-in-out cursor-pointer',
        isActive && 'w-[40px]',
        backgroundColor.subtle
      )}
    >
      <div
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

  const backgroundColor = backgroundColors[activeIndex];

  return (
    <navigatorContext.Provider
      value={{
        activeIndex,
        backgroundColor,
      }}
    >
      <section
        className={clsx('min-h-dvh flex flex-col items-center justify-center')}
      >
        <div
          className={clsx(
            'p-1 rounded-full flex items-center gap-3 justify-between',
            backgroundColor.soft
          )}
        >
          <BigButton
            placeIcon='left'
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex(activeIndex - 1)}
          />
          <div className='flex gap-1 w-[96px] justify-center'>
            {Array.from(backgroundColors).map((_, index) => {
              return (
                <SmallButton
                  key={index}
                  isActive={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                />
              );
            })}
          </div>
          <BigButton
            placeIcon='right'
            onClick={() => setActiveIndex(activeIndex + 1)}
            disabled={activeIndex === backgroundColors.length - 1}
          />
        </div>
      </section>
    </navigatorContext.Provider>
  );
};

export default App;
