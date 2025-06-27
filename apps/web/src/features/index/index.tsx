import HeroSection from './components/Hero';
import AboutSection from './components/About';
import SkillsSection from './components/Skills';
import { Box, Container } from '@chakra-ui/react';
import ContactSection from './components/Contact';
import ProjectSection from './components/Projects';
import EducationSection from './components/Education';
import ExperienceSection from './components/Experience';

const HomePageFeature = () => {
  return (
    <Box bgColor={'white'}>
      <Container
        maxWidth={'64rem'}
        minHeight={'100dvh'}
      >
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <ProjectSection />
        <ContactSection />
      </Container>
    </Box>
  );
};

export default HomePageFeature;
