import { Box } from '@chakra-ui/react';
import { Text } from '@/components';
import { TimeRangeCard } from './shared/Cards';

const Educations = [
  {
    duration: '4 years',
    imgSrc: '/assets/images/funaab.png',
    timeRange: '2021 - 2025',
    title: 'FUNNAB',
    subTitle: 'Bsc Computer Science',
  },
  {
    duration: '3 years',
    timeRange: '2016 - 2019',
    subTitle: 'Secondary education',
    imgSrc:
      'https://images.pexels.com/photos/2310713/pexels-photo-2310713.jpeg',
    title: 'Excellent achievers',
  },
  {
    duration: '4 years',
    timeRange: '2012 - 2016',
    title: 'Beulahland school',
    imgSrc:
      'https://images.pexels.com/photos/2310713/pexels-photo-2310713.jpeg/',
    subTitle: 'Primary education',
  },
];

const EducationSection = () => {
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
        Education
      </Text>

      <Box
        mt={8}
        spaceY={6}
      >
        {Educations.map((education, index) => {
          return (
            <TimeRangeCard
              key={index}
              index={index}
              imgSrc={education.imgSrc}
              duration={education.duration}
              title={education.title}
              subTitle={education.subTitle}
              timeRange={education.timeRange}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default EducationSection;
