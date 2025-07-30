import dayjs from 'dayjs';
import React from 'react';

type UseTimerProps = {
  interval?: number;
};
export const useTimer = (props?: UseTimerProps) => {
  const { interval = 1000 } = props || {};
  const [time, setTime] = React.useState(dayjs().format('HH:mm:ss'));

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(dayjs().format('HH:mm:ss'));
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);

  return { time };
};
