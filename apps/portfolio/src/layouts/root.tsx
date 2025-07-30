import HomeRoute from '../routes/home';
import { BrowserRouter as Router, Routes, Route } from 'react-router';

const RootLayout = () => {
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
