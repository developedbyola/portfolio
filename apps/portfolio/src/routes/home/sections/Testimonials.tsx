import gsap from 'gsap';
import {
  Box,
  Container,
  Heading,
  Text,
  HStack,
  Flex,
  Image,
} from '@chakra-ui/react';
import React from 'react';
import { useGSAP } from '@gsap/react';

const testimonials = [
  {
    id: '1',
    role: 'Built',
    company: 'Meta',
    name: 'React',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnhYh_f7b21rrVEczzxZR6alE6CVCgTaGmgQ&s',
    testimonial:
      "React is a JavaScript library for building user interfaces, developed and maintained by Meta (Facebook). It's primarily used to build fast, interactive web applications using a component-based architecture.",
  },
  {
    id: '2',
    role: 'Created',
    company: 'Meta',
    name: 'React Native',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnhYh_f7b21rrVEczzxZR6alE6CVCgTaGmgQ&s',
    testimonial:
      'React Native is a framework for building native mobile apps using JavaScript and React. Instead of rendering to HTML, React Native renders to native components on iOS and Android.',
  },
  {
    id: '3',
    role: 'Founder',
    company: 'Oven',
    name: 'Jarred Sumner',
    imageUrl: 'https://avatars.githubusercontent.com/u/709451?v=4',
    testimonial:
      'Bun is an all-in-one JavaScript runtime, package manager, and bundler built from scratch using Zig. It’s an alternative to Node.js and npm, focused on speed and simplicity.',
  },
];

export const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = React.useState('1');

  useGSAP(() => {
    const testimonials = document.querySelectorAll(`.testimonials`)!;

    testimonials.forEach((testimonial) => {
      const mm = gsap.matchMedia(testimonial);
      const isActive = testimonial.id === `${activeTestimonial}`;

      mm.add('(min-width: 48rem)', (_) => {
        gsap.to(testimonial, {
          duration: 0.3,
          immediateRender: false,
          opacity: isActive ? 1 : 0.5,
          width: isActive ? '100%' : '16%',
          filter: isActive ? 'grayscale(0)' : 'grayscale(1)',
        });
      });
    });
  }, [activeTestimonial]);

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
            Tools
          </Heading>
          <Text
            lineHeight={1.5}
            color={'gray.500'}
            fontFamily={'Geist'}
            _selection={{ color: 'gray.900' }}
          >
            The three javascript arch angels.
          </Text>
        </Box>
      </Container>
      <Container
        mt={8}
        maxWidth={640}
      >
        <Flex
          gap={3}
          overflow={'visible'}
          alignItems={'stretch'}
          flexDirection={{ base: 'column', md: 'row' }}
        >
          {testimonials.map((testimonial) => {
            const isActive = testimonial.id === `${activeTestimonial}`;

            return (
              <Flex
                padding={4}
                ring={'1px'}
                rounded={20}
                height={'260px'}
                overflow={'clip'}
                cursor={'pointer'}
                key={testimonial.id}
                ringColor={'gray.200'}
                id={`${testimonial.id}`}
                flexDirection={'column'}
                className={'testimonials'}
                justifyContent={'space-between'}
                onClick={() => setActiveTestimonial(testimonial.id)}
                width={{ base: 'full', md: isActive ? 'full' : '16%' }}
              >
                <Box width={{ base: 'full', md: '340px' }}>
                  <Text
                    fontSize={14}
                    lineHeight={1.5}
                    maxWidth={'full'}
                    color={'gray.500'}
                    fontFamily={'Geist mono'}
                  >
                    “{testimonial.testimonial}”
                  </Text>
                </Box>
                <HStack
                  gap={4}
                  width={{ base: 'full', md: '340px' }}
                >
                  <Box
                    height={10}
                    aspectRatio={1}
                    position={'relative'}
                  >
                    <Image
                      height={'full'}
                      aspectRatio={1}
                      rounded={'full'}
                      objectFit={'cover'}
                      alt={testimonial.name}
                      objectPosition={'center'}
                      src={testimonial.imageUrl}
                      backgroundColor={'gray.200'}
                    />
                  </Box>
                  <Box flex={1}>
                    <Text
                      lineHeight={1.3}
                      color={'gray.900'}
                      fontFamily={'Geist'}
                    >
                      {testimonial.name}
                    </Text>
                    <Text
                      fontSize={13}
                      lineHeight={1.3}
                      color={'gray.500'}
                      fontFamily={'Geist mono'}
                    >
                      {testimonial.role} at {testimonial.company}
                    </Text>
                  </Box>
                </HStack>
              </Flex>
            );
          })}
        </Flex>
      </Container>
    </Box>
  );
};
