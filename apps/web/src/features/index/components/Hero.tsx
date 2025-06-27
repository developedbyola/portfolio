import { Box, Image } from '@chakra-ui/react';
import { Text } from '@/components';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const HeroSection = () => {
  useGSAP(() => {
    gsap.fromTo(
      '#hero_avatar',
      {
        scale: 0,
        opacity: 0,
        borderRadius: 0,
      },
      {
        scale: 1,
        opacity: 1,
        delay: 0.1,
        duration: 0.75,
        borderRadius: 32,
      }
    );
  }, []);

  return (
    <Box pt={40}>
      <Image
        width={200}
        mx={'auto'}
        id={'hero_avatar'}
        aspectRatio={'1/1'}
        bgColor={'gray.100'}
        alt='ola'
        objectPosition={'0px -56px'}
        src='/assets/images/ola.png'
      />
      <Text
        mt={10}
        as={'h1'}
        mx={'auto'}
        maxWidth={320}
        fontSize={'40'}
        lineHeight={'sm'}
        textAlign={'center'}
        fontWeight={'bold'}
      >
        Hi 👋, I'm Ola
      </Text>
      <Text
        mt={3}
        as={'h2'}
        mx={'auto'}
        maxWidth={480}
        fontSize={'18'}
        lineHeight={'base'}
        textAlign={'center'}
      >
        Software Engineer passionate about building reusable components for web
        and mobile apps—turning complex ideas into clean, intuitive experiences.
      </Text>
    </Box>
  );
};

export default HeroSection;
