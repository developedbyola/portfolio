import gsap from 'gsap';
import React from 'react';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { Container, Box, Image, Heading, Text, Kbd } from '@chakra-ui/react';

gsap.registerPlugin(SplitText);

const NigeriaFlag = () => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width='20'
      height='20'
      aria-hidden='true'
      style={{ display: 'inline', verticalAlign: 'top' }}
      viewBox='0 0 36 36'
    >
      <path
        fill='#009A49'
        d='M4 5a4 4 0 0 0-4 4v18a4 4 0 0 0 4 4h8V5z'
      />
      <path
        fill='#EEE'
        d='M12 5h12v26H12z'
      />
      <path
        fill='#009A49'
        d='M32 5h-8v26h8a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4'
      />
    </svg>
  );
};

const HomeSvg = () => {
  return (
    <svg
      fill='#000000'
      viewBox='0 0 24 24'
      id='home-3'
      data-name='Flat Line'
      xmlns='http://www.w3.org/2000/svg'
      style={{
        height: 20,
        padding: 2,
        aspectRatio: 1,
        borderRadius: 5,
        display: 'inline',
        verticalAlign: 'top',
        backgroundColor: '#bedbff',
      }}
    >
      <g
        id='SVGRepo_bgCarrier'
        stroke-width='0'
      ></g>
      <g
        id='SVGRepo_tracerCarrier'
        stroke-linecap='round'
        stroke-linejoin='round'
      ></g>
      <g id='SVGRepo_iconCarrier'>
        <path
          id='secondary'
          d='M17,5H7l4,4V19H21V9.41a1,1,0,0,0-.29-.7Z'
          style={{ fill: 'none', strokeWidth: 2 }}
        ></path>
        <path
          id='primary'
          d='M20.71,8.71a1,1,0,0,1,.29.7V19H11V9L7,5H17ZM11,19V9L7,5,3.29,8.71a1,1,0,0,0-.29.7V19Z'
          style={{
            fill: 'none',
            stroke: '#000000',
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            strokeWidth: 2,
          }}
        ></path>
      </g>
    </svg>
  );
};

export const Hero = () => {
  const nameRef = React.useRef<HTMLHeadingElement>(null!);
  const jobRef = React.useRef<HTMLHeadingElement>(null!);

  useGSAP(() => {
    const split = SplitText.create(nameRef.current!, { type: 'chars' });

    gsap.from(split.chars, {
      delay: 0.05,
      duration: 0.5,
      autoAlpha: 0,
      yPercent: 25,
      stagger: 0.05,
    });

    const jobSplit = SplitText.create(jobRef.current!, { type: 'chars' });

    gsap.from(jobSplit.chars, {
      delay: 0.4,
      autoAlpha: 0,
      xPercent: 25,
      stagger: 0.05,
      duration: 0.5,
    });
  });

  return (
    <Box my={12}>
      <Container maxWidth={640}>
        <Box
          height={'56px'}
          aspectRatio={1}
          position={'relative'}
        >
          <Image
            rounded={12}
            width={'full'}
            height={'full'}
            objectPosition={'50% 75%'}
            src='./assets/images/photo.jpg'
            alt='ola'
          />
          <Box
            width={4}
            height={4}
            right={-1}
            bottom={-1}
            aspectRatio={1}
            rounded={'full'}
            border={'2px solid'}
            position={'absolute'}
            borderColor={'white'}
            backgroundColor={'green.500'}
          />
        </Box>

        <Box
          mt={5}
          spaceY={2}
        >
          <Heading
            fontSize={16}
            ref={nameRef}
            lineHeight={1}
            fontFamily={'Geist'}
            fontWeight={'medium'}
          >
            Olanrewaju Oladejo
          </Heading>
          <Text
            ref={jobRef}
            fontSize={14}
            lineHeight={1}
            color='gray.500'
            letterSpacing={'-1%'}
            fontFamily={'Geist mono'}
          >
            Creative Developer
          </Text>
        </Box>

        <Text
          mt={8}
          color={'gray.500'}
          fontFamily={'Geist'}
          _selection={{ color: 'gray.900' }}
        >
          Hey, I'm Olanrewaju a design engineer working from{' '}
          <Text
            as='span'
            color='gray.900'
          >
            Home{' '}
          </Text>
          <HomeSvg /> based in{' '}
          <Text
            as='span'
            color='gray.900'
          >
            Lagos, Nigeria{' '}
          </Text>
          <NigeriaFlag /> where I specialize in crafting polished components for
          web and mobile interfaces with a strong focus on accessibility,
          animation, and product design.
        </Text>

        <Text
          mt={6}
          color={'gray.500'}
          letterSpacing={'-1%'}
          fontFamily={'Geist mono'}
          _selection={{ color: 'gray.900' }}
        >
          Press{' '}
          <Kbd
            py={0}
            px={1.5}
            ring='1px'
            rounded={6}
            lineHeight={1}
            border={'none'}
            ringColor={'gray.200'}
            backgroundColor={'white'}
            fontFamily={'Geist mono'}
          >
            C
          </Kbd>{' '}
          to copy my email
        </Text>
      </Container>
    </Box>
  );
};
