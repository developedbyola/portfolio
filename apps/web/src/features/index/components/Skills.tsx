import { Box } from '@chakra-ui/react';
import { Badge } from './shared/Badge';
import { Text } from '@/components';

const Skills = [
  'React.js',
  'Typescript',
  'Node js',
  'Python',
  'Next.js',
  'React Native',
  'Expo',
  'Tailwind CSS',
  'Git',
  'GSAP',
  'Motion',
  'MongoDB',
  'Firebase',
  'Supabase',
  'Blockchain',
];

const SkillsSection = () => {
  return (
    <Box mt={24}>
      <Text
        as={'h2'}
        fontSize='20'
        fontWeight={'semibold'}
      >
        Skills
      </Text>

      <Box
        mt={8}
        gap={2}
        display={'flex'}
        flexWrap={'wrap'}
        flexDirection={'row'}
      >
        {Skills.map((skill, index) => {
          return (
            <Badge
              title={skill}
              key={index}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default SkillsSection;
