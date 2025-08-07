import Go from '@/assets/Go.svg';
import Git from '@/assets/Git.svg';
import Php from '@/assets/Php.svg';
import Sass from '@/assets/Sass.svg';
import Figma from '@/assets/Figma.svg';
import Github from '@/assets/Github.svg';
import VSCode from '@/assets/VSCode.svg';
import Express from '@/assets/Express.svg';
import SocketIO from '@/assets/SocketIO.svg';
import TailwindCSS from '@/assets/TailwindCSS.svg';
import JavaScript from '@/assets/JavaScript.svg';
import MongoDB from '@/assets/MongoDB.svg';
import NextJS from '@/assets/NextJS.svg';
import NodeJs from '@/assets/NodeJs.svg';
import WooCommerce from '@/assets/WooCommerce.svg';
import WordPress from '@/assets/WordPress.svg';
import {
  Box,
  Center,
  Container,
  Heading,
  Text,
  Image,
  Tooltip,
} from '@chakra-ui/react';
import 'swiper/swiper-bundle.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

const stacks = [
  { name: 'Go', logo: Go },
  { name: 'Git', logo: Git },
  { name: 'Php', logo: Php },
  { name: 'Sass', logo: Sass },
  { name: 'Figma', logo: Figma },
  { name: 'Github', logo: Github },
  { name: 'VSCode', logo: VSCode },
  { name: 'Express', logo: Express },
  { name: 'SocketIO', logo: SocketIO },
  { name: 'TailwindCSS', logo: TailwindCSS },
  { name: 'JavaScript', logo: JavaScript },
  { name: 'MongoDB', logo: MongoDB },
  { name: 'NextJS', logo: NextJS },
  { name: 'NodeJs', logo: NodeJs },
  { name: 'WooCommerce', logo: WooCommerce },
  { name: 'WordPress', logo: WordPress },
];

export const Stack = () => {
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
            Stack
          </Heading>
          <Text
            lineHeight={1.5}
            color={'gray.500'}
            fontFamily={'Geist'}
            _selection={{ color: 'gray.900' }}
          >
            Here are some of the tools I use.
          </Text>
        </Box>
      </Container>

      <Container
        mt={8}
        maxWidth={640}
        overflow={'hidden'}
      >
        <Swiper
          loop={true}
          spaceBetween={20}
          slidesPerView={5}
          modules={[Autoplay]}
          autoplay={{
            delay: 500,
            disableOnInteraction: false,
          }}
          style={{ padding: '20px 0', minHeight: '7rem' }}
        >
          {stacks.map((stack, index) => {
            return (
              <SwiperSlide key={String(index + 1)}>
                <Tooltip.Root openDelay={500}>
                  <Tooltip.Trigger
                    rounded={12}
                    flex={'0 0 auto'}
                    cursor={'pointer'}
                    overflow={'hidden'}
                    alignItems={'center'}
                    display={'inline-flex'}
                    justifyContent={'center'}
                  >
                    <Center
                      height={14}
                      aspectRatio={1}
                    >
                      <Image src={stack.logo} />
                    </Center>
                  </Tooltip.Trigger>
                  <Tooltip.Positioner>
                    <Tooltip.Content
                      p={2}
                      rounded={8}
                      shadow={'none'}
                      backgroundColor={'gray.100'}
                    >
                      <Text
                        fontSize={12}
                        lineHeight={1}
                        color={'gray.900'}
                        fontWeight={'medium'}
                        fontFamily={'Geist mono'}
                      >
                        {stack.name}
                      </Text>
                    </Tooltip.Content>
                  </Tooltip.Positioner>
                </Tooltip.Root>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </Container>
    </Box>
  );
};
