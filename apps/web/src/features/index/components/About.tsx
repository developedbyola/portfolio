import { Box } from '@chakra-ui/react';
import { Text } from '@/components';

const AboutSection = () => {
  return (
    <Box mt={24}>
      <Text
        as='h2'
        fontSize='20'
        fontWeight={'semibold'}
        id='about_section'
      >
        About
      </Text>
      <Text
        mt={2}
        fontSize='14'
        color='gray.600'
      >
        Recent Computer Science graduate passionate about building impactful web
        and mobile applications. full-time or remote roles teams{' '}
        <Text
          as='span'
          fontSize='14'
          color='gray.950'
          fontWeight={'medium'}
          textDecoration={'underline'}
        >
          As a former software engineer at Teckaa,
        </Text>{' '}
        I developed{' '}
        <Text
          as='span'
          fontSize='14'
          color='gray.950'
          fontWeight={'medium'}
          textDecoration={'underline'}
        >
          strong problem-solving skills and a user-focused approach to
          development.
        </Text>{' '}
        Now seeking{' '}
        <Text
          as='span'
          fontSize='14'
          color='gray.950'
          fontWeight={'medium'}
          textDecoration={'underline'}
        >
          full-time or remote
        </Text>{' '}
        where I can contribute clean, efficient code while growing alongside
        experienced teams.
      </Text>
    </Box>
  );
};

export default AboutSection;
