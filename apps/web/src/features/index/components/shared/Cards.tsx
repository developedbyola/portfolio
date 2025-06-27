import gsap from 'gsap';
import React from 'react';
import { Badge } from './Badge';
import { Link } from 'react-router';
import { useGSAP } from '@gsap/react';
import { Text } from '@/components';
import { Box, Flex, HStack, Image } from '@chakra-ui/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Props = {
  imgSrc?: string;
  title: string;
  subTitle: string;
  duration: string;
  timeRange: string;
  index: number;
};

export const TimeRangeCard = ({
  imgSrc,
  title,
  subTitle,
  duration,
  timeRange,
  index,
}: Props) => {
  const imgRef = React.useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (!imgRef.current) return;

      gsap.fromTo(
        imgRef.current,
        { scale: 0 },
        {
          scale: 1,
          ease: 'bounce.out',
          scrollTrigger: {
            trigger: imgRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
          delay: index * 0.1,
        }
      );
    },
    { scope: imgRef }
  );

  return (
    <Flex
      gap={6}
      alignItems={'center'}
      flexDirection={'row'}
    >
      <Image
        src={imgSrc}
        alt='nigerian-flag'
        ring={'1px'}
        width={'44px'}
        rounded={'full'}
        aspectRatio={'1/1'}
        bgColor={'gray.100'}
        ref={imgRef}
        ringColor={'gray.200'}
        objectFit={'cover'}
      />
      <Box flex={1}>
        <Text
          as={'strong'}
          fontSize='14'
          fontWeight='semibold'
        >
          {title}
        </Text>
        <Text
          mt={1}
          fontSize='12'
          color='gray.800'
        >
          {subTitle?.trim()}
        </Text>
      </Box>
      <Box width={200}>
        <Text
          as={'strong'}
          width='full'
          fontSize='14'
          textAlign={'right'}
          fontWeight='normal'
          display={'inline-block'}
        >
          {duration?.trim()}
        </Text>
        <Text
          mt={1}
          fontSize='12'
          color='gray.600'
          textAlign={'right'}
        >
          {timeRange?.trim()}
        </Text>
      </Box>
    </Flex>
  );
};

type ProjectCardProps = {
  index: number;
  title: string;
  imgSrc: string;
  duration: string;
  description: string;
  skills: string[];
  badges: { url: string; name: string }[];
  link: string;
};

export const ProjectCard = ({
  index,
  imgSrc,
  title,
  description,
  duration,
  skills,
  badges,
  link,
}: ProjectCardProps) => {
  const cardRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          delay: index * 0.1,
        }
      );
    },
    { scope: cardRef }
  );

  return (
    <Box
      pb={4}
      rounded={8}
      border={'1px solid'}
      overflow={'hidden'}
      ref={cardRef}
      borderColor={'gray.200'}
      _hover={{
        transition: 'all 500ms ease-in-out',
        boxShadow: '0px 3px 8px 0px rgba(0, 0, 0, 0.08)',
      }}
    >
      <Link
        to={link}
        target='_blank'
      >
        <Box
          ring={'1px'}
          width={'full'}
          height={'180px'}
          overflow={'hidden'}
          ringColor={'gray.100'}
        >
          <Image
            scale={2.4}
            src={imgSrc}
            width={'full'}
            height={'full'}
            objectFit={'cover'}
          />
        </Box>
      </Link>
      <Box
        px={4}
        mt={4}
        minHeight={'120px'}
      >
        <Text
          as='strong'
          fontWeight={'semibold'}
          css={{ letterSpacing: '-.2px' }}
        >
          {title?.trim()}
        </Text>
        <Text
          mt={2}
          fontSize='13'
        >
          {duration?.trim()}
        </Text>
        <Text
          mt={4}
          fontSize='13'
          color='gray.600'
        >
          {description?.trim()}
        </Text>
      </Box>
      <HStack
        px={4}
        mt={4}
        gap={1.5}
        flexWrap={'wrap'}
      >
        {skills.map((skill, index) => {
          return (
            <Badge
              key={index}
              fontSize='10'
              bgColor='gray.100'
              title={skill?.trim()}
            />
          );
        })}
      </HStack>
      <HStack
        px={4}
        mt={4}
        gap={1.5}
        flexWrap={'wrap'}
      >
        {badges.map((badge, index) => {
          return (
            <Link
              key={index}
              to={badge.url}
              target='_blank'
            >
              <Badge
                as='button'
                fontSize='12'
                title={badge.name}
              />
            </Link>
          );
        })}
      </HStack>
    </Box>
  );
};
