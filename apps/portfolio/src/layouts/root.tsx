import HomeRoute from '../routes/home';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { Toast } from '@/components';
import { useHotkeys } from 'react-hotkeys-hook';
import React from 'react';

const RootLayout = () => {
  const toast = Toast.use();
  const textRef = React.useRef('olanrewajuoladejo08@gmail.com');

  useHotkeys('ctrl+c', () => {
    navigator.clipboard
      .writeText(textRef.current)
      .then(() => {
        toast.open({
          variant: 'success',
          message: 'Copied. You can now reach out to me.',
        });
      })
      .catch((err) => {
        console.error('Copy failed:', err);
        toast.open({
          variant: 'destructive',
          message: 'Failed to copy. Please try again.',
        });
      });
  });

  return (
    <Router>
      <Routes>
        <Route
          path='/'
          element={<HomeRoute />}
        />
      </Routes>
    </Router>
  );
};

export default RootLayout;
