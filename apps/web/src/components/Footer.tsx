import { Box, Button, HStack, Tooltip, Link } from '@chakra-ui/react';
import { Text } from './Text';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React from 'react';
import { useHover } from 'usehooks-ts';
import {
  LucideBraces,
  LucideNotebook,
  LucideMailbox,
  LucideGithub,
  LucideTwitter,
  LucideCircleFadingPlus,
} from 'lucide-react';

const tabs = [
  { icon: LucideBraces, href: '#about_section', title: 'About' },
  { icon: LucideNotebook, href: '#project_section', title: 'Projects' },
  { icon: LucideMailbox, href: '#contact_section', title: 'Contact' },
  {
    icon: LucideGithub,
    href: 'https://github.com/developedbyola',
    title: 'Github',
  },
  {
    icon: LucideTwitter,
    href: 'https://x.com/developedbyola',
    title: 'Twitter',
  },
  {
    icon: LucideCircleFadingPlus,
    href: 'https://wa.me/2347052208182',
    title: 'Whatsapp',
  },
];

const Tab = ({ index, tab }: { index: number; tab: (typeof tabs)[number] }) => {
  return (
    <Tooltip.Root key={index}>
      <Tooltip.Trigger asChild>
        <Link
          unstyled
          href={tab.href}
          target={tab.href.startsWith('http') ? '_blank' : '_self'}
          className={'project_card_btn'}
          width={'36px'}
          height={'44px'}
        >
          <Button
            unstyled
            rounded='full'
            fontSize={'48'}
            width={'full'}
            height={'full'}
            display='inline-flex'
            alignItems='center'
            justifyContent='center'
            color={'gray.600'}
            cursor='pointer'
            _hover={{
              color: 'gray.900',
              backgroundColor: 'gray.100',
              transition: 'all 300ms ease-in-out',
            }}
          >
            <tab.icon size={20} />
          </Button>
        </Link>
      </Tooltip.Trigger>
      <Tooltip.Positioner>
        <Tooltip.Content
          px={3.5}
          py={1.5}
          rounded={8}
          height={10}
          width={'fit'}
          ring={'1px'}
          ringColor='gray.200'
          backdropFilter={'blur(10px)'}
          bgColor={'rgba(255, 255, 255, 0.75)'}
        >
          <Text
            fontSize='13'
            color='gray.900'
            textAlign={'center'}
          >
            {tab.title}
          </Text>
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Tooltip.Root>
  );
};

const Footer = () => {
  const barRef = React.useRef(null!);
  const isHovered = useHover(barRef);

  useGSAP(() => {
    gsap.fromTo(
      barRef.current,
      {
        y: 32,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'sine.in',
        transformOrigin: 'bottom',
      }
    );
  }, []);

  useGSAP(() => {
    gsap.to('.project_card_btn', {
      duration: 0.25,
      ease: 'power1.inOut',
      width: isHovered ? '44px' : '36px',
    });
  }, [isHovered]);

  return (
    <Box
      px={4}
      width='full'
      bottom={'3rem'}
      position={'fixed'}
    >
      <HStack
        px='2px'
        py='2px'
        ring='1px'
        mx={'auto'}
        width={'fit'}
        height={'fit'}
        id='footer_bar'
        ref={barRef}
        rounded={'full'}
        ringColor={'gray.200'}
        backdropFilter={'blur(10px)'}
        bgColor={'rgba(255, 255, 255, 0.75)'}
      >
        {tabs.map((tab, index) => {
          return (
            <Tab
              index={index}
              key={index}
              tab={tab}
            />
          );
        })}
      </HStack>
    </Box>
  );
};

export default Footer;
