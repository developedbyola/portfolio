import { Box } from '@chakra-ui/react';
import { Text } from '@/components';
import { TimeRangeCard } from './shared/Cards';

const Experiences = [
  {
    duration: '20 months',
    imgSrc: '/assets/images/teckaa.png',
    timeRange: 'Feb 2023 - Mar 2025',
    title: 'Teckaa resources limited',
    subTitle: 'Full-stack Software Engineer',
  },
  {
    duration: '4 months',
    subTitle: 'Website manager',
    title: 'Smartix associates',
    timeRange: 'Mar 2025 - Current',
    imgSrc: '/assets/images/smartix.png',
  },
  {
    title: 'Excellium',
    duration: '4 months',
    timeRange: 'Mar 2024 - May 2024',
    imgSrc: '/assets/images/excellium.png',
    subTitle: 'WordPress website designer',
  },
];

const ExperienceSection = () => {
  return (
    <Box
      mt={24}
      id='education_section'
    >
      <Text
        as='h2'
        fontSize='20'
        fontWeight={'semibold'}
      >
        Work experience
      </Text>

      <Box
        mt={8}
        spaceY={6}
      >
        {Experiences.map((experience, index) => {
          return (
            <TimeRangeCard
              key={index}
              index={index}
              title={experience.title}
              imgSrc={experience.imgSrc}
              duration={experience.duration}
              subTitle={experience.subTitle}
              timeRange={experience.timeRange}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default ExperienceSection;
