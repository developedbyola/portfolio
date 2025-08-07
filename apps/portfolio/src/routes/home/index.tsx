import React from 'react';
import {
  Hero,
  Header,
  Experience,
  Testimonials,
  Work,
  Stack,
  Contact,
  Footer,
  Email,
} from './sections';

const HomeRoute = () => {
  return (
    <React.Fragment>
      <Header />
      <Hero />
      <Work />
      <Experience />
      <Testimonials />
      <Stack />
      <Contact />
      <Email />
      <Footer />
    </React.Fragment>
  );
};

export default HomeRoute;
