import { Box, Container, Flex, Heading, Image, Text } from '@chakra-ui/react';

const images = [
  {
    x: 4,
    y: 0,
    rotate: 8,
    src: './assets/images/accordion.png',
  },
  {
    x: 0,
    y: 0,
    rotate: 8,
    src: './assets/images/segmented-control.png',
  },
  {
    x: 0,
    y: 0,
    rotate: 8,
    src: './assets/images/post-schedule.png',
  },
  {
    x: 0,
    y: 0,
    rotate: 8,
    src: './assets/images/taxed.png',
  },
];

export const Work = () => {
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
            Work
          </Heading>
          <Text
            lineHeight={1.5}
            color={'gray.500'}
            fontFamily={'Geist'}
            _selection={{ color: 'gray.900' }}
          >
            Below are some select projects, full walkthroughs on request
          </Text>
        </Box>
      </Container>

      <Container
        mt={8}
        maxWidth={'full'}
        position={'relative'}
      >
        <Box
          inset={0}
          opacity={0.25}
          width={'full'}
          height={'full'}
          position={'absolute'}
          backgroundSize={'130px'}
          backgroundRepeat={'repeat'}
          backgroundPosition={'center'}
          backgroundImage={
            'url("https://framerusercontent.com/images/Rdc7t9PLDwx8YKQA0hV1grg25dE.svg")'
          }
        />
        <Flex
          py={24}
          minHeight={600}
          marginInline={'auto'}
          alignItems={'center'}
          justifyContent={'center'}
          gap={{ base: 4, md: 0 }}
          flexDirection={{ base: 'column', md: 'row' }}
        >
          {images.map((image, index) => {
            return (
              <Image
                key={index}
                alt={'work'}
                rounded={20}
                shadow={'xs'}
                src={image.src}
                translateX={'20%'}
                objectFit={'cover'}
                border={'3px solid'}
                borderColor={'white'}
                objectPosition={'center'}
                width={{ base: 'full', md: 'auto' }}
                aspectRatio={{ base: '4/3', md: '1.1' }}
                height={{ base: 240, md: 180, lg: 250 }}
                rotate={{ base: '0deg', md: `${image.rotate}deg` }}
                transform={`translate(${image.x}px, ${image.y}px)`}
              />
            );
          })}
        </Flex>
      </Container>
    </Box>
  );
};
