import dayjs from 'dayjs';
import React from 'react';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(timezone);
dayjs.extend(utc);

type UseTimerProps = {
  interval?: number;
};
export const useTimer = (props?: UseTimerProps) => {
  const { interval = 1000 } = props || {};

  const timeSetter = React.useCallback(() => {
    return dayjs(new Date()).format('HH:mm:ss');
  }, []);

  const [time, setTime] = React.useState(timeSetter());

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(timeSetter());
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);

  const zone = dayjs.tz.guess();

  return { time, zone };
};
