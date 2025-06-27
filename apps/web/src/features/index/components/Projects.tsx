import { Badge } from './shared/Badge';
import { Text } from '@/components';
import { ProjectCard } from './shared/Cards';
import { Box, Grid, VStack } from '@chakra-ui/react';

const Projects = [
  {
    title: 'Fancy accordion',
    description: 'A fancy accordion component built with react and tailwindcss',
    link: 'https://fancy-accordion-ola.vercel.app/',
    image: '/assets/images/fancy_accordion.png',
    duration: '20 months',
    skills: ['React', 'Tailwindcss', 'TypeScript', 'Motion'],
    badges: [
      {
        name: 'Github',
        url: 'https://github.com/developedbyola/fancy-accordion',
      },
      {
        name: 'Website',
        url: 'https://fancy-accordion-ola.vercel.app/',
      },
    ],
  },
  {
    title: 'Segmented control',
    description:
      'A segmented control component built with react and tailwindcss',
    link: 'https://fancy-tab.vercel.app/',
    image: '/assets/images/segmented_control.png',
    duration: '4 months',
    skills: ['React', 'Tailwindcss', 'TypeScript', 'GSAP'],
    badges: [
      {
        name: 'Github',
        url: 'https://github.com/developedbyola/fancy-tab',
      },
      {
        name: 'Website',
        url: 'https://fancy-tab.vercel.app/',
      },
    ],
  },
  {
    title: 'Content bar',
    description: 'A content bar component built with react and tailwindcss',
    link: 'https://fancy-dock.vercel.app/',
    image: '/assets/images/content_bar.png',
    duration: '4 months',
    skills: ['React', 'Tailwindcss', 'TypeScript', 'GSAP'],
    badges: [
      {
        name: 'Github',
        url: 'https://github.com/developedbyola/fancy-dock',
      },
      {
        name: 'Website',
        url: 'https://fancy-dock.vercel.app/',
      },
    ],
  },
  {
    title: 'Slack setup',
    description: 'A slack setup component built with react and tailwindcss',
    link: 'https://slack-setup-section.vercel.app/',
    image: '/assets/images/slack_setup.png',
    duration: '4 months',
    skills: ['React', 'Tailwindcss', 'TypeScript', 'Motion'],
    badges: [
      {
        name: 'Github',
        url: 'https://github.com/developedbyola/slack-setup',
      },
      {
        name: 'Website',
        url: 'https://slack-setup-section.vercel.app/',
      },
    ],
  },
];

const ProjectSection = () => {
  return (
    <Box
      mt={48}
      id='project_section'
    >
      <VStack
        maxWidth={560}
        mx='auto'
      >
        <Badge
          fontSize='14'
          title='My Projects'
        />
        <Text
          mt={2}
          fontSize='40'
          lineHeight={'sm'}
          textAlign={'center'}
          fontWeight={'bold'}
          css={{
            letterSpacing: '-0.75px',
          }}
        >
          Check out my latest work
        </Text>
        <Text
          mt={4}
          fontSize={'20'}
          color={'gray.600'}
          textAlign={'center'}
          css={{
            letterSpacing: '-0.5px',
          }}
        >
          Selected projects showcasing my range in web development:
        </Text>
      </VStack>
      <Grid
        mt={16}
        gap={5}
        gridTemplateColumns={'repeat(2, 1fr)'}
        mdDown={{
          gridTemplateColumns: 'repeat(1, 1fr)',
        }}
      >
        {Projects.map((project, index) => {
          return (
            <ProjectCard
              key={index}
              index={index}
              link={project.link}
              title={project.title}
              imgSrc={project.image}
              description={project.description}
              duration={project.duration}
              skills={project.skills}
              badges={project.badges}
            />
          );
        })}
      </Grid>
    </Box>
  );
};

export default ProjectSection;
