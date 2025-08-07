import { Box, Container, Flex, Heading, Text } from '@chakra-ui/react';

const experiences = [
  {
    id: '1',
    company: 'Teckaa',
    duration: '2018 - 2019',
    role: 'Website Developer Intern',
    companyLogo:
      'https://framerusercontent.com/images/PLKIrfsnBwkAnMJX7T9NvpOsoY.png?scale-down-to=512',
    description:
      'Assisted in building and maintaining company websites, gaining foundational experience in web development and responsive design..',
  },
  {
    id: '2',
    company: 'Teckaa',
    duration: '2022 – 2023',
    role: 'Website Developer',
    companyLogo:
      'https://framerusercontent.com/images/PLKIrfsnBwkAnMJX7T9NvpOsoY.png?scale-down-to=512',
    description:
      'Developed and maintained user-friendly websites and internal tools. Focused on performance optimization, responsive design, and seamless user experiences.',
  },
  {
    id: '3',
    company: 'Teckaa',
    duration: '2023 – 2025',
    role: 'Website Development Instructor',
    companyLogo:
      'https://framerusercontent.com/images/PLKIrfsnBwkAnMJX7T9NvpOsoY.png?scale-down-to=512',
    description:
      'Lead training sessions and workshops on modern web development. Mentored junior developers, created learning materials, and contributed to curriculum design focused on frontend technologies and UI/UX best practices.',
  },
];

export const Experience = () => {
  return (
    <Box my={12}>
      <Container maxWidth={640}>
        <Box spaceY={3.5}>
          <Heading
            fontSize={12}
            lineHeight={1}
            color={'gray.400'}
            fontWeight={'400'}
            fontFamily={'Geist mono'}
            textTransform={'uppercase'}
            _selection={{ color: 'gray.900' }}
          >
            Experience
          </Heading>
          <Text
            lineHeight={1.5}
            color={'gray.500'}
            fontFamily={'Geist'}
            _selection={{ color: 'gray.900' }}
          >
            Throughout my career, I've worked on various projects, from building
            scalable systems to designing user-friendly interfaces. Here's a
            brief overview.
          </Text>
        </Box>
      </Container>

      <Container
        mt={6}
        maxWidth={640}
      >
        <Box spaceY={8}>
          {experiences.map((experience) => {
            return (
              <Flex
                key={experience.id}
                alignItems={'flex-start'}
                gap={{ base: 3, md: 20 }}
                flexDirection={{ base: 'column', md: 'row' }}
              >
                <Text
                  fontSize={12}
                  color={'gray.400'}
                  fontFamily={'Geist mono'}
                >
                  {experience.duration}
                </Text>
                <Box
                  flex={1}
                  spaceY={2}
                >
                  <Heading
                    fontSize={16}
                    lineHeight={1.3}
                    color={'gray.500'}
                    fontWeight={'400'}
                    fontFamily={'Geist'}
                  >
                    {experience.role} at{' '}
                    <Text
                      as={'b'}
                      color={'gray.900'}
                      fontWeight={'semibold'}
                    >
                      {experience.company}
                    </Text>
                  </Heading>
                  <Text
                    lineHeight={1.5}
                    color={'gray.500'}
                    fontFamily={'Geist'}
                  >
                    {experience.description}
                  </Text>
                </Box>
              </Flex>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};
